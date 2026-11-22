import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HORTICULTURE_CROPS,
  HORTICULTURE_TEMPLATE_SECTIONS,
  HORTICULTURE_VEGETABLE_SUBGROUPS
} from '../data/horticulture';
import { INITIAL_CROPS } from '../data/seedData';
import {
  filterHorticultureCrops,
  filterUnlinkedHorticultureProfilesForAllSearch,
  findHorticultureCropById,
  findHorticultureProfileForLibraryCrop,
  getCropCategoryDisplayLabel,
  getCropsByHorticultureCategory,
  getDeduplicatedLibraryCategoryCount,
  getMergedHorticultureView,
  getUnlinkedLibraryCrops,
  getVegetableSubgroupCounts,
  validateHorticultureDatasetIntegrity
} from './horticultureCatalog';

test('horticulture dataset passes full 23-section integrity checks with zero duplicate IDs', () => {
  const integrity = validateHorticultureDatasetIntegrity(HORTICULTURE_CROPS);
  assert.deepEqual(integrity.errors, []);
  assert.equal(integrity.valid, true);
  assert.equal(integrity.uniqueCount, 55);
  assert.equal(integrity.fruitCount, 20);
  assert.equal(integrity.vegetableCount, 36);
  assert.equal(HORTICULTURE_TEMPLATE_SECTIONS.length, 23);
});

test('all 20 requested Fruit Crops exist in Fruit Crops category', () => {
  const expectedFruits = [
    'mango',
    'banana',
    'orange',
    'sweet-lime',
    'grapes',
    'pomegranate',
    'guava',
    'papaya',
    'apple',
    'sapota',
    'pineapple',
    'watermelon',
    'muskmelon',
    'strawberry',
    'custard-apple',
    'jackfruit',
    'lemon',
    'amla',
    'ber',
    'litchi'
  ];
  const fruits = getCropsByHorticultureCategory('Fruit Crops');
  const fruitIds = new Set(fruits.map((c) => c.id));
  assert.equal(fruits.length, 20);
  for (const id of expectedFruits) {
    assert.ok(fruitIds.has(id), `Expected fruit crop "${id}" to be present`);
  }
});

test('all 36 Vegetable Crops exist across the 8 botanical/agronomic subgroups without duplicating Watermelon', () => {
  const subgroupCounts = getVegetableSubgroupCounts();
  assert.equal(HORTICULTURE_VEGETABLE_SUBGROUPS.length, 8);
  assert.equal(subgroupCounts['Solanaceous vegetables'], 5);
  assert.equal(subgroupCounts['Cole crops'], 4);
  assert.equal(subgroupCounts['Root crops'], 4);
  assert.equal(subgroupCounts['Bulb crops'], 2);
  assert.equal(subgroupCounts['Cucurbitaceous vegetables'], 9);
  assert.equal(subgroupCounts['Leguminous vegetables'], 4);
  assert.equal(subgroupCounts['Leafy vegetables'], 4);
  assert.equal(subgroupCounts['Other vegetables'], 4);

  const watermelonInstances = HORTICULTURE_CROPS.filter((c) => c.id === 'watermelon');
  assert.equal(watermelonInstances.length, 1);
  assert.equal(watermelonInstances[0].vegetableSubgroup, 'Cucurbitaceous vegetables');
});

test('filtering and search accurately match local names, botanical names, varieties, and subgroups', () => {
  const cole = filterHorticultureCrops({
    category: 'Vegetable Crops',
    subgroup: 'Cole crops'
  });
  assert.deepEqual(
    cole.map((c) => c.id).sort(),
    ['broccoli', 'cabbage', 'cauliflower', 'knol-khol']
  );

  const mosambiSearch = filterHorticultureCrops({
    category: 'Fruit Crops',
    query: 'Mosambi'
  });
  assert.equal(mosambiSearch.length, 1);
  assert.equal(mosambiSearch[0].id, 'sweet-lime');

  const maharashtraSearch = filterHorticultureCrops({
    category: 'Vegetable Crops',
    query: 'Lasalgaon'
  });
  assert.equal(maharashtraSearch.length, 1);
  assert.equal(maharashtraSearch[0].id, 'onion');

  assert.equal(findHorticultureCropById('pomegranate')?.sections.family, 'Lythraceae (formerly Punicaceae)');
  assert.equal(findHorticultureCropById('nonexistent'), null);
});

