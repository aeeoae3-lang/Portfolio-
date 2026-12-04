import test from 'node:test';
import assert from 'node:assert/strict';
import { buildHomepageGreeting } from './homepageGreeting.ts';

test('buildHomepageGreeting emits exact morning, afternoon, and evening greetings with emojis', () => {
  assert.equal(buildHomepageGreeting(7, null, 'en').greetingLine, 'Good Morning 🌅');
  assert.equal(buildHomepageGreeting(11, '', 'en').greetingLine, 'Good Morning 🌅');
  assert.equal(buildHomepageGreeting(12, undefined, 'en').greetingLine, 'Good Afternoon ☀️');
  assert.equal(buildHomepageGreeting(16, null, 'en').greetingLine, 'Good Afternoon ☀️');
  assert.equal(buildHomepageGreeting(17, null, 'en').greetingLine, 'Good Evening 🌇');
  assert.equal(buildHomepageGreeting(22, null, 'en').greetingLine, 'Good Evening 🌇');
});

test('buildHomepageGreeting personalizes greeting with user name when provided and ignores generic guest labels', () => {
  const personalized = buildHomepageGreeting(9, 'Atharva Kalkotwar', 'en');
  assert.equal(personalized.greetingLine, 'Good Morning, Atharva Kalkotwar 🌅');
  assert.equal(personalized.baseGreeting, 'Good Morning');
  assert.equal(personalized.userName, 'Atharva Kalkotwar');
  assert.equal(personalized.emoji, '🌅');
  assert.equal(personalized.welcomeLine, 'Welcome to AgroVya');
  assert.equal(personalized.taglineLine, 'Grow Knowledge. Grow Agriculture.');

  const guestIgnored = buildHomepageGreeting(14, 'Guest', 'en');
  assert.equal(guestIgnored.greetingLine, 'Good Afternoon ☀️');
  assert.equal(guestIgnored.userName, '');
});

test('buildHomepageGreeting truncates excessively long names gracefully to first name', () => {
  const longName = buildHomepageGreeting(19, 'Atharva Rajeshwarrao Deshmukh Patil Kulkarni', 'en');
  assert.equal(longName.greetingLine, 'Good Evening, Atharva 🌇');
});
