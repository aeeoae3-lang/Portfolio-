import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  buildUserProfilePayload,
  isCropBookmarked,
  MAX_BOOKMARKED_CROPS,
  resolveSafeUserRole,
  sanitizeValidIdList,
  toggleCropBookmark
} from './userProfile';

test('resolveSafeUserRole blocks self-assigned owner escalation for non-owners', () => {
  assert.equal(resolveSafeUserRole('owner', false), 'farmer');
  assert.equal(resolveSafeUserRole('student', false), 'student');
  assert.equal(resolveSafeUserRole('farmer', false), 'farmer');
  assert.equal(resolveSafeUserRole('farmer', true), 'owner');
});

test('toggleCropBookmark toggles, deduplicates, and enforces valid crop IDs and max limit', () => {
  const step1 = toggleCropBookmark([], 'crop-wheat');
  assert.deepEqual(step1, ['crop-wheat']);
  assert.equal(isCropBookmarked(step1, 'crop-wheat'), true);

  const step2 = toggleCropBookmark(step1, 'crop-tulsi');
  assert.deepEqual(step2, ['crop-tulsi', 'crop-wheat']);

  const step3 = toggleCropBookmark(step2, 'crop-wheat');
  assert.deepEqual(step3, ['crop-tulsi']);
  assert.equal(isCropBookmarked(step3, 'crop-wheat'), false);

  // Rejects invalid path-poisoning IDs
  const step4 = toggleCropBookmark(step3, '../evil/id');
  assert.deepEqual(step4, ['crop-tulsi']);

  // Enforces max cap
  const full = Array.from({ length: MAX_BOOKMARKED_CROPS + 20 }, (_, i) => `crop-${i}`);
  assert.equal(sanitizeValidIdList(full).length, MAX_BOOKMARKED_CROPS);
});

test('buildUserProfilePayload enforces blueprint field limits and preserves createdAt & bookmarks', () => {
  const existing = {
    userId: 'uid-123',
    email: 'student@agri.edu',
    role: 'student' as const,
    bookmarkedCrops: ['crop-wheat', 'crop-rice'],
    createdAt: '2026-10-01T00:00:00.000Z'
  };

  const payload = buildUserProfilePayload(
    {
      uid: 'uid-123',
      email: 'student@agri.edu',
      displayName: 'A'.repeat(200),
      photoURL: 'https://example.com/' + 'x'.repeat(600),
      emailVerified: true
    },
    existing,
    false,
    'owner' as any,
    '2026-11-13T21:30:00.000Z'
  );

  assert.equal(payload.userId, 'uid-123');
  assert.equal(payload.role, 'farmer'); // attempted 'owner' blocked cleanly for non-owner
  assert.equal(payload.displayName?.length, 100);
  assert.equal(payload.photoURL?.length, 500);
  assert.deepEqual(payload.bookmarkedCrops, ['crop-wheat', 'crop-rice']);
  assert.equal(payload.createdAt, '2026-10-01T00:00:00.000Z');
  assert.equal(payload.updatedAt, '2026-11-13T21:30:00.000Z');
});
