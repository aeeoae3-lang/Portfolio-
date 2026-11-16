import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CROPS } from '../data/seedData.ts';
import {
  extractSpacingFromCrop,
  extractSowingTimeFromCrop,
  filterAndSortStudentCrops,
  getStudentBotanicalFamilies,
  resolveStudentCropRow
} from './studentAgronomy.ts';

test('getStudentBotanicalFamilies returns actual canonical DB families including all key families', () => {
  const families = getStudentBotanicalFamilies(INITIAL_CROPS);
  const names = new Set(families.map(f => f.family));

  for (const requiredFamily of [
    'Fabaceae',
    'Solanaceae',
    'Poaceae',
    'Malvaceae',
    'Asteraceae',
    'Brassicaceae',
    'Cucurbitaceae',
    'Amaranthaceae',
    'Apiaceae',
    'Euphorbiaceae',
    'Convolvulaceae',
    'Lamiaceae',
    'Musaceae',
    'Rutaceae'
  ]) {
    assert.ok(names.has(requiredFamily), `Missing canonical family ${requiredFamily}`);
  }

  // Counts sum up to total crops
  const totalCounted = families.reduce((acc, item) => acc + item.count, 0);
  assert.equal(totalCounted, INITIAL_CROPS.length);
});

test('filterAndSortStudentCrops filters strictly by Botanical Family and sorts alphabetically by Crop Name', () => {
  const allRows = filterAndSortStudentCrops(INITIAL_CROPS, 'All Families', '');
  assert.equal(allRows.length, INITIAL_CROPS.length);
  assert.equal(allRows[0].srNo, 1);
  assert.equal(allRows[allRows.length - 1].srNo, INITIAL_CROPS.length);

  // Verify A-Z alphabetical order
  for (let i = 1; i < allRows.length; i++) {
    const prev = allRows[i - 1].cropName;
    const curr = allRows[i].cropName;
    assert.ok(
      prev.localeCompare(curr, 'en', { sensitivity: 'base' }) <= 0,
      `Expected alphabetical order: ${prev} before ${curr}`
    );
  }

  // Filter Fabaceae
  const fabaceae = filterAndSortStudentCrops(INITIAL_CROPS, 'Fabaceae', '');
  assert.ok(fabaceae.length >= 9);
  assert.ok(fabaceae.every(r => r.botanicalFamily === 'Fabaceae'));
  assert.ok(fabaceae.some(r => r.cropName.includes('Soybean')));
  assert.ok(fabaceae.some(r => r.cropName.includes('Chickpea')));
  assert.ok(!fabaceae.some(r => r.cropName === 'Wheat'));

  // Filter Solanaceae
  const solanaceae = filterAndSortStudentCrops(INITIAL_CROPS, 'Solanaceae', '');
  assert.ok(solanaceae.every(r => r.botanicalFamily === 'Solanaceae'));
  assert.ok(solanaceae.some(r => r.cropName === 'Tomato'));

  // Clear filter restores all crops
  const cleared = filterAndSortStudentCrops(INITIAL_CROPS, 'All Families', '');
  assert.equal(cleared.length, INITIAL_CROPS.length);
});

test('filterAndSortStudentCrops supports combined Botanical Family filter + Common/Botanical Name search', () => {
  // Search by botanical name within Solanaceae
  const brinjalBySci = filterAndSortStudentCrops(INITIAL_CROPS, 'Solanaceae', 'Solanum melongena');
  assert.equal(brinjalBySci.length, 1);
  assert.equal(brinjalBySci[0].id, 'crop-brinjal');
  assert.equal(brinjalBySci[0].crop.id, 'crop-brinjal');

  // Search by common name across All Families
  const wheatSearch = filterAndSortStudentCrops(INITIAL_CROPS, 'All Families', 'Wheat');
  assert.equal(wheatSearch.length, 1);
  assert.equal(wheatSearch[0].id, 'crop-1');

  // Search for Poaceae crop while Fabaceae is selected yields empty
  const mismatch = filterAndSortStudentCrops(INITIAL_CROPS, 'Fabaceae', 'Triticum');
  assert.equal(mismatch.length, 0);
});

test('every seed crop resolves complete non-empty 13-column agronomic fields', () => {
  const rows = filterAndSortStudentCrops(INITIAL_CROPS, 'All Families', '');
  for (const row of rows) {
    assert.ok(row.srNo >= 1, `Invalid srNo on ${row.id}`);
    assert.ok(row.cropName.length > 0, `Empty cropName on ${row.id}`);
    assert.ok(row.botanicalName.length > 1, `Empty botanicalName on ${row.id}`);
    assert.ok(row.botanicalFamily.length > 0 && row.botanicalFamily !== 'Other', `Missing family on ${row.id}`);
    assert.ok(row.cropCategory.length > 0, `Empty category on ${row.id}`);
    assert.ok(row.cropSeason.length > 0, `Empty season on ${row.id}`);
    assert.ok(row.seedRate.length > 0, `Empty seedRate on ${row.id}`);
    assert.ok(row.spacing.length > 0, `Empty spacing on ${row.id}`);
    assert.ok(row.sowingTime.length > 0, `Empty sowingTime on ${row.id}`);
    assert.ok(row.fertilizerRecommendation.length > 0, `Empty fertilizerRecommendation on ${row.id}`);
    assert.ok(row.irrigation.length > 0, `Empty irrigation on ${row.id}`);
    assert.ok(row.harvesting.length > 0, `Empty harvesting on ${row.id}`);
  }
});

test('resolveStudentCropRow preserves explicit spacing & sowingTime and deduplicates by crop.id', () => {
  const wheat = INITIAL_CROPS.find(c => c.id === 'crop-1')!;
  const customWheat = {
    ...wheat,
    spacing: '20 × 5 cm custom',
    sowingTime: 'Early November custom'
  };
  const resolved = resolveStudentCropRow(customWheat, 1);
  assert.equal(extractSpacingFromCrop(customWheat), '20 × 5 cm custom');
  assert.equal(extractSowingTimeFromCrop(customWheat), 'Early November custom');
  assert.equal(resolved.spacing, '20 × 5 cm custom');
  assert.equal(resolved.sowingTime, 'Early November custom');

  const duplicateList = [
    wheat,
    wheat,
    {
      ...wheat,
      id: 'legacy-wheat-999',
      commonName: 'Wheat (Triticum)',
      family: 'Poaceae'
    }
  ];
  const deduped = filterAndSortStudentCrops(duplicateList, 'All Families', '');
  assert.equal(deduped.length, 1);
  assert.equal(deduped[0].crop.id, 'crop-1');

  const typoSolanceae = filterAndSortStudentCrops(
    [{ ...wheat, id: 'crop-tobacco-test', commonName: 'Tobacco', scientificName: 'Nicotiana tabacum', family: 'Solanceae', botanical_family: 'Solanceae', cropCategory: 'Drug Crops' }],
    'Solanaceae',
    ''
  );
  assert.equal(typoSolanceae.length, 1);
  assert.equal(typoSolanceae[0].botanicalFamily, 'Solanaceae');
});
