export type NutrientRating = 'Low' | 'Medium' | 'High';

export interface SoilAnalysisInput {
  ph: number;
  ec: number;
  nitrogenKgHa: number;
  phosphorusKgHa: number;
  potassiumKgHa: number;
  organicCarbonPct: number;
}

export interface SoilAnalysisResult {
  phStatus:
    | 'Strongly Acidic'
    | 'Slightly Acidic'
    | 'Neutral (Optimal)'
    | 'Slightly Alkaline'
    | 'Strongly Alkaline / Sodic';
  ecStatus:
    | 'Normal (Non-Saline)'
    | 'Caution (Salt-Sensitive Crops)'
    | 'Saline (Yield Risk)'
    | 'Highly Saline';
  nitrogenStatus: NutrientRating;
  phosphorusStatus: NutrientRating;
  potassiumStatus: NutrientRating;
  organicCarbonStatus: NutrientRating;
  healthIndexScore: number;
  recommendations: string[];
  summaryText: string;
}

/**
 * Classifies soil laboratory values using ICAR / Soil Health Card Portal standard Indian thresholds.
 */
export function analyzeSoilParameters(input: SoilAnalysisInput): SoilAnalysisResult {
  const ph = Math.min(14, Math.max(0, Number.isFinite(input.ph) ? input.ph : 7.0));
  const ec = Math.max(0, Number.isFinite(input.ec) ? input.ec : 0.4);
  const n = Math.max(0, Number.isFinite(input.nitrogenKgHa) ? input.nitrogenKgHa : 0);
  const p = Math.max(0, Number.isFinite(input.phosphorusKgHa) ? input.phosphorusKgHa : 0);
  const k = Math.max(0, Number.isFinite(input.potassiumKgHa) ? input.potassiumKgHa : 0);
  const oc = Math.max(0, Number.isFinite(input.organicCarbonPct) ? input.organicCarbonPct : 0);

  const phStatus: SoilAnalysisResult['phStatus'] =
    ph < 5.5
      ? 'Strongly Acidic'
      : ph < 6.5
        ? 'Slightly Acidic'
        : ph <= 7.5
          ? 'Neutral (Optimal)'
          : ph <= 8.5
            ? 'Slightly Alkaline'
            : 'Strongly Alkaline / Sodic';

  const ecStatus: SoilAnalysisResult['ecStatus'] =
    ec < 1.0
      ? 'Normal (Non-Saline)'
      : ec <= 2.0
        ? 'Caution (Salt-Sensitive Crops)'
        : ec <= 4.0
          ? 'Saline (Yield Risk)'
          : 'Highly Saline';

  const nitrogenStatus: NutrientRating = n < 280 ? 'Low' : n <= 560 ? 'Medium' : 'High';
  const phosphorusStatus: NutrientRating = p < 10 ? 'Low' : p <= 25 ? 'Medium' : 'High';
  const potassiumStatus: NutrientRating = k < 110 ? 'Low' : k <= 280 ? 'Medium' : 'High';
  const organicCarbonStatus: NutrientRating = oc < 0.5 ? 'Low' : oc <= 0.75 ? 'Medium' : 'High';

  const recommendations: string[] = [];
  let score = 100;

  if (ph < 5.5) {
    score -= 20;
    recommendations.push(
      'Acidic soil (pH < 5.5): Apply agricultural lime (CaCO3) or dolomite based on soil buffer test and incorporate well-decomposed FYM before sowing.'
    );
  } else if (ph < 6.5) {
    score -= 8;
    recommendations.push(
      'Slightly acidic soil (pH 5.5-6.4): Suitable for tea, potato, rice, and pulses; maintain organic matter to buffer acidity.'
    );
  } else if (ph > 8.5) {
    score -= 22;
    recommendations.push(
      'Strongly alkaline/sodic soil (pH > 8.5): Apply agricultural gypsum (CaSO4) as per Gypsum Requirement test alongside heavy leaching and green manuring (Dhaincha).'
    );
  } else if (ph > 7.5) {
    score -= 10;
    recommendations.push(
      'Slightly alkaline soil (pH 7.6-8.5): Monitor micronutrient availability (Zinc and Iron); use ZnSO4 or chelated Fe-EDDHA when deficiency symptoms appear.'
    );
  }

  if (ec > 2.0) {
    score -= 20;
    recommendations.push(
      'Elevated soil salinity (EC > 2.0 dS/m): Improve sub-surface drainage, leach salts with good-quality irrigation water before planting, and avoid saline-sensitive pulses.'
    );
  } else if (ec >= 1.0) {
    score -= 8;
    recommendations.push(
      'Moderate EC (1.0-2.0 dS/m): Germination of sensitive pulses and vegetables may dip; prefer drip irrigation to push salts away from the root zone.'
    );
  }

  if (organicCarbonStatus === 'Low') {
    score -= 15;
    recommendations.push(
      'Low Organic Carbon (< 0.50%): Incorporate 5-10 tonnes/ha of FYM/compost, crop residues, or green manure (Sunhemp/Dhaincha) to rebuild soil microbes.'
    );
  }

  if (nitrogenStatus === 'Low') {
    score -= 10;
    recommendations.push(
      'Low Available Nitrogen (< 280 kg/ha): Increase split N application by ~20-25% above baseline recommendation or pair with Rhizobium/Azotobacter biofertilizer.'
    );
  }
  if (phosphorusStatus === 'Low') {
    score -= 10;
    recommendations.push(
      'Low Available Phosphorus (< 10 kg/ha): Band-place DAP or SSP near the seed furrow at basal stage and inoculate with PSB (Phosphate Solubilizing Bacteria).'
    );
  }
  if (potassiumStatus === 'Low') {
    score -= 10;
    recommendations.push(
      'Low Available Potassium (< 110 kg/ha): Supplement basal Muriate of Potash (MOP) or Sulfate of Potash (SOP) to strengthen drought tolerance and grain weight.'
    );
  }

  if (recommendations.length === 0) {
    recommendations.push(
      'Soil parameters are within balanced optimal ranges. Follow standard crop-specific basal and split nutrient schedules and retest every 2 years.'
    );
  }

  return {
    phStatus,
    ecStatus,
    nitrogenStatus,
    phosphorusStatus,
    potassiumStatus,
    organicCarbonStatus,
    healthIndexScore: Math.max(15, Math.min(100, score)),
    recommendations,
    summaryText: recommendations.join(' ')
  };
}

