import 'dotenv/config';
import express from 'express';
import type { NextFunction, Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };
import {
  extractBearerToken,
  verifyFirebaseIdToken
} from './src/server/firebaseTokenVerifier.ts';
import {
  authorizeAction,
  isValidEntityId,
  resolveServerPrincipal,
  sanitizePublicResponse,
  sanitizeSpreadsheetIdInput,
  type ServerAction,
  validateCropPayload,
  validateCropPhotoPayload,
  validateDiseasePayload,
  validatePestPayload,
  validateTipPayload,
  type VerifiedPrincipal
} from './src/server/rbac.ts';
import {
  deleteCropFromStore,
  deleteCropPhotoFromStore,
  deleteDiseaseFromStore,
  deletePestFromStore,
  deleteTipFromStore,
  getCatalogState,
  getPrivateSheetsConfig,
  getSavedUserStudyRole,
  mergeSheetDataIntoStore,
  savePrivateSheetsConfig,
  saveUserStudyRole,
  upsertCropInStore,
  upsertCropPhotoInStore,
  upsertDiseaseInStore,
  upsertPestInStore,
  upsertTipInStore
} from './src/server/agrovyaStore.ts';
import {
  createPrivateSpreadsheetOnGoogle,
  fetchPrivateSheetDataFromGoogle,
  hasConfiguredServerServiceAccount,
  pushCatalogToPrivateGoogleSheet,
  resolveSheetsAccessToken
} from './src/server/googleSheetsProxy.ts';
import {
  formatGeminiError,
  GEMINI_MODEL,
  hasGeminiApiKey
} from './src/server/geminiClient.ts';
import {
  type AiQuotaBucket,
  checkAndConsumeAiQuota,
  peekAiQuota,
  validateAiChatRequest,
  validateCropDoctorRequest
} from './src/server/aiRateLimiter.ts';
import {
  runAgrovyaChatAssistant,
  runAiCropDoctorAnalysis
} from './src/server/aiHandlers.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const PROJECT_ID = firebaseConfig.projectId;

interface AuthenticatedRequest extends Request {
  principal?: VerifiedPrincipal;
}

async function attachPrincipal(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  const bearerToken = extractBearerToken(req.headers.authorization);
  if (!bearerToken) {
    req.principal = resolveServerPrincipal(null);
    return next();
  }

  try {
    const decoded = await verifyFirebaseIdToken(bearerToken, PROJECT_ID);
    const savedRole = getSavedUserStudyRole(decoded.uid);
    req.principal = resolveServerPrincipal(decoded, savedRole);
  } catch {
    req.principal = resolveServerPrincipal(null);
  }
  return next();
}

