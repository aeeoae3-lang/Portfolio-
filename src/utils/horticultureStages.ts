import { HORTICULTURE_CROPS } from '../data/horticulture/index.ts';
import type { Crop, CropGrowthStageEntry } from '../types/index.ts';
import {
  HORTICULTURE_ALLOWED_PHOTO_CAPTIONS,
  VERIFIED_STAGE_LOCAL_ASSETS,
  isFruitOrVegetableCategory,
  isUsableStageImageUrl,
  getHorticultureStageSetById,
  getHorticultureGrowthStages,
  getLibraryFruitOrVegGrowthStagesWithProfiles
} from './horticultureStageCore.ts';

export {
  HORTICULTURE_ALLOWED_PHOTO_CAPTIONS,
  VERIFIED_STAGE_LOCAL_ASSETS,
  isFruitOrVegetableCategory,
  isUsableStageImageUrl,
  getHorticultureStageSetById,
  getHorticultureGrowthStages
};

export function getLibraryFruitOrVegGrowthStages(
  crop: Crop
): [CropGrowthStageEntry, CropGrowthStageEntry, CropGrowthStageEntry] {
  return getLibraryFruitOrVegGrowthStagesWithProfiles(crop, HORTICULTURE_CROPS);
}
