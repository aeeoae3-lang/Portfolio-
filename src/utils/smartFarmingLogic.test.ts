import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCropProfit,
  evaluateCropRotationSequence,
  summarizeFarmRecords
} from './smartFarmingLogic.ts';
import type { FarmRecord } from '../types/index.ts';

describe('calculateCropProfit', () => {
  it('computes net profit, BCR, ROI, and break-even yield accurately in acres', () => {
    const res = calculateCropProfit({
      cropName: 'Soybean',
      area: 2,
      areaUnit: 'acre',
      expectedYieldQuintalPerAcre: 8,
      marketPricePerQuintalInr: 4800,
      seedCostInr: 5000,
      fertilizerCostInr: 4500,
      irrigationCostInr: 1500,
      cropProtectionCostInr: 3000,
      laborAndMachineryCostInr: 10000,
      otherCostInr: 1000
    });

    assert.equal(res.areaInAcres, 2);
    assert.equal(res.totalYieldQuintals, 16);
    assert.equal(res.grossRevenueInr, 76800);
    assert.equal(res.totalCostInr, 25000);
    assert.equal(res.netProfitInr, 51800);
    assert.equal(res.profitable, true);
    assert.equal(res.benefitCostRatio, 3.07);
    assert.equal(res.breakEvenYieldQuintals, 5.21);
  });

  it('converts hectares to acres properly', () => {
    const res = calculateCropProfit({
      cropName: 'Wheat',
      area: 1,
      areaUnit: 'hectare',
      expectedYieldQuintalPerAcre: 20,
      marketPricePerQuintalInr: 2275,
      seedCostInr: 3000,
      fertilizerCostInr: 5000,
      irrigationCostInr: 2000,
      cropProtectionCostInr: 1500,
      laborAndMachineryCostInr: 9000,
      otherCostInr: 500
    });

    assert.equal(res.areaInAcres, 2.47);
    assert.ok(res.grossRevenueInr > 110000);
    assert.equal(res.totalCostInr, 21000);
  });
});

describe('evaluateCropRotationSequence', () => {
  it('rewards legume followed by cereal rotation across families', () => {
    const res = evaluateCropRotationSequence('Soybean', 'Wheat', 'Green Gram / Moong');
    assert.equal(res.rating, 'Optimal Rotation');
    assert.ok(res.score >= 80);
    assert.ok(res.benefits.length >= 2);
  });

  it('flags consecutive same-family Solanaceae crops', () => {
    const res = evaluateCropRotationSequence('Tomato', 'Potato');
    assert.equal(res.rating, 'High Pest & Exhaustion Risk');
    assert.ok(res.warnings.some((w) => w.includes('Solanaceae')));
  });
});

describe('summarizeFarmRecords', () => {
  it('aggregates expenses by crop and counts pending calendar tasks', () => {
    const sample: FarmRecord[] = [
      {
        id: 'f1',
        userId: 'u1',
        recordType: 'expense',
        title: 'DAP Bags',
        cropName: 'Wheat',
        season: 'Rabi',
        date: '2026-11-01',
        status: 'Paid',
        amountInr: 2700,
        notes: '',
        metricsJson: '',
        createdAt: '2026-11-01',
        updatedAt: '2026-11-01'
      },
      {
        id: 'f2',
        userId: 'u1',
        recordType: 'calendar',
        title: 'CRI Irrigation',
        cropName: 'Wheat',
        season: 'Rabi',
        date: '2026-11-22',
        status: 'Pending',
        amountInr: 0,
        notes: '',
        metricsJson: '',
        createdAt: '2026-11-01',
        updatedAt: '2026-11-01'
      }
    ];
    const summary = summarizeFarmRecords(sample);
    assert.equal(summary.totalExpenseInr, 2700);
    assert.equal(summary.totalCalendarTasks, 1);
    assert.equal(summary.pendingTasks, 1);
    assert.equal(summary.byCrop[0].cropName, 'Wheat');
  });
});
