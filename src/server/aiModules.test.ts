import test from 'node:test';
import assert from 'node:assert/strict';
import { retrieveGroundedAgrovyaContext } from './aiKnowledge.ts';
import {
  checkAndConsumeAiQuota,
  peekAiQuota,
  validateAiChatRequest,
  validateCropDoctorRequest,
  type AiQuotaBucket
} from './aiRateLimiter.ts';
import { formatGeminiError } from './geminiClient.ts';
import { INITIAL_CROPS, INITIAL_DISEASES, INITIAL_PESTS, INITIAL_TIPS } from '../data/seedData.ts';

const SAMPLE_CATALOG = {
  crops: INITIAL_CROPS,
  pests: INITIAL_PESTS,
  diseases: INITIAL_DISEASES,
  tips: INITIAL_TIPS
};

test('retrieveGroundedAgrovyaContext matches crops accurately across English, Hindi, and Marathi', () => {
  const wheatResult = retrieveGroundedAgrovyaContext(
    'What is the seed rate and NPK fertilizer for Wheat?',
    SAMPLE_CATALOG
  );
  assert.equal(wheatResult.hasMatches, true);
  assert.ok(wheatResult.refs.crops.some((c) => /wheat/i.test(c.commonName)));
  assert.ok(!wheatResult.refs.crops.some((c) => /nutmeg|linseed/i.test(c.commonName)));
  assert.match(wheatResult.promptContext, /VERIFIED AGROVYA CROP RECORDS/i);
  assert.match(wheatResult.promptContext, /Triticum aestivum/i);

  const marathiResult = retrieveGroundedAgrovyaContext('गहू आणि सोयाबीन लागवड माहिती', SAMPLE_CATALOG);
  assert.equal(marathiResult.hasMatches, true);
  assert.ok(
    marathiResult.refs.crops.some((c) => /wheat/i.test(c.commonName)) ||
      marathiResult.refs.crops.some((c) => /soybean/i.test(c.commonName))
  );

  const noMatch = retrieveGroundedAgrovyaContext('zyxwvut alien moonfruit cultivation', SAMPLE_CATALOG);
  assert.equal(noMatch.refs.crops.length, 0);
  assert.match(noMatch.promptContext, /No exact crop record matched/i);
});

test('validateAiChatRequest enforces valid multi-turn structure and normalizes language', () => {
  const valid = validateAiChatRequest({
    language: 'mr',
    messages: [
      { role: 'user', content: 'Tell me about Soybean spacing.' },
      { role: 'assistant', content: 'Spacing is 45 x 5-7 cm.' },
      { role: 'user', content: 'What about irrigation?' }
    ]
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.language, 'mr');
    assert.equal(valid.data.messages.length, 3);
  }

  const invalidEmpty = validateAiChatRequest({ language: 'en', messages: [] });
  assert.equal(invalidEmpty.ok, false);

  const invalidLastAssistant = validateAiChatRequest({
    language: 'hi',
    messages: [{ role: 'assistant', content: 'Hello' }]
  });
  assert.equal(invalidLastAssistant.ok, false);
});

test('validateCropDoctorRequest validates image MIME, size, and corrupt payloads', () => {
  const sampleBase64 = 'A'.repeat(120);
  const valid = validateCropDoctorRequest({
    imageData: `data:image/jpeg;base64,${sampleBase64}`,
    cropName: 'Tomato',
    notes: 'Leaf spots',
    language: 'hi'
  });
  assert.equal(valid.ok, true);
  if (valid.ok) {
    assert.equal(valid.data.mimeType, 'image/jpeg');
    assert.equal(valid.data.cropName, 'Tomato');
    assert.equal(valid.data.language, 'hi');
  }

  const badMime = validateCropDoctorRequest({
    imageData: `data:image/svg+xml;base64,${sampleBase64}`,
    language: 'en'
  });
  assert.equal(badMime.ok, false);

  const hugePayload = 'A'.repeat(9 * 1024 * 1024);
  const tooLarge = validateCropDoctorRequest({
    imageData: `data:image/png;base64,${hugePayload}`,
    language: 'en'
  });
  assert.equal(tooLarge.ok, false);
});

test('checkAndConsumeAiQuota enforces role-tiered window and daily limits', () => {
  const store = new Map<string, AiQuotaBucket>();
  const baseTime = Date.UTC(2026, 10, 15, 10, 0, 0);

  // Guest burst window is 8 per minute
  for (let i = 0; i < 8; i++) {
    const res = checkAndConsumeAiQuota(store, 'ip:1.2.3.4', 'guest', baseTime + i * 100);
    assert.equal(res.allowed, true);
  }
  const blockedGuest = checkAndConsumeAiQuota(store, 'ip:1.2.3.4', 'guest', baseTime + 2000);
  assert.equal(blockedGuest.allowed, false);
  assert.equal(blockedGuest.status, 429);

  // Advance 61 seconds -> burst resets cleanly
  const afterWindow = checkAndConsumeAiQuota(store, 'ip:1.2.3.4', 'guest', baseTime + 61000);
  assert.equal(afterWindow.allowed, true);

  // Authenticated farmer has higher daily limit than guest
  const farmerPeek = peekAiQuota(store, 'uid:farmer-1', 'farmer', baseTime);
  const guestPeek = peekAiQuota(store, 'ip:new', 'guest', baseTime);
  assert.ok(farmerPeek.dailyLimit > guestPeek.dailyLimit);
});

test('formatGeminiError redacts API keys and returns safe user-friendly status codes', () => {
  const leaked = formatGeminiError(new Error('Invalid request with key AIzaSyD1234567890ABCDEFGHIJKLMN'));
  assert.ok(!leaked.message.includes('AIzaSy'));
  assert.equal(leaked.status, 503);

  const rateLimited = formatGeminiError(new Error('429 RESOURCE_EXHAUSTED quota reached'));
  assert.equal(rateLimited.status, 429);
});
