import fruitsOrchardImg from '../assets/images/horticulture_fruits_orchard_1795343676681.jpg';
import citrusBerriesImg from '../assets/images/horticulture_citrus_berries_1795343676881.jpg';
import vegetablesHarvestImg from '../assets/images/horticulture_vegetables_harvest_1795343677367.jpg';
import cucurbitsRootsImg from '../assets/images/horticulture_cucurbits_roots_1795343677511.jpg';
import { HORTICULTURE_STAGE_DATA } from '../data/horticultureStages';
import type { Crop, HorticultureCropProfile, HorticultureImageKey } from '../types';
import { isUsableStageImageUrl } from '../utils/horticultureStageCore';

export const HORTICULTURE_SHOWCASE_IMAGES: Record<HorticultureImageKey, string> = {
  fruits_orchard: fruitsOrchardImg,
  citrus_berries: citrusBerriesImg,
  vegetables_harvest: vegetablesHarvestImg,
  cucurbits_roots: cucurbitsRootsImg
};

export function resolveHorticultureImage(
  crop: HorticultureCropProfile,
  linkedCrop?: Crop | null
): string {
  if (isUsableStageImageUrl(crop.directImageUrl)) {
    return crop.directImageUrl;
  }
  const cropSpecificMature =
    crop.stages?.mature.imageUrl || HORTICULTURE_STAGE_DATA[crop.id]?.mature.imageUrl;
  if (isUsableStageImageUrl(cropSpecificMature)) {
    return cropSpecificMature;
  }
  if (isUsableStageImageUrl(linkedCrop?.matureImageUrl)) {
    return linkedCrop.matureImageUrl;
  }
  if (isUsableStageImageUrl(linkedCrop?.imageUrl)) {
    return linkedCrop.imageUrl;
  }
  return HORTICULTURE_SHOWCASE_IMAGES[crop.imageKey] || fruitsOrchardImg;
}
