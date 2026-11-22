import test from 'node:test';
import assert from 'node:assert/strict';
import { getTranslations, normalizeLanguage, SUPPORTED_LANGUAGES } from './i18n';

test('normalizeLanguage validates supported codes and defaults to English', () => {
  assert.equal(normalizeLanguage('en'), 'en');
  assert.equal(normalizeLanguage('hi'), 'hi');
  assert.equal(normalizeLanguage('mr'), 'mr');
  assert.equal(normalizeLanguage('fr'), 'en');
  assert.equal(normalizeLanguage(null), 'en');
});

test('SUPPORTED_LANGUAGES lists English, Hindi, and Marathi with native labels', () => {
  assert.deepEqual(
    SUPPORTED_LANGUAGES.map(l => l.nativeLabel),
    ['English', 'हिंदी', 'मराठी']
  );
});

test('getTranslations returns complete copy for English, Hindi, and Marathi', () => {
  const en = getTranslations('en');
  const hi = getTranslations('hi');
  const mr = getTranslations('mr');

  assert.equal(en.hero.headline, 'Grow Knowledge. Grow Agriculture.');
  assert.equal(en.explore.heading, 'Explore Agrovya Ecosystem');
  assert.equal(en.discover.heading, 'Discover Top Crops');
  assert.equal(en.footer.tagline, 'Where Agriculture Meets Innovation.');

  assert.ok(hi.hero.headline.length > 0 && hi.hero.headline !== en.hero.headline);
  assert.ok(mr.hero.headline.length > 0 && mr.hero.headline !== en.hero.headline);
  assert.ok(hi.nav.cropLibrary.length > 0);
  assert.ok(mr.nav.cropLibrary.length > 0);
});
