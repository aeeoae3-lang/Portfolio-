import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CALCULATOR_CATEGORIES,
  FARMER_CALCULATORS,
  calculateFarmerResult,
  convertAreaToSqm,
  getCalculatorsByCategory,
  searchCalculators,
  SQM_PER_ACRE,
  SQM_PER_HECTARE
} from './farmerCalculators';
import { CALCULATOR_COPY, CATEGORY_COPY, CalculatorId } from './farmerCalculatorI18n';
import { INITIAL_CROPS } from '../data/seedData';
import {
  buildCropPresets,
  buildPresetPatchForCalculator,
  parseNpkKgHa,
  parseSeedRateKgHa,
  parseSpacingCm
} from './farmerCropPresets';

test('Farmer Calculator Hub contains ONLY the 4 required categories and exact 19 calculators', () => {
  assert.equal(CALCULATOR_CATEGORIES.length, 4);
  assert.deepEqual(
    CALCULATOR_CATEGORIES.map(c => c.id),
    ['seeds-sowing', 'fertilizers-nutrients', 'crop-protection', 'irrigation-water']
  );

  // Explicitly ensure no Farm Economics or Machinery categories exist
  const catNames = CALCULATOR_CATEGORIES.map(c => c.title.en.toLowerCase());
  for (const forbidden of ['economics', 'machinery', 'profit', 'tractor']) {
    assert.equal(catNames.some(name => name.includes(forbidden)), false);
  }

  assert.equal(getCalculatorsByCategory('seeds-sowing').length, 5);
  assert.equal(getCalculatorsByCategory('fertilizers-nutrients').length, 5);
  assert.equal(getCalculatorsByCategory('crop-protection').length, 4);
  assert.equal(getCalculatorsByCategory('irrigation-water').length, 5);
  assert.equal(FARMER_CALCULATORS.length, 19);

  const expectedIds: CalculatorId[] = [
    'seed-rate',
    'seed-requirement',
    'plant-population',
    'seed-germination',
    'seed-spacing',
    'npk-fertilizer',
    'fertilizer-quantity',
    'fertilizer-bag',
    'nutrient-requirement',
    'fertilizer-cost',
    'pesticide-dose',
    'spray-solution',
    'spray-tank',
    'chemical-quantity',
    'irrigation-water',
    'drip-irrigation',
    'water-pump',
    'irrigation-time',
    'rainwater-harvesting'
  ];
  assert.deepEqual(FARMER_CALCULATORS.map(c => c.id), expectedIds);
});

test('All 19 calculators execute their worked examples cleanly in EN, HI, and MR', () => {
  for (const calc of FARMER_CALCULATORS) {
    assert.ok(CATEGORY_COPY[calc.categoryId].title.en.length > 0);
    assert.ok(CALCULATOR_COPY[calc.id].title.hi.length > 0);
    assert.ok(CALCULATOR_COPY[calc.id].title.mr.length > 0);

    for (const ex of calc.examples) {
      for (const lang of ['en', 'hi', 'mr'] as const) {
        const res = calculateFarmerResult(calc.id, ex.values, ex.units, lang);
        assert.equal(res.ok, true, `Failed on ${calc.id} ex ${ex.index} (${lang})`);
        if (res.ok) {
          assert.ok(res.primaryMetric.value.length > 0);
          assert.equal(res.primaryMetric.value.includes('NaN'), false);
          assert.equal(res.primaryMetric.value.includes('Infinity'), false);
          assert.ok(res.formula.length > 5);
          assert.ok(res.steps.length >= 2);
          assert.ok(res.advisoryNote.length > 10);
        }
      }
    }
  }
});

