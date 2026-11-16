import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CROPS } from '../data/seedData.ts';
import { normalizeCropRecord } from './cropCategories.ts';
import {
  BOTANICAL_FAMILIES,
  SEASON_FILTERS,
  extractCropSeasons,
  filterCropsByBotanicalFamily,
  filterCropsBySeason,
  resolveCanonicalBotanicalFamily
} from './cropFilters.ts';
import { buildFarmingWeatherAlerts, describeWeatherCode } from './agroWeather.ts';

const NORMALIZED_SEED_CROPS = INITIAL_CROPS.map(normalizeCropRecord);

test('canonical botanical family normalization maps synonyms accurately without mutating display family', () => {
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Poaceae (Gramineae)' }), 'Poaceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Fabaceae (Leguminosae)' }), 'Fabaceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Amaryllidaceae (Alliaceae)' }), 'Alliaceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Apiaceae (Umbelliferae)' }), 'Apiaceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Lamiaceae (Labiatae)' }), 'Lamiaceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Brassicaceae (Cruciferae)' }), 'Brassicaceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Asteraceae (Compositae)' }), 'Asteraceae');
  assert.equal(resolveCanonicalBotanicalFamily({ family: 'Amaranthaceae (Chenopodiaceae)' }), 'Amaranthaceae');
});

test('all 20 required botanical families have non-duplicate matching crops in the database', () => {
  assert.equal(BOTANICAL_FAMILIES.length, 20);
  for (const family of BOTANICAL_FAMILIES) {
    const matched = filterCropsByBotanicalFamily(NORMALIZED_SEED_CROPS, family);
    assert.ok(
      matched.length >= 1,
      `Expected at least 1 crop in botanical family ${family}, got ${matched.length}`
    );
    const uniqueIds = new Set(matched.map(c => c.id));
    assert.equal(uniqueIds.size, matched.length, `Duplicate crops found in family ${family}`);
    for (const crop of matched) {
      assert.equal(crop.botanical_family, family);
    }
  }
});

test('Student Corner inline search filters accurately within the selected botanical family', () => {
  const solanaceaeAll = filterCropsByBotanicalFamily(NORMALIZED_SEED_CROPS, 'Solanaceae');
  assert.ok(solanaceaeAll.some(c => c.commonName === 'Tomato'));
  assert.ok(solanaceaeAll.some(c => c.commonName.includes('Potato')));
  assert.ok(!solanaceaeAll.some(c => c.commonName === 'Sweet Potato'));

  const solanaceaeBrinjal = filterCropsByBotanicalFamily(NORMALIZED_SEED_CROPS, 'Solanaceae', 'brinjal');
  assert.equal(solanaceaeBrinjal.length, 1);
  assert.ok(solanaceaeBrinjal[0].commonName.includes('Brinjal'));

  const zingiberaceaeCardamom = filterCropsByBotanicalFamily(NORMALIZED_SEED_CROPS, 'Zingiberaceae', 'cardamom');
  assert.equal(zingiberaceaeCardamom.length, 2);

  const alliaceaeGarlic = filterCropsByBotanicalFamily(NORMALIZED_SEED_CROPS, 'Alliaceae', 'garlic');
  assert.equal(alliaceaeGarlic.length, 1);
  assert.equal(alliaceaeGarlic[0].commonName, 'Garlic');
});

test('Farmer Corner Kharif, Rabi, and Zaid seasonal filters return accurate non-duplicate crops', () => {
  assert.deepEqual(SEASON_FILTERS, ['All Seasons', 'Kharif', 'Rabi', 'Zaid']);

  const kharif = filterCropsBySeason(NORMALIZED_SEED_CROPS, 'Kharif');
  const rabi = filterCropsBySeason(NORMALIZED_SEED_CROPS, 'Rabi');
  const zaid = filterCropsBySeason(NORMALIZED_SEED_CROPS, 'Zaid');

  assert.ok(kharif.some(c => c.commonName === 'Rice'));
  assert.ok(kharif.some(c => c.commonName === 'Soybean'));
  assert.ok(kharif.some(c => c.commonName === 'Castor'));
  assert.ok(!kharif.some(c => c.commonName === 'Wheat'));

  assert.ok(rabi.some(c => c.commonName === 'Wheat'));
  assert.ok(rabi.some(c => c.commonName === 'Chickpea (Gram)'));
  assert.ok(rabi.some(c => c.commonName === 'Linseed (Flax)'));
  assert.ok(!rabi.some(c => c.commonName === 'Soybean'));

  assert.ok(zaid.some(c => c.commonName === 'Cucumber (Kheera)'));
  assert.ok(zaid.some(c => c.commonName === 'Watermelon (Tarbooz)'));
  assert.ok(zaid.some(c => c.commonName === 'Groundnut (Peanut)'));
  assert.ok(zaid.some(c => c.commonName === 'Sweet Potato'));

  // Search inside selected season excludes unrelated seasons
  const kharifWheatSearch = filterCropsBySeason(NORMALIZED_SEED_CROPS, 'Kharif', 'wheat');
  assert.equal(kharifWheatSearch.length, 0);

  const zaidWatermelonSearch = filterCropsBySeason(NORMALIZED_SEED_CROPS, 'Zaid', 'watermelon');
  assert.equal(zaidWatermelonSearch.length, 1);
  assert.equal(zaidWatermelonSearch[0].commonName, 'Watermelon (Tarbooz)');

  // Multi-season crop belongs cleanly to both Kharif and Zaid without duplicating database records
  const cucumber = NORMALIZED_SEED_CROPS.find(c => c.id === 'crop-cucumber')!;
  const seasons = extractCropSeasons(cucumber);
  assert.ok(seasons.includes('Kharif'));
  assert.ok(seasons.includes('Zaid'));
});

test('farming weather alerts flag rain, high wind, heat, and favorable spray windows accurately', () => {
  assert.equal(describeWeatherCode(0).label, 'Sunny / Clear Sky');
  assert.equal(describeWeatherCode(63).spraySuitable, false);

  const calmAlerts = buildFarmingWeatherAlerts({
    locationName: 'Indore',
    temperatureC: 26,
    humidityPct: 52,
    windSpeedKmh: 8,
    precipitationMm: 0,
    weatherCode: 0,
    isLive: true,
    updatedAt: '09:00',
    daily: []
  });
  assert.ok(calmAlerts.some(a => a.id === 'alert-spray-open' && a.severity === 'favorable'));

  const rainyHeatHumidityAlerts = buildFarmingWeatherAlerts({
    locationName: 'Nagpur',
    temperatureC: 37,
    humidityPct: 86,
    windSpeedKmh: 18,
    precipitationMm: 10,
    weatherCode: 65,
    isLive: true,
    updatedAt: '14:00',
    daily: [
      { date: '2026-06-20', tempMax: 39, tempMin: 26, precipitationMm: 22, windMaxKmh: 20, weatherCode: 65 },
      { date: '2026-06-21', tempMax: 35, tempMin: 25, precipitationMm: 18, windMaxKmh: 16, weatherCode: 80 }
    ]
  });
  const ids = new Set(rainyHeatHumidityAlerts.map(a => a.id));
  assert.ok(ids.has('alert-spray-rain'));
  assert.ok(ids.has('alert-drainage'));
  assert.ok(ids.has('alert-heat-irrigation'));
  assert.ok(ids.has('alert-fungal-humidity'));
});
