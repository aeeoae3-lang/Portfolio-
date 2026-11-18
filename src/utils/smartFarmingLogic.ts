import type { FarmRecord } from '../types';

export interface CropProfitInput {
  cropName: string;
  area: number;
  areaUnit: 'acre' | 'hectare';
  expectedYieldQuintalPerAcre: number;
  marketPricePerQuintalInr: number;
  seedCostInr: number;
  fertilizerCostInr: number;
  irrigationCostInr: number;
  cropProtectionCostInr: number;
  laborAndMachineryCostInr: number;
  otherCostInr: number;
}

export interface CropProfitResult {
  areaInAcres: number;
  totalYieldQuintals: number;
  grossRevenueInr: number;
  totalCostInr: number;
  netProfitInr: number;
  profitPerAcreInr: number;
  costPerQuintalInr: number;
  breakEvenYieldQuintals: number;
  benefitCostRatio: number;
  roiPercent: number;
  profitable: boolean;
}

export function calculateCropProfit(input: CropProfitInput): CropProfitResult {
  const safeArea = Math.max(0, Number.isFinite(input.area) ? input.area : 0);
  const areaInAcres = input.areaUnit === 'hectare' ? safeArea * 2.47105 : safeArea;
  const yieldPerAcre = Math.max(
    0,
    Number.isFinite(input.expectedYieldQuintalPerAcre) ? input.expectedYieldQuintalPerAcre : 0
  );
  const pricePerQ = Math.max(
    0,
    Number.isFinite(input.marketPricePerQuintalInr) ? input.marketPricePerQuintalInr : 0
  );

  const totalCostInr = Math.max(
    0,
    (Number(input.seedCostInr) || 0) +
      (Number(input.fertilizerCostInr) || 0) +
      (Number(input.irrigationCostInr) || 0) +
      (Number(input.cropProtectionCostInr) || 0) +
      (Number(input.laborAndMachineryCostInr) || 0) +
      (Number(input.otherCostInr) || 0)
  );

  const totalYieldQuintals = Number((areaInAcres * yieldPerAcre).toFixed(2));
  const grossRevenueInr = Number((totalYieldQuintals * pricePerQ).toFixed(2));
  const netProfitInr = Number((grossRevenueInr - totalCostInr).toFixed(2));
  const profitPerAcreInr = areaInAcres > 0 ? Number((netProfitInr / areaInAcres).toFixed(2)) : 0;
  const costPerQuintalInr =
    totalYieldQuintals > 0 ? Number((totalCostInr / totalYieldQuintals).toFixed(2)) : 0;
  const breakEvenYieldQuintals = pricePerQ > 0 ? Number((totalCostInr / pricePerQ).toFixed(2)) : 0;
  const benefitCostRatio =
    totalCostInr > 0 ? Number((grossRevenueInr / totalCostInr).toFixed(2)) : 0;
  const roiPercent = totalCostInr > 0 ? Number(((netProfitInr / totalCostInr) * 100).toFixed(1)) : 0;

  return {
    areaInAcres: Number(areaInAcres.toFixed(2)),
    totalYieldQuintals,
    grossRevenueInr,
    totalCostInr: Number(totalCostInr.toFixed(2)),
    netProfitInr,
    profitPerAcreInr,
    costPerQuintalInr,
    breakEvenYieldQuintals,
    benefitCostRatio,
    roiPercent,
    profitable: netProfitInr >= 0
  };
}

export interface CropBotanicalProfile {
  name: string;
  family: string;
  nitrogenRole: 'fixer' | 'heavy_feeder' | 'moderate';
  rootDepth: 'shallow' | 'medium' | 'deep';
}

