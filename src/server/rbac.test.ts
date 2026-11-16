import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { verifyJwtWithCertificates } from './firebaseTokenVerifier';
import {
  authorizeAction,
  resolveServerPrincipal,
  sanitizePublicResponse,
  sanitizeSpreadsheetIdInput,
  validateCropPayload,
  validateCropPhotoPayload,
  validateDiseasePayload,
  validatePestPayload,
  validateTipPayload
} from './rbac';

const PROJECT_ID = 'gen-lang-client-0050314201';

// Generate deterministic test RSA keypair + self-signed X.509 certificate via Node crypto
const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048
});
const TEST_KID = 'test-key-1';
const PUBLIC_PEM = publicKey.export({ type: 'spki', format: 'pem' }).toString();

function b64Url(input: Buffer | string): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function signTestJwt(
  payloadOverrides: Record<string, unknown>,
  options: { kid?: string; alg?: string; privateKeyOverride?: crypto.KeyObject } = {}
): string {
  const now = Math.floor(Date.now() / 1000);
  const header = {
    alg: options.alg ?? 'RS256',
    kid: options.kid ?? TEST_KID,
    typ: 'JWT'
  };
  const payload = {
    iss: `https://securetoken.google.com/${PROJECT_ID}`,
    aud: PROJECT_ID,
    sub: 'uid-user-123',
    uid: 'uid-user-123',
    email: 'farmer@example.com',
    email_verified: true,
    iat: now - 10,
    auth_time: now - 10,
    exp: now + 3600,
    ...payloadOverrides
  };
  const signingInput = `${b64Url(JSON.stringify(header))}.${b64Url(JSON.stringify(payload))}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const sig = signer.sign(options.privateKeyOverride ?? privateKey);
  return `${signingInput}.${b64Url(sig)}`;
}

test('RBAC: Verified personal and business owners receive full database and Google Sheets permissions', () => {
  for (const ownerEmail of ['kalkotwaratharva77@gmail.com', 'AgroVya.Contact@GMAIL.COM']) {
    const token = signTestJwt({ sub: 'owner-uid', email: ownerEmail, email_verified: true });
    const decoded = verifyJwtWithCertificates(token, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID);
    const principal = resolveServerPrincipal(decoded);

    assert.equal(principal.role, 'owner');
    assert.equal(principal.isOwner, true);
    assert.equal(authorizeAction(principal, 'read_catalog').allowed, true);
    assert.equal(authorizeAction(principal, 'write_crops').allowed, true);
    assert.equal(authorizeAction(principal, 'manage_crop_gallery').allowed, true);
    assert.equal(authorizeAction(principal, 'write_pests').allowed, true);
    assert.equal(authorizeAction(principal, 'write_diseases').allowed, true);
    assert.equal(authorizeAction(principal, 'write_tips').allowed, true);
    assert.equal(authorizeAction(principal, 'access_google_sheets').allowed, true);
  }
});

test('RBAC: Email-spoofed owner with email_verified=false is strictly blocked from owner privileges', () => {
  const token = signTestJwt({
    sub: 'spoof-uid',
    email: 'kalkotwaratharva77@gmail.com',
    email_verified: false
  });
  const decoded = verifyJwtWithCertificates(token, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID);
  const principal = resolveServerPrincipal(decoded, 'owner' as any);

  assert.equal(principal.isOwner, false);
  assert.notEqual(principal.role, 'owner');
  assert.equal(authorizeAction(principal, 'write_crops').allowed, false);
  assert.equal(authorizeAction(principal, 'access_google_sheets').allowed, false);
});

test('RBAC: Farmers can view & search crops and manage own profile, but receive 403 on DB mutations & Google Sheets', () => {
  const token = signTestJwt({
    sub: 'farmer-uid-42',
    email: 'ramesh.farmer@gmail.com',
    email_verified: true
  });
  const decoded = verifyJwtWithCertificates(token, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID);
  // Even if someone passes 'owner' as requested profile role, backend forces 'farmer'
  const principal = resolveServerPrincipal(decoded, 'owner' as any);

  assert.equal(principal.role, 'farmer');
  assert.equal(principal.isOwner, false);
  assert.equal(principal.permissions.canReadCatalog, true);
  assert.equal(principal.permissions.canAccessFarmingResources, true);
  assert.equal(principal.permissions.canManageOwnProfile, true);

  assert.equal(authorizeAction(principal, 'read_catalog').allowed, true);
  assert.equal(authorizeAction(principal, 'search_catalog').allowed, true);
  assert.equal(authorizeAction(principal, 'manage_own_profile').allowed, true);

  for (const restrictedAction of [
    'write_crops',
    'manage_crop_gallery',
    'write_pests',
    'write_diseases',
    'write_tips',
    'access_google_sheets'
  ] as const) {
    const decision = authorizeAction(principal, restrictedAction);
    assert.equal(decision.allowed, false);
    if (!decision.allowed) {
      assert.equal(decision.status, 403);
    }
  }
});

test('RBAC: Agriculture Students can view & search educational resources, but receive 403 on DB writes & Google Sheets', () => {
  const token = signTestJwt({
    sub: 'student-uid-99',
    email: 'agronomy.student@university.edu',
    email_verified: true
  });
  const decoded = verifyJwtWithCertificates(token, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID);
  const principal = resolveServerPrincipal(decoded, 'student');

  assert.equal(principal.role, 'student');
  assert.equal(principal.isOwner, false);
  assert.equal(principal.permissions.canAccessEducationalResources, true);
  assert.equal(authorizeAction(principal, 'read_catalog').allowed, true);
  assert.equal(authorizeAction(principal, 'manage_own_profile').allowed, true);

  const writeCheck = authorizeAction(principal, 'write_crops');
  assert.equal(writeCheck.allowed, false);
  if (!writeCheck.allowed) assert.equal(writeCheck.status, 403);

  const sheetsCheck = authorizeAction(principal, 'access_google_sheets');
  assert.equal(sheetsCheck.allowed, false);
  if (!sheetsCheck.allowed) assert.equal(sheetsCheck.status, 403);
});

test('RBAC: Unauthenticated guests can read catalog but receive 401 on mutations and Google Sheets', () => {
  const principal = resolveServerPrincipal(null);
  assert.equal(principal.role, 'guest');
  assert.equal(authorizeAction(principal, 'read_catalog').allowed, true);

  const writeDecision = authorizeAction(principal, 'write_crops');
  assert.equal(writeDecision.allowed, false);
  if (!writeDecision.allowed) assert.equal(writeDecision.status, 401);

  const sheetDecision = authorizeAction(principal, 'access_google_sheets');
  assert.equal(sheetDecision.allowed, false);
  if (!sheetDecision.allowed) assert.equal(sheetDecision.status, 401);
});

test('Token Verifier: Rejects forged signatures, expired tokens, wrong audience, and wrong issuer', () => {
  const attackerKeys = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const forged = signTestJwt(
    { email: 'kalkotwaratharva77@gmail.com', email_verified: true },
    { privateKeyOverride: attackerKeys.privateKey }
  );
  assert.throws(() => verifyJwtWithCertificates(forged, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID));

  const expired = signTestJwt({ exp: Math.floor(Date.now() / 1000) - 500 });
  assert.throws(() => verifyJwtWithCertificates(expired, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID));

  const wrongAud = signTestJwt({ aud: 'evil-other-project' });
  assert.throws(() => verifyJwtWithCertificates(wrongAud, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID));

  const wrongIss = signTestJwt({ iss: 'https://evil.example.com' });
  assert.throws(() => verifyJwtWithCertificates(wrongIss, { [TEST_KID]: PUBLIC_PEM }, PROJECT_ID));
});

test('Spreadsheet ID Sanitizer & Response Redaction: Blocks traversal/SSRF and strips private fields', () => {
  assert.equal(
    sanitizeSpreadsheetIdInput('https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms/edit#gid=0'),
    '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms'
  );
  assert.equal(sanitizeSpreadsheetIdInput('../../etc/passwd'), null);
  assert.equal(sanitizeSpreadsheetIdInput('https://evil.com/spreadsheets/d/123456789012'), null);
  assert.equal(sanitizeSpreadsheetIdInput('short'), null);

  const redacted = sanitizePublicResponse({
    crops: [],
    spreadsheetId: 'SECRET_SHEET_ID_123456789',
    spreadsheetUrl: 'https://docs.google.com/spreadsheets/d/SECRET_SHEET_ID_123456789/edit',
    privateKey: '-----BEGIN PRIVATE KEY-----',
    accessToken: 'ya29.secret'
  } as Record<string, unknown>);

  assert.equal('spreadsheetId' in redacted, false);
  assert.equal('spreadsheetUrl' in redacted, false);
  assert.equal('privateKey' in redacted, false);
  assert.equal('accessToken' in redacted, false);
  assert.ok(Array.isArray(redacted.crops));
});

test('Payload Validators: Validate required fields and reject malformed IDs', () => {
  const badCrop = validateCropPayload({ id: '../bad', commonName: 'Wheat' });
  assert.equal(badCrop.ok, false);

  const goodCrop = validateCropPayload({ id: 'crop-test-1', commonName: 'Soybean', cropCategory: 'Oilseeds' });
  assert.equal(goodCrop.ok, true);

  const badPhoto = validateCropPhotoPayload({ imageUrl: '', caption: '' }, 'crop-test-1');
  assert.equal(badPhoto.ok, false);

  const goodPest = validatePestPayload({ id: 'pest-1', name: 'Aphid', severity: 'High' });
  assert.equal(goodPest.ok, true);

  const goodDisease = validateDiseasePayload({ id: 'dis-1', name: 'Rust', pathogenType: 'Fungal' });
  assert.equal(goodDisease.ok, true);

  const goodTip = validateTipPayload({ id: 'tip-1', title: 'Drip Scheduling', category: 'Irrigation' });
  assert.equal(goodTip.ok, true);
});
