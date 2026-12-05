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
  getSavedUserStudyRole,
  saveUserStudyRole,
  upsertCropInStore,
  upsertCropPhotoInStore,
  upsertDiseaseInStore,
  upsertPestInStore,
  upsertTipInStore
} from './src/server/agrovyaStore.ts';
import { HORTICULTURE_CROPS } from './src/data/horticulture/index.ts';
import { LATEST_AGRO_ARTICLES } from './src/data/agroContent.ts';
import {
  buildPublicPreviewCatalog,
  toPublicArticlePreview,
  toPublicCropPreview,
  toPublicDiseasePreview,
  toPublicHorticulturePreview,
  toPublicPestPreview,
  toPublicTipPreview
} from './src/utils/accessControl.ts';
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
      reqPath.startsWith('/.env')
    ) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    if (reqPath.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
    }
    return next();
  });

  app.use('/api', attachPrincipal);

  // Health Check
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

  // Farmer <-> Student <-> Researcher focus preference (Strictly non-owner; cannot elevate to 'owner')
  app.put(
    '/api/profile/role',
    requirePermission('manage_own_profile'),
    (req: AuthenticatedRequest, res) => {
      const principal = req.principal!;
      if (principal.isOwner) {
        return res.json({ role: 'owner', isOwner: true });
      }
      const requestedRole = req.body?.role;
      if (requestedRole !== 'farmer' && requestedRole !== 'student' && requestedRole !== 'researcher') {
        return res.status(403).json({
          error: 'Forbidden: Accounts can only select Farmer, Student, or Researcher focus. Owner privileges cannot be self-assigned.'
        });
      }
      const saved = saveUserStudyRole(principal.uid!, requestedRole);
      return res.json({ role: saved, isOwner: false });
    }
  );

  // ============================================================================
  // AGRICULTURAL CATALOG ENDPOINTS (Public Preview vs Authenticated Full Access)
  // Unauthenticated guests receive identity/preview fields only.
  // Authenticated users receive full 23-section profiles, cultivation guides & galleries.
  // ============================================================================
  app.get('/api/catalog', (req: AuthenticatedRequest, res) => {
    const state = getCatalogState();
    const isAuthed = Boolean(req.principal?.authenticated);
    if (!isAuthed) {
      return res.json(
        sanitizePublicResponse(
          buildPublicPreviewCatalog({
            crops: state.crops,
            pests: state.pests,
            diseases: state.diseases,
            tips: state.tips,
            updatedAt: state.updatedAt
          })
        )
      );
    }

    return res.json(
      sanitizePublicResponse({
        crops: state.crops,
        pests: state.pests,
        diseases: state.diseases,
        tips: state.tips,
        cropPhotos: state.cropPhotos,
        updatedAt: state.updatedAt,
        accessTier: 'full'
      })
    );
  });

  app.get('/api/crops', (req: AuthenticatedRequest, res) => {
    const state = getCatalogState();
    const isAuthed = Boolean(req.principal?.authenticated);
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
    const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';

    let items = isAuthed ? state.crops : state.crops.map(toPublicCropPreview);
    if (category && category !== 'All') {
      items = items.filter(c => (c.cropCategory || c.category) === category);
    }
    if (q) {
      items = items.filter(
        c =>
          c.commonName.toLowerCase().includes(q) ||
          c.scientificName.toLowerCase().includes(q) ||
          c.family.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q) ||
          (c.cropCategory || '').toLowerCase().includes(q)
      );
    }
    return res.json(
      sanitizePublicResponse({
        crops: items,
        count: items.length,
        accessTier: isAuthed ? 'full' : 'public'
      })
    );
  });

  app.get('/api/crops/:cropId/full', requirePermission('read_full_knowledge'), (req, res) => {
    const cropId = String(req.params.cropId);
    if (!isValidEntityId(cropId)) {
      return res.status(400).json({ error: 'Invalid cropId.' });
    }
    const state = getCatalogState();
    const crop = state.crops.find(c => c.id === cropId);
    if (!crop) {
      return res.status(404).json({ error: 'Crop record not found.' });
    }
    return res.json(
      sanitizePublicResponse({
        crop,
        photos: state.cropPhotos[cropId] || [],
        accessTier: 'full'
      })
    );
  });

  app.get('/api/horticulture', (req: AuthenticatedRequest, res) => {
    const isAuthed = Boolean(req.principal?.authenticated);
    const profiles = isAuthed
      ? HORTICULTURE_CROPS
      : HORTICULTURE_CROPS.map(toPublicHorticulturePreview);
    return res.json(
      sanitizePublicResponse({
        profiles,
        count: profiles.length,
        accessTier: isAuthed ? 'full' : 'public'
      })
    );
  });

  app.get(
    '/api/horticulture/:profileId/full',
    requirePermission('read_full_knowledge'),
    (req, res) => {
      const profileId = String(req.params.profileId);
      if (!isValidEntityId(profileId)) {
        return res.status(400).json({ error: 'Invalid horticulture profile ID.' });
      }
      const profile = HORTICULTURE_CROPS.find(p => p.id === profileId);
      if (!profile) {
        return res.status(404).json({ error: 'Horticulture profile not found.' });
      }
      return res.json(
        sanitizePublicResponse({
          profile,
          accessTier: 'full'
        })
      );
    }
  );

  app.get('/api/pests', (req: AuthenticatedRequest, res) => {
    const state = getCatalogState();
    const isAuthed = Boolean(req.principal?.authenticated);
    const pests = isAuthed ? state.pests : state.pests.map(toPublicPestPreview);
    return res.json(
      sanitizePublicResponse({
        pests,
        accessTier: isAuthed ? 'full' : 'public'
      })
    );
  });

  app.get('/api/pests/:pestId/full', requirePermission('read_full_knowledge'), (req, res) => {
    const pestId = String(req.params.pestId);
    if (!isValidEntityId(pestId)) {
      return res.status(400).json({ error: 'Invalid pestId.' });
    }
    const state = getCatalogState();
    const pest = state.pests.find(p => p.id === pestId);
    if (!pest) {
      return res.status(404).json({ error: 'Pest record not found.' });
    }
    return res.json(sanitizePublicResponse({ pest, accessTier: 'full' }));
  });

  app.get('/api/diseases', (req: AuthenticatedRequest, res) => {
    const state = getCatalogState();
    const isAuthed = Boolean(req.principal?.authenticated);
    const diseases = isAuthed ? state.diseases : state.diseases.map(toPublicDiseasePreview);
    return res.json(
      sanitizePublicResponse({
        diseases,
        accessTier: isAuthed ? 'full' : 'public'
      })
    );
  });

  app.get(
    '/api/diseases/:diseaseId/full',
    requirePermission('read_full_knowledge'),
    (req, res) => {
      const diseaseId = String(req.params.diseaseId);
      if (!isValidEntityId(diseaseId)) {
        return res.status(400).json({ error: 'Invalid diseaseId.' });
      }
      const state = getCatalogState();
      const disease = state.diseases.find(d => d.id === diseaseId);
      if (!disease) {
        return res.status(404).json({ error: 'Disease record not found.' });
      }
      return res.json(sanitizePublicResponse({ disease, accessTier: 'full' }));
    }
  );

  app.get('/api/tips', (req: AuthenticatedRequest, res) => {
    const state = getCatalogState();
    const isAuthed = Boolean(req.principal?.authenticated);
    const tips = isAuthed ? state.tips : state.tips.map(toPublicTipPreview);
    return res.json(
      sanitizePublicResponse({
        tips,
        accessTier: isAuthed ? 'full' : 'public'
      })
    );
  });

  app.get('/api/tips/:tipId/full', requirePermission('read_full_knowledge'), (req, res) => {
    const tipId = String(req.params.tipId);
    if (!isValidEntityId(tipId)) {
      return res.status(400).json({ error: 'Invalid tipId.' });
    }
    const state = getCatalogState();
    const tip = state.tips.find(t => t.id === tipId);
    if (!tip) {
      return res.status(404).json({ error: 'Farming guide not found.' });
    }
    return res.json(sanitizePublicResponse({ tip, accessTier: 'full' }));
  });

  app.get('/api/articles', (req: AuthenticatedRequest, res) => {
    const isAuthed = Boolean(req.principal?.authenticated);
    const articles = isAuthed
      ? LATEST_AGRO_ARTICLES
      : LATEST_AGRO_ARTICLES.map(toPublicArticlePreview);
    return res.json(
      sanitizePublicResponse({
        articles,
        accessTier: isAuthed ? 'full' : 'public'
      })
    );
  });

  app.get(
    '/api/articles/:articleId/full',
    requirePermission('read_full_knowledge'),
    (req, res) => {
      const articleId = String(req.params.articleId);
      if (!isValidEntityId(articleId)) {
        return res.status(400).json({ error: 'Invalid articleId.' });
      }
      const article = LATEST_AGRO_ARTICLES.find(a => a.id === articleId);
      if (!article) {
        return res.status(404).json({ error: 'Article not found.' });
      }
      return res.json(sanitizePublicResponse({ article, accessTier: 'full' }));
    }
  );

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
  // AGROVYA AI ENDPOINTS (Server-side Gemini integration + DB grounding + quota)
  // Strictly read-only access to public catalog; never exposes API keys.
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

  app.post('/api/ai/chat', requirePermission('read_full_knowledge'), async (req: AuthenticatedRequest, res) => {
    const principal = req.principal!;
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

  app.post('/api/ai/crop-doctor', requirePermission('read_full_knowledge'), async (req: AuthenticatedRequest, res) => {
    const principal = req.principal!;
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
        mode: validated.data.mode,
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
    app.use('/assets', (_req, res) => {
      res.status(404).json({ error: 'Asset not found.' });
    });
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
