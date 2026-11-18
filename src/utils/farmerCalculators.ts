import { AppLanguage } from './i18n';
import {
  CALCULATOR_COPY,
  CATEGORY_COPY,
  CalculatorCategoryId,
  CalculatorId,
  LocalizedText,
  getCalculatorHubUi,
  pickText
} from './farmerCalculatorI18n';

export const SQM_PER_HECTARE = 10000;
export const SQM_PER_ACRE = 4046.8564224;
export const SQM_PER_SQFT = 0.09290304;
export const SQM_PER_GUNTHA = 101.17141056;
export const ACRES_PER_HECTARE = SQM_PER_HECTARE / SQM_PER_ACRE; // ~2.4710538
export const HP_TO_KW = 0.745699872;

export interface CalculatorUnitOption {
  value: string;
  label: LocalizedText;
}

export interface CalculatorInputField {
  key: string;
  label: LocalizedText;
  placeholder: string;
  defaultValue: string;
  unitOptions?: CalculatorUnitOption[];
  defaultUnit?: string;
  selectOptions?: CalculatorUnitOption[];
  validation: 'positive' | 'nonNegative' | 'percent1to100' | 'percent0to100';
  step?: string;
  min?: string;
  max?: string;
}

export interface CalculatorWorkedExample {
  index: 0 | 1;
  title: LocalizedText;
  values: Record<string, string>;
  units: Record<string, string>;
}

export interface FarmerCalculatorDefinition {
  id: CalculatorId;
  categoryId: CalculatorCategoryId;
  title: LocalizedText;
  shortDesc: LocalizedText;
  keywords: LocalizedText;
  formulaText: LocalizedText;
  safetyType: 'general' | 'soil-test' | 'pesticide-label';
  inputs: CalculatorInputField[];
  examples: [CalculatorWorkedExample, CalculatorWorkedExample];
}

export interface CalculatorCategoryInfo {
  id: CalculatorCategoryId;
  title: LocalizedText;
  shortDesc: LocalizedText;
  calculatorIds: CalculatorId[];
}

export interface CalculationResultMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface CalculationSuccessOutput {
  ok: true;
  primaryMetric: CalculationResultMetric;
  secondaryMetrics: CalculationResultMetric[];
  formula: string;
  steps: string[];
  advisoryNote: string;
}

export interface CalculationErrorOutput {
  ok: false;
  error: string;
}

export type CalculationOutcome = CalculationSuccessOutput | CalculationErrorOutput;

// Strictly ONLY the 4 requested categories
export const CALCULATOR_CATEGORIES: CalculatorCategoryInfo[] = [
  {
    id: 'seeds-sowing',
    title: CATEGORY_COPY['seeds-sowing'].title,
    shortDesc: CATEGORY_COPY['seeds-sowing'].shortDesc,
    calculatorIds: [
      'seed-rate',
      'seed-requirement',
      'plant-population',
      'seed-germination',
      'seed-spacing'
    ]
  },
  {
    id: 'fertilizers-nutrients',
    title: CATEGORY_COPY['fertilizers-nutrients'].title,
    shortDesc: CATEGORY_COPY['fertilizers-nutrients'].shortDesc,
    calculatorIds: [
      'npk-fertilizer',
      'fertilizer-quantity',
      'fertilizer-bag',
      'nutrient-requirement',
      'fertilizer-cost'
    ]
  },
  {
    id: 'crop-protection',
    title: CATEGORY_COPY['crop-protection'].title,
    shortDesc: CATEGORY_COPY['crop-protection'].shortDesc,
    calculatorIds: [
      'pesticide-dose',
      'spray-solution',
      'spray-tank',
      'chemical-quantity'
    ]
  },
  {
    id: 'irrigation-water',
    title: CATEGORY_COPY['irrigation-water'].title,
    shortDesc: CATEGORY_COPY['irrigation-water'].shortDesc,
    calculatorIds: [
      'irrigation-water',
      'drip-irrigation',
      'water-pump',
      'irrigation-time',
      'rainwater-harvesting'
    ]
  }
];

const AREA_UNITS: CalculatorUnitOption[] = [
  { value: 'acre', label: { en: 'Acre', hi: 'एकड़', mr: 'एकर' } },
  { value: 'hectare', label: { en: 'Hectare (ha)', hi: 'हेक्टेयर (ha)', mr: 'हेक्टर (ha)' } },
  { value: 'sqm', label: { en: 'Sq. Meter (m²)', hi: 'वर्ग मीटर (m²)', mr: 'चौ. मीटर (m²)' } },
  { value: 'guntha', label: { en: 'Guntha', hi: 'गुंठा', mr: 'गुंठा' } }
];

const CATCHMENT_AREA_UNITS: CalculatorUnitOption[] = [
  { value: 'sqm', label: { en: 'Sq. Meter (m²)', hi: 'वर्ग मीटर (m²)', mr: 'चौ. मीटर (m²)' } },
  { value: 'sqft', label: { en: 'Sq. Feet (ft²)', hi: 'वर्ग फुट (ft²)', mr: 'चौ. फूट (ft²)' } },
  { value: 'acre', label: { en: 'Acre', hi: 'एकड़', mr: 'एकर' } }
];

const RATE_PER_AREA_UNITS: CalculatorUnitOption[] = [
  { value: 'kg_acre', label: { en: 'kg / Acre', hi: 'किग्रा / एकड़', mr: 'किलो / एकर' } },
  { value: 'kg_ha', label: { en: 'kg / Hectare', hi: 'किग्रा / हेक्टेयर', mr: 'किलो / हेक्टर' } }
];

const SPACING_UNITS: CalculatorUnitOption[] = [
  { value: 'cm', label: { en: 'cm', hi: 'सेमी', mr: 'सेमी' } },
  { value: 'm', label: { en: 'meter (m)', hi: 'मीटर (m)', mr: 'मीटर (m)' } },
  { value: 'inch', label: { en: 'inch', hi: 'इंच', mr: 'इंच' } }
];

const DEPTH_UNITS: CalculatorUnitOption[] = [
  { value: 'mm', label: { en: 'mm', hi: 'मिमी (mm)', mr: 'मिमी (mm)' } },
  { value: 'cm', label: { en: 'cm', hi: 'सेमी (cm)', mr: 'सेमी (cm)' } },
  { value: 'inch', label: { en: 'inch', hi: 'इंच', mr: 'इंच' } }
];

export function convertAreaToSqm(value: number, unit: string): number {
  switch (unit) {
    case 'hectare':
      return value * SQM_PER_HECTARE;
    case 'sqm':
      return value;
    case 'sqft':
      return value * SQM_PER_SQFT;
    case 'guntha':
      return value * SQM_PER_GUNTHA;
    case 'acre':
    default:
      return value * SQM_PER_ACRE;
  }
}

export function convertRateToKgPerHa(value: number, unit: string): number {
  if (unit === 'kg_ha') return value;
  return value * ACRES_PER_HECTARE; // kg_acre -> kg_ha
}

export function convertSpacingToMeters(value: number, unit: string): number {
  switch (unit) {
    case 'm':
      return value;
    case 'inch':
      return value * 0.0254;
    case 'cm':
    default:
      return value / 100;
  }
}

export function convertDepthToMm(value: number, unit: string): number {
  switch (unit) {
    case 'cm':
      return value * 10;
    case 'inch':
      return value * 25.4;
    case 'mm':
    default:
      return value;
  }
}

export function convertFlowToLitersPerHour(value: number, unit: string): number {
  switch (unit) {
    case 'l_s':
      return value * 3600;
    case 'l_min':
      return value * 60;
    case 'm3_hr':
      return value * 1000;
    case 'l_hr':
    default:
      return value;
  }
}

export function convertVolumeToLiters(value: number, unit: string): number {
  if (unit === 'm3') return value * 1000;
  if (unit === 'ml') return value / 1000;
  return value; // liters
}

export function formatNum(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) return '0';
  const rounded = Number(value.toFixed(decimals));
  return rounded.toLocaleString('en-IN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals
  });
}

export function formatHoursMinutes(hours: number, lang: AppLanguage): string {
  if (!Number.isFinite(hours) || hours < 0) return '0 min';
  const totalMinutes = Math.round(hours * 60);
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  if (lang === 'hi') return `${h} घंटे ${m} मिनट`;
  if (lang === 'mr') return `${h} तास ${m} मिनिटे`;
  return `${h} hrs ${m} mins`;
}

function buildDef(
  id: CalculatorId,
  categoryId: CalculatorCategoryId,
  safetyType: FarmerCalculatorDefinition['safetyType'],
  inputs: CalculatorInputField[],
  examples: [CalculatorWorkedExample, CalculatorWorkedExample]
): FarmerCalculatorDefinition {
  const copy = CALCULATOR_COPY[id];
  return {
    id,
    categoryId,
    title: copy.title,
    shortDesc: copy.shortDesc,
    keywords: copy.keywords,
    formulaText: copy.formulaText,
    safetyType,
    inputs,
    examples
  };
}

