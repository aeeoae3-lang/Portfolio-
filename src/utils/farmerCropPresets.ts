import type { Crop } from '../types/index.ts';
import { resolveStudentCropRow, StudentAgronomyRow } from './studentAgronomy.ts';
import type { CalculatorCategoryId, CalculatorId } from './farmerCalculatorI18n.ts';

export interface ParsedCropPreset {
  cropId: string;
  commonName: string;
  scientificName: string;
  cropCategory: string;
  season: string;
  rawSeedRate: string;
  rawSpacing: string;
  rawFertilizer: string;
  rawIrrigation: string;
  rawWaterRequirement: string;
  seedRateKgPerHa: number | null;
  rowSpacingCm: number | null;
  plantSpacingCm: number | null;
  npkKgPerHa: { n: number; p: number; k: number } | null;
}

/**
 * Extracts verified numeric seed rate (kg/ha) ONLY when explicitly present in the crop record.
 */
export function parseSeedRateKgHa(text: string): number | null {
  if (!text) return null;
  // Matches e.g. "100–125 kg/ha", "65–75 kg/ha", "4–5 kg/ha", "40 kg/ha", "100–120 kg kernels/ha"
  const rangeMatch = text.match(/(\d+(?:\.\d+)?)\s*[–\-]\s*(\d+(?:\.\d+)?)\s*kg(?:\s+\w+)?\/ha/i);
  if (rangeMatch) {
    const low = Number(rangeMatch[1]);
    const high = Number(rangeMatch[2]);
    if (Number.isFinite(low) && Number.isFinite(high) && low > 0 && high >= low) {
      return Number(((low + high) / 2).toFixed(1));
    }
  }
  const singleMatch = text.match(/(\d+(?:\.\d+)?)\s*kg(?:\s+\w+)?\/ha/i);
  if (singleMatch) {
    const val = Number(singleMatch[1]);
    if (Number.isFinite(val) && val > 0) return val;
  }
  return null;
}

/**
 * Extracts verified Row × Plant spacing (in cm) ONLY when explicitly written in the crop record.
 */
export function parseSpacingCm(text: string): { rowCm: number; plantCm: number } | null {
  if (!text) return null;
  // Matches "60 × 20 cm", "20–22.5 × 5 cm", "90–120 × 45–60 cm", "45 x 5-7 cm"
  const m = text.match(
    /(\d+(?:\.\d+)?)(?:\s*[–\-]\s*(\d+(?:\.\d+)?))?\s*[×xX]\s*(\d+(?:\.\d+)?)(?:\s*[–\-]\s*(\d+(?:\.\d+)?))?\s*cm/i
  );
  if (!m) return null;
  const r1 = Number(m[1]);
  const r2 = m[2] ? Number(m[2]) : r1;
  const p1 = Number(m[3]);
  const p2 = m[4] ? Number(m[4]) : p1;
  if ([r1, r2, p1, p2].some(v => !Number.isFinite(v) || v <= 0)) return null;
  return {
    rowCm: Number(((r1 + r2) / 2).toFixed(1)),
    plantCm: Number(((p1 + p2) / 2).toFixed(1))
  };
}

/**
 * Extracts verified N:P2O5:K2O kg/ha triad ONLY when explicitly specified in the crop's fertilizer record.
 */
export function parseNpkKgHa(text: string): { n: number; p: number; k: number } | null {
  if (!text) return null;
  // Matches e.g. "120:60:40 kg NPK/ha" or "100–120:60:40 kg NPK/ha" or "20:60:40"
  const m = text.match(
    /(\d+(?:\.\d+)?)(?:\s*[–\-]\s*(\d+(?:\.\d+)?))?:(\d+(?:\.\d+)?)(?:\s*[–\-]\s*(\d+(?:\.\d+)?))?:(\d+(?:\.\d+)?)(?:\s*[–\-]\s*(\d+(?:\.\d+)?))?\s*(?:kg)?/i
  );
  if (!m) return null;
  const n = m[2] ? (Number(m[1]) + Number(m[2])) / 2 : Number(m[1]);
  const p = m[4] ? (Number(m[3]) + Number(m[4])) / 2 : Number(m[3]);
  const k = m[6] ? (Number(m[5]) + Number(m[6])) / 2 : Number(m[5]);
  if (![n, p, k].every(v => Number.isFinite(v) && v >= 0)) return null;
  if (n + p + k <= 0) return null;
  return {
    n: Number(n.toFixed(1)),
    p: Number(p.toFixed(1)),
    k: Number(k.toFixed(1))
  };
}