export interface SoilTypeProfile {
  name: string;
  regions: string;
  textureAndRetention: string;
  typicalPhRange: string;
  majorCrops: string;
  managementTip: string;
}

export const INDIAN_SOIL_TYPES: readonly SoilTypeProfile[] = [
  {
    name: 'Black Cotton Soil (Vertisol / Regur)',
    regions: 'Maharashtra, Madhya Pradesh, Gujarat, Northern Karnataka, Telangana',
    textureAndRetention: 'Deep clay-rich (>35% smectite clay); swells when wet, cracks deeply when dry, high moisture holding capacity.',
    typicalPhRange: '7.2 - 8.5',
    majorCrops: 'Cotton, Soybean, Pigeon Pea, Sorghum, Chickpea, Sugarcane',
    managementTip: 'Provide broad-bed furrow (BBF) drainage in monsoon and supplement Sulphur & Zinc in calcareous belts.'
  },
  {
    name: 'Alluvial Soil (Inceptisol / Entisol)',
    regions: 'Indo-Gangetic Plains (Punjab, Haryana, UP, Bihar, West Bengal) & Coastal Deltas',
    textureAndRetention: 'Sandy loam to clay loam; deep fertile profiles rich in Potash and Lime.',
    typicalPhRange: '6.5 - 8.2',
    majorCrops: 'Rice, Wheat, Sugarcane, Maize, Potato, Pulses, Mustard',
    managementTip: 'Prevent subsoil hardpan by periodic chiseling and replenish Organic Carbon via residue incorporation instead of burning.'
  },
  {
    name: 'Red & Yellow Soil (Alfisol)',
    regions: 'Tamil Nadu, Karnataka, Odisha, Jharkhand, Chhattisgarh, Eastern MP',
    textureAndRetention: 'Sandy to loamy porous structure; drains quickly with lower water retention than black soils.',
    typicalPhRange: '5.5 - 6.8',
    majorCrops: 'Groundnut, Finger Millet (Ragi), Pigeon Pea, Maize, Pulses, Tobacco',
    managementTip: 'Use mulching + micro-irrigation to conserve moisture and apply lime where pH falls below 5.5.'
  },
  {
    name: 'Laterite Soil (Ultisol / Oxisol)',
    regions: 'Western Ghats (Konkan, Kerala, Coastal Karnataka), Assam, Meghalaya',
    textureAndRetention: 'Iron and aluminum-rich leached porous profile; low N, P, K, and Ca reserves.',
    typicalPhRange: '4.8 - 6.0',
    majorCrops: 'Cashew, Tea, Coffee, Rubber, Coconut, Spice crops, Tapioca',
    managementTip: 'Heavy organic compost, rock phosphate, and dolomitic lime give strong yield responses.'
  },
  {
    name: 'Arid / Desert Soil (Aridisol)',
    regions: 'Western Rajasthan, Kutch (Gujarat), Southern Haryana',
    textureAndRetention: 'Coarse sandy texture with rapid drainage, low organic matter, often saline/calcareous sub-layers.',
    typicalPhRange: '7.8 - 8.8',
    majorCrops: 'Pearl Millet (Bajra), Cluster Bean (Guar), Moth Bean, Cumin, Mustard, Pomegranate',
    managementTip: 'Drip irrigation, windbreak shelterbelts, and vermicompost enrichment dramatically improve establishment.'
  },
  {
    name: 'Mountain / Forest Soil',
    regions: 'Himachal Pradesh, Uttarakhand, Jammu & Kashmir, Sikkim, Northeast Hills',
    textureAndRetention: 'Shallow gravelly loam rich in surface humus on terraced hill slopes.',
    typicalPhRange: '5.0 - 6.5',
    majorCrops: 'Apple, Saffron, Temperate Fruits, Tea, Cardamom, Buckwheat, Maize',
    managementTip: 'Bench terracing, contour bunding, and cover crops prevent topsoil erosion during heavy rains.'
  }
];

export const SOIL_HEALTH_CARD_PARAMS = [
  { group: 'Primary Macronutrients', items: ['Available Nitrogen (N)', 'Available Phosphorus (P)', 'Available Potassium (K)'] },
  { group: 'Secondary Macronutrient', items: ['Available Sulphur (S)'] },
  { group: 'Micronutrients', items: ['Zinc (Zn)', 'Boron (B)', 'Iron (Fe)', 'Manganese (Mn)', 'Copper (Cu)'] },
  { group: 'Physical & Chemical Indicators', items: ['Soil Reaction (pH)', 'Electrical Conductivity (EC)', 'Organic Carbon (OC%)'] }
] as const;
