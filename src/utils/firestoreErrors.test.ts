import test from 'node:test';
import assert from 'node:assert/strict';
import { isFirestoreQuotaError } from './firestoreErrors';

test('isFirestoreQuotaError detects resource-exhausted code and quota messages', () => {
  assert.equal(isFirestoreQuotaError({ code: 'resource-exhausted', message: 'Quota' }), true);
  assert.equal(
    isFirestoreQuotaError(
      new Error(
        "Quota limit exceeded. Retry after quota limits are reset or enable billing for this project to avoid quota checks. Cause - Quota exceeded for quota metric 'Free daily read units per project (free tier database)'"
      )
    ),
    true
  );
  assert.equal(
    isFirestoreQuotaError(new Error('Quota exceeded for Free daily read units')),
    true
  );
  assert.equal(
    isFirestoreQuotaError('Free daily read units per project reached'),
    true
  );
});

test('isFirestoreQuotaError does NOT match permission-denied or generic errors', () => {
  assert.equal(
    isFirestoreQuotaError({ code: 'permission-denied', message: 'Missing or insufficient permissions.' }),
    false
  );
  assert.equal(
    isFirestoreQuotaError(new Error('Missing or insufficient permissions.')),
    false
  );
  assert.equal(
    isFirestoreQuotaError(new Error('Failed to get document because the client is offline.')),
    false
  );
  assert.equal(isFirestoreQuotaError(null), false);
});