function requirePermission(action: ServerAction) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    const principal = req.principal ?? resolveServerPrincipal(null);
    const decision = authorizeAction(principal, action);
    if (!decision.allowed) {
      return res.status(decision.status).json({
        error: decision.error,
        role: principal.role,
        requiredRole: 'owner'
      });
    }
    return next();
  };
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '15mb' }));

  // Harden security headers & block direct access to private server storage / dotfiles
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    const reqPath = req.path.toLowerCase();
    if (
      reqPath.startsWith('/.agrovya-data') ||
      reqPath.startsWith('/.env') ||
      reqPath.includes('private-sheets')
    ) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    if (reqPath.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    }
    return next();
  });

  app.use('/api', attachPrincipal);

  // Health Check (No secrets, no spreadsheet metadata)
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'agrovya-api' });
  });

  // Session & Server-Verified Role Check
  app.get('/api/auth/me', (req: AuthenticatedRequest, res) => {
    const principal = req.principal ?? resolveServerPrincipal(null);
    res.json(
      sanitizePublicResponse({
        authenticated: principal.authenticated,
        uid: principal.uid,
        email: principal.email,
        emailVerified: principal.emailVerified,
        role: principal.role,
        isOwner: principal.isOwner,
        permissions: principal.permissions
      })
    );
  });

  // Farmer <-> Student study focus preference (Strictly non-owner; cannot elevate to 'owner')
  app.put(
    '/api/profile/role',
    requirePermission('manage_own_profile'),
    (req: AuthenticatedRequest, res) => {
      const principal = req.principal!;
      if (principal.isOwner) {
        return res.json({ role: 'owner', isOwner: true });
      }
      const requestedRole = req.body?.role;
      if (requestedRole !== 'farmer' && requestedRole !== 'student') {
        return res.status(403).json({
          error: 'Forbidden: Accounts can only select Farmer or Student focus. Owner privileges cannot be self-assigned.'
        });
      }
      const saved = saveUserStudyRole(principal.uid!, requestedRole);
      return res.json({ role: saved, isOwner: false });
    }
  );

  // ============================================================================
  // PUBLIC / FARMER / STUDENT READ-ONLY AGRICULTURAL CATALOG ENDPOINTS
  // Strictly zero Google Sheets IDs, URLs, or credentials returned here.
  // ============================================================================
  app.get('/api/catalog', (_req, res) => {
    const state = getCatalogState();
    res.json(
      sanitizePublicResponse({
        crops: state.crops,
        pests: state.pests,
        diseases: state.diseases,
        tips: state.tips,
        cropPhotos: state.cropPhotos,
        updatedAt: state.updatedAt
      })
    );
  });

  app.get('/api/crops', (req, res) => {
    const state = getCatalogState();
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
    let items = state.crops;
    if (category && category !== 'All') {
      items = items.filter(c => (c.cropCategory || c.category) === category);
    }
    if (q) {
      items = items.filter(
        c =>
          c.commonName.toLowerCase().includes(q) ||
          c.scientificName.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          (c.cropCategory || '').toLowerCase().includes(q)
      );
    }
    res.json(sanitizePublicResponse({ crops: items, count: items.length }));
  });

  app.get('/api/pests', (_req, res) => {
    const state = getCatalogState();
    res.json(sanitizePublicResponse({ pests: state.pests }));
  });

  app.get('/api/diseases', (_req, res) => {
    const state = getCatalogState();
    res.json(sanitizePublicResponse({ diseases: state.diseases }));
  });

  app.get('/api/tips', (_req, res) => {
    const state = getCatalogState();
    res.json(sanitizePublicResponse({ tips: state.tips }));
  });

  // ============================================================================
  // OWNER-ONLY DATABASE MUTATION ENDPOINTS (Enforced server-side -> 401/403)
  // ============================================================================
  app.post('/api/crops', requirePermission('write_crops'), (req, res) => {
    const validated = validateCropPayload(req.body);
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    const saved = upsertCropInStore(validated.data);
    return res.status(201).json({ crop: saved });
  });

  app.put('/api/crops/:cropId', requirePermission('write_crops'), (req, res) => {
    const validated = validateCropPayload(req.body, String(req.params.cropId));
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    const saved = upsertCropInStore(validated.data);
    return res.json({ crop: saved });
  });

  app.delete('/api/crops/:cropId', requirePermission('write_crops'), (req, res) => {
    const cropId = String(req.params.cropId);
    if (!isValidEntityId(cropId)) return res.status(400).json({ error: 'Invalid cropId.' });
    deleteCropFromStore(cropId);
    return res.json({ deleted: true, id: cropId });
  });

  app.post('/api/crops/:cropId/photos', requirePermission('manage_crop_gallery'), (req, res) => {
    const cropId = String(req.params.cropId);
    const validated = validateCropPhotoPayload(req.body, cropId);
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    const saved = upsertCropPhotoInStore(cropId, validated.data);
    return res.status(201).json({ photo: saved });
  });

  app.put(
    '/api/crops/:cropId/photos/:photoId',
    requirePermission('manage_crop_gallery'),
    (req, res) => {
      const cropId = String(req.params.cropId);
      const photoId = String(req.params.photoId);
      const validated = validateCropPhotoPayload(req.body, cropId, photoId);
      if (!validated.ok) return res.status(400).json({ error: validated.error });
      const saved = upsertCropPhotoInStore(cropId, validated.data);
      return res.json({ photo: saved });
    }
  );

  app.delete(
    '/api/crops/:cropId/photos/:photoId',
    requirePermission('manage_crop_gallery'),
    (req, res) => {
      const cropId = String(req.params.cropId);
      const photoId = String(req.params.photoId);
      if (!isValidEntityId(cropId) || !isValidEntityId(photoId)) {
        return res.status(400).json({ error: 'Invalid ID.' });
      }
      deleteCropPhotoFromStore(cropId, photoId);
      return res.json({ deleted: true, id: photoId });
    }
  );

  app.post('/api/pests', requirePermission('write_pests'), (req, res) => {
    const validated = validatePestPayload(req.body);
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    return res.status(201).json({ pest: upsertPestInStore(validated.data) });
  });

  app.put('/api/pests/:pestId', requirePermission('write_pests'), (req, res) => {
    const validated = validatePestPayload(req.body, String(req.params.pestId));
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    return res.json({ pest: upsertPestInStore(validated.data) });
  });

  app.delete('/api/pests/:pestId', requirePermission('write_pests'), (req, res) => {
    const pestId = String(req.params.pestId);
    if (!isValidEntityId(pestId)) return res.status(400).json({ error: 'Invalid pestId.' });
    deletePestFromStore(pestId);
    return res.json({ deleted: true, id: pestId });
  });

  app.post('/api/diseases', requirePermission('write_diseases'), (req, res) => {
    const validated = validateDiseasePayload(req.body);
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    return res.status(201).json({ disease: upsertDiseaseInStore(validated.data) });
  });

  app.put('/api/diseases/:diseaseId', requirePermission('write_diseases'), (req, res) => {
    const validated = validateDiseasePayload(req.body, String(req.params.diseaseId));
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    return res.json({ disease: upsertDiseaseInStore(validated.data) });
  });

  app.delete('/api/diseases/:diseaseId', requirePermission('write_diseases'), (req, res) => {
    const diseaseId = String(req.params.diseaseId);
    if (!isValidEntityId(diseaseId)) return res.status(400).json({ error: 'Invalid diseaseId.' });
    deleteDiseaseFromStore(diseaseId);
    return res.json({ deleted: true, id: diseaseId });
  });

  app.post('/api/tips', requirePermission('write_tips'), (req, res) => {
    const validated = validateTipPayload(req.body);
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    return res.status(201).json({ tip: upsertTipInStore(validated.data) });
  });

  app.put('/api/tips/:tipId', requirePermission('write_tips'), (req, res) => {
    const validated = validateTipPayload(req.body, String(req.params.tipId));
    if (!validated.ok) return res.status(400).json({ error: validated.error });
    return res.json({ tip: upsertTipInStore(validated.data) });
  });

  app.delete('/api/tips/:tipId', requirePermission('write_tips'), (req, res) => {
    const tipId = String(req.params.tipId);
    if (!isValidEntityId(tipId)) return res.status(400).json({ error: 'Invalid tipId.' });
    deleteTipFromStore(tipId);
    return res.json({ deleted: true, id: tipId });
  });

  // ============================================================================
  // PRIVATE GOOGLE SHEETS PROXY ENDPOINTS (Strictly Owner-Only — 401/403 blocked)
  // ============================================================================
  app.get('/api/sheets/status', requirePermission('access_google_sheets'), (_req, res) => {
    const cfg = getPrivateSheetsConfig();
    res.json({
      connected: Boolean(cfg.spreadsheetId),
      spreadsheetId: cfg.spreadsheetId,
      spreadsheetUrl: cfg.spreadsheetUrl,
      lastSyncedAt: cfg.lastSyncedAt,
      hasServerServiceAccount: hasConfiguredServerServiceAccount()
    });
  });

  app.post(
    '/api/sheets/create',
    requirePermission('access_google_sheets'),
    async (req: AuthenticatedRequest, res) => {
      try {
        const ownerOAuthToken =
          typeof req.headers['x-google-access-token'] === 'string'
            ? req.headers['x-google-access-token']
            : null;
        const accessToken = await resolveSheetsAccessToken(ownerOAuthToken);
        const state = getCatalogState();
        const created = await createPrivateSpreadsheetOnGoogle(accessToken, {
          crops: state.crops,
          pests: state.pests,
          diseases: state.diseases,
          tips: state.tips
        });
        const savedCfg = savePrivateSheetsConfig({
          spreadsheetId: created.spreadsheetId,
          spreadsheetUrl: created.spreadsheetUrl,
          lastSyncedAt: new Date().toISOString(),
          updatedByEmail: req.principal?.email || null
        });
        return res.status(201).json(savedCfg);
      } catch (err: any) {
        return res.status(400).json({ error: err?.message || 'Failed to create spreadsheet.' });
      }
    }
  );

  app.post(
    '/api/sheets/connect',
    requirePermission('access_google_sheets'),
    async (req: AuthenticatedRequest, res) => {
      const cleanId = sanitizeSpreadsheetIdInput(req.body?.spreadsheetId);
      if (!cleanId) {
        return res.status(400).json({ error: 'Invalid Google Spreadsheet ID or URL.' });
      }
      try {
        const ownerOAuthToken =
          typeof req.headers['x-google-access-token'] === 'string'
            ? req.headers['x-google-access-token']
            : null;
        const accessToken = await resolveSheetsAccessToken(ownerOAuthToken);
        const loaded = await fetchPrivateSheetDataFromGoogle(accessToken, cleanId);
        const merged = mergeSheetDataIntoStore(loaded);
        const savedCfg = savePrivateSheetsConfig({
          spreadsheetId: cleanId,
          spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${cleanId}/edit`,
          lastSyncedAt: new Date().toISOString(),
          updatedByEmail: req.principal?.email || null
        });
        return res.json({
          ...savedCfg,
          data: {
            crops: merged.crops,
            pests: merged.pests,
            diseases: merged.diseases,
            tips: merged.tips
          }
        });
      } catch (err: any) {
        return res.status(400).json({ error: err?.message || 'Could not connect to Google Sheet.' });
      }
    }
  );

  app.post(
    '/api/sheets/pull',
    requirePermission('access_google_sheets'),
    async (req: AuthenticatedRequest, res) => {
      const cfg = getPrivateSheetsConfig();
      const targetId = req.body?.spreadsheetId
        ? sanitizeSpreadsheetIdInput(req.body.spreadsheetId)
        : cfg.spreadsheetId;
      if (!targetId) {
        return res.status(400).json({ error: 'No private Google Sheet is configured yet.' });
      }
      try {
        const ownerOAuthToken =
          typeof req.headers['x-google-access-token'] === 'string'
            ? req.headers['x-google-access-token']
            : null;
        const accessToken = await resolveSheetsAccessToken(ownerOAuthToken);
        const loaded = await fetchPrivateSheetDataFromGoogle(accessToken, targetId);
        const merged = mergeSheetDataIntoStore(loaded);
        savePrivateSheetsConfig({
          ...cfg,
          spreadsheetId: targetId,
          spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${targetId}/edit`,
          lastSyncedAt: new Date().toISOString(),
          updatedByEmail: req.principal?.email || cfg.updatedByEmail
        });
        return res.json({
          syncedAt: new Date().toISOString(),
          data: {
            crops: merged.crops,
            pests: merged.pests,
            diseases: merged.diseases,
            tips: merged.tips
          }
        });
      } catch (err: any) {
        return res.status(400).json({ error: err?.message || 'Failed to pull data from Google Sheet.' });
      }
    }
  );

  app.post(
    '/api/sheets/push',
    requirePermission('access_google_sheets'),
    async (req: AuthenticatedRequest, res) => {
      const cfg = getPrivateSheetsConfig();
      const targetId = req.body?.spreadsheetId
        ? sanitizeSpreadsheetIdInput(req.body.spreadsheetId)
        : cfg.spreadsheetId;
      if (!targetId) {
        return res.status(400).json({ error: 'No private Google Sheet is configured yet.' });
      }
      try {
        const ownerOAuthToken =
          typeof req.headers['x-google-access-token'] === 'string'
            ? req.headers['x-google-access-token']
            : null;
        const accessToken = await resolveSheetsAccessToken(ownerOAuthToken);
        const state = getCatalogState();
        await pushCatalogToPrivateGoogleSheet(accessToken, targetId, {
          crops: state.crops,
          pests: state.pests,
          diseases: state.diseases,
          tips: state.tips
        });
        savePrivateSheetsConfig({
          ...cfg,
          spreadsheetId: targetId,
          spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${targetId}/edit`,
          lastSyncedAt: new Date().toISOString(),
          updatedByEmail: req.principal?.email || cfg.updatedByEmail
        });
        return res.json({ pushed: true, syncedAt: new Date().toISOString() });
      } catch (err: any) {
        return res.status(400).json({ error: err?.message || 'Failed to push updates to Google Sheet.' });
      }
    }
  );

  // ============================================================================
  // AGROVYA AI ENDPOINTS (Server-side Gemini integration + DB grounding + quota)
  // Strictly read-only access to public catalog; never exposes Sheets or API keys.
  // ============================================================================
  const aiQuotaStore = new Map<string, AiQuotaBucket>();

  function resolveAiActorKey(req: AuthenticatedRequest): string {
    if (req.principal?.authenticated && req.principal.uid) {
      return `uid:${req.principal.uid}`;
    }
    const fwd = req.headers['x-forwarded-for'];
    const rawIp = Array.isArray(fwd)
      ? fwd[0]
      : typeof fwd === 'string'
        ? fwd.split(',')[0].trim()
        : req.ip || 'unknown';
    return `ip:${rawIp}`;
  }

  app.get('/api/ai/status', (req: AuthenticatedRequest, res) => {
    const principal = req.principal ?? resolveServerPrincipal(null);
    const actorKey = resolveAiActorKey(req);
    const quota = peekAiQuota(aiQuotaStore, actorKey, principal.role);
    res.json({
      configured: hasGeminiApiKey(),
      model: GEMINI_MODEL,
      authenticated: principal.authenticated,
      role: principal.role,
      quota
    });
  });

  app.post('/api/ai/chat', async (req: AuthenticatedRequest, res) => {
    const principal = req.principal ?? resolveServerPrincipal(null);
    const validated = validateAiChatRequest(req.body);
    if (!validated.ok) {
      return res.status(400).json({ error: validated.error });
    }

    const actorKey = resolveAiActorKey(req);
    const quota = checkAndConsumeAiQuota(aiQuotaStore, actorKey, principal.role);
    if (!quota.allowed) {
      if (quota.retryAfterSeconds) {
        res.setHeader('Retry-After', String(quota.retryAfterSeconds));
      }
      return res.status(quota.status).json({
        error: quota.error,
        quota: {
          remainingDaily: quota.remainingDaily,
          dailyLimit: quota.dailyLimit,
          windowRemaining: quota.windowRemaining,
          windowLimit: quota.windowLimit
        }
      });
    }

    try {
      const state = getCatalogState();
      const result = await runAgrovyaChatAssistant({
        messages: validated.data.messages,
        language: validated.data.language,
        catalog: {
          crops: state.crops,
          pests: state.pests,
          diseases: state.diseases,
          tips: state.tips
        }
      });

      return res.json(
        sanitizePublicResponse({
          reply: result.reply,
          groundedRefs: result.groundedRefs,
          usedDatabase: result.usedDatabase,
          quota: {
            remainingDaily: quota.remainingDaily,
            dailyLimit: quota.dailyLimit,
            windowRemaining: quota.windowRemaining,
            windowLimit: quota.windowLimit
          }
        })
      );
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({
        error: formatted.message,
        quota: {
          remainingDaily: quota.remainingDaily,
          dailyLimit: quota.dailyLimit,
          windowRemaining: quota.windowRemaining,
          windowLimit: quota.windowLimit
        }
      });
    }
  });

  app.post('/api/ai/crop-doctor', async (req: AuthenticatedRequest, res) => {
    const principal = req.principal ?? resolveServerPrincipal(null);
    const validated = validateCropDoctorRequest(req.body);
    if (!validated.ok) {
      return res.status(400).json({ error: validated.error });
    }

    const actorKey = resolveAiActorKey(req);
    const quota = checkAndConsumeAiQuota(aiQuotaStore, actorKey, principal.role);
    if (!quota.allowed) {
      if (quota.retryAfterSeconds) {
        res.setHeader('Retry-After', String(quota.retryAfterSeconds));
      }
      return res.status(quota.status).json({
        error: quota.error,
        quota: {
          remainingDaily: quota.remainingDaily,
          dailyLimit: quota.dailyLimit,
          windowRemaining: quota.windowRemaining,
          windowLimit: quota.windowLimit
        }
      });
    }

    try {
      const state = getCatalogState();
      const result = await runAiCropDoctorAnalysis({
        mimeType: validated.data.mimeType,
        base64Data: validated.data.base64Data,
        cropName: validated.data.cropName,
        notes: validated.data.notes,
        language: validated.data.language,
        catalog: {
          crops: state.crops,
          pests: state.pests,
          diseases: state.diseases,
          tips: state.tips
        }
      });

      return res.json(
        sanitizePublicResponse({
          report: result.report,
          groundedRefs: result.groundedRefs,
          quota: {
            remainingDaily: quota.remainingDaily,
            dailyLimit: quota.dailyLimit,
            windowRemaining: quota.windowRemaining,
            windowLimit: quota.windowLimit
          }
        })
      );
    } catch (err) {
      const formatted = formatGeminiError(err);
      return res.status(formatted.status).json({
        error: formatted.message,
        quota: {
          remainingDaily: quota.remainingDaily,
          dailyLimit: quota.dailyLimit,
          windowRemaining: quota.windowRemaining,
          windowLimit: quota.windowLimit
        }
      });
    }
  });

  // Unknown API routes return clean JSON 404 (never fall through to HTML)
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  // Frontend Vite Dev Middleware OR Static Production Bundle
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Agrovya secure full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Agrovya server:', err);
  process.exit(1);
});
