import test from 'node:test';
import assert from 'node:assert/strict';
import {
  appendMessagesToSession,
  createEmptyChatSession,
  deriveSessionTitle,
  removeChatSession,
  upsertChatSession
} from './aiChatHistory.ts';

test('createEmptyChatSession and deriveSessionTitle create readable session metadata', () => {
  const session = createEmptyChatSession('hi');
  assert.equal(session.language, 'hi');
  assert.equal(session.messages.length, 0);
  assert.equal(
    deriveSessionTitle('   How do I prevent yellow mosaic virus in soybean?   '),
    'How do I prevent yellow mosaic virus in soybean?'
  );
  const longTitle = deriveSessionTitle('A'.repeat(80));
  assert.ok(longTitle.length <= 52);
  assert.ok(longTitle.endsWith('...'));
});

test('appendMessagesToSession updates session title from first prompt and preserves follow-ups', () => {
  const initial = createEmptyChatSession('en');
  const step1 = appendMessagesToSession(initial, [
    { id: 'm1', role: 'user', content: 'Explain wheat irrigation schedule', createdAt: '2026-11-15T10:00:00Z' },
    { id: 'm2', role: 'assistant', content: 'CRI stage at 21 DAS is critical.', createdAt: '2026-11-15T10:00:02Z' }
  ]);
  assert.equal(step1.title, 'Explain wheat irrigation schedule');
  assert.equal(step1.messages.length, 2);

  const step2 = appendMessagesToSession(step1, [
    { id: 'm3', role: 'user', content: 'What about NPK dose?', createdAt: '2026-11-15T10:01:00Z' }
  ]);
  assert.equal(step2.title, 'Explain wheat irrigation schedule');
  assert.equal(step2.messages.length, 3);
});

test('upsertChatSession caps stored sessions cleanly and removeChatSession deletes target session', () => {
  let list = Array.from({ length: 28 }, (_, i) => {
    const s = createEmptyChatSession('en');
    return {
      ...s,
      id: `chat-${i}`,
      title: `Chat ${i}`,
      updatedAt: new Date(Date.UTC(2026, 10, 15, 0, i)).toISOString()
    };
  });

  let stored: typeof list = [];
  for (const s of list) {
    stored = upsertChatSession(stored, s);
  }
  assert.equal(stored.length, 25);

  const afterRemove = removeChatSession(stored, stored[0].id);
  assert.equal(afterRemove.length, 24);
});