export const ROTATION_CROP_PROFILES: readonly CropBotanicalProfile[] = [
  { name: 'Rice / Paddy', family: 'Poaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'shallow' },
  { name: 'Wheat', family: 'Poaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'medium' },
  { name: 'Maize', family: 'Poaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'medium' },
  { name: 'Sorghum / Jowar', family: 'Poaceae', nitrogenRole: 'moderate', rootDepth: 'deep' },
  { name: 'Soybean', family: 'Fabaceae', nitrogenRole: 'fixer', rootDepth: 'medium' },
  { name: 'Chickpea / Gram', family: 'Fabaceae', nitrogenRole: 'fixer', rootDepth: 'deep' },
  { name: 'Pigeon Pea / Tur', family: 'Fabaceae', nitrogenRole: 'fixer', rootDepth: 'deep' },
  { name: 'Green Gram / Moong', family: 'Fabaceae', nitrogenRole: 'fixer', rootDepth: 'shallow' },
  { name: 'Black Gram / Urad', family: 'Fabaceae', nitrogenRole: 'fixer', rootDepth: 'shallow' },
  { name: 'Groundnut', family: 'Fabaceae', nitrogenRole: 'fixer', rootDepth: 'medium' },
  { name: 'Cotton', family: 'Malvaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'deep' },
  { name: 'Mustard', family: 'Brassicaceae', nitrogenRole: 'moderate', rootDepth: 'deep' },
  { name: 'Sugarcane', family: 'Poaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'deep' },
  { name: 'Tomato', family: 'Solanaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'medium' },
  { name: 'Potato', family: 'Solanaceae', nitrogenRole: 'heavy_feeder', rootDepth: 'shallow' },
  { name: 'Onion', family: 'Amaryllidaceae', nitrogenRole: 'moderate', rootDepth: 'shallow' },
  { name: 'Okra / Bhindi', family: 'Malvaceae', nitrogenRole: 'moderate', rootDepth: 'medium' }
];

export function findCropBotanicalProfile(cropName: string): CropBotanicalProfile | null {
  const lower = cropName.trim().toLowerCase();
  if (!lower) return null;
  return (
    ROTATION_CROP_PROFILES.find(
      (p) =>
        p.name.toLowerCase() === lower ||
        p.name
          .toLowerCase()
          .split('/')
          .some((part) => part.trim() === lower || lower.includes(part.trim()))
    ) || null
  );
}

export interface RotationEvaluation {
  score: number;
  rating: 'Optimal Rotation' | 'Acceptable With Nutrient Caution' | 'High Pest & Exhaustion Risk';
  warnings: string[];
  benefits: string[];
}

export function evaluateCropRotationSequence(
  kharifCrop: string,
  rabiCrop: string,
  zaidCrop?: string
): RotationEvaluation {
  const sequence = [kharifCrop, rabiCrop, zaidCrop]
    .filter((c): c is string => Boolean(c && c.trim()))
    .map((c) => ({ raw: c.trim(), profile: findCropBotanicalProfile(c) }));

  if (sequence.length < 2) {
    return {
      score: 50,
      rating: 'Acceptable With Nutrient Caution',
      warnings: ['Select at least Kharif and Rabi crops to evaluate botanical rotation balance.'],
      benefits: []
    };
  }

  let score = 70;
  const warnings: string[] = [];
  const benefits: string[] = [];

  for (let i = 0; i < sequence.length - 1; i++) {
    const curr = sequence[i];
    const next = sequence[i + 1];
    if (curr.profile && next.profile) {
      if (curr.profile.family === next.profile.family) {
        score -= 22;
        warnings.push(
          `${curr.raw} followed by ${next.raw} keeps both seasons in the same botanical family (${curr.profile.family}), increasing pest, wilt, and disease carryover risk.`
        );
      } else {
        score += 8;
        benefits.push(
          `Rotating ${curr.raw} (${curr.profile.family}) into ${next.raw} (${next.profile.family}) helps break pest and weed host cycles.`
        );
      }

      if (curr.profile.nitrogenRole === 'heavy_feeder' && next.profile.nitrogenRole === 'heavy_feeder') {
        score -= 12;
        warnings.push(
          `Consecutive heavy nitrogen feeders (${curr.raw} -> ${next.raw}) increase synthetic urea demand unless balanced with FYM/compost or a legume catch crop.`
        );
      }

      if (curr.profile.nitrogenRole === 'fixer' && next.profile.nitrogenRole === 'heavy_feeder') {
        score += 15;
        benefits.push(
          `Biological nitrogen fixation from ${curr.raw} (Fabaceae) enriches soil reserves for the following ${next.raw} crop.`
        );
      }

      if (curr.profile.rootDepth !== next.profile.rootDepth) {
        score += 5;
        benefits.push(
          `Alternating root zones (${curr.profile.rootDepth} -> ${next.profile.rootDepth}) improves moisture and subsoil nutrient scavenging.`
        );
      }
    }
  }

  const hasLegume = sequence.some((s) => s.profile?.nitrogenRole === 'fixer');
  if (!hasLegume) {
    score -= 10;
    warnings.push(
      'No legume (pulse or groundnut) is included in this cycle. Consider adding Moong, Urad, Chickpea, or Soybean for natural soil restoration.'
    );
  }

  const clampedScore = Math.min(100, Math.max(10, score));
  const rating: RotationEvaluation['rating'] =
    clampedScore >= 75
      ? 'Optimal Rotation'
      : clampedScore >= 50
        ? 'Acceptable With Nutrient Caution'
        : 'High Pest & Exhaustion Risk';

  return {
    score: clampedScore,
    rating,
    warnings,
    benefits
  };
}

export interface ExpenseSummary {
  totalExpenseInr: number;
  totalDiaryEntries: number;
  totalRotations: number;
  totalCalendarTasks: number;
  pendingTasks: number;
  byCrop: Array<{ cropName: string; totalInr: number }>;
}

export function summarizeFarmRecords(records: readonly FarmRecord[]): ExpenseSummary {
  let totalExpenseInr = 0;
  let totalDiaryEntries = 0;
  let totalRotations = 0;
  let totalCalendarTasks = 0;
  let pendingTasks = 0;
  const cropTotals = new Map<string, number>();

  for (const r of records) {
    if (r.recordType === 'expense') {
      const amt = Number.isFinite(r.amountInr) ? r.amountInr : 0;
      totalExpenseInr += amt;
      const key = (r.cropName || 'General Farm').trim();
      cropTotals.set(key, (cropTotals.get(key) || 0) + amt);
    } else if (r.recordType === 'diary') {
      totalDiaryEntries += 1;
    } else if (r.recordType === 'rotation') {
      totalRotations += 1;
    } else if (r.recordType === 'calendar') {
      totalCalendarTasks += 1;
      if ((r.status || '').toLowerCase() !== 'completed') {
        pendingTasks += 1;
      }
    }
  }

  const byCrop = Array.from(cropTotals.entries())
    .map(([cropName, totalInr]) => ({ cropName, totalInr: Number(totalInr.toFixed(2)) }))
    .sort((a, b) => b.totalInr - a.totalInr);

  return {
    totalExpenseInr: Number(totalExpenseInr.toFixed(2)),
    totalDiaryEntries,
    totalRotations,
    totalCalendarTasks,
    pendingTasks,
    byCrop
  };
}

export interface SeedVarietySpec {
  id: string;
  crop: string;
  varietyName: string;
  maturityDays: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'Kharif / Rabi';
  suitableRegions: string;
  potentialYieldQtlPerHa: string;
  resistanceHighlights: string;
  keyTrait: string;
}

export const VERIFIED_SEED_VARIETIES: readonly SeedVarietySpec[] = [
  {
    id: 'wheat-hd2967',
    crop: 'Wheat',
    varietyName: 'HD 2967',
    maturityDays: '140-145 days',
    season: 'Rabi',
    suitableRegions: 'North Western & North Eastern Plains (Punjab, Haryana, UP, Bihar)',
    potentialYieldQtlPerHa: '50-55 q/ha',
    resistanceHighlights: 'Tolerant to yellow & brown rust races',
    keyTrait: 'Widely adapted timely-sown bread wheat cultivar'
  },
  {
    id: 'wheat-gw322',
    crop: 'Wheat',
    varietyName: 'GW 322',
    maturityDays: '115-120 days',
    season: 'Rabi',
    suitableRegions: 'Central & Peninsular Zone (MP, Gujarat, Maharashtra)',
    potentialYieldQtlPerHa: '45-50 q/ha',
    resistanceHighlights: 'Resistant to stem & leaf rust',
    keyTrait: 'Bold amber grain, high chapati quality'
  },
  {
    id: 'rice-mtu1010',
    crop: 'Rice',
    varietyName: 'MTU 1010 (Cottondora Sannalu)',
    maturityDays: '120-125 days',
    season: 'Kharif / Rabi',
    suitableRegions: 'Andhra Pradesh, Telangana, Chhattisgarh, Maharashtra',
    potentialYieldQtlPerHa: '55-60 q/ha',
    resistanceHighlights: 'Tolerant to blast & Brown Planthopper (BPH)',
    keyTrait: 'Short duration, non-lodging long slender grain'
  },
  {
    id: 'rice-pb1121',
    crop: 'Rice',
    varietyName: 'Pusa Basmati 1121',
    maturityDays: '140-145 days',
    season: 'Kharif',
    suitableRegions: 'Punjab, Haryana, Western UP, Uttarakhand',
    potentialYieldQtlPerHa: '40-45 q/ha',
    resistanceHighlights: 'Needs bacterial blight scouting in humid monsoon',
    keyTrait: 'Extra-long slender aromatic basmati grain (export grade)'
  },
  {
    id: 'soybean-js335',
    crop: 'Soybean',
    varietyName: 'JS 335',
    maturityDays: '95-100 days',
    season: 'Kharif',
    suitableRegions: 'Madhya Pradesh, Vidarbha & Marathwada (Maharashtra)',
    potentialYieldQtlPerHa: '20-25 q/ha',
    resistanceHighlights: 'Moderate tolerance to bacterial pustule & girdle beetle',
    keyTrait: 'Stable benchmark variety for rainfed black soil belts'
  },
  {
    id: 'soybean-js9560',
    crop: 'Soybean',
    varietyName: 'JS 95-60',
    maturityDays: '82-88 days',
    season: 'Kharif',
    suitableRegions: 'Central India & Malwa Plateau',
    potentialYieldQtlPerHa: '18-22 q/ha',
    resistanceHighlights: 'Escapes late-season moisture stress due to early maturity',
    keyTrait: 'Extra-early maturity enabling timely Rabi wheat/chickpea sowing'
  },
  {
    id: 'chickpea-jg11',
    crop: 'Chickpea',
    varietyName: 'JG 11',
    maturityDays: '95-100 days',
    season: 'Rabi',
    suitableRegions: 'MP, Maharashtra, Karnataka, Andhra Pradesh',
    potentialYieldQtlPerHa: '18-22 q/ha',
    resistanceHighlights: 'Wilt resistant (Fusarium wilt)',
    keyTrait: 'Bold desi seed suited for rainfed & protective irrigation'
  },
  {
    id: 'chickpea-vijay',
    crop: 'Chickpea',
    varietyName: 'Vijay (Phule G-81-1-1)',
    maturityDays: '105-110 days',
    season: 'Rabi',
    suitableRegions: 'Maharashtra & Central Zone irrigated/rainfed belts',
    potentialYieldQtlPerHa: '18-24 q/ha',
    resistanceHighlights: 'Strong Fusarium wilt resistance & terminal drought tolerance',
    keyTrait: 'High pod-bearing density for medium-black soils'
  }
];
