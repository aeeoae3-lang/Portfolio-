import crypto from 'node:crypto';

const FIREBASE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

export interface DecodedFirebaseToken {
  uid: string;
  email: string | null;
  emailVerified: boolean;
  name?: string;
  picture?: string;
  issuer: string;
  audience: string;
  expiresAt: number;
  issuedAt: number;
}

interface CertCacheEntry {
  certs: Record<string, string>;
  expiresAtMs: number;
}

let certCache: CertCacheEntry | null = null;

function decodeBase64Url(segment: string): Buffer {
  const padded = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padLen = (4 - (padded.length % 4)) % 4;
  return Buffer.from(padded + '='.repeat(padLen), 'base64');
}

function parseMaxAgeSeconds(cacheControl: string | null): number {
  if (!cacheControl) return 300;
  const match = cacheControl.match(/max-age=(\d+)/i);
  if (!match) return 300;
  const parsed = Number(match[1]);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 300;
}

async function getFirebasePublicCertificates(): Promise<Record<string, string>> {
  const now = Date.now();
  if (certCache && certCache.expiresAtMs > now + 5000) {
    return certCache.certs;
  }

  const res = await fetch(FIREBASE_CERTS_URL);
  if (!res.ok) {
    throw new Error(`Unable to fetch Firebase public certificates (${res.status}).`);
  }
  const certs = (await res.json()) as Record<string, string>;
  const maxAgeSec = parseMaxAgeSeconds(res.headers.get('cache-control'));
  certCache = {
    certs,
    expiresAtMs: now + maxAgeSec * 1000
  };
  return certs;
}

/**
 * Cryptographically verifies a Firebase Auth ID token (RS256 JWT) against X.509 certificates
 * and validates standard Firebase claims (issuer, audience, expiry, issuedAt, subject).
 */
export function verifyJwtWithCertificates(
  idToken: string,
  certs: Record<string, string>,
  projectId: string,
  nowSec: number = Math.floor(Date.now() / 1000)
): DecodedFirebaseToken {
  if (typeof idToken !== 'string' || !idToken.trim()) {
    throw new Error('Missing Firebase ID token.');
  }

  const parts = idToken.trim().split('.');
  if (parts.length !== 3) {
    throw new Error('Malformed Firebase ID token format.');
  }

  const [headerB64, payloadB64, signatureB64] = parts;
  let header: { alg?: string; kid?: string };
  let payload: Record<string, unknown>;
  try {
    header = JSON.parse(decodeBase64Url(headerB64).toString('utf8'));
    payload = JSON.parse(decodeBase64Url(payloadB64).toString('utf8'));
  } catch {
    throw new Error('Invalid Firebase ID token encoding.');
  }

  if (header.alg !== 'RS256') {
    throw new Error('Unsupported token signing algorithm.');
  }
  if (!header.kid || typeof header.kid !== 'string') {
    throw new Error('Missing key identifier (kid) in token header.');
  }

  const pemCert = certs[header.kid];
  if (!pemCert) {
    throw new Error('Token signing key (kid) is unknown or rotated.');
  }

  const signingInput = `${headerB64}.${payloadB64}`;
  const signature = decodeBase64Url(signatureB64);
  const verifier = crypto.createVerify('RSA-SHA256');
  verifier.update(signingInput);
  verifier.end();

  let signatureValid = false;
  try {
    signatureValid = verifier.verify(pemCert, signature);
  } catch {
    signatureValid = false;
  }

  if (!signatureValid) {
    throw new Error('Invalid Firebase ID token signature.');
  }

  const expectedIssuer = `https://securetoken.google.com/${projectId}`;
  const exp = Number(payload.exp);
  const iat = Number(payload.iat);
  const authTime = Number(payload.auth_time ?? iat);
  const aud = String(payload.aud || '');
  const iss = String(payload.iss || '');
  const sub = String(payload.sub || '');

  if (!Number.isFinite(exp) || exp <= nowSec - 60) {
    throw new Error('Firebase ID token has expired.');
  }
  if (!Number.isFinite(iat) || iat > nowSec + 300) {
    throw new Error('Firebase ID token issued-at timestamp is invalid.');
  }
  if (Number.isFinite(authTime) && authTime > nowSec + 300) {
    throw new Error('Firebase ID token auth_time timestamp is invalid.');
  }
  if (aud !== projectId) {
    throw new Error('Firebase ID token audience mismatch.');
  }
  if (iss !== expectedIssuer) {
    throw new Error('Firebase ID token issuer mismatch.');
  }
  if (!sub || sub.length > 128) {
    throw new Error('Firebase ID token subject (uid) is missing or invalid.');
  }

  const email = typeof payload.email === 'string' && payload.email.trim() ? payload.email.trim() : null;
  const emailVerified = payload.email_verified === true;

  return {
    uid: sub,
    email,
    emailVerified,
    name: typeof payload.name === 'string' ? payload.name : undefined,
    picture: typeof payload.picture === 'string' ? payload.picture : undefined,
    issuer: iss,
    audience: aud,
    expiresAt: exp,
    issuedAt: iat
  };
}

export async function verifyFirebaseIdToken(
  idToken: string,
  projectId: string
): Promise<DecodedFirebaseToken> {
  const certs = await getFirebasePublicCertificates();
  try {
    return verifyJwtWithCertificates(idToken, certs, projectId);
  } catch (err: any) {
    // If key rotation happened, force-refresh certificate cache once
    if (err?.message?.includes('unknown or rotated')) {
      certCache = null;
      const freshCerts = await getFirebasePublicCertificates();
      return verifyJwtWithCertificates(idToken, freshCerts, projectId);
    }
    throw err;
  }
}

export function extractBearerToken(authorizationHeader: string | undefined): string | null {
  if (!authorizationHeader || typeof authorizationHeader !== 'string') return null;
  const match = authorizationHeader.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() || null : null;
}
