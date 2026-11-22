import type {
  HorticultureCropProfile,
  HorticultureCropSections,
  HorticultureVegetableSubgroup
} from '../../types';
import { FRUIT_CROPS_BATCH_1 } from './fruitCropsBatch1';
import { FRUIT_CROPS_BATCH_2 } from './fruitCropsBatch2';
import { VEGETABLE_SOLANACEOUS_COLE } from './vegetableSolanaceousCole';
import { VEGETABLE_ROOT_BULB_LEAFY } from './vegetableRootBulbLeafy';
import { VEGETABLE_CUCURBIT_LEGUME_OTHER } from './vegetableCucurbitLegumeOther';

export const HORTICULTURE_VEGETABLE_SUBGROUPS: readonly HorticultureVegetableSubgroup[] = [
  'Solanaceous vegetables',
  'Cole crops',
  'Root crops',
  'Bulb crops',
  'Cucurbitaceous vegetables',
  'Leguminous vegetables',
  'Leafy vegetables',
  'Other vegetables'
] as const;

export interface HorticultureSectionDescriptor {
  number: number;
  key: keyof HorticultureCropSections;
  label: string;
}

export const HORTICULTURE_TEMPLATE_SECTIONS: readonly HorticultureSectionDescriptor[] = [
  { number: 1, key: 'cropIntroduction', label: 'Crop Introduction' },
  { number: 2, key: 'botanicalName', label: 'Botanical Name' },
  { number: 3, key: 'family', label: 'Family' },
  { number: 4, key: 'origin', label: 'Origin' },
  { number: 5, key: 'economicImportance', label: 'Economic Importance' },
  { number: 6, key: 'climateRequirements', label: 'Climate Requirements' },
  { number: 7, key: 'soilRequirements', label: 'Soil Requirements' },
  { number: 8, key: 'improvedVarietiesAndHybrids', label: 'Improved Varieties and Hybrids' },
  { number: 9, key: 'landPreparation', label: 'Land Preparation' },
  { number: 10, key: 'propagationMethod', label: 'Propagation Method' },
  { number: 11, key: 'seedRateOrPlantingMaterial', label: 'Seed Rate or Planting Material' },
  { number: 12, key: 'sowingOrPlantingSeason', label: 'Sowing or Planting Season' },
  { number: 13, key: 'spacing', label: 'Spacing' },
  { number: 14, key: 'manuresAndFertilizers', label: 'Manures and Fertilizers' },
  { number: 15, key: 'irrigationManagement', label: 'Irrigation Management' },
  { number: 16, key: 'interculturalOperations', label: 'Intercultural Operations' },
  { number: 17, key: 'weedManagement', label: 'Weed Management' },
  { number: 18, key: 'majorPestsAndDiseases', label: 'Major Pests and Diseases' },
  { number: 19, key: 'harvestingAndMaturity', label: 'Harvesting and Maturity' },
  { number: 20, key: 'expectedYield', label: 'Expected Yield' },
  { number: 21, key: 'postHarvestManagement', label: 'Post-Harvest Management' },
  { number: 22, key: 'storage', label: 'Storage' },
  { number: 23, key: 'usesAndNutritionalImportance', label: 'Uses and Nutritional Importance' }
] as const;

export const HORTICULTURE_CROPS: readonly HorticultureCropProfile[] = [
  ...FRUIT_CROPS_BATCH_1,
  ...FRUIT_CROPS_BATCH_2,
  ...VEGETABLE_SOLANACEOUS_COLE,
  ...VEGETABLE_ROOT_BULB_LEAFY,
  ...VEGETABLE_CUCURBIT_LEGUME_OTHER
];
