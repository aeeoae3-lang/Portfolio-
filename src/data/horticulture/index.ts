import type { HorticultureCropProfile } from '../../types';
import { FRUIT_CROPS_BATCH_1 } from './fruitCropsBatch1';
import { FRUIT_CROPS_BATCH_2 } from './fruitCropsBatch2';
import { VEGETABLE_SOLANACEOUS_COLE } from './vegetableSolanaceousCole';
import { VEGETABLE_ROOT_BULB_LEAFY } from './vegetableRootBulbLeafy';
import { VEGETABLE_CUCURBIT_LEGUME_OTHER } from './vegetableCucurbitLegumeOther';

export {
  HORTICULTURE_TEMPLATE_SECTIONS,
  HORTICULTURE_VEGETABLE_SUBGROUPS,
  type HorticultureSectionDescriptor
} from '../horticultureMeta';

export const HORTICULTURE_CROPS: readonly HorticultureCropProfile[] = [
  ...FRUIT_CROPS_BATCH_1,
  ...FRUIT_CROPS_BATCH_2,
  ...VEGETABLE_SOLANACEOUS_COLE,
  ...VEGETABLE_ROOT_BULB_LEAFY,
  ...VEGETABLE_CUCURBIT_LEGUME_OTHER
];