export function buildCropPresets(crops: Crop[]): ParsedCropPreset[] {
  const seen = new Set<string>();
  const rows: StudentAgronomyRow[] = [];
  for (let i = 0; i < crops.length; i++) {
    const crop = crops[i];
    if (!crop || !crop.id || seen.has(crop.id)) continue;
    seen.add(crop.id);
    rows.push(resolveStudentCropRow(crop, rows.length + 1));
  }

  return rows
    .sort((a, b) => a.cropName.localeCompare(b.cropName, 'en', { sensitivity: 'base' }))
    .map(row => ({
      cropId: row.id,
      commonName: row.cropName,
      scientificName: row.botanicalName,
      cropCategory: row.cropCategory,
      season: row.cropSeason,
      rawSeedRate: row.seedRate,
      rawSpacing: row.spacing,
      rawFertilizer: row.fertilizerRecommendation,
      rawIrrigation: row.irrigation,
      rawWaterRequirement: row.crop.waterRequirement || '',
      seedRateKgPerHa: parseSeedRateKgHa(row.seedRate),
      rowSpacingCm: parseSpacingCm(row.spacing)?.rowCm ?? null,
      plantSpacingCm: parseSpacingCm(row.spacing)?.plantCm ?? null,
      npkKgPerHa: parseNpkKgHa(row.fertilizerRecommendation)
    }));
}

export interface CropPresetPatch {
  values: Record<string, string>;
  units: Record<string, string>;
  appliedFromCrop: boolean;
  noteType: 'applied' | 'crop-protection-manual' | 'reference-only';
}

/**
 * Returns ONLY verified numeric overrides from the crop's catalog fields.
 * Strictly NEVER invents pesticide dosages or fertilizer rates when missing.
 */
export function buildPresetPatchForCalculator(
  calculatorId: CalculatorId,
  categoryId: CalculatorCategoryId,
  preset: ParsedCropPreset
): CropPresetPatch {
  // Crop protection NEVER auto-fills chemical dosages
  if (categoryId === 'crop-protection') {
    return {
      values: {},
      units: {},
      appliedFromCrop: false,
      noteType: 'crop-protection-manual'
    };
  }

  if (calculatorId === 'seed-rate' && preset.seedRateKgPerHa) {
    return {
      values: { recommendedRate: String(preset.seedRateKgPerHa) },
      units: { recommendedRate: 'kg_ha' },
      appliedFromCrop: true,
      noteType: 'applied'
    };
  }

  if (calculatorId === 'seed-requirement' && preset.seedRateKgPerHa) {
    return {
      values: { seedRate: String(preset.seedRateKgPerHa) },
      units: { seedRate: 'kg_ha' },
      appliedFromCrop: true,
      noteType: 'applied'
    };
  }

  if (calculatorId === 'plant-population' && preset.rowSpacingCm && preset.plantSpacingCm) {
    return {
      values: {
        rowSpacing: String(preset.rowSpacingCm),
        plantSpacing: String(preset.plantSpacingCm)
      },
      units: { rowSpacing: 'cm', plantSpacing: 'cm' },
      appliedFromCrop: true,
      noteType: 'applied'
    };
  }

  if (calculatorId === 'seed-spacing' && preset.rowSpacingCm) {
    return {
      values: { rowSpacing: String(preset.rowSpacingCm) },
      units: { rowSpacing: 'cm' },
      appliedFromCrop: true,
      noteType: 'applied'
    };
  }

  if (calculatorId === 'npk-fertilizer' && preset.npkKgPerHa) {
    return {
      values: {
        targetN: String(preset.npkKgPerHa.n),
        targetP: String(preset.npkKgPerHa.p),
        targetK: String(preset.npkKgPerHa.k)
      },
      units: { targetN: 'kg_ha', targetP: 'kg_ha', targetK: 'kg_ha' },
      appliedFromCrop: true,
      noteType: 'applied'
    };
  }

  return {
    values: {},
    units: {},
    appliedFromCrop: false,
    noteType: 'reference-only'
  };
}
