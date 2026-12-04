import type { Crop } from '../types/index.ts';
import { resolveCropCategory } from './cropCategories.ts';
import {
  getLibraryFruitOrVegGrowthStagesWithProfiles,
  isFruitOrVegetableCategory,
  isUsableStageImageUrl
} from './horticultureStageCore.ts';

export const DEFAULT_CROP_FALLBACK_IMAGE = '/assets/images/hero_young_crops_1794716663417.jpg';

/**
 * Resolves the highest-priority verified local/uploaded cover photograph for any crop record.
 */
export function resolveCropCardImageSrc(crop: Crop): string {
  const category = resolveCropCategory(crop);
  const isCustomUploaded = Boolean(
    crop.imageUrl &&
      (crop.imageUrl.startsWith('data:') || crop.imageUrl.includes('firebasestorage'))
  );

  if (isCustomUploaded && crop.imageUrl) {
    return crop.imageUrl;
  }

  const fruitVegStages = isFruitOrVegetableCategory(category)
    ? getLibraryFruitOrVegGrowthStagesWithProfiles(crop)
    : null;
  const fruitVegAnyStageSrc =
    fruitVegStages?.[2]?.imageUrl ||
    fruitVegStages?.[1]?.imageUrl ||
    fruitVegStages?.[0]?.imageUrl ||
    '';

  if (fruitVegAnyStageSrc) {
    return fruitVegAnyStageSrc;
  }

  if (isUsableStageImageUrl(crop.imageUrl)) return crop.imageUrl!;
  if (isUsableStageImageUrl(crop.matureImageUrl)) return crop.matureImageUrl!;
  if (isUsableStageImageUrl(crop.floweringImageUrl)) return crop.floweringImageUrl!;
  if (isUsableStageImageUrl(crop.seedImageUrl)) return crop.seedImageUrl!;

  return DEFAULT_CROP_FALLBACK_IMAGE;
}