test('Crop Library integration preserves unlinked database crops without duplicating linked Fruits or Vegetables', () => {
  assert.equal(getCropCategoryDisplayLabel('Fruits'), '🍎 Fruits');
  assert.equal(getCropCategoryDisplayLabel('Vegetables'), '🥦 Vegetables');
  assert.equal(getCropCategoryDisplayLabel('Cereals'), 'Cereals');

  const unlinkedInitialFruits = getUnlinkedLibraryCrops(INITIAL_CROPS, 'Fruits');
  assert.equal(unlinkedInitialFruits.length, 0);
  assert.ok(!unlinkedInitialFruits.some((c) => c.id === 'crop-mango'), 'Mango must not duplicate');

  const withCustomFruit = [
    ...INITIAL_CROPS,
    {
      id: 'crop-custom-date-palm',
      commonName: 'Date Palm (Khajoor)',
      scientificName: 'Phoenix dactylifera',
      family: 'Arecaceae',
      cropCategory: 'Fruits' as const,
      colour: 'Golden amber',
      shape: 'Oblong drupe',
      size: '4 cm',
      description: 'Arid desert date palm',
      imageUrl: 'https://example.com/date.jpg'
    }
  ];
  const unlinkedCustomFruits = getUnlinkedLibraryCrops(withCustomFruit, 'Fruits');
  assert.ok(unlinkedCustomFruits.some((c) => c.id === 'crop-custom-date-palm'), 'Unlinked DB Fruit record must be preserved');
  assert.equal(getDeduplicatedLibraryCategoryCount(INITIAL_CROPS, 'Fruits'), 20);
  assert.equal(getDeduplicatedLibraryCategoryCount(withCustomFruit, 'Fruits'), 21);

  const unlinkedVegetables = getUnlinkedLibraryCrops(INITIAL_CROPS, 'Vegetables');
  assert.ok(unlinkedVegetables.some((c) => c.id === 'crop-sweet-potato'), 'Sweet Potato DB record must be preserved');
  assert.ok(!unlinkedVegetables.some((c) => c.id === 'crop-5'), 'Tomato must not duplicate');

  assert.equal(getDeduplicatedLibraryCategoryCount(INITIAL_CROPS, 'Vegetables'), 36 + unlinkedVegetables.length);

  const mergedFruits = getMergedHorticultureView({
    libraryCategory: 'Fruits',
    dbCrops: INITIAL_CROPS
  });
  assert.equal(mergedFruits.entries.length, 20);
  const mangoEntry = mergedFruits.entries.find((e) => e.profile.id === 'mango');
  assert.equal(mangoEntry?.linkedCrop?.id, 'crop-mango');

  const mergedRootVeg = getMergedHorticultureView({
    libraryCategory: 'Vegetables',
    dbCrops: INITIAL_CROPS,
    subgroup: 'Root crops'
  });
  assert.equal(mergedRootVeg.entries.length, 4);
  assert.ok(mergedRootVeg.unlinkedDbCrops.some((c) => c.id === 'crop-sweet-potato'));

  const tomatoSeed = INITIAL_CROPS.find((c) => c.id === 'crop-5');
  assert.equal(findHorticultureProfileForLibraryCrop(tomatoSeed)?.id, 'tomato');

  const broccoliAllSearch = filterUnlinkedHorticultureProfilesForAllSearch('Broccoli', INITIAL_CROPS);
  assert.equal(broccoliAllSearch.length, 1);
  assert.equal(broccoliAllSearch[0].id, 'broccoli');

  // If Tomato already matched in INITIAL_CROPS search, Tomato must NOT duplicate in unlinked search matches
  const tomatoMatchedDb = INITIAL_CROPS.filter((c) => c.id === 'crop-5');
  const tomatoExtra = filterUnlinkedHorticultureProfilesForAllSearch('Tomato', tomatoMatchedDb);
  assert.equal(tomatoExtra.length, 0);
});