test('Seeds & Sowing calculations match exact agronomic math', () => {
  // 1. Seed Rate: 40 kg/acre, 85% germ, 98% purity, 5% margin => PLS = 83.3% => 40 * (100/83.3) * 1.05 = 50.42 kg/acre
  const seedRate = calculateFarmerResult(
    'seed-rate',
    { recommendedRate: '40', germinationPct: '85', purityPct: '98', safetyMarginPct: '5' },
    { recommendedRate: 'kg_acre' },
    'en'
  );
  assert.equal(seedRate.ok, true);
  if (seedRate.ok) {
    assert.equal(seedRate.primaryMetric.value, '50.42 kg/acre');
  }

  // 2. Seed Requirement: 3.5 acres @ 30 kg/acre + 5% buffer = 110.25 kg
  const seedReq = calculateFarmerResult(
    'seed-requirement',
    { area: '3.5', seedRate: '30', bufferPct: '5' },
    { area: 'acre', seedRate: 'kg_acre' },
    'en'
  );
  assert.equal(seedReq.ok, true);
  if (seedReq.ok) {
    assert.equal(seedReq.primaryMetric.value, '110.25 kg');
  }

  // 3. Plant Population: 1 ha @ 90cm x 45cm, 92% survival => 24691 * 0.92 = 22,716
  const pop = calculateFarmerResult(
    'plant-population',
    { area: '1', rowSpacing: '90', plantSpacing: '45', survivalPct: '92' },
    { area: 'hectare', rowSpacing: 'cm', plantSpacing: 'cm' },
    'en'
  );
  assert.equal(pop.ok, true);
  if (pop.ok) {
    assert.equal(pop.primaryMetric.value, '22,716');
  }

  // 4. Seed Germination: 86 / 100 = 86%
  const germ = calculateFarmerResult(
    'seed-germination',
    { totalSeeds: '100', germinatedSeeds: '86', standardThreshold: '85' },
    {},
    'en'
  );
  assert.equal(germ.ok, true);
  if (germ.ok) {
    assert.equal(germ.primaryMetric.value, '86%');
  }

  // Invalid germination > total
  const badGerm = calculateFarmerResult(
    'seed-germination',
    { totalSeeds: '100', germinatedSeeds: '110', standardThreshold: '85' },
    {},
    'en'
  );
  assert.equal(badGerm.ok, false);

  // 5. Seed Spacing: 75,000 plants/ha, 60 cm row => 22.2 cm
  const spacing = calculateFarmerResult(
    'seed-spacing',
    { targetPopulation: '75000', rowSpacing: '60', seedsPerHill: '1' },
    { targetPopulation: 'per_ha', rowSpacing: 'cm' },
    'en'
  );
  assert.equal(spacing.ok, true);
  if (spacing.ok) {
    assert.equal(spacing.primaryMetric.value, '22.2 cm');
  }
});

test('Fertilizers & Nutrients calculations match DAP N-credit and soil-test safety notices', () => {
  // 6. NPK Fertilizer: 1 ha 100:50:50 using DAP => DAP = 108.70 kg (19.57 kg N), Urea = 174.86 kg, MOP = 83.33 kg
  const npk = calculateFarmerResult(
    'npk-fertilizer',
    { area: '1', targetN: '100', targetP: '50', targetK: '50', phosphorusSource: 'dap' },
    { area: 'hectare', targetN: 'kg_ha', targetP: 'kg_ha', targetK: 'kg_ha' },
    'en'
  );
  assert.equal(npk.ok, true);
  if (npk.ok) {
    assert.equal(npk.secondaryMetrics[0].value, '174.86 kg'); // Urea
    assert.equal(npk.secondaryMetrics[1].value, '108.7 kg'); // DAP
    assert.equal(npk.secondaryMetrics[2].value, '83.33 kg'); // MOP
    assert.ok(npk.advisoryNote.toLowerCase().includes('soil test'));
  }

  // 7. Fertilizer Quantity: 2 acres, 46 kg N/ac, Urea 46% => 200 kg
  const fQty = calculateFarmerResult(
    'fertilizer-quantity',
    { area: '2', nutrientDose: '46', nutrientPct: '46' },
    { area: 'acre', nutrientDose: 'kg_acre' },
    'en'
  );
  assert.equal(fQty.ok, true);
  if (fQty.ok) {
    assert.equal(fQty.primaryMetric.value, '200 kg');
  }

  // 8. Fertilizer Bag: 5 acres * 45 kg/ac / 45 kg = 5 bags
  const fBag = calculateFarmerResult(
    'fertilizer-bag',
    { area: '5', dosePerArea: '45', bagWeightKg: '45' },
    { area: 'acre', dosePerArea: 'kg_acre' },
    'en'
  );
  assert.equal(fBag.ok, true);
  if (fBag.ok) {
    assert.equal(fBag.primaryMetric.value, '5 bags');
  }

  // 9. Nutrient Requirement: 100 kg of 12:32:16 = 60 kg pure NPK
  const nReq = calculateFarmerResult(
    'nutrient-requirement',
    { fertilizerWeightKg: '100', area: '1', gradeN: '12', gradeP: '32', gradeK: '16' },
    { area: 'acre' },
    'en'
  );
  assert.equal(nReq.ok, true);
  if (nReq.ok) {
    assert.equal(nReq.primaryMetric.value, '60 kg');
  }

  // 10. Fertilizer Cost: 3*266.5 + 3*1350 + 2*1700 = 799.5 + 4050 + 3400 = 8,249.5
  const fCost = calculateFarmerResult(
    'fertilizer-cost',
    { area: '3', ureaBags: '3', ureaPrice: '266.5', dapBags: '3', dapPrice: '1350', mopBags: '2', mopPrice: '1700' },
    { area: 'acre' },
    'en'
  );
  assert.equal(fCost.ok, true);
  if (fCost.ok) {
    assert.equal(fCost.primaryMetric.value, '₹ 8,249.5');
  }
});

