import type { FarmRecord } from '../types';

export interface MandiRateEntry {
  id: string;
  cropName: string;
  marketName: string;
  stateOrDistrict: string;
  date: string;
  modalPriceInrPerQtl: number;
  minPriceInrPerQtl: number;
  maxPriceInrPerQtl: number;
  mspRefInrPerQtl?: number;
  sourceLabel: string;
}

export interface MandiComparisonSummary {
  entryCount: number;
  highestMarket: MandiRateEntry | null;
  lowestMarket: MandiRateEntry | null;
  averageModalInr: number;
  spreadInr: number;
  entriesWithSpread: Array<MandiRateEntry & { mspDeltaInr: number | null }>;
}

export function parseMandiRecord(record: FarmRecord): MandiRateEntry | null {
  if (record.recordType !== 'mandi_log') return null;
  let parsedMeta: Record<string, unknown> = {};
  try {
    if (record.metricsJson) {
      parsedMeta = JSON.parse(record.metricsJson) as Record<string, unknown>;
    }
  } catch {
    parsedMeta = {};
  }

  const modal = Number(record.amountInr) || 0;
  const minP = Number(parsedMeta.minPriceInrPerQtl) || modal;
  const maxP = Number(parsedMeta.maxPriceInrPerQtl) || modal;
  const mspRef =
    typeof parsedMeta.mspRefInrPerQtl === 'number' && parsedMeta.mspRefInrPerQtl > 0
      ? parsedMeta.mspRefInrPerQtl
      : undefined;

  return {
    id: record.id,
    cropName: record.cropName || 'Wheat',
    marketName: record.title || 'Local APMC',
    stateOrDistrict: (typeof parsedMeta.stateOrDistrict === 'string' && parsedMeta.stateOrDistrict) || record.season || 'District APMC',
    date: record.date || new Date().toISOString().slice(0, 10),
    modalPriceInrPerQtl: modal,
    minPriceInrPerQtl: minP,
    maxPriceInrPerQtl: maxP,
    mspRefInrPerQtl: mspRef,
    sourceLabel: (typeof parsedMeta.sourceLabel === 'string' && parsedMeta.sourceLabel) || 'Farmer-Logged APMC Slip'
  };
}

export function compareMandiPrices(
  entries: readonly MandiRateEntry[],
  cropFilter?: string
): MandiComparisonSummary {
  const normalizedFilter = (cropFilter || '').trim().toLowerCase();
  const filtered = normalizedFilter && normalizedFilter !== 'all'
    ? entries.filter((e) => e.cropName.toLowerCase() === normalizedFilter)
    : [...entries];

  if (filtered.length === 0) {
    return {
      entryCount: 0,
      highestMarket: null,
      lowestMarket: null,
      averageModalInr: 0,
      spreadInr: 0,
      entriesWithSpread: []
    };
  }

  const sortedDesc = [...filtered].sort((a, b) => b.modalPriceInrPerQtl - a.modalPriceInrPerQtl);
  const highestMarket = sortedDesc[0];
  const lowestMarket = sortedDesc[sortedDesc.length - 1];
  const totalModal = filtered.reduce((sum, e) => sum + e.modalPriceInrPerQtl, 0);
  const averageModalInr = Number((totalModal / filtered.length).toFixed(2));
  const spreadInr = Number((highestMarket.modalPriceInrPerQtl - lowestMarket.modalPriceInrPerQtl).toFixed(2));

  const entriesWithSpread = sortedDesc.map((e) => ({
    ...e,
    mspDeltaInr:
      typeof e.mspRefInrPerQtl === 'number' && e.mspRefInrPerQtl > 0
        ? Number((e.modalPriceInrPerQtl - e.mspRefInrPerQtl).toFixed(2))
        : null
  }));

  return {
    entryCount: filtered.length,
    highestMarket,
    lowestMarket,
    averageModalInr,
    spreadInr,
    entriesWithSpread
  };
}
