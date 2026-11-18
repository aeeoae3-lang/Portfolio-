import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSoilParameters } from './soilHealthLogic.ts';

describe('analyzeSoilParameters', () => {
  it('flags neutral balanced fertile soil accurately', () => {
    const res = analyzeSoilParameters({
      ph: 7.1,
      ec: 0.42,
      nitrogenKgHa: 320,
      phosphorusKgHa: 18,
      potassiumKgHa: 220,
      organicCarbonPct: 0.65
    });

    assert.equal(res.phStatus, 'Neutral (Optimal)');
    assert.equal(res.ecStatus, 'Normal (Non-Saline)');
    assert.equal(res.nitrogenStatus, 'Medium');
    assert.equal(res.phosphorusStatus, 'Medium');
    assert.equal(res.potassiumStatus, 'Medium');
    assert.equal(res.organicCarbonStatus, 'Medium');
    assert.equal(res.healthIndexScore, 100);
  });

  it('recommends gypsum & drainage for alkaline saline soil with low OC and N', () => {
    const res = analyzeSoilParameters({
      ph: 8.8,
      ec: 2.6,
      nitrogenKgHa: 160,
      phosphorusKgHa: 8,
      potassiumKgHa: 95,
      organicCarbonPct: 0.32
    });

    assert.equal(res.phStatus, 'Strongly Alkaline / Sodic');
    assert.equal(res.ecStatus, 'Saline (Yield Risk)');
    assert.equal(res.nitrogenStatus, 'Low');
    assert.equal(res.phosphorusStatus, 'Low');
    assert.equal(res.potassiumStatus, 'Low');
    assert.equal(res.organicCarbonStatus, 'Low');
    assert.ok(res.summaryText.includes('gypsum'));
    assert.ok(res.summaryText.includes('salinity'));
    assert.ok(res.healthIndexScore < 40);
  });
});