test('Crop Protection calculations include label safety notices and accurate spray/tank math', () => {
  // 11. Pesticide Dose: 2.5 ac * 400 mL/ac = 1000 mL
  const pest = calculateFarmerResult(
    'pesticide-dose',
    { area: '2.5', labelDose: '400', packSize: '500' },
    { area: 'acre', labelDose: 'ml_acre' },
    'en'
  );
  assert.equal(pest.ok, true);
  if (pest.ok) {
    assert.equal(pest.primaryMetric.value, '1,000 mL');
    assert.ok(pest.advisoryNote.toLowerCase().includes('label'));
  }

  // 12. Spray Solution: 3 ac * 200 L/ac = 600 L
  const spray = calculateFarmerResult(
    'spray-solution',
    { area: '3', sprayRate: '200', reservePct: '0' },
    { area: 'acre', sprayRate: 'l_acre' },
    'en'
  );
  assert.equal(spray.ok, true);
  if (spray.ok) {
    assert.equal(spray.primaryMetric.value, '600 L');
  }

  // 13. Spray Tank: 200 L / 16 L @ 2 mL/L = 12.5 tanks, 32 mL/full tank
  const tank = calculateFarmerResult(
    'spray-tank',
    { totalWaterL: '200', tankCapacityL: '16', labelConc: '2' },
    { labelConc: 'ml_l' },
    'en'
  );
  assert.equal(tank.ok, true);
  if (tank.ok) {
    assert.equal(tank.primaryMetric.value, '12.5 tanks');
    assert.equal(tank.secondaryMetrics[0].value, '32 mL');
    assert.equal(tank.secondaryMetrics[1].value, '16 mL'); // partial 8 L tank
    assert.equal(tank.secondaryMetrics[2].value, '400 mL');
  }

  // 14. Chemical Quantity: 150 L @ 0.25% powder => 150 * 2.5 g/L = 375 g
  const chem = calculateFarmerResult(
    'chemical-quantity',
    { waterVolume: '150', strengthValue: '0.25', formType: 'powder' },
    { waterVolume: 'l', strengthValue: 'pct' },
    'en'
  );
  assert.equal(chem.ok, true);
  if (chem.ok) {
    assert.equal(chem.primaryMetric.value, '375 g');
  }
});

test('Irrigation & Water calculations match volumetric and runtime physics', () => {
  // 15. Irrigation Water: 1 ha, 60 mm, 60% eff => net = 600,000 L, gross = 1,000,000 L
  const irr = calculateFarmerResult(
    'irrigation-water',
    { area: '1', depth: '60', efficiencyPct: '60' },
    { area: 'hectare', depth: 'mm' },
    'en'
  );
  assert.equal(irr.ok, true);
  if (irr.ok) {
    assert.equal(irr.primaryMetric.value, '10,00,000 L');
  }

  // 16. Drip Irrigation: 1.5m x 0.4m, 4 L/hr => 0.6 m²/emitter => rate = 4 / 0.6 = 6.67 mm/hr; daily 6mm => 0.9 hr = 54 mins
  const drip = calculateFarmerResult(
    'drip-irrigation',
    { area: '1', lateralSpacing: '1.5', emitterSpacing: '0.4', emitterFlowLph: '4', dailyNeedMm: '6' },
    { area: 'hectare', lateralSpacing: 'm', emitterSpacing: 'm' },
    'en'
  );
  assert.equal(drip.ok, true);
  if (drip.ok) {
    assert.equal(drip.primaryMetric.value, '0 hrs 54 mins');
  }

  // 17. Water Pump Runtime: 200,000 L / 25,000 L/hr = 8 hrs 0 mins
  const pump = calculateFarmerResult(
    'water-pump',
    { waterVolume: '200000', pumpDischarge: '25000', motorHp: '5' },
    { waterVolume: 'l', pumpDischarge: 'l_hr' },
    'en'
  );
  assert.equal(pump.ok, true);
  if (pump.ok) {
    assert.equal(pump.primaryMetric.value, '8 hrs 0 mins');
  }

  // 18. Irrigation Time: 2 ha, 50 mm, 45 m3/hr, 80% eff => net 1,000,000 L => gross 1,250,000 L => 1250 / 45 = 27.78 hrs
  const irrTime = calculateFarmerResult(
    'irrigation-time',
    { area: '2', depth: '50', flowRate: '45', efficiencyPct: '80' },
    { area: 'hectare', depth: 'mm', flowRate: 'm3_hr' },
    'en'
  );
  assert.equal(irrTime.ok, true);
  if (irrTime.ok) {
    assert.equal(irrTime.primaryMetric.value, '27 hrs 47 mins');
  }

  // 19. Rainwater Harvesting: 200 m2 * 750 mm * 0.85 = 127,500 L
  const rain = calculateFarmerResult(
    'rainwater-harvesting',
    { catchmentArea: '200', rainfall: '750', runoffCoeff: '0.85' },
    { catchmentArea: 'sqm', rainfall: 'mm' },
    'en'
  );
  assert.equal(rain.ok, true);
  if (rain.ok) {
    assert.equal(rain.primaryMetric.value, '1,27,500 L');
  }
});