export const FARMER_CALCULATORS: FarmerCalculatorDefinition[] = [
  // =========================================================
  // 1. SEEDS & SOWING (5)
  // =========================================================
  buildDef(
    'seed-rate',
    'seeds-sowing',
    'general',
    [
      {
        key: 'recommendedRate',
        label: {
          en: 'Standard Recommended Seed Rate',
          hi: 'अनुशंसित मानक बीज दर',
          mr: 'शिफारस केलेला मानक बियाणे दर'
        },
        placeholder: 'e.g. 40',
        defaultValue: '40',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'germinationPct',
        label: {
          en: 'Actual Seed Germination (%)',
          hi: 'वास्तविक बीज अंकुरण (%)',
          mr: 'प्रत्यक्ष बियाणे उगवण (%)'
        },
        placeholder: 'e.g. 85',
        defaultValue: '85',
        validation: 'percent1to100',
        step: '1',
        min: '1',
        max: '100'
      },
      {
        key: 'purityPct',
        label: {
          en: 'Seed Purity (%)',
          hi: 'बीज शुद्धता (%)',
          mr: 'बियाणे शुद्धता (%)'
        },
        placeholder: 'e.g. 98',
        defaultValue: '98',
        validation: 'percent1to100',
        step: '0.5',
        min: '1',
        max: '100'
      },
      {
        key: 'safetyMarginPct',
        label: {
          en: 'Field Loss / Gap-Filling Margin (%)',
          hi: 'खेत क्षति / गैप-फिलिंग अतिरिक्त (%)',
          mr: 'नुकसान / नांगे भरण्यासाठी अतिरिक्त (%)'
        },
        placeholder: 'e.g. 5',
        defaultValue: '5',
        validation: 'percent0to100',
        step: '1',
        min: '0',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['seed-rate'].exampleTitles[0],
        values: { recommendedRate: '40', germinationPct: '85', purityPct: '98', safetyMarginPct: '5' },
        units: { recommendedRate: 'kg_acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['seed-rate'].exampleTitles[1],
        values: { recommendedRate: '75', germinationPct: '75', purityPct: '96', safetyMarginPct: '5' },
        units: { recommendedRate: 'kg_ha' }
      }
    ]
  ),

  buildDef(
    'seed-requirement',
    'seeds-sowing',
    'general',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 3.5',
        defaultValue: '3.5',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'seedRate',
        label: { en: 'Seed Rate', hi: 'बीज दर', mr: 'बियाणे दर' },
        placeholder: 'e.g. 30',
        defaultValue: '30',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_acre',
        validation: 'positive',
        step: '0.5'
      },
      {
        key: 'bufferPct',
        label: {
          en: 'Resowing / Buffer Allowance (%)',
          hi: 'अतिरिक्त बफर बीज (%)',
          mr: 'राखीव बियाणे प्रमाण (%)'
        },
        placeholder: 'e.g. 5',
        defaultValue: '5',
        validation: 'percent0to100',
        step: '1',
        min: '0',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['seed-requirement'].exampleTitles[0],
        values: { area: '3.5', seedRate: '30', bufferPct: '5' },
        units: { area: 'acre', seedRate: 'kg_acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['seed-requirement'].exampleTitles[1],
        values: { area: '2', seedRate: '45', bufferPct: '0' },
        units: { area: 'hectare', seedRate: 'kg_ha' }
      }
    ]
  ),

  buildDef(
    'plant-population',
    'seeds-sowing',
    'general',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        unitOptions: AREA_UNITS,
        defaultUnit: 'hectare',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'rowSpacing',
        label: { en: 'Row-to-Row Spacing', hi: 'कतार से कतार दूरी', mr: 'दोन ओळींतील अंतर' },
        placeholder: 'e.g. 90',
        defaultValue: '90',
        unitOptions: SPACING_UNITS,
        defaultUnit: 'cm',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'plantSpacing',
        label: { en: 'Plant-to-Plant Spacing', hi: 'पौधे से पौधे की दूरी', mr: 'दोन रोपांतील अंतर' },
        placeholder: 'e.g. 45',
        defaultValue: '45',
        unitOptions: SPACING_UNITS,
        defaultUnit: 'cm',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'survivalPct',
        label: {
          en: 'Expected Germination / Survival (%)',
          hi: 'अपेक्षित जीवित पौधे (%)',
          mr: 'अपेक्षित उगवण / टिकाव (%)'
        },
        placeholder: 'e.g. 92',
        defaultValue: '92',
        validation: 'percent1to100',
        step: '1',
        min: '1',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['plant-population'].exampleTitles[0],
        values: { area: '1', rowSpacing: '90', plantSpacing: '45', survivalPct: '92' },
        units: { area: 'hectare', rowSpacing: 'cm', plantSpacing: 'cm' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['plant-population'].exampleTitles[1],
        values: { area: '2', rowSpacing: '60', plantSpacing: '20', survivalPct: '90' },
        units: { area: 'acre', rowSpacing: 'cm', plantSpacing: 'cm' }
      }
    ]
  ),

  buildDef(
    'seed-germination',
    'seeds-sowing',
    'general',
    [
      {
        key: 'totalSeeds',
        label: { en: 'Total Seeds Tested', hi: 'परीक्षण किए गए कुल बीज', mr: 'तपासलेले एकूण बियाणे' },
        placeholder: 'e.g. 100',
        defaultValue: '100',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'germinatedSeeds',
        label: { en: 'Normal Germinated Seeds', hi: 'सामान्य अंकुरित बीज', mr: 'निरोगी उगवलेले बियाणे' },
        placeholder: 'e.g. 86',
        defaultValue: '86',
        validation: 'nonNegative',
        step: '1'
      },
      {
        key: 'standardThreshold',
        label: {
          en: 'Crop Standard Benchmark (%)',
          hi: 'फसल मानक अंकुरण सीमा (%)',
          mr: 'पीक मानक उगवण मर्यादा (%)'
        },
        placeholder: 'e.g. 80',
        defaultValue: '80',
        validation: 'percent1to100',
        step: '1',
        min: '1',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['seed-germination'].exampleTitles[0],
        values: { totalSeeds: '100', germinatedSeeds: '86', standardThreshold: '85' },
        units: {}
      },
      {
        index: 1,
        title: CALCULATOR_COPY['seed-germination'].exampleTitles[1],
        values: { totalSeeds: '200', germinatedSeeds: '132', standardThreshold: '80' },
        units: {}
      }
    ]
  ),

  buildDef(
    'seed-spacing',
    'seeds-sowing',
    'general',
    [
      {
        key: 'targetPopulation',
        label: { en: 'Target Plant Population', hi: 'लक्षित पौध संख्या', mr: 'इच्छित रोप संख्या' },
        placeholder: 'e.g. 75000',
        defaultValue: '75000',
        unitOptions: [
          { value: 'per_ha', label: { en: 'Plants / Hectare', hi: 'पौधे / हेक्टेयर', mr: 'रोपे / हेक्टर' } },
          { value: 'per_acre', label: { en: 'Plants / Acre', hi: 'पौधे / एकड़', mr: 'रोपे / एकर' } }
        ],
        defaultUnit: 'per_ha',
        validation: 'positive',
        step: '100'
      },
      {
        key: 'rowSpacing',
        label: { en: 'Row-to-Row Spacing', hi: 'कतार से कतार दूरी', mr: 'ओळीतील अंतर' },
        placeholder: 'e.g. 60',
        defaultValue: '60',
        unitOptions: SPACING_UNITS,
        defaultUnit: 'cm',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'seedsPerHill',
        label: { en: 'Seeds per Hill / Spot', hi: 'प्रति स्थान बीज संख्या', mr: 'प्रति ठिकाणी बियाणे' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        validation: 'positive',
        step: '1'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['seed-spacing'].exampleTitles[0],
        values: { targetPopulation: '75000', rowSpacing: '60', seedsPerHill: '1' },
        units: { targetPopulation: 'per_ha', rowSpacing: 'cm' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['seed-spacing'].exampleTitles[1],
        values: { targetPopulation: '30000', rowSpacing: '45', seedsPerHill: '1' },
        units: { targetPopulation: 'per_acre', rowSpacing: 'cm' }
      }
    ]
  ),

  // =========================================================
  // 2. FERTILIZERS & NUTRIENTS (5)
  // =========================================================
  buildDef(
    'npk-fertilizer',
    'fertilizers-nutrients',
    'soil-test',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        unitOptions: AREA_UNITS,
        defaultUnit: 'hectare',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'targetN',
        label: { en: 'Recommended Nitrogen (N)', hi: 'अनुशंसित नाइट्रोजन (N)', mr: 'शिफारस नत्र (N)' },
        placeholder: 'e.g. 100',
        defaultValue: '100',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_ha',
        validation: 'nonNegative',
        step: '1'
      },
      {
        key: 'targetP',
        label: { en: 'Recommended Phosphorus (P₂O₅)', hi: 'अनुशंसित फॉस्फोरस (P₂O₅)', mr: 'शिफारस स्फुरद (P₂O₅)' },
        placeholder: 'e.g. 50',
        defaultValue: '50',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_ha',
        validation: 'nonNegative',
        step: '1'
      },
      {
        key: 'targetK',
        label: { en: 'Recommended Potash (K₂O)', hi: 'अनुशंसित पोटाश (K₂O)', mr: 'शिफारस पालाश (K₂O)' },
        placeholder: 'e.g. 50',
        defaultValue: '50',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_ha',
        validation: 'nonNegative',
        step: '1'
      },
      {
        key: 'phosphorusSource',
        label: { en: 'Phosphorus Source', hi: 'फॉस्फोरस खाद स्रोत', mr: 'स्फुरद खत स्रोत' },
        placeholder: 'dap',
        defaultValue: 'dap',
        selectOptions: [
          {
            value: 'dap',
            label: {
              en: 'DAP (18% N, 46% P₂O₅)',
              hi: 'DAP (18% N, 46% P₂O₅)',
              mr: 'DAP (18% N, 46% P₂O₅)'
            }
          },
          {
            value: 'ssp',
            label: {
              en: 'SSP (0% N, 16% P₂O₅)',
              hi: 'SSP (0% N, 16% P₂O₅)',
              mr: 'SSP (0% N, 16% P₂O₅)'
            }
          }
        ],
        validation: 'nonNegative'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['npk-fertilizer'].exampleTitles[0],
        values: { area: '1', targetN: '100', targetP: '50', targetK: '50', phosphorusSource: 'dap' },
        units: { area: 'hectare', targetN: 'kg_ha', targetP: 'kg_ha', targetK: 'kg_ha' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['npk-fertilizer'].exampleTitles[1],
        values: { area: '2', targetN: '12', targetP: '24', targetK: '12', phosphorusSource: 'ssp' },
        units: { area: 'acre', targetN: 'kg_acre', targetP: 'kg_acre', targetK: 'kg_acre' }
      }
    ]
  ),

  buildDef(
    'fertilizer-quantity',
    'fertilizers-nutrients',
    'soil-test',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 2',
        defaultValue: '2',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'nutrientDose',
        label: { en: 'Required Nutrient Dose', hi: 'आवश्यक शुद्ध पोषक मात्रा', mr: 'आवश्यक शुद्ध अन्नद्रव्य मात्रा' },
        placeholder: 'e.g. 46',
        defaultValue: '46',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_acre',
        validation: 'positive',
        step: '0.5'
      },
      {
        key: 'nutrientPct',
        label: {
          en: 'Nutrient Content in Fertilizer (%)',
          hi: 'उर्वरक में पोषक तत्व प्रतिशत (%)',
          mr: 'खतातील अन्नद्रव्य टक्केवारी (%)'
        },
        placeholder: 'e.g. 46 (Urea), 16 (SSP), 60 (MOP)',
        defaultValue: '46',
        validation: 'percent1to100',
        step: '0.5',
        min: '1',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['fertilizer-quantity'].exampleTitles[0],
        values: { area: '2', nutrientDose: '46', nutrientPct: '46' },
        units: { area: 'acre', nutrientDose: 'kg_acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['fertilizer-quantity'].exampleTitles[1],
        values: { area: '1', nutrientDose: '40', nutrientPct: '16' },
        units: { area: 'hectare', nutrientDose: 'kg_ha' }
      }
    ]
  ),

  buildDef(
    'fertilizer-bag',
    'fertilizers-nutrients',
    'soil-test',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 5',
        defaultValue: '5',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'dosePerArea',
        label: { en: 'Fertilizer Application Dose', hi: 'खाद की प्रति इकाई मात्रा', mr: 'खत वापरण्याचा दर' },
        placeholder: 'e.g. 45',
        defaultValue: '45',
        unitOptions: RATE_PER_AREA_UNITS,
        defaultUnit: 'kg_acre',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'bagWeightKg',
        label: { en: 'Standard Bag Weight (kg)', hi: 'एक बोरी का वजन (किग्रा)', mr: 'एका गोणीचे वजन (किलो)' },
        placeholder: '45 or 50',
        defaultValue: '45',
        selectOptions: [
          { value: '45', label: { en: '45 kg Bag (Urea Standard)', hi: '45 किग्रा बोरी (यूरिया मानक)', mr: '45 किलो गोणी (युरिया मानक)' } },
          { value: '50', label: { en: '50 kg Bag (DAP / MOP / NPK)', hi: '50 किग्रा बोरी (DAP / MOP / NPK)', mr: '50 किलो गोणी (DAP / MOP / NPK)' } },
          { value: '25', label: { en: '25 kg Bag (Water-Soluble / Micro)', hi: '25 किग्रा बोरी', mr: '25 किलो गोणी' } },
          { value: '10', label: { en: '10 kg Pack', hi: '10 किग्रा पैक', mr: '10 किलो पॅक' } }
        ],
        validation: 'positive'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['fertilizer-bag'].exampleTitles[0],
        values: { area: '5', dosePerArea: '45', bagWeightKg: '45' },
        units: { area: 'acre', dosePerArea: 'kg_acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['fertilizer-bag'].exampleTitles[1],
        values: { area: '2', dosePerArea: '125', bagWeightKg: '50' },
        units: { area: 'hectare', dosePerArea: 'kg_ha' }
      }
    ]
  ),

  buildDef(
    'nutrient-requirement',
    'fertilizers-nutrients',
    'soil-test',
    [
      {
        key: 'fertilizerWeightKg',
        label: { en: 'Total Fertilizer Weight Applied (kg)', hi: 'डाली गई कुल खाद मात्रा (किग्रा)', mr: 'वापरलेले एकूण खत वजन (किलो)' },
        placeholder: 'e.g. 100',
        defaultValue: '100',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'gradeN',
        label: { en: 'Nitrogen N (%) in Grade', hi: 'खाद में N (%)', mr: 'खतातील नत्र N (%)' },
        placeholder: 'e.g. 12',
        defaultValue: '12',
        validation: 'percent0to100',
        step: '0.5',
        min: '0',
        max: '100'
      },
      {
        key: 'gradeP',
        label: { en: 'Phosphorus P₂O₅ (%) in Grade', hi: 'खाद में P₂O₅ (%)', mr: 'खतातील स्फुरद P₂O₅ (%)' },
        placeholder: 'e.g. 32',
        defaultValue: '32',
        validation: 'percent0to100',
        step: '0.5',
        min: '0',
        max: '100'
      },
      {
        key: 'gradeK',
        label: { en: 'Potash K₂O (%) in Grade', hi: 'खाद में K₂O (%)', mr: 'खतातील पालाश K₂O (%)' },
        placeholder: 'e.g. 16',
        defaultValue: '16',
        validation: 'percent0to100',
        step: '0.5',
        min: '0',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['nutrient-requirement'].exampleTitles[0],
        values: { fertilizerWeightKg: '100', area: '1', gradeN: '12', gradeP: '32', gradeK: '16' },
        units: { area: 'acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['nutrient-requirement'].exampleTitles[1],
        values: { fertilizerWeightKg: '150', area: '1', gradeN: '19', gradeP: '19', gradeK: '19' },
        units: { area: 'hectare' }
      }
    ]
  ),

  buildDef(
    'fertilizer-cost',
    'fertilizers-nutrients',
    'soil-test',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 3',
        defaultValue: '3',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'ureaBags',
        label: { en: 'Urea Quantity (45 kg Bags)', hi: 'यूरिया बोरियाँ (45 किग्रा)', mr: 'युरिया गोण्या (45 किलो)' },
        placeholder: 'e.g. 3',
        defaultValue: '3',
        validation: 'nonNegative',
        step: '0.5'
      },
      {
        key: 'ureaPrice',
        label: { en: 'Urea Price per Bag (₹)', hi: 'यूरिया प्रति बोरी कीमत (₹)', mr: 'युरिया प्रति गोणी दर (₹)' },
        placeholder: 'e.g. 266.5',
        defaultValue: '266.5',
        validation: 'nonNegative',
        step: '0.5'
      },
      {
        key: 'dapBags',
        label: { en: 'DAP / Complex (50 kg Bags)', hi: 'DAP / कम्प्लेक्स बोरियाँ (50 किग्रा)', mr: 'DAP / मिश्र खत गोण्या (50 किलो)' },
        placeholder: 'e.g. 3',
        defaultValue: '3',
        validation: 'nonNegative',
        step: '0.5'
      },
      {
        key: 'dapPrice',
        label: { en: 'DAP / Complex Price per Bag (₹)', hi: 'DAP / कम्प्लेक्स कीमत प्रति बोरी (₹)', mr: 'DAP / मिश्र खत दर प्रति गोणी (₹)' },
        placeholder: 'e.g. 1350',
        defaultValue: '1350',
        validation: 'nonNegative',
        step: '1'
      },
      {
        key: 'mopBags',
        label: { en: 'MOP / Other Bags (50 kg)', hi: 'MOP / अन्य बोरियाँ (50 किग्रा)', mr: 'MOP / इतर गोण्या (50 किलो)' },
        placeholder: 'e.g. 2',
        defaultValue: '2',
        validation: 'nonNegative',
        step: '0.5'
      },
      {
        key: 'mopPrice',
        label: { en: 'MOP / Other Price per Bag (₹)', hi: 'MOP / अन्य कीमत प्रति बोरी (₹)', mr: 'MOP / इतर दर प्रति गोणी (₹)' },
        placeholder: 'e.g. 1700',
        defaultValue: '1700',
        validation: 'nonNegative',
        step: '1'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['fertilizer-cost'].exampleTitles[0],
        values: { area: '3', ureaBags: '3', ureaPrice: '266.5', dapBags: '3', dapPrice: '1350', mopBags: '2', mopPrice: '1700' },
        units: { area: 'acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['fertilizer-cost'].exampleTitles[1],
        values: { area: '1', ureaBags: '4', ureaPrice: '266.5', dapBags: '2', dapPrice: '1350', mopBags: '1.5', mopPrice: '1700' },
        units: { area: 'hectare' }
      }
    ]
  ),

  // =========================================================
  // 3. CROP PROTECTION (4)
  // =========================================================
  buildDef(
    'pesticide-dose',
    'crop-protection',
    'pesticide-label',
    [
      {
        key: 'area',
        label: { en: 'Field Area to Treat', hi: 'उपचार हेतु खेत क्षेत्रफल', mr: 'फवारणीसाठी क्षेत्रफळ' },
        placeholder: 'e.g. 2.5',
        defaultValue: '2.5',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'labelDose',
        label: {
          en: 'Product Label Recommended Dose',
          hi: 'उत्पाद लेबल पर अनुशंसित मात्रा',
          mr: 'उत्पाद लेबलवरील शिफारस मात्रा'
        },
        placeholder: 'e.g. 400',
        defaultValue: '400',
        unitOptions: [
          { value: 'ml_acre', label: { en: 'mL / Acre', hi: 'मिली / एकड़', mr: 'मिली / एकर' } },
          { value: 'ml_ha', label: { en: 'mL / Hectare', hi: 'मिली / हेक्टेयर', mr: 'मिली / हेक्टर' } },
          { value: 'g_acre', label: { en: 'g / Acre', hi: 'ग्राम / एकड़', mr: 'ग्रॅम / एकर' } },
          { value: 'g_ha', label: { en: 'g / Hectare', hi: 'ग्राम / हेक्टेयर', mr: 'ग्रॅम / हेक्टर' } }
        ],
        defaultUnit: 'ml_acre',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'packSize',
        label: {
          en: 'Bottle / Pack Size (mL or g)',
          hi: 'बोतल / पैक का आकार (mL या g)',
          mr: 'बाटली / पॅक माप (mL किंवा g)'
        },
        placeholder: 'e.g. 500',
        defaultValue: '500',
        validation: 'positive',
        step: '50'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['pesticide-dose'].exampleTitles[0],
        values: { area: '2.5', labelDose: '400', packSize: '500' },
        units: { area: 'acre', labelDose: 'ml_acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['pesticide-dose'].exampleTitles[1],
        values: { area: '1.5', labelDose: '1000', packSize: '500' },
        units: { area: 'hectare', labelDose: 'g_ha' }
      }
    ]
  ),

  buildDef(
    'spray-solution',
    'crop-protection',
    'pesticide-label',
    [
      {
        key: 'area',
        label: { en: 'Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 3',
        defaultValue: '3',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'sprayRate',
        label: { en: 'Recommended Spray Water Volume', hi: 'अनुशंसित छिड़काव पानी दर', mr: 'शिफारस केलेले फवारणी पाणी प्रमाण' },
        placeholder: 'e.g. 200',
        defaultValue: '200',
        unitOptions: [
          { value: 'l_acre', label: { en: 'Liters / Acre', hi: 'लीटर / एकड़', mr: 'लिटर / एकर' } },
          { value: 'l_ha', label: { en: 'Liters / Hectare', hi: 'लीटर / हेक्टेयर', mr: 'लिटर / हेक्टर' } }
        ],
        defaultUnit: 'l_acre',
        validation: 'positive',
        step: '10'
      },
      {
        key: 'reservePct',
        label: { en: 'Mixing Reserve / Margin (%)', hi: 'अतिरिक्त घोल आरक्षित (%)', mr: 'राखीव पाणी प्रमाण (%)' },
        placeholder: 'e.g. 0',
        defaultValue: '0',
        validation: 'percent0to100',
        step: '1',
        min: '0',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['spray-solution'].exampleTitles[0],
        values: { area: '3', sprayRate: '200', reservePct: '0' },
        units: { area: 'acre', sprayRate: 'l_acre' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['spray-solution'].exampleTitles[1],
        values: { area: '1', sprayRate: '500', reservePct: '5' },
        units: { area: 'hectare', sprayRate: 'l_ha' }
      }
    ]
  ),

  buildDef(
    'spray-tank',
    'crop-protection',
    'pesticide-label',
    [
      {
        key: 'totalWaterL',
        label: { en: 'Total Spray Solution Needed (L)', hi: 'कुल आवश्यक स्प्रे घोल (लीटर)', mr: 'एकूण लागणारे फवारणी पाणी (लिटर)' },
        placeholder: 'e.g. 200',
        defaultValue: '200',
        validation: 'positive',
        step: '5'
      },
      {
        key: 'tankCapacityL',
        label: { en: 'Sprayer Tank Capacity (L)', hi: 'स्प्रे पंप टैंक क्षमता (लीटर)', mr: 'पंप टाकी क्षमता (लिटर)' },
        placeholder: 'e.g. 16',
        defaultValue: '16',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'labelConc',
        label: { en: 'Label Dosage per Liter of Water', hi: 'लेबल अनुसार प्रति लीटर खुराक', mr: 'लेबलनुसार प्रति लिटर प्रमाण' },
        placeholder: 'e.g. 2',
        defaultValue: '2',
        unitOptions: [
          { value: 'ml_l', label: { en: 'mL / Liter', hi: 'मिली / लीटर', mr: 'मिली / लिटर' } },
          { value: 'g_l', label: { en: 'g / Liter', hi: 'ग्राम / लीटर', mr: 'ग्रॅम / लिटर' } }
        ],
        defaultUnit: 'ml_l',
        validation: 'positive',
        step: '0.1'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['spray-tank'].exampleTitles[0],
        values: { totalWaterL: '200', tankCapacityL: '16', labelConc: '2' },
        units: { labelConc: 'ml_l' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['spray-tank'].exampleTitles[1],
        values: { totalWaterL: '450', tankCapacityL: '15', labelConc: '2.5' },
        units: { labelConc: 'g_l' }
      }
    ]
  ),

  buildDef(
    'chemical-quantity',
    'crop-protection',
    'pesticide-label',
    [
      {
        key: 'waterVolume',
        label: { en: 'Clean Water Volume', hi: 'साफ पानी की मात्रा', mr: 'स्वच्छ पाण्याचे प्रमाण' },
        placeholder: 'e.g. 150',
        defaultValue: '150',
        unitOptions: [
          { value: 'l', label: { en: 'Liters (L)', hi: 'लीटर (L)', mr: 'लिटर (L)' } },
          { value: 'ml', label: { en: 'Milliliters (mL)', hi: 'मिलीलीटर (mL)', mr: 'मिलिलिटर (mL)' } }
        ],
        defaultUnit: 'l',
        validation: 'positive',
        step: '5'
      },
      {
        key: 'strengthValue',
        label: { en: 'Label Concentration / Strength', hi: 'लेबल सांद्रता / शक्ति', mr: 'लेबल तीव्रता / प्रमाण' },
        placeholder: 'e.g. 0.25',
        defaultValue: '0.25',
        unitOptions: [
          { value: 'pct', label: { en: '% Solution', hi: '% घोल', mr: '% द्रावण' } },
          { value: 'ml_l', label: { en: 'mL / Liter', hi: 'मिली / लीटर', mr: 'मिली / लिटर' } },
          { value: 'g_l', label: { en: 'g / Liter', hi: 'ग्राम / लीटर', mr: 'ग्रॅम / लिटर' } },
          { value: 'ppm', label: { en: 'PPM (mg/L)', hi: 'PPM (mg/L)', mr: 'PPM (mg/L)' } }
        ],
        defaultUnit: 'pct',
        validation: 'positive',
        step: '0.05'
      },
      {
        key: 'formType',
        label: { en: 'Formulation Type', hi: 'दवा का प्रकार', mr: 'औषधाचा प्रकार' },
        placeholder: 'liquid',
        defaultValue: 'liquid',
        selectOptions: [
          { value: 'liquid', label: { en: 'Liquid (measure in mL / L)', hi: 'तरल (mL / L में माप)', mr: 'द्रव (mL / L मध्ये माप)' } },
          { value: 'powder', label: { en: 'Powder / Granule (measure in g / kg)', hi: 'पाउडर / दानेदार (g / kg में माप)', mr: 'पावडर / दाणेदार (g / kg मध्ये माप)' } }
        ],
        validation: 'nonNegative'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['chemical-quantity'].exampleTitles[0],
        values: { waterVolume: '150', strengthValue: '0.25', formType: 'powder' },
        units: { waterVolume: 'l', strengthValue: 'pct' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['chemical-quantity'].exampleTitles[1],
        values: { waterVolume: '100', strengthValue: '500', formType: 'liquid' },
        units: { waterVolume: 'l', strengthValue: 'ppm' }
      }
    ]
  ),

  // =========================================================
  // 4. IRRIGATION & WATER (5)
  // =========================================================
  buildDef(
    'irrigation-water',
    'irrigation-water',
    'general',
    [
      {
        key: 'area',
        label: { en: 'Irrigated Field Area', hi: 'सिंचित खेत क्षेत्रफल', mr: 'ओलिताखालील क्षेत्रफळ' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'depth',
        label: { en: 'Net Irrigation Water Depth', hi: 'शुद्ध सिंचाई जल गहराई', mr: 'पाण्याची निव्वळ खोली' },
        placeholder: 'e.g. 50',
        defaultValue: '50',
        unitOptions: DEPTH_UNITS,
        defaultUnit: 'mm',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'efficiencyPct',
        label: {
          en: 'Irrigation Efficiency (%) — Drip ~90%, Sprinkler ~75%, Surface ~60%',
          hi: 'सिंचाई दक्षता (%) — ड्रिप ~90%, स्प्रिंकलर ~75%, सतही ~60%',
          mr: 'सिंचन कार्यक्षमता (%) — ठिबक ~90%, तुषार ~75%, सपाट ~60%'
        },
        placeholder: 'e.g. 75',
        defaultValue: '75',
        validation: 'percent1to100',
        step: '1',
        min: '1',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['irrigation-water'].exampleTitles[0],
        values: { area: '1', depth: '50', efficiencyPct: '75' },
        units: { area: 'acre', depth: 'mm' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['irrigation-water'].exampleTitles[1],
        values: { area: '1', depth: '60', efficiencyPct: '60' },
        units: { area: 'hectare', depth: 'mm' }
      }
    ]
  ),

  buildDef(
    'drip-irrigation',
    'irrigation-water',
    'general',
    [
      {
        key: 'area',
        label: { en: 'Field Area under Drip', hi: 'ड्रिप सिंचाई क्षेत्रफल', mr: 'ठिबक सिंचन क्षेत्रफळ' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'lateralSpacing',
        label: { en: 'Lateral Pipe Spacing (Row)', hi: 'लैटरल पाइप के बीच दूरी', mr: 'दोन लॅटरलमधील अंतर' },
        placeholder: 'e.g. 1.2',
        defaultValue: '1.2',
        unitOptions: SPACING_UNITS,
        defaultUnit: 'm',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'emitterSpacing',
        label: { en: 'Emitter / Dripper Spacing', hi: 'ड्रिपर से ड्रिपर की दूरी', mr: 'दोन ड्रिपरमधील अंतर' },
        placeholder: 'e.g. 0.5',
        defaultValue: '0.5',
        unitOptions: SPACING_UNITS,
        defaultUnit: 'm',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'emitterFlowLph',
        label: { en: 'Emitter Flow Rate (L/hr)', hi: 'प्रति ड्रिपर प्रवाह दर (लीटर/घंटा)', mr: 'प्रति ड्रिपर प्रवाह वेग (लिटर/तास)' },
        placeholder: 'e.g. 2',
        defaultValue: '2',
        validation: 'positive',
        step: '0.5'
      },
      {
        key: 'dailyNeedMm',
        label: { en: 'Daily Crop Water Need (mm/day)', hi: 'फसल की दैनिक जल आवश्यकता (मिमी/दिन)', mr: 'पिकाची दैनिक पाणी गरज (मिमी/दिवस)' },
        placeholder: 'e.g. 5',
        defaultValue: '5',
        validation: 'positive',
        step: '0.5'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['drip-irrigation'].exampleTitles[0],
        values: { area: '1', lateralSpacing: '1.2', emitterSpacing: '0.5', emitterFlowLph: '2', dailyNeedMm: '5' },
        units: { area: 'acre', lateralSpacing: 'm', emitterSpacing: 'm' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['drip-irrigation'].exampleTitles[1],
        values: { area: '1', lateralSpacing: '1.5', emitterSpacing: '0.4', emitterFlowLph: '4', dailyNeedMm: '6' },
        units: { area: 'hectare', lateralSpacing: 'm', emitterSpacing: 'm' }
      }
    ]
  ),

  buildDef(
    'water-pump',
    'irrigation-water',
    'general',
    [
      {
        key: 'waterVolume',
        label: { en: 'Required Water Volume', hi: 'आवश्यक पानी की मात्रा', mr: 'लागणारे एकूण पाणी' },
        placeholder: 'e.g. 200000',
        defaultValue: '200000',
        unitOptions: [
          { value: 'l', label: { en: 'Liters (L)', hi: 'लीटर (L)', mr: 'लिटर (L)' } },
          { value: 'm3', label: { en: 'Cubic Meters (m³)', hi: 'घन मीटर (m³)', mr: 'घन मीटर (m³)' } }
        ],
        defaultUnit: 'l',
        validation: 'positive',
        step: '100'
      },
      {
        key: 'pumpDischarge',
        label: { en: 'Pump Discharge Rate', hi: 'पंप जल प्रवाह क्षमता', mr: 'पंप पाणी उपसा वेग' },
        placeholder: 'e.g. 25000',
        defaultValue: '25000',
        unitOptions: [
          { value: 'l_hr', label: { en: 'Liters / Hour', hi: 'लीटर / घंटा', mr: 'लिटर / तास' } },
          { value: 'l_min', label: { en: 'Liters / Minute', hi: 'लीटर / मिनट', mr: 'लिटर / मिनिट' } },
          { value: 'l_s', label: { en: 'Liters / Second', hi: 'लीटर / सेकंड', mr: 'लिटर / सेकंद' } },
          { value: 'm3_hr', label: { en: 'm³ / Hour', hi: 'घन मीटर / घंटा', mr: 'घन मीटर / तास' } }
        ],
        defaultUnit: 'l_hr',
        validation: 'positive',
        step: '100'
      },
      {
        key: 'motorHp',
        label: { en: 'Pump Motor Power (HP)', hi: 'पंप मोटर क्षमता (HP)', mr: 'पंप मोटर क्षमता (HP)' },
        placeholder: 'e.g. 5',
        defaultValue: '5',
        validation: 'positive',
        step: '0.5'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['water-pump'].exampleTitles[0],
        values: { waterVolume: '200000', pumpDischarge: '25000', motorHp: '5' },
        units: { waterVolume: 'l', pumpDischarge: 'l_hr' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['water-pump'].exampleTitles[1],
        values: { waterVolume: '150', pumpDischarge: '30', motorHp: '7.5' },
        units: { waterVolume: 'm3', pumpDischarge: 'm3_hr' }
      }
    ]
  ),

  buildDef(
    'irrigation-time',
    'irrigation-water',
    'general',
    [
      {
        key: 'area',
        label: { en: 'Plot / Field Area', hi: 'खेत का क्षेत्रफल', mr: 'शेताचे क्षेत्रफळ' },
        placeholder: 'e.g. 1',
        defaultValue: '1',
        unitOptions: AREA_UNITS,
        defaultUnit: 'acre',
        validation: 'positive',
        step: '0.1'
      },
      {
        key: 'depth',
        label: { en: 'Target Water Depth', hi: 'सिंचाई पानी की गहराई', mr: 'देण्याच्या पाण्याची खोली' },
        placeholder: 'e.g. 40',
        defaultValue: '40',
        unitOptions: DEPTH_UNITS,
        defaultUnit: 'mm',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'flowRate',
        label: { en: 'Water Supply Flow Rate', hi: 'पानी आपूर्ति प्रवाह दर', mr: 'पाणी पुरवठा प्रवाह वेग' },
        placeholder: 'e.g. 10',
        defaultValue: '10',
        unitOptions: [
          { value: 'l_s', label: { en: 'Liters / Second', hi: 'लीटर / सेकंड', mr: 'लिटर / सेकंद' } },
          { value: 'l_min', label: { en: 'Liters / Minute', hi: 'लीटर / मिनट', mr: 'लिटर / मिनिट' } },
          { value: 'l_hr', label: { en: 'Liters / Hour', hi: 'लीटर / घंटा', mr: 'लिटर / तास' } },
          { value: 'm3_hr', label: { en: 'm³ / Hour', hi: 'घन मीटर / घंटा', mr: 'घन मीटर / तास' } }
        ],
        defaultUnit: 'l_s',
        validation: 'positive',
        step: '1'
      },
      {
        key: 'efficiencyPct',
        label: { en: 'Application Efficiency (%)', hi: 'सिंचाई दक्षता (%)', mr: 'सिंचन कार्यक्षमता (%)' },
        placeholder: 'e.g. 70',
        defaultValue: '70',
        validation: 'percent1to100',
        step: '1',
        min: '1',
        max: '100'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['irrigation-time'].exampleTitles[0],
        values: { area: '1', depth: '40', flowRate: '10', efficiencyPct: '70' },
        units: { area: 'acre', depth: 'mm', flowRate: 'l_s' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['irrigation-time'].exampleTitles[1],
        values: { area: '2', depth: '50', flowRate: '45', efficiencyPct: '80' },
        units: { area: 'hectare', depth: 'mm', flowRate: 'm3_hr' }
      }
    ]
  ),

  buildDef(
    'rainwater-harvesting',
    'irrigation-water',
    'general',
    [
      {
        key: 'catchmentArea',
        label: { en: 'Roof / Catchment Area', hi: 'छत / कैचमेंट क्षेत्रफल', mr: 'छप्पर / संकलन क्षेत्रफळ' },
        placeholder: 'e.g. 200',
        defaultValue: '200',
        unitOptions: CATCHMENT_AREA_UNITS,
        defaultUnit: 'sqm',
        validation: 'positive',
        step: '10'
      },
      {
        key: 'rainfall',
        label: { en: 'Seasonal / Annual Rainfall Depth', hi: 'मौसमी / वार्षिक वर्षा गहराई', mr: 'हंगामी / वार्षिक पाऊस' },
        placeholder: 'e.g. 750',
        defaultValue: '750',
        unitOptions: DEPTH_UNITS,
        defaultUnit: 'mm',
        validation: 'positive',
        step: '10'
      },
      {
        key: 'runoffCoeff',
        label: { en: 'Surface Runoff Coefficient', hi: 'सतह अपवाह गुणांक (Surface Type)', mr: 'पृष्ठभाग अपवाह गुणांक' },
        placeholder: '0.85',
        defaultValue: '0.85',
        selectOptions: [
          { value: '0.85', label: { en: '0.85 — GI / Metal Sheet Roof', hi: '0.85 — टिन / धातु छत', mr: '0.85 — पत्रा / मेटल छप्पर' } },
          { value: '0.80', label: { en: '0.80 — Concrete / RCC Roof', hi: '0.80 — पक्की कंक्रीट छत', mr: '0.80 — काँक्रीट / सिमेंट छत' } },
          { value: '0.75', label: { en: '0.75 — Polyhouse Film', hi: '0.75 — पॉलीहाउस शीट', mr: '0.75 — पॉलीहाऊस फिल्म' } },
          { value: '0.65', label: { en: '0.65 — Clay / Stone Tiled Roof', hi: '0.65 — खपरैल / टाइल छत', mr: '0.65 — कौलारू छप्पर' } },
          { value: '0.35', label: { en: '0.35 — Compacted Farm Catchment', hi: '0.35 — खेत/पक्का ढलान क्षेत्र', mr: '0.35 — दाबलेले शेत संकलन क्षेत्र' } }
        ],
        validation: 'positive'
      }
    ],
    [
      {
        index: 0,
        title: CALCULATOR_COPY['rainwater-harvesting'].exampleTitles[0],
        values: { catchmentArea: '200', rainfall: '750', runoffCoeff: '0.85' },
        units: { catchmentArea: 'sqm', rainfall: 'mm' }
      },
      {
        index: 1,
        title: CALCULATOR_COPY['rainwater-harvesting'].exampleTitles[1],
        values: { catchmentArea: '1000', rainfall: '900', runoffCoeff: '0.75' },
        units: { catchmentArea: 'sqm', rainfall: 'mm' }
      }
    ]
  )
];

export function getCalculatorById(id: CalculatorId): FarmerCalculatorDefinition {
  const found = FARMER_CALCULATORS.find(c => c.id === id);
  return found || FARMER_CALCULATORS[0];
}

export function getCalculatorsByCategory(categoryId: CalculatorCategoryId): FarmerCalculatorDefinition[] {
  return FARMER_CALCULATORS.filter(c => c.categoryId === categoryId);
}

export function searchCalculators(
  query: string,
  language: AppLanguage,
  categoryFilter: CalculatorCategoryId | 'all' = 'all'
): FarmerCalculatorDefinition[] {
  const normalized = query.trim().toLowerCase();
  return FARMER_CALCULATORS.filter(calc => {
    if (categoryFilter !== 'all' && calc.categoryId !== categoryFilter) {
      return false;
    }
    if (!normalized) return true;
    const catCopy = CATEGORY_COPY[calc.categoryId];
    const haystack = [
      calc.title.en,
      calc.title.hi,
      calc.title.mr,
      calc.shortDesc.en,
      calc.shortDesc.hi,
      calc.shortDesc.mr,
      calc.keywords.en,
      calc.keywords.hi,
      calc.keywords.mr,
      catCopy.title.en,
      catCopy.title.hi,
      catCopy.title.mr,
      pickText(calc.title, language)
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

function getAdvisoryNote(def: FarmerCalculatorDefinition, lang: AppLanguage): string {
  const ui = getCalculatorHubUi(lang);
  if (def.safetyType === 'pesticide-label') return ui.labelSafetyNote;
  if (def.safetyType === 'soil-test') return ui.soilTestNote;
  return ui.expertConsultNote;
}

export function calculateFarmerResult(
  calculatorId: CalculatorId,
  rawInputs: Record<string, string>,
  unitSelections: Record<string, string>,
  language: AppLanguage
): CalculationOutcome {
  const def = getCalculatorById(calculatorId);
  const ui = getCalculatorHubUi(language);
  const parsed: Record<string, number> = {};

  for (const field of def.inputs) {
    const raw = (rawInputs[field.key] ?? '').trim();
    if (field.selectOptions) {
      // string or numeric select value
      const num = Number(raw);
      parsed[field.key] = Number.isFinite(num) ? num : 0;
      continue;
    }

    if (raw === '') {
      return {
        ok: false,
        error: `${ui.errors.positiveRequired} ${pickText(field.label, language)}`
      };
    }

    const num = Number(raw);
    if (!Number.isFinite(num)) {
      return {
        ok: false,
        error: `${ui.errors.invalidInput} (${pickText(field.label, language)})`
      };
    }

    if (field.validation === 'positive' && num <= 0) {
      return {
        ok: false,
        error: `${ui.errors.positiveRequired} ${pickText(field.label, language)}`
      };
    }
    if (field.validation === 'nonNegative' && num < 0) {
      return {
        ok: false,
        error: `${ui.errors.nonNegativeRequired} ${pickText(field.label, language)}`
      };
    }
    if (field.validation === 'percent1to100' && (num < 1 || num > 100)) {
      return {
        ok: false,
        error: `${ui.errors.percentRange} ${pickText(field.label, language)}`
      };
    }
    if (field.validation === 'percent0to100' && (num < 0 || num > 100)) {
      return {
        ok: false,
        error: `${ui.errors.percentRange} ${pickText(field.label, language)}`
      };
    }

    parsed[field.key] = num;
  }

  const formula = pickText(def.formulaText, language);
  const advisoryNote = getAdvisoryNote(def, language);

  switch (calculatorId) {
    // 1. Seed Rate Calculator
    case 'seed-rate': {
      const rateUnit = unitSelections.recommendedRate || 'kg_acre';
      const recRate = parsed.recommendedRate;
      const germ = parsed.germinationPct;
      const purity = parsed.purityPct;
      const margin = parsed.safetyMarginPct;

      const plsPct = (germ * purity) / 100;
      const recKgHa = convertRateToKgPerHa(recRate, rateUnit);
      const recKgAcre = recKgHa / ACRES_PER_HECTARE;
      const adjKgHa = recKgHa * (100 / plsPct) * (1 + margin / 100);
      const adjKgAcre = adjKgHa / ACRES_PER_HECTARE;
      const factor = adjKgHa / recKgHa;

      const displayPrimary = rateUnit === 'kg_ha' ? `${formatNum(adjKgHa)} kg/ha` : `${formatNum(adjKgAcre)} kg/acre`;
      const displayAlt = rateUnit === 'kg_ha' ? `${formatNum(adjKgAcre)} kg/acre` : `${formatNum(adjKgHa)} kg/ha`;

      return {
        ok: true,
        primaryMetric: {
          label:
            language === 'hi'
              ? 'समायोजित बीज दर'
              : language === 'mr'
                ? 'समायोजित बियाणे दर'
                : 'Adjusted Seed Rate',
          value: displayPrimary,
          sublabel:
            language === 'hi'
              ? `वैकल्पिक इकाई: ${displayAlt}`
              : language === 'mr'
                ? `पर्यायी माप: ${displayAlt}`
                : `Equivalent: ${displayAlt}`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'शुद्ध जीवित बीज (PLS %)' : language === 'mr' ? 'शुद्ध जिवंत बियाणे (PLS %)' : 'Pure Live Seed (PLS %)',
            value: `${formatNum(plsPct)}%`
          },
          {
            label: language === 'hi' ? 'मानक से वृद्धि गुणक' : language === 'mr' ? 'वाढ गुणांक' : 'Adjustment Multiplier',
            value: `${formatNum(factor, 3)}×`
          },
          {
            label: language === 'hi' ? 'प्रति हेक्टेयर दर' : language === 'mr' ? 'प्रति हेक्टर दर' : 'Per Hectare Rate',
            value: `${formatNum(adjKgHa)} kg/ha`
          }
        ],
        formula,
        steps: [
          `1. PLS % = (${formatNum(germ)}% × ${formatNum(purity)}%) / 100 = ${formatNum(plsPct)}%`,
          `2. Quality Adjustment = 100 / ${formatNum(plsPct)} = ${formatNum(100 / plsPct, 4)}×`,
          `3. Margin Factor = 1 + (${formatNum(margin)} / 100) = ${formatNum(1 + margin / 100, 3)}×`,
          `4. Adjusted Rate = ${formatNum(recRate)} × ${formatNum(100 / plsPct, 4)} × ${formatNum(1 + margin / 100, 3)} = ${displayPrimary} (${displayAlt})`
        ],
        advisoryNote
      };
    }

    // 2. Seed Requirement Calculator
    case 'seed-requirement': {
      const areaUnit = unitSelections.area || 'acre';
      const rateUnit = unitSelections.seedRate || 'kg_acre';
      const areaSqm = convertAreaToSqm(parsed.area, areaUnit);
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;
      const rateKgHa = convertRateToKgPerHa(parsed.seedRate, rateUnit);
      const bufferPct = parsed.bufferPct;

      const baseSeedKg = areaHa * rateKgHa;
      const totalSeedKg = baseSeedKg * (1 + bufferPct / 100);
      const bufferKg = totalSeedKg - baseSeedKg;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल आवश्यक बीज' : language === 'mr' ? 'एकूण लागणारे बियाणे' : 'Total Seed Required',
          value: `${formatNum(totalSeedKg)} kg`,
          sublabel: `${formatNum(totalSeedKg / 100, 2)} quintals (${formatNum(totalSeedKg * 1000, 0)} g)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'मूल बीज आवश्यकता' : language === 'mr' ? 'मूळ बियाणे गरज' : 'Base Field Need',
            value: `${formatNum(baseSeedKg)} kg`
          },
          {
            label: language === 'hi' ? 'बफर मात्रा' : language === 'mr' ? 'राखीव प्रमाण' : 'Resowing Buffer',
            value: `${formatNum(bufferKg)} kg`
          },
          {
            label: language === 'hi' ? 'खेत का क्षेत्रफल' : language === 'mr' ? 'शेताचे क्षेत्रफळ' : 'Normalized Area',
            value: `${formatNum(areaAcres)} ac / ${formatNum(areaHa)} ha`
          }
        ],
        formula,
        steps: [
          `1. Field Area = ${formatNum(areaSqm, 1)} m² = ${formatNum(areaHa, 4)} ha (${formatNum(areaAcres, 3)} acres)`,
          `2. Normalized Seed Rate = ${formatNum(rateKgHa, 2)} kg/ha`,
          `3. Base Seed = ${formatNum(areaHa, 4)} ha × ${formatNum(rateKgHa, 2)} kg/ha = ${formatNum(baseSeedKg, 2)} kg`,
          `4. Total with ${formatNum(bufferPct)}% buffer = ${formatNum(baseSeedKg, 2)} × ${formatNum(1 + bufferPct / 100, 3)} = ${formatNum(totalSeedKg, 2)} kg`
        ],
        advisoryNote
      };
    }

    // 3. Plant Population Calculator
    case 'plant-population': {
      const areaUnit = unitSelections.area || 'hectare';
      const rowUnit = unitSelections.rowSpacing || 'cm';
      const plantUnit = unitSelections.plantSpacing || 'cm';
      const areaSqm = convertAreaToSqm(parsed.area, areaUnit);
      const rowM = convertSpacingToMeters(parsed.rowSpacing, rowUnit);
      const plantM = convertSpacingToMeters(parsed.plantSpacing, plantUnit);
      const survivalPct = parsed.survivalPct;

      const areaPerPlantSqm = rowM * plantM;
      const theoreticalPlants = areaSqm / areaPerPlantSqm;
      const effectivePlants = theoreticalPlants * (survivalPct / 100);
      const plantsPerHa = SQM_PER_HECTARE / areaPerPlantSqm;
      const plantsPerAcre = SQM_PER_ACRE / areaPerPlantSqm;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'अनुमानित जीवित पौधे' : language === 'mr' ? 'अपेक्षित रोपांची संख्या' : 'Expected Surviving Plants',
          value: `${formatNum(Math.round(effectivePlants), 0)}`,
          sublabel: `${formatNum(Math.round(theoreticalPlants), 0)} @ 100% stand`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'प्रति हेक्टेयर पौधे (100%)' : language === 'mr' ? 'प्रति हेक्टर रोपे (100%)' : 'Plants / Hectare (100%)',
            value: `${formatNum(Math.round(plantsPerHa), 0)}`
          },
          {
            label: language === 'hi' ? 'प्रति एकड़ पौधे (100%)' : language === 'mr' ? 'प्रति एकर रोपे (100%)' : 'Plants / Acre (100%)',
            value: `${formatNum(Math.round(plantsPerAcre), 0)}`
          },
          {
            label: language === 'hi' ? 'प्रति पौधा क्षेत्र' : language === 'mr' ? 'प्रति रोप क्षेत्रफळ' : 'Ground Area / Plant',
            value: `${formatNum(areaPerPlantSqm, 4)} m²`
          }
        ],
        formula,
        steps: [
          `1. Row × Plant Spacing = ${formatNum(rowM, 3)} m × ${formatNum(plantM, 3)} m = ${formatNum(areaPerPlantSqm, 4)} m²/plant`,
          `2. Field Area = ${formatNum(areaSqm, 1)} m²`,
          `3. Theoretical Stand = ${formatNum(areaSqm, 1)} / ${formatNum(areaPerPlantSqm, 4)} = ${formatNum(Math.round(theoreticalPlants), 0)} plants`,
          `4. Effective Stand (${formatNum(survivalPct)}% survival) = ${formatNum(Math.round(effectivePlants), 0)} plants`
        ],
        advisoryNote
      };
    }

    // 4. Seed Germination Percentage Calculator
    case 'seed-germination': {
      const total = parsed.totalSeeds;
      const germinated = parsed.germinatedSeeds;
      const benchmark = parsed.standardThreshold;

      if (germinated > total) {
        return { ok: false, error: ui.errors.germinatedExceedsTotal };
      }

      const germPct = (germinated / total) * 100;
      const failed = total - germinated;
      const meetsStandard = germPct >= benchmark;

      const statusLabel = meetsStandard
        ? language === 'hi'
          ? 'बुवाई के लिए उपयुक्त (मानक के अनुरूप)'
          : language === 'mr'
            ? 'पेरणीसाठी योग्य (मानकाप्रमाणे)'
            : 'Acceptable for Sowing (Meets Standard)'
        : language === 'hi'
          ? 'मानक से कम — बीज दर बढ़ाएं या नया बीज लें'
          : language === 'mr'
            ? 'मानकापेक्षा कमी — बियाणे दर वाढवा किंवा नवीन बियाणे घ्या'
            : 'Below Standard — Increase Seed Rate or Replace Lot';

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'बीज अंकुरण प्रतिशत' : language === 'mr' ? 'बियाणे उगवण टक्केवारी' : 'Seed Germination Rate',
          value: `${formatNum(germPct, 1)}%`,
          sublabel: statusLabel
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'अंकुरित बीज' : language === 'mr' ? 'उगवलेले बियाणे' : 'Sprouted Seeds',
            value: `${formatNum(germinated, 0)} / ${formatNum(total, 0)}`
          },
          {
            label: language === 'hi' ? 'गैर-अंकुरित बीज' : language === 'mr' ? 'न उगवलेले बियाणे' : 'Non-Germinated',
            value: `${formatNum(failed, 0)}`
          },
          {
            label: language === 'hi' ? 'अनुशंसित बीज दर गुणक' : language === 'mr' ? 'बियाणे दर समायोजन' : 'Compensating Seed Factor',
            value: germPct > 0 ? `${formatNum(100 / germPct, 2)}×` : 'N/A'
          }
        ],
        formula,
        steps: [
          `1. Germination % = (${formatNum(germinated, 0)} / ${formatNum(total, 0)}) × 100 = ${formatNum(germPct, 2)}%`,
          `2. Non-germinated / Dead Seeds = ${formatNum(total, 0)} − ${formatNum(germinated, 0)} = ${formatNum(failed, 0)}`,
          `3. Comparison vs. ${formatNum(benchmark)}% benchmark: ${meetsStandard ? 'Pass' : 'Below standard (use Seed Rate Calculator to adjust)'}`
        ],
        advisoryNote
      };
    }

    // 5. Seed Spacing Calculator
    case 'seed-spacing': {
      const popUnit = unitSelections.targetPopulation || 'per_ha';
      const rowUnit = unitSelections.rowSpacing || 'cm';
      const popInput = parsed.targetPopulation;
      const popPerHa = popUnit === 'per_acre' ? popInput * ACRES_PER_HECTARE : popInput;
      const popPerAcre = popPerHa / ACRES_PER_HECTARE;
      const rowM = convertSpacingToMeters(parsed.rowSpacing, rowUnit);
      const seedsPerHill = parsed.seedsPerHill;

      const areaPerHillSqm = (SQM_PER_HECTARE / popPerHa) * seedsPerHill;
      const plantSpacingM = areaPerHillSqm / rowM;
      const plantSpacingCm = plantSpacingM * 100;
      const plantSpacingIn = plantSpacingCm / 2.54;
      const hillsPer10m = 10 / plantSpacingM;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'आवश्यक पौधा-से-पौधा दूरी' : language === 'mr' ? 'आवश्यक दोन रोपांतील अंतर' : 'Required Plant-to-Plant Spacing',
          value: `${formatNum(plantSpacingCm, 1)} cm`,
          sublabel: `${formatNum(plantSpacingIn, 1)} inches (${formatNum(rowM * 100, 1)} cm × ${formatNum(plantSpacingCm, 1)} cm)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'प्रति 10 मीटर कतार में स्थान' : language === 'mr' ? 'प्रति 10 मीटर ओळीत बियाणे' : 'Hills per 10 m Row',
            value: `${formatNum(hillsPer10m, 1)}`
          },
          {
            label: language === 'hi' ? 'प्रति एकड़ पौधे' : language === 'mr' ? 'प्रति एकर रोपे' : 'Population / Acre',
            value: `${formatNum(Math.round(popPerAcre), 0)}`
          },
          {
            label: language === 'hi' ? 'प्रति हेक्टेयर पौधे' : language === 'mr' ? 'प्रति हेक्टर रोपे' : 'Population / Hectare',
            value: `${formatNum(Math.round(popPerHa), 0)}`
          }
        ],
        formula,
        steps: [
          `1. Target Population = ${formatNum(Math.round(popPerHa), 0)} plants/ha (${formatNum(Math.round(popPerAcre), 0)} plants/acre)`,
          `2. Ground Area per Hill = (10,000 m² / ${formatNum(Math.round(popPerHa), 0)}) × ${formatNum(seedsPerHill, 0)} = ${formatNum(areaPerHillSqm, 4)} m²`,
          `3. Plant Spacing = ${formatNum(areaPerHillSqm, 4)} m² / ${formatNum(rowM, 3)} m = ${formatNum(plantSpacingM, 3)} m = ${formatNum(plantSpacingCm, 1)} cm`
        ],
        advisoryNote
      };
    }

    // 6. NPK Fertilizer Calculator
    case 'npk-fertilizer': {
      const areaUnit = unitSelections.area || 'hectare';
      const areaSqm = convertAreaToSqm(parsed.area, areaUnit);
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;

      const totalN = convertRateToKgPerHa(parsed.targetN, unitSelections.targetN || 'kg_ha') * areaHa;
      const totalP = convertRateToKgPerHa(parsed.targetP, unitSelections.targetP || 'kg_ha') * areaHa;
      const totalK = convertRateToKgPerHa(parsed.targetK, unitSelections.targetK || 'kg_ha') * areaHa;

      const pSource = rawInputs.phosphorusSource === 'ssp' ? 'ssp' : 'dap';
      const pCarrierKg = pSource === 'dap' ? totalP / 0.46 : totalP / 0.16;
      const nFromPCarrier = pSource === 'dap' ? pCarrierKg * 0.18 : 0;
      const remainingN = Math.max(0, totalN - nFromPCarrier);
      const ureaKg = remainingN / 0.46;
      const mopKg = totalK / 0.6;
      const totalFertKg = ureaKg + pCarrierKg + mopKg;

      const pLabel = pSource === 'dap' ? 'DAP (18-46-0)' : 'SSP (0-16-0)';

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल उर्वरक मात्रा (Urea + P + MOP)' : language === 'mr' ? 'एकूण खत प्रमाण (युरिया + P + MOP)' : 'Total Straight Fertilizer Blend',
          value: `${formatNum(totalFertKg)} kg`,
          sublabel: `Urea ${formatNum(ureaKg)} kg · ${pLabel} ${formatNum(pCarrierKg)} kg · MOP ${formatNum(mopKg)} kg`
        },
        secondaryMetrics: [
          { label: 'Urea (46% N)', value: `${formatNum(ureaKg)} kg` },
          { label: pLabel, value: `${formatNum(pCarrierKg)} kg` },
          { label: 'MOP (60% K₂O)', value: `${formatNum(mopKg)} kg` },
          {
            label: language === 'hi' ? 'DAP से प्राप्त N' : language === 'mr' ? 'DAP मधून मिळालेले N' : 'N Supplied by P-Carrier',
            value: `${formatNum(nFromPCarrier)} kg`
          }
        ],
        formula,
        steps: [
          `1. Field Area = ${formatNum(areaHa, 4)} ha (${formatNum(areaAcres, 3)} ac); Pure Nutrients Needed: N=${formatNum(totalN)} kg, P₂O₅=${formatNum(totalP)} kg, K₂O=${formatNum(totalK)} kg`,
          pSource === 'dap'
            ? `2. DAP Needed = ${formatNum(totalP)} / 0.46 = ${formatNum(pCarrierKg)} kg (also supplies ${formatNum(nFromPCarrier)} kg N)`
            : `2. SSP Needed = ${formatNum(totalP)} / 0.16 = ${formatNum(pCarrierKg)} kg (supplies 0 kg N)`,
          `3. Remaining N = ${formatNum(totalN)} − ${formatNum(nFromPCarrier)} = ${formatNum(remainingN)} kg → Urea = ${formatNum(remainingN)} / 0.46 = ${formatNum(ureaKg)} kg`,
          `4. MOP Needed = ${formatNum(totalK)} / 0.60 = ${formatNum(mopKg)} kg`
        ],
        advisoryNote
      };
    }

    // 7. Fertilizer Quantity Calculator
    case 'fertilizer-quantity': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;
      const doseKgHa = convertRateToKgPerHa(parsed.nutrientDose, unitSelections.nutrientDose || 'kg_acre');
      const pct = parsed.nutrientPct;

      const totalPureNutrientKg = areaHa * doseKgHa;
      const fertilizerKg = (totalPureNutrientKg * 100) / pct;
      const perAcreKg = areaAcres > 0 ? fertilizerKg / areaAcres : 0;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'आवश्यक उर्वरक मात्रा' : language === 'mr' ? 'लागणारे खत प्रमाण' : 'Required Fertilizer Quantity',
          value: `${formatNum(fertilizerKg)} kg`,
          sublabel: `${formatNum(fertilizerKg / 100, 2)} quintals (${formatNum(perAcreKg)} kg/acre)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'कुल शुद्ध पोषक तत्व' : language === 'mr' ? 'एकूण शुद्ध अन्नद्रव्य' : 'Pure Nutrient Needed',
            value: `${formatNum(totalPureNutrientKg)} kg`
          },
          {
            label: language === 'hi' ? 'उर्वरक ग्रेड %' : language === 'mr' ? 'खतातील पोषक %' : 'Fertilizer Grade %',
            value: `${formatNum(pct)}%`
          },
          {
            label: language === 'hi' ? '50 किग्रा बोरियाँ (लगभग)' : language === 'mr' ? '50 किलो गोण्या (अंदाजे)' : '50 kg Bag Equivalent',
            value: `${formatNum(fertilizerKg / 50, 2)} bags`
          }
        ],
        formula,
        steps: [
          `1. Area = ${formatNum(areaHa, 4)} ha (${formatNum(areaAcres, 3)} ac); Pure Nutrient Dose = ${formatNum(doseKgHa)} kg/ha`,
          `2. Total Pure Nutrient Needed = ${formatNum(areaHa, 4)} × ${formatNum(doseKgHa)} = ${formatNum(totalPureNutrientKg)} kg`,
          `3. Commercial Fertilizer = (${formatNum(totalPureNutrientKg)} × 100) / ${formatNum(pct)} = ${formatNum(fertilizerKg)} kg`
        ],
        advisoryNote
      };
    }

    // 8. Fertilizer Bag Calculator
    case 'fertilizer-bag': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;
      const doseKgHa = convertRateToKgPerHa(parsed.dosePerArea, unitSelections.dosePerArea || 'kg_acre');
      const bagWeightKg = parsed.bagWeightKg > 0 ? parsed.bagWeightKg : 50;

      const totalWeightKg = areaHa * doseKgHa;
      const exactBags = totalWeightKg / bagWeightKg;
      const wholeBags = Math.ceil(exactBags - 1e-9);
      const purchasedWeightKg = wholeBags * bagWeightKg;
      const surplusKg = Math.max(0, purchasedWeightKg - totalWeightKg);

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'आवश्यक बोरियों की संख्या' : language === 'mr' ? 'लागणाऱ्या खत गोण्या' : 'Fertilizer Bags Required',
          value: `${formatNum(exactBags, 2)} bags`,
          sublabel:
            language === 'hi'
              ? `खरीदें: ${wholeBags} पूरी बोरियाँ (${formatNum(bagWeightKg, 0)} किग्रा/बोरी)`
              : language === 'mr'
                ? `खरेदी करा: ${wholeBags} पूर्ण गोण्या (${formatNum(bagWeightKg, 0)} किलो/गोणी)`
                : `Purchase ${wholeBags} whole bags (${formatNum(bagWeightKg, 0)} kg/bag)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'कुल खाद वजन' : language === 'mr' ? 'एकूण खत वजन' : 'Total Fertilizer Weight',
            value: `${formatNum(totalWeightKg)} kg`
          },
          {
            label: language === 'hi' ? 'खरीदी गई कुल खाद' : language === 'mr' ? 'खरेदी केलेले वजन' : 'Purchased Weight',
            value: `${formatNum(purchasedWeightKg)} kg`
          },
          {
            label: language === 'hi' ? 'बची हुई अतिरिक्त खाद' : language === 'mr' ? 'उर्वरित शिल्लक खत' : 'Leftover Buffer',
            value: `${formatNum(surplusKg)} kg`
          }
        ],
        formula,
        steps: [
          `1. Area = ${formatNum(areaHa, 4)} ha (${formatNum(areaAcres, 3)} ac); Rate = ${formatNum(doseKgHa)} kg/ha`,
          `2. Total Fertilizer = ${formatNum(areaHa, 4)} × ${formatNum(doseKgHa)} = ${formatNum(totalWeightKg)} kg`,
          `3. Exact Bags = ${formatNum(totalWeightKg)} kg / ${formatNum(bagWeightKg, 0)} kg = ${formatNum(exactBags, 2)} bags → Purchase ${wholeBags} bags`
        ],
        advisoryNote
      };
    }

    // 9. Nutrient Requirement Calculator (Pure NPK supplied from grade)
    case 'nutrient-requirement': {
      const weightKg = parsed.fertilizerWeightKg;
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;

      const pureN = (weightKg * parsed.gradeN) / 100;
      const pureP = (weightKg * parsed.gradeP) / 100;
      const pureK = (weightKg * parsed.gradeK) / 100;
      const totalPure = pureN + pureP + pureK;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल शुद्ध NPK आपूर्ति' : language === 'mr' ? 'एकूण शुद्ध NPK पुरवठा' : 'Total Pure NPK Supplied',
          value: `${formatNum(totalPure)} kg`,
          sublabel: `N: ${formatNum(pureN)} kg · P₂O₅: ${formatNum(pureP)} kg · K₂O: ${formatNum(pureK)} kg`
        },
        secondaryMetrics: [
          {
            label: 'Nitrogen (N)',
            value: `${formatNum(pureN)} kg`,
            sublabel: `${formatNum(pureN / areaAcres)} kg/ac · ${formatNum(pureN / areaHa)} kg/ha`
          },
          {
            label: 'Phosphorus (P₂O₅)',
            value: `${formatNum(pureP)} kg`,
            sublabel: `${formatNum(pureP / areaAcres)} kg/ac · ${formatNum(pureP / areaHa)} kg/ha`
          },
          {
            label: 'Potash (K₂O)',
            value: `${formatNum(pureK)} kg`,
            sublabel: `${formatNum(pureK / areaAcres)} kg/ac · ${formatNum(pureK / areaHa)} kg/ha`
          }
        ],
        formula,
        steps: [
          `1. Fertilizer Applied = ${formatNum(weightKg)} kg of NPK ${formatNum(parsed.gradeN)}:${formatNum(parsed.gradeP)}:${formatNum(parsed.gradeK)} on ${formatNum(areaAcres, 3)} ac (${formatNum(areaHa, 4)} ha)`,
          `2. Pure N = ${formatNum(weightKg)} × ${formatNum(parsed.gradeN)}% = ${formatNum(pureN)} kg`,
          `3. Pure P₂O₅ = ${formatNum(weightKg)} × ${formatNum(parsed.gradeP)}% = ${formatNum(pureP)} kg`,
          `4. Pure K₂O = ${formatNum(weightKg)} × ${formatNum(parsed.gradeK)}% = ${formatNum(pureK)} kg`
        ],
        advisoryNote
      };
    }

    // 10. Fertilizer Cost Calculator
    case 'fertilizer-cost': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;

      const totalBags = parsed.ureaBags + parsed.dapBags + parsed.mopBags;
      if (totalBags <= 0) {
        return { ok: false, error: ui.errors.atLeastOneFertilizer };
      }

      const ureaCost = parsed.ureaBags * parsed.ureaPrice;
      const dapCost = parsed.dapBags * parsed.dapPrice;
      const mopCost = parsed.mopBags * parsed.mopPrice;
      const totalCost = ureaCost + dapCost + mopCost;
      const costPerAcre = totalCost / areaAcres;
      const costPerHa = totalCost / areaHa;
      const totalWeightKg = parsed.ureaBags * 45 + parsed.dapBags * 50 + parsed.mopBags * 50;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल उर्वरक लागत' : language === 'mr' ? 'एकूण खत खर्च' : 'Total Fertilizer Cost',
          value: `₹ ${formatNum(totalCost, 2)}`,
          sublabel: `₹ ${formatNum(costPerAcre, 2)} / acre · ₹ ${formatNum(costPerHa, 2)} / ha`
        },
        secondaryMetrics: [
          { label: `Urea (${formatNum(parsed.ureaBags)} bags)`, value: `₹ ${formatNum(ureaCost, 2)}` },
          { label: `DAP / Complex (${formatNum(parsed.dapBags)} bags)`, value: `₹ ${formatNum(dapCost, 2)}` },
          { label: `MOP / Other (${formatNum(parsed.mopBags)} bags)`, value: `₹ ${formatNum(mopCost, 2)}` },
          {
            label: language === 'hi' ? 'कुल खाद वजन' : language === 'mr' ? 'एकूण खत वजन' : 'Total Fertilizer Weight',
            value: `${formatNum(totalWeightKg)} kg`
          }
        ],
        formula,
        steps: [
          `1. Urea = ${formatNum(parsed.ureaBags)} × ₹${formatNum(parsed.ureaPrice)} = ₹${formatNum(ureaCost, 2)}`,
          `2. DAP/Complex = ${formatNum(parsed.dapBags)} × ₹${formatNum(parsed.dapPrice)} = ₹${formatNum(dapCost, 2)}`,
          `3. MOP/Other = ${formatNum(parsed.mopBags)} × ₹${formatNum(parsed.mopPrice)} = ₹${formatNum(mopCost, 2)}`,
          `4. Total Cost = ₹${formatNum(totalCost, 2)} across ${formatNum(areaAcres, 3)} acres → ₹${formatNum(costPerAcre, 2)}/acre`
        ],
        advisoryNote
      };
    }

    // 11. Pesticide Dose Calculator
    case 'pesticide-dose': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;
      const doseUnit = unitSelections.labelDose || 'ml_acre';
      const isLiquid = doseUnit.startsWith('ml');
      const isPerHa = doseUnit.endsWith('_ha');

      const baseUnitLabel = isLiquid ? 'mL' : 'g';
      const largeUnitLabel = isLiquid ? 'L' : 'kg';
      const doseInput = parsed.labelDose;
      const packSize = parsed.packSize;

      const totalQtyBase = isPerHa ? areaHa * doseInput : areaAcres * doseInput;
      const totalQtyLarge = totalQtyBase / 1000;
      const exactPacks = totalQtyBase / packSize;
      const wholePacks = Math.ceil(exactPacks - 1e-9);
      const perAcreBase = totalQtyBase / areaAcres;
      const perHaBase = totalQtyBase / areaHa;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल कीटनाशक मात्रा' : language === 'mr' ? 'एकूण कीटकनाशक प्रमाण' : 'Total Product Required',
          value: `${formatNum(totalQtyBase, 1)} ${baseUnitLabel}`,
          sublabel: `${formatNum(totalQtyLarge, 3)} ${largeUnitLabel} (${formatNum(exactPacks, 2)} × ${formatNum(packSize, 0)} ${baseUnitLabel} packs)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'आवश्यक बोतलें / पैक' : language === 'mr' ? 'लागणारे पॅक / बाटल्या' : 'Packs to Purchase',
            value: `${wholePacks} packs`
          },
          {
            label: language === 'hi' ? 'प्रति एकड़ मात्रा' : language === 'mr' ? 'प्रति एकर प्रमाण' : 'Per Acre Rate',
            value: `${formatNum(perAcreBase, 1)} ${baseUnitLabel}/ac`
          },
          {
            label: language === 'hi' ? 'प्रति हेक्टेयर मात्रा' : language === 'mr' ? 'प्रति हेक्टर प्रमाण' : 'Per Hectare Rate',
            value: `${formatNum(perHaBase, 1)} ${baseUnitLabel}/ha`
          }
        ],
        formula,
        steps: [
          `1. Area = ${formatNum(areaAcres, 3)} acres (${formatNum(areaHa, 4)} ha)`,
          `2. Total Dose = ${isPerHa ? `${formatNum(areaHa, 4)} ha` : `${formatNum(areaAcres, 3)} ac`} × ${formatNum(doseInput)} ${baseUnitLabel} = ${formatNum(totalQtyBase, 1)} ${baseUnitLabel} (${formatNum(totalQtyLarge, 3)} ${largeUnitLabel})`,
          `3. Packs Needed = ${formatNum(totalQtyBase, 1)} / ${formatNum(packSize, 0)} = ${formatNum(exactPacks, 2)} → ${wholePacks} pack(s)`
        ],
        advisoryNote
      };
    }

    // 12. Spray Solution Calculator
    case 'spray-solution': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaHa = areaSqm / SQM_PER_HECTARE;
      const areaAcres = areaSqm / SQM_PER_ACRE;
      const rateUnit = unitSelections.sprayRate || 'l_acre';
      const rateInput = parsed.sprayRate;
      const reservePct = parsed.reservePct;

      const baseWaterL = rateUnit === 'l_ha' ? areaHa * rateInput : areaAcres * rateInput;
      const totalWaterL = baseWaterL * (1 + reservePct / 100);
      const waterM3 = totalWaterL / 1000;
      const perAcreL = totalWaterL / areaAcres;
      const perHaL = totalWaterL / areaHa;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल स्प्रे घोल पानी' : language === 'mr' ? 'एकूण फवारणी द्रावण पाणी' : 'Total Spray Water Needed',
          value: `${formatNum(totalWaterL, 1)} L`,
          sublabel: `${formatNum(waterM3, 3)} m³ (${formatNum(totalWaterL / 16, 1)} × 16 L knapsack tanks)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'मूल पानी मात्रा' : language === 'mr' ? 'मूळ पाणी प्रमाण' : 'Base Field Volume',
            value: `${formatNum(baseWaterL, 1)} L`
          },
          {
            label: language === 'hi' ? 'प्रति एकड़ घोल' : language === 'mr' ? 'प्रति एकर द्रावण' : 'Per Acre Volume',
            value: `${formatNum(perAcreL, 1)} L/ac`
          },
          {
            label: language === 'hi' ? 'प्रति हेक्टेयर घोल' : language === 'mr' ? 'प्रति हेक्टर द्रावण' : 'Per Hectare Volume',
            value: `${formatNum(perHaL, 1)} L/ha`
          }
        ],
        formula,
        steps: [
          `1. Area = ${formatNum(areaAcres, 3)} acres (${formatNum(areaHa, 4)} ha)`,
          `2. Base Water = ${rateUnit === 'l_ha' ? `${formatNum(areaHa, 4)} ha` : `${formatNum(areaAcres, 3)} ac`} × ${formatNum(rateInput)} L = ${formatNum(baseWaterL, 1)} L`,
          `3. With ${formatNum(reservePct)}% reserve = ${formatNum(baseWaterL, 1)} × ${formatNum(1 + reservePct / 100, 3)} = ${formatNum(totalWaterL, 1)} L`
        ],
        advisoryNote
      };
    }

    // 13. Spray Tank Calculator
    case 'spray-tank': {
      const totalWaterL = parsed.totalWaterL;
      const tankCapL = parsed.tankCapacityL;
      const conc = parsed.labelConc;
      const concUnit = unitSelections.labelConc || 'ml_l';
      const unitLbl = concUnit === 'g_l' ? 'g' : 'mL';

      const totalTanks = totalWaterL / tankCapL;
      const fullTanks = Math.floor(totalTanks + 1e-9);
      const remainderWaterL = Math.max(0, totalWaterL - fullTanks * tankCapL);
      const dosePerFullTank = tankCapL * conc;
      const doseLastTank = remainderWaterL * conc;
      const totalChemical = totalWaterL * conc;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'आवश्यक स्प्रे टैंक' : language === 'mr' ? 'लागणाऱ्या पंप टाक्या' : 'Spray Tank Refills Required',
          value: `${formatNum(totalTanks, 2)} tanks`,
          sublabel:
            remainderWaterL > 0.05
              ? `${fullTanks} full (${formatNum(tankCapL, 0)} L) + 1 partial (${formatNum(remainderWaterL, 1)} L)`
              : `${fullTanks} full tanks × ${formatNum(tankCapL, 0)} L`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'प्रति पूर्ण टैंक दवा' : language === 'mr' ? 'प्रति पूर्ण टाकी औषध' : 'Dose per Full Tank',
            value: `${formatNum(dosePerFullTank, 1)} ${unitLbl}`
          },
          {
            label: language === 'hi' ? 'अंतिम आंशिक टैंक दवा' : language === 'mr' ? 'शेवटच्या अपूर्ण टाकीत औषध' : 'Partial Last Tank Dose',
            value: remainderWaterL > 0.05 ? `${formatNum(doseLastTank, 1)} ${unitLbl}` : `0 ${unitLbl}`
          },
          {
            label: language === 'hi' ? 'कुल रसायन आवश्यकता' : language === 'mr' ? 'एकूण लागणारे औषध' : 'Total Chemical Needed',
            value: `${formatNum(totalChemical, 1)} ${unitLbl}`
          }
        ],
        formula,
        steps: [
          `1. Tanks Needed = ${formatNum(totalWaterL, 1)} L / ${formatNum(tankCapL, 1)} L = ${formatNum(totalTanks, 2)} tanks`,
          `2. Chemical per Full Tank = ${formatNum(tankCapL, 1)} L × ${formatNum(conc, 2)} ${unitLbl}/L = ${formatNum(dosePerFullTank, 1)} ${unitLbl}`,
          remainderWaterL > 0.05
            ? `3. Partial Last Tank (${formatNum(remainderWaterL, 1)} L) = ${formatNum(remainderWaterL, 1)} × ${formatNum(conc, 2)} = ${formatNum(doseLastTank, 1)} ${unitLbl}`
            : `3. Exact division — no partial last tank`,
          `4. Total Chemical = ${formatNum(totalWaterL, 1)} L × ${formatNum(conc, 2)} = ${formatNum(totalChemical, 1)} ${unitLbl}`
        ],
        advisoryNote
      };
    }

    // 14. Chemical Quantity Calculator
    case 'chemical-quantity': {
      const waterL = convertVolumeToLiters(parsed.waterVolume, unitSelections.waterVolume || 'l');
      const strengthVal = parsed.strengthValue;
      const strengthUnit = unitSelections.strengthValue || 'pct';
      const isPowder = rawInputs.formType === 'powder' || strengthUnit === 'g_l';
      const baseUnit = isPowder ? 'g' : 'mL';
      const largeUnit = isPowder ? 'kg' : 'L';

      let dosePerLiterBase = 0;
      if (strengthUnit === 'pct') {
        dosePerLiterBase = strengthVal * 10; // 1% = 10 g/L or 10 mL/L
      } else if (strengthUnit === 'ppm') {
        dosePerLiterBase = strengthVal / 1000; // 1000 ppm = 1 g/L or 1 mL/L
      } else {
        dosePerLiterBase = strengthVal; // ml_l or g_l
      }

      const totalQtyBase = waterL * dosePerLiterBase;
      const totalQtyLarge = totalQtyBase / 1000;
      const dosePer15LTank = dosePerLiterBase * 15;
      const equivalentPpm = dosePerLiterBase * 1000;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'आवश्यक रसायन मात्रा' : language === 'mr' ? 'लागणारे औषध प्रमाण' : 'Required Chemical Quantity',
          value: `${formatNum(totalQtyBase, 2)} ${baseUnit}`,
          sublabel: `${formatNum(totalQtyLarge, 4)} ${largeUnit} for ${formatNum(waterL, 1)} L water`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'प्रति 15 L पंप खुराक' : language === 'mr' ? 'प्रति 15 L पंप मात्रा' : 'Per 15 L Tank Dose',
            value: `${formatNum(dosePer15LTank, 2)} ${baseUnit}`
          },
          {
            label: language === 'hi' ? 'प्रति लीटर सांद्रता' : language === 'mr' ? 'प्रति लिटर प्रमाण' : 'Dose per Liter',
            value: `${formatNum(dosePerLiterBase, 3)} ${baseUnit}/L`
          },
          {
            label: 'Equivalent PPM',
            value: `${formatNum(equivalentPpm, 0)} ppm`
          }
        ],
        formula,
        steps: [
          `1. Water Volume = ${formatNum(waterL, 2)} L`,
          strengthUnit === 'pct'
            ? `2. Concentration ${formatNum(strengthVal, 3)}% × 10 = ${formatNum(dosePerLiterBase, 3)} ${baseUnit}/L`
            : strengthUnit === 'ppm'
              ? `2. Concentration ${formatNum(strengthVal, 1)} ppm / 1000 = ${formatNum(dosePerLiterBase, 3)} ${baseUnit}/L`
              : `2. Direct Concentration = ${formatNum(dosePerLiterBase, 3)} ${baseUnit}/L`,
          `3. Chemical Needed = ${formatNum(waterL, 2)} L × ${formatNum(dosePerLiterBase, 3)} = ${formatNum(totalQtyBase, 2)} ${baseUnit}`
        ],
        advisoryNote
      };
    }

    // 15. Irrigation Water Requirement Calculator
    case 'irrigation-water': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const depthMm = convertDepthToMm(parsed.depth, unitSelections.depth || 'mm');
      const effPct = parsed.efficiencyPct;

      const netWaterL = areaSqm * depthMm; // 1 m² * 1 mm = 1 L
      const grossWaterL = netWaterL / (effPct / 100);
      const netWaterM3 = netWaterL / 1000;
      const grossWaterM3 = grossWaterL / 1000;
      const lossL = grossWaterL - netWaterL;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल सिंचाई जल आवश्यकता (Gross)' : language === 'mr' ? 'एकूण सिंचन पाणी गरज (Gross)' : 'Gross Irrigation Water Required',
          value: `${formatNum(grossWaterL, 0)} L`,
          sublabel: `${formatNum(grossWaterM3, 2)} m³ (${formatNum(grossWaterL / 1000000, 3)} Million Liters)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'शुद्ध फसल जल (Net)' : language === 'mr' ? 'निव्वळ पीक पाणी (Net)' : 'Net Water Applied',
            value: `${formatNum(netWaterL, 0)} L`,
            sublabel: `${formatNum(netWaterM3, 2)} m³`
          },
          {
            label: language === 'hi' ? 'संभावित रिसाव/वाष्प हानि' : language === 'mr' ? 'वाहतूक / बाष्पीभवन तूट' : 'Application Loss Allowance',
            value: `${formatNum(lossL, 0)} L`
          },
          {
            label: language === 'hi' ? 'सिंचाई दक्षता' : language === 'mr' ? 'सिंचन कार्यक्षमता' : 'System Efficiency',
            value: `${formatNum(effPct, 0)}%`
          }
        ],
        formula,
        steps: [
          `1. Area = ${formatNum(areaSqm, 1)} m²; Irrigation Depth = ${formatNum(depthMm, 1)} mm`,
          `2. Net Crop Water = ${formatNum(areaSqm, 1)} m² × ${formatNum(depthMm, 1)} mm = ${formatNum(netWaterL, 0)} L (${formatNum(netWaterM3, 2)} m³)`,
          `3. Gross Water (@ ${formatNum(effPct)}% efficiency) = ${formatNum(netWaterL, 0)} / ${formatNum(effPct / 100, 2)} = ${formatNum(grossWaterL, 0)} L (${formatNum(grossWaterM3, 2)} m³)`
        ],
        advisoryNote
      };
    }

    // 16. Drip Irrigation Calculator
    case 'drip-irrigation': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const latM = convertSpacingToMeters(parsed.lateralSpacing, unitSelections.lateralSpacing || 'm');
      const emitM = convertSpacingToMeters(parsed.emitterSpacing, unitSelections.emitterSpacing || 'm');
      const emitterFlow = parsed.emitterFlowLph;
      const dailyNeedMm = parsed.dailyNeedMm;

      const areaPerEmitter = latM * emitM;
      const totalEmitters = areaSqm / areaPerEmitter;
      const lateralLengthM = areaSqm / latM;
      const systemDischargeLph = totalEmitters * emitterFlow;
      const applicationRateMmHr = emitterFlow / areaPerEmitter; // 1 L/m² = 1 mm
      const dailyRuntimeHr = dailyNeedMm / applicationRateMmHr;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'दैनिक ड्रिप संचालन समय' : language === 'mr' ? 'दैनिक ठिबक सिंचन कालावधी' : 'Daily Drip Runtime',
          value: formatHoursMinutes(dailyRuntimeHr, language),
          sublabel: `${formatNum(dailyRuntimeHr, 2)} hrs/day @ ${formatNum(applicationRateMmHr, 2)} mm/hr`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'कुल ड्रिपर संख्या' : language === 'mr' ? 'एकूण ड्रिपर संख्या' : 'Total Emitters',
            value: `${formatNum(Math.round(totalEmitters), 0)}`
          },
          {
            label: language === 'hi' ? 'कुल प्रणाली प्रवाह' : language === 'mr' ? 'एकूण प्रणाली प्रवाह' : 'System Total Flow',
            value: `${formatNum(systemDischargeLph, 0)} L/hr`,
            sublabel: `${formatNum(systemDischargeLph / 1000, 2)} m³/hr`
          },
          {
            label: language === 'hi' ? 'आवश्यक लैटरल पाइप लंबाई' : language === 'mr' ? 'लागणारी लॅटरल लांबी' : 'Lateral Pipe Length',
            value: `${formatNum(lateralLengthM, 0)} m`
          }
        ],
        formula,
        steps: [
          `1. Emitter Area = ${formatNum(latM, 2)} m × ${formatNum(emitM, 2)} m = ${formatNum(areaPerEmitter, 3)} m²/emitter`,
          `2. Total Emitters = ${formatNum(areaSqm, 1)} / ${formatNum(areaPerEmitter, 3)} = ${formatNum(Math.round(totalEmitters), 0)}; System Flow = ${formatNum(systemDischargeLph, 0)} L/hr`,
          `3. Application Rate = ${formatNum(emitterFlow, 1)} L/hr / ${formatNum(areaPerEmitter, 3)} m² = ${formatNum(applicationRateMmHr, 2)} mm/hr`,
          `4. Daily Runtime = ${formatNum(dailyNeedMm, 1)} mm / ${formatNum(applicationRateMmHr, 2)} mm/hr = ${formatNum(dailyRuntimeHr, 2)} hrs (${formatHoursMinutes(dailyRuntimeHr, language)})`
        ],
        advisoryNote
      };
    }

    // 17. Water Pump Runtime Calculator
    case 'water-pump': {
      const volumeL = convertVolumeToLiters(parsed.waterVolume, unitSelections.waterVolume || 'l');
      const flowLph = convertFlowToLitersPerHour(parsed.pumpDischarge, unitSelections.pumpDischarge || 'l_hr');
      const hp = parsed.motorHp;

      const runtimeHr = volumeL / flowLph;
      const energyKwh = hp * HP_TO_KW * runtimeHr;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'आवश्यक पंप संचालन समय' : language === 'mr' ? 'पंप चालण्याचा कालावधी' : 'Required Pump Runtime',
          value: formatHoursMinutes(runtimeHr, language),
          sublabel: `${formatNum(runtimeHr, 2)} hours (${formatNum(runtimeHr * 60, 0)} minutes)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'पंप प्रवाह (L/min)' : language === 'mr' ? 'पंप वेग (L/min)' : 'Discharge Rate',
            value: `${formatNum(flowLph / 60, 1)} L/min`,
            sublabel: `${formatNum(flowLph, 0)} L/hr (${formatNum(flowLph / 1000, 1)} m³/hr)`
          },
          {
            label: language === 'hi' ? 'अनुमानित बिजली खपत' : language === 'mr' ? 'अंदाजे वीज वापर' : 'Estimated Electricity',
            value: `${formatNum(energyKwh, 2)} kWh`
          },
          {
            label: language === 'hi' ? 'कुल पानी आयतन' : language === 'mr' ? 'एकूण पाणी घनफळ' : 'Water Volume',
            value: `${formatNum(volumeL / 1000, 2)} m³`
          }
        ],
        formula,
        steps: [
          `1. Water Volume = ${formatNum(volumeL, 0)} L (${formatNum(volumeL / 1000, 2)} m³)`,
          `2. Normalized Pump Flow = ${formatNum(flowLph, 0)} L/hr`,
          `3. Runtime = ${formatNum(volumeL, 0)} / ${formatNum(flowLph, 0)} = ${formatNum(runtimeHr, 2)} hrs (${formatHoursMinutes(runtimeHr, language)})`,
          `4. Estimated Power = ${formatNum(hp, 1)} HP × 0.746 × ${formatNum(runtimeHr, 2)} hrs = ${formatNum(energyKwh, 2)} kWh units`
        ],
        advisoryNote
      };
    }

    // 18. Irrigation Time Calculator
    case 'irrigation-time': {
      const areaSqm = convertAreaToSqm(parsed.area, unitSelections.area || 'acre');
      const areaAcres = areaSqm / SQM_PER_ACRE;
      const depthMm = convertDepthToMm(parsed.depth, unitSelections.depth || 'mm');
      const flowLph = convertFlowToLitersPerHour(parsed.flowRate, unitSelections.flowRate || 'l_s');
      const effPct = parsed.efficiencyPct;

      const netVolL = areaSqm * depthMm;
      const grossVolL = netVolL / (effPct / 100);
      const timeHr = grossVolL / flowLph;
      const timePerAcreHr = timeHr / areaAcres;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'कुल सिंचाई समय' : language === 'mr' ? 'एकूण सिंचन वेळ' : 'Total Irrigation Duration',
          value: formatHoursMinutes(timeHr, language),
          sublabel: `${formatNum(timeHr, 2)} hours (${formatNum(timeHr * 60, 0)} minutes)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'कुल पंप जल (Gross)' : language === 'mr' ? 'एकूण उपसा पाणी (Gross)' : 'Gross Volume Supplied',
            value: `${formatNum(grossVolL / 1000, 2)} m³`,
            sublabel: `${formatNum(grossVolL, 0)} L`
          },
          {
            label: language === 'hi' ? 'प्रति एकड़ समय' : language === 'mr' ? 'प्रति एकर वेळ' : 'Time per Acre',
            value: formatHoursMinutes(timePerAcreHr, language)
          },
          {
            label: language === 'hi' ? 'प्रवाह दर' : language === 'mr' ? 'पाणी प्रवाह वेग' : 'Supply Flow Rate',
            value: `${formatNum(flowLph, 0)} L/hr`
          }
        ],
        formula,
        steps: [
          `1. Plot Area = ${formatNum(areaSqm, 1)} m²; Depth = ${formatNum(depthMm, 1)} mm → Net Water = ${formatNum(netVolL, 0)} L`,
          `2. Gross Water (@ ${formatNum(effPct)}% efficiency) = ${formatNum(netVolL, 0)} / ${formatNum(effPct / 100, 2)} = ${formatNum(grossVolL, 0)} L`,
          `3. Flow Rate = ${formatNum(flowLph, 0)} L/hr`,
          `4. Irrigation Time = ${formatNum(grossVolL, 0)} / ${formatNum(flowLph, 0)} = ${formatNum(timeHr, 2)} hrs (${formatHoursMinutes(timeHr, language)})`
        ],
        advisoryNote
      };
    }

    // 19. Rainwater Harvesting Calculator
    case 'rainwater-harvesting': {
      const areaSqm = convertAreaToSqm(parsed.catchmentArea, unitSelections.catchmentArea || 'sqm');
      const rainMm = convertDepthToMm(parsed.rainfall, unitSelections.rainfall || 'mm');
      const coeff = parsed.runoffCoeff > 0 ? parsed.runoffCoeff : 0.85;

      const theoreticalL = areaSqm * rainMm;
      const harvestedL = theoreticalL * coeff;
      const harvestedM3 = harvestedL / 1000;
      const tanks10kL = harvestedL / 10000;

      return {
        ok: true,
        primaryMetric: {
          label: language === 'hi' ? 'संचित वर्षा जल क्षमता' : language === 'mr' ? 'साठणारे पावसाचे पाणी' : 'Harvestable Rainwater Volume',
          value: `${formatNum(harvestedL, 0)} L`,
          sublabel: `${formatNum(harvestedM3, 2)} m³ (${formatNum(tanks10kL, 1)} × 10,000 L storage tanks)`
        },
        secondaryMetrics: [
          {
            label: language === 'hi' ? 'कैचमेंट क्षेत्रफल' : language === 'mr' ? 'संकलन क्षेत्रफळ' : 'Catchment Area',
            value: `${formatNum(areaSqm, 1)} m²`
          },
          {
            label: language === 'hi' ? '100% सैद्धांतिक वर्षा जल' : language === 'mr' ? 'एकूण पडलेले पाणी (100%)' : 'Gross Incident Rainfall',
            value: `${formatNum(theoreticalL, 0)} L`
          },
          {
            label: language === 'hi' ? 'अपवाह गुणांक' : language === 'mr' ? 'अपवाह गुणांक' : 'Runoff Coefficient',
            value: `${formatNum(coeff, 2)}`
          }
        ],
        formula,
        steps: [
          `1. Catchment Area = ${formatNum(areaSqm, 1)} m²; Rainfall Depth = ${formatNum(rainMm, 1)} mm`,
          `2. Total Incident Rainwater = ${formatNum(areaSqm, 1)} × ${formatNum(rainMm, 1)} = ${formatNum(theoreticalL, 0)} L`,
          `3. Harvested Volume = ${formatNum(theoreticalL, 0)} × ${formatNum(coeff, 2)} = ${formatNum(harvestedL, 0)} L (${formatNum(harvestedM3, 2)} m³)`
        ],
        advisoryNote
      };
    }
  }
}
