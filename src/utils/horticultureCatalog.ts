import { HORTICULTURE_CROPS } from '../data/horticulture';
import type {
  Crop,
  CropCategory,
  HorticultureCategory,
  HorticultureCropProfile,
  HorticultureVegetableSubgroup
} from '../types';
import {
  HORTICULTURE_TO_LIBRARY_CATEGORY,
  LIBRARY_TO_HORTICULTURE_CATEGORY,
  getCropCategoryDisplayLabel,
  belongsToHorticultureCategory,
  getCropsByHorticultureCategory as coreGetCropsByHorticultureCategory,
  getVegetableSubgroupCounts as coreGetVegetableSubgroupCounts,
  matchesHorticultureProfileQuery,
  filterHorticultureCrops as coreFilterHorticultureCrops,
  findHorticultureCropById as coreFindHorticultureCropById,
  findHorticultureProfileForLibraryCrop as coreFindHorticultureProfileForLibraryCrop,
  resolveHorticultureLinkedCrop,
  getUnlinkedLibraryCrops as coreGetUnlinkedLibraryCrops,
  inferHorticultureSubgroupForDbCrop,
  getDeduplicatedLibraryCategoryCount as coreGetDeduplicatedLibraryCategoryCount,
  getMergedHorticultureView as coreGetMergedHorticultureView,
  filterUnlinkedHorticultureProfilesForAllSearch as coreFilterUnlinkedHorticultureProfilesForAllSearch,
  validateHorticultureDatasetIntegrity as coreValidateHorticultureDatasetIntegrity,
  type HorticultureFilterOptions,
  type MergedHorticultureEntry
} from './horticultureCatalogCore';

export {
  HORTICULTURE_TO_LIBRARY_CATEGORY,
  LIBRARY_TO_HORTICULTURE_CATEGORY,
  getCropCategoryDisplayLabel,
  belongsToHorticultureCategory,
  matchesHorticultureProfileQuery,
  resolveHorticultureLinkedCrop,
  inferHorticultureSubgroupForDbCrop,
  type HorticultureFilterOptions,
  type MergedHorticultureEntry
};

export function getCropsByHorticultureCategory(
  category: HorticultureCategory,
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile[] {
  return coreGetCropsByHorticultureCategory(category, crops);
}

export function getVegetableSubgroupCounts(
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): Record<HorticultureVegetableSubgroup, number> {
  return coreGetVegetableSubgroupCounts(crops);
}

export function filterHorticultureCrops(
  options: HorticultureFilterOptions,
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile[] {
  return coreFilterHorticultureCrops(options, crops);
}

export function findHorticultureCropById(
  id: string | null | undefined,
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile | null {
  return coreFindHorticultureCropById(id, crops);
}

export function findHorticultureProfileForLibraryCrop(
  libraryCrop: Partial<Crop> | null | undefined,
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile | null {
  return coreFindHorticultureProfileForLibraryCrop(libraryCrop, profiles);
}

export function getUnlinkedLibraryCrops(
  dbCrops: readonly Crop[],
  libraryCategory: 'Fruits' | 'Vegetables',
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): Crop[] {
  return coreGetUnlinkedLibraryCrops(dbCrops, libraryCategory, profiles);
}

export function getDeduplicatedLibraryCategoryCount(
  dbCrops: readonly Crop[],
  libraryCategory: 'Fruits' | 'Vegetables',
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): number {
  return coreGetDeduplicatedLibraryCategoryCount(dbCrops, libraryCategory, profiles);
}

export function getMergedHorticultureView(options: {
  libraryCategory: 'Fruits' | 'Vegetables';
  dbCrops: readonly Crop[];
  subgroup?: HorticultureVegetableSubgroup | 'All';
  query?: string;
  showSavedOnly?: boolean;
  bookmarkedCropIds?: readonly string[];
  profiles?: readonly HorticultureCropProfile[];
}) {
  return coreGetMergedHorticultureView({
    ...options,
    profiles: options.profiles ?? HORTICULTURE_CROPS
  });
}

export function filterUnlinkedHorticultureProfilesForAllSearch(
  query: string,
  alreadyMatchedDbCrops: readonly Crop[],
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile[] {
  return coreFilterUnlinkedHorticultureProfilesForAllSearch(
    query,
    alreadyMatchedDbCrops,
    profiles
  );
}

export function validateHorticultureDatasetIntegrity(
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
) {
  return coreValidateHorticultureDatasetIntegrity(crops);
}

export type { CropCategory };
