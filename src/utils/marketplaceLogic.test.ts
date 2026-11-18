import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { compareMandiPrices, parseMandiRecord } from './marketplaceLogic.ts';
import type { FarmRecord } from '../types/index.ts';

describe('marketplaceLogic', () => {
  it('parses mandi_log FarmRecord and compares markets against MSP accurately', () => {
    const records: FarmRecord[] = [
      {
        id: 'm1',
        userId: 'u1',
        recordType: 'mandi_log',
        title: 'Latur APMC',
        cropName: 'Soybean (Yellow)',
        season: 'Latur, MH',
        date: '2026-11-10',
        status: 'Logged',
        amountInr: 5050,
        notes: 'Moisture 11%',
        metricsJson: JSON.stringify({
          minPriceInrPerQtl: 4800,
          maxPriceInrPerQtl: 5150,
          mspRefInrPerQtl: 4892,
          sourceLabel: 'APMC Auction Slip'
        }),
        createdAt: '2026-11-10',
        updatedAt: '2026-11-10'
      },
      {
        id: 'm2',
        userId: 'u1',
        recordType: 'mandi_log',
        title: 'Indore Mandi',
        cropName: 'Soybean (Yellow)',
        season: 'Indore, MP',
        date: '2026-11-10',
        status: 'Logged',
        amountInr: 4720,
        notes: '',
        metricsJson: JSON.stringify({
          minPriceInrPerQtl: 4550,
          maxPriceInrPerQtl: 4820,
          mspRefInrPerQtl: 4892,
          sourceLabel: 'e-NAM Modal'
        }),
        createdAt: '2026-11-10',
        updatedAt: '2026-11-10'
      }
    ];

    const parsed = records
      .map(parseMandiRecord)
      .filter((x): x is NonNullable<typeof x> => x !== null);
    const comparison = compareMandiPrices(parsed, 'Soybean (Yellow)');

    assert.equal(comparison.entryCount, 2);
    assert.equal(comparison.highestMarket?.marketName, 'Latur APMC');
    assert.equal(comparison.lowestMarket?.marketName, 'Indore Mandi');
    assert.equal(comparison.spreadInr, 330);
    assert.equal(comparison.averageModalInr, 4885);
    assert.equal(comparison.entriesWithSpread[0].mspDeltaInr, 158);
    assert.equal(comparison.entriesWithSpread[1].mspDeltaInr, -172);
  });
});
