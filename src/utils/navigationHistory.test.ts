import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createNavigationSnapshot,
  buildNavigationUrl,
  parseNavigationFromLocation,
  areNavigationSnapshotsEqual,
  getBackButtonLabel
} from './navigationHistory';

test('createNavigationSnapshot normalizes defaults and vegetable subcategories', () => {
  const pulses = createNavigationSnapshot({
    section: 'crops',
    category: 'Pulses',
    vegetableSubcategory: 'Leafy Vegetables',
    scrollY: 540
  });
  assert.equal(pulses.section, 'crops');
  assert.equal(pulses.category, 'Pulses');
  assert.equal(pulses.vegetableSubcategory, 'All');
  assert.equal(pulses.scrollY, 540);

  const veg = createNavigationSnapshot({
    section: 'crops',
    category: 'Vegetables',
    vegetableSubcategory: 'Root Vegetables'
  });
  assert.equal(veg.vegetableSubcategory, 'Root Vegetables');
});

test('buildNavigationUrl and parseNavigationFromLocation preserve category, crop, and unrelated params', () => {
  const snap = createNavigationSnapshot({
    section: 'crops',
    category: 'Pulses',
    cropId: 'crop-4',
    scrollY: 720
  });
  const url = buildNavigationUrl(snap, { pathname: '/', search: '?foo=bar' });
  assert.equal(url, '/?foo=bar&section=crops&category=Pulses&crop=crop-4');

  const reparsed = parseNavigationFromLocation('?foo=bar&section=crops&category=Pulses&crop=crop-4');
  assert.equal(reparsed.section, 'crops');
  assert.equal(reparsed.category, 'Pulses');
  assert.equal(reparsed.cropId, 'crop-4');

  const fromHistory = parseNavigationFromLocation('', snap);
  assert.equal(fromHistory.scrollY, 720);
  assert.equal(fromHistory.category, 'Pulses');
});

test('parseNavigationFromLocation defaults to crops section if category param exists without section', () => {
  const parsed = parseNavigationFromLocation('?category=Oilseeds');
  assert.equal(parsed.section, 'crops');
  assert.equal(parsed.category, 'Oilseeds');
});

test('areNavigationSnapshotsEqual compares navigation targets without scrollY noise', () => {
  const a = createNavigationSnapshot({ section: 'crops', category: 'Cereals', scrollY: 0 });
  const b = createNavigationSnapshot({ section: 'crops', category: 'Cereals', scrollY: 420 });
  const c = createNavigationSnapshot({ section: 'crops', category: 'Cereals', cropId: 'crop-1', scrollY: 420 });
  assert.equal(areNavigationSnapshotsEqual(a, b), true);
  assert.equal(areNavigationSnapshotsEqual(a, c), false);
});

test('getBackButtonLabel reflects exact previous crop category or section', () => {
  assert.equal(
    getBackButtonLabel({ section: 'crops', category: 'Pulses', showSavedOnly: false }),
    'Back to Pulses'
  );
  assert.equal(
    getBackButtonLabel({ section: 'crops', category: 'Fibre Crops', showSavedOnly: false }),
    'Back to Fibre Crops'
  );
  assert.equal(
    getBackButtonLabel({ section: 'crops', category: 'All', showSavedOnly: false }),
    'Back to Crop Library'
  );
  assert.equal(
    getBackButtonLabel({ section: 'crops', category: 'All', showSavedOnly: true }),
    'Back to Saved Crops'
  );
  assert.equal(
    getBackButtonLabel({ section: 'home', category: 'All', showSavedOnly: false }),
    'Back to Home'
  );
  assert.equal(
    getBackButtonLabel({ section: 'farmer', category: 'All', showSavedOnly: false }),
    'Back to Farmer Corner'
  );
  assert.equal(
    getBackButtonLabel({ section: 'student', category: 'All', showSavedOnly: false }),
    'Back to Student Corner'
  );
  const weatherParsed = parseNavigationFromLocation('?section=weather');
  assert.equal(weatherParsed.section, 'weather');

  assert.equal(
    parseNavigationFromLocation('?section=ai-assistant').section,
    'ai-assistant'
  );
  assert.equal(
    parseNavigationFromLocation('?section=crop-doctor').section,
    'crop-doctor'
  );
  assert.equal(
    getBackButtonLabel({ section: 'ai-assistant', category: 'All', showSavedOnly: false }),
    'Back to Agrovya AI Assistant'
  );
  assert.equal(
    getBackButtonLabel({ section: 'crop-doctor', category: 'All', showSavedOnly: false }),
    'Back to AI Crop Doctor'
  );
  assert.equal(
    parseNavigationFromLocation('?section=calculators').section,
    'calculators'
  );
  assert.equal(
    getBackButtonLabel({ section: 'calculators', category: 'All', showSavedOnly: false }),
    'Back to Farmer Calculator Hub'
  );
});

test('navigationHistory roundtrips hcrop inside Crop Library Fruits & Vegetables without altering non-hcrop URLs', () => {
  const hSnap = createNavigationSnapshot({
    section: 'crops',
    category: 'Vegetables',
    vegetableSubcategory: 'Cole crops',
    horticultureCropId: 'broccoli'
  });
  const url = buildNavigationUrl(hSnap, { pathname: '/', search: '' });
  assert.equal(url, '/?section=crops&category=Vegetables&subcategory=Cole+crops&hcrop=broccoli');

  const parsed = parseNavigationFromLocation('?hcrop=tomato&category=Vegetables');
  assert.equal(parsed.section, 'crops');
  assert.equal(parsed.category, 'Vegetables');
  assert.equal(parsed.horticultureCropId, 'tomato');
});

test('navigationHistory supports farmer-dashboard, student-dashboard, researcher-dashboard, and sub-tab persistence', () => {
  for (const dash of ['farmer-dashboard', 'student-dashboard', 'researcher-dashboard'] as const) {
    const snap = createNavigationSnapshot({ section: dash });
    const url = buildNavigationUrl(snap, { pathname: '/', search: '' });
    assert.equal(url, `/?section=${dash}`);
    const parsed = parseNavigationFromLocation(url.split('?')[1] || '');
    assert.equal(parsed.section, dash);
    assert.equal(parsed.tab, null);
  }

  const quizSnap = createNavigationSnapshot({ section: 'student-research', tab: 'quiz' });
  const quizUrl = buildNavigationUrl(quizSnap, { pathname: '/', search: '' });
  assert.equal(quizUrl, '/?section=student-research&tab=quiz');
  const parsedQuiz = parseNavigationFromLocation('?section=student-research&tab=quiz');
  assert.equal(parsedQuiz.section, 'student-research');
  assert.equal(parsedQuiz.tab, 'quiz');
});