test('Unit conversions and search work across English, Hindi, and Marathi', () => {
  assert.ok(Math.abs(convertAreaToSqm(1, 'acre') - SQM_PER_ACRE) < 0.001);
  assert.equal(convertAreaToSqm(1, 'hectare'), SQM_PER_HECTARE);

  assert.ok(searchCalculators('drip', 'en').some(c => c.id === 'drip-irrigation'));
  assert.ok(searchCalculators('स्प्रे टैंक', 'hi').some(c => c.id === 'spray-tank'));
  assert.ok(searchCalculators('बियाणे', 'mr').length === 5);

  const invalidZero = calculateFarmerResult(
    'water-pump',
    { waterVolume: '0', pumpDischarge: '25000', motorHp: '5' },
    { waterVolume: 'l', pumpDischarge: 'l_hr' },
    'en'
  );
  assert.equal(invalidZero.ok, false);
});

test('Crop-specific presets extract verified specs and NEVER auto-fill Crop Protection dosages', () => {
  assert.equal(parseSeedRateKgHa('100–125 kg/ha (timely)'), 112.5);
  assert.deepEqual(parseSpacingCm('60 × 20 cm (row × plant)'), { rowCm: 60, plantCm: 20 });
  assert.deepEqual(parseNpkKgHa('120:60:40 kg NPK/ha'), { n: 120, p: 60, k: 40 });

  const presets = buildCropPresets(INITIAL_CROPS);
  assert.ok(presets.length >= 20);
  const wheat = presets.find(p => p.cropId === 'crop-1');
  assert.ok(wheat);
  assert.equal(wheat.seedRateKgPerHa, 112.5);
  assert.deepEqual(wheat.npkKgPerHa, { n: 120, p: 60, k: 40 });

  const npkPatch = buildPresetPatchForCalculator('npk-fertilizer', 'fertilizers-nutrients', wheat);
  assert.equal(npkPatch.appliedFromCrop, true);
  assert.equal(npkPatch.values.targetN, '120');

  const pesticidePatch = buildPresetPatchForCalculator('pesticide-dose', 'crop-protection', wheat);
  assert.equal(pesticidePatch.appliedFromCrop, false);
  assert.equal(pesticidePatch.noteType, 'crop-protection-manual');
  assert.deepEqual(pesticidePatch.values, {});
});

test('Farmer Calculators reject invalid negative, NaN, zero-denominator, and >100% boundary inputs cleanly', () => {
  const negativeArea = calculateFarmerResult(
    'seed-requirement',
    { area: '-2', seedRate: '30', bufferPct: '5' },
    { area: 'acre', seedRate: 'kg_acre' },
    'en'
  );
  assert.equal(negativeArea.ok, false);

  const nonNumericInput = calculateFarmerResult(
    'drip-irrigation',
    { area: 'abc', lateralSpacing: '1.5', emitterSpacing: '0.4', emitterFlowLph: '4', dailyNeedMm: '6' },
    { area: 'hectare', lateralSpacing: 'm', emitterSpacing: 'm' },
    'en'
  );
  assert.equal(nonNumericInput.ok, false);

  const invalidEfficiency = calculateFarmerResult(
    'irrigation-water',
    { area: '1', depth: '50', efficiencyPct: '125' },
    { area: 'hectare', depth: 'mm' },
    'en'
  );
  assert.equal(invalidEfficiency.ok, false);

  const zeroTotalSeeds = calculateFarmerResult(
    'seed-germination',
    { totalSeeds: '0', germinatedSeeds: '0', standardThreshold: '85' },
    {},
    'en'
  );
  assert.equal(zeroTotalSeeds.ok, false);
});
