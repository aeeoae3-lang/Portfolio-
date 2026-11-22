import {
  HORTICULTURE_CROPS,
  HORTICULTURE_TEMPLATE_SECTIONS,
  HORTICULTURE_VEGETABLE_SUBGROUPS
} from '../data/horticulture';
import type {
  Crop,
  CropCategory,
  HorticultureCategory,
  HorticultureCropProfile,
  HorticultureVegetableSubgroup
} from '../types';
import {
  matchesCropSearch,
  resolveCropCategory,
  resolveVegetableSubcategory
} from './cropCategories';

export const HORTICULTURE_TO_LIBRARY_CATEGORY: Record<HorticultureCategory, 'Fruits' | 'Vegetables'> = {
  'Fruit Crops': 'Fruits',
  'Vegetable Crops': 'Vegetables'
};

export const LIBRARY_TO_HORTICULTURE_CATEGORY: Record<'Fruits' | 'Vegetables', HorticultureCategory> = {
  Fruits: 'Fruit Crops',
  Vegetables: 'Vegetable Crops'
};

export function getCropCategoryDisplayLabel(category: CropCategory | string): string {
  if (category === 'Fruits') return '🍎 Fruits';
  if (category === 'Vegetables') return '🥦 Vegetables';
  return category;
}

export function belongsToHorticultureCategory(
  crop: HorticultureCropProfile,
  category: HorticultureCategory
): boolean {
  if (crop.primaryCategory === category) return true;
  return Boolean(crop.secondaryCategories?.includes(category));
}

export function getCropsByHorticultureCategory(
  category: HorticultureCategory,
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile[] {
  return crops.filter((crop) => belongsToHorticultureCategory(crop, category));
}

export function getVegetableSubgroupCounts(
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): Record<HorticultureVegetableSubgroup, number> {
  const counts = {} as Record<HorticultureVegetableSubgroup, number>;
  for (const subgroup of HORTICULTURE_VEGETABLE_SUBGROUPS) {
    counts[subgroup] = 0;
  }

  for (const crop of crops) {
    if (belongsToHorticultureCategory(crop, 'Vegetable Crops') && crop.vegetableSubgroup) {
      counts[crop.vegetableSubgroup] = (counts[crop.vegetableSubgroup] ?? 0) + 1;
    }
  }
  return counts;
}

export function matchesHorticultureProfileQuery(
  crop: HorticultureCropProfile,
  query: string,
  linkedCrop?: Crop | null
): boolean {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return true;

  if (linkedCrop && matchesCropSearch(linkedCrop, normalizedQuery)) {
    return true;
  }

  const haystack = [
    crop.commonName,
    crop.localNames,
    crop.primaryCategory === 'Fruit Crops' ? 'fruits fruit' : 'vegetables vegetable',
    crop.vegetableSubgroup || '',
    crop.sections.botanicalName,
    crop.sections.family,
    crop.sections.origin,
    crop.sections.cropIntroduction,
    crop.sections.improvedVarietiesAndHybrids,
    crop.sections.usesAndNutritionalImportance,
    crop.maharashtraNotes
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(normalizedQuery);
}

export interface HorticultureFilterOptions {
  category: HorticultureCategory;
  subgroup?: HorticultureVegetableSubgroup | 'All';
  query?: string;
}

export function filterHorticultureCrops(
  options: HorticultureFilterOptions,
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile[] {
  const normalizedQuery = (options.query || '').trim().toLowerCase();

  return crops.filter((crop) => {
    if (!belongsToHorticultureCategory(crop, options.category)) {
      return false;
    }

    if (
      options.category === 'Vegetable Crops' &&
      options.subgroup &&
      options.subgroup !== 'All' &&
      crop.vegetableSubgroup !== options.subgroup
    ) {
      return false;
    }

    return matchesHorticultureProfileQuery(crop, normalizedQuery);
  });
}

export function findHorticultureCropById(
  id: string | null | undefined,
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile | null {
  if (!id) return null;
  return crops.find((c) => c.id === id) || null;
}

export function findHorticultureProfileForLibraryCrop(
  libraryCrop: Partial<Crop> | null | undefined,
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile | null {
  if (!libraryCrop?.id) return null;
  return profiles.find((p) => p.linkedCropId === libraryCrop.id) || null;
}

export function resolveHorticultureLinkedCrop(
  profile: HorticultureCropProfile,
  dbCrops: readonly Crop[]
): Crop | null {
  if (!profile.linkedCropId) return null;
  return dbCrops.find((c) => c.id === profile.linkedCropId) || null;
}

export function getUnlinkedLibraryCrops(
  dbCrops: readonly Crop[],
  libraryCategory: 'Fruits' | 'Vegetables',
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): Crop[] {
  const hCat = LIBRARY_TO_HORTICULTURE_CATEGORY[libraryCategory];
  const linkedIds = new Set(
    profiles
      .filter((p) => belongsToHorticultureCategory(p, hCat) && Boolean(p.linkedCropId))
      .map((p) => p.linkedCropId as string)
  );

  return dbCrops.filter(
    (crop) => resolveCropCategory(crop) === libraryCategory && !linkedIds.has(crop.id)
  );
}

export function inferHorticultureSubgroupForDbCrop(
  crop: Partial<Crop>
): HorticultureVegetableSubgroup {
  const sub = resolveVegetableSubcategory(crop);
  switch (sub) {
    case 'Leafy Vegetables':
      return 'Leafy vegetables';
    case 'Root and Tuber Vegetables':
      return 'Root crops';
    case 'Bulb Vegetables':
      return 'Bulb crops';
    case 'Flower Vegetables':
      return 'Cole crops';
    default: {
      const text = `${crop.commonName || ''} ${crop.scientificName || ''} ${crop.family || ''}`.toLowerCase();
      if (/\b(solanum|capsicum|chilli|pepper|tomato|brinjal|eggplant)\b/.test(text)) {
        return 'Solanaceous vegetables';
      }
      if (/\b(cucurbit|gourd|melon|cucumber|pumpkin)\b/.test(text)) {
        return 'Cucurbitaceous vegetables';
      }
      if (/\b(pea|bean|cowpea|guar|pisum|vigna|phaseolus|cyamopsis)\b/.test(text)) {
        return 'Leguminous vegetables';
      }
      return 'Other vegetables';
    }
  }
}

export function getDeduplicatedLibraryCategoryCount(
  dbCrops: readonly Crop[],
  libraryCategory: 'Fruits' | 'Vegetables',
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): number {
  const hCat = LIBRARY_TO_HORTICULTURE_CATEGORY[libraryCategory];
  const hCount = getCropsByHorticultureCategory(hCat, profiles).length;
  const unlinkedCount = getUnlinkedLibraryCrops(dbCrops, libraryCategory, profiles).length;
  return hCount + unlinkedCount;
}

export interface MergedHorticultureEntry {
  profile: HorticultureCropProfile;
  linkedCrop: Crop | null;
}

export function getMergedHorticultureView(options: {
  libraryCategory: 'Fruits' | 'Vegetables';
  dbCrops: readonly Crop[];
  subgroup?: HorticultureVegetableSubgroup | 'All';
  query?: string;
  showSavedOnly?: boolean;
  bookmarkedCropIds?: readonly string[];
  profiles?: readonly HorticultureCropProfile[];
}): {
  entries: MergedHorticultureEntry[];
  unlinkedDbCrops: Crop[];
  subgroupCounts: Record<HorticultureVegetableSubgroup, number>;
  totalAvailable: number;
} {
  const profiles = options.profiles ?? HORTICULTURE_CROPS;
  const hCat = LIBRARY_TO_HORTICULTURE_CATEGORY[options.libraryCategory];
  const dbById = new Map<string, Crop>();
  for (const c of options.dbCrops) {
    if (c?.id) dbById.set(c.id, c);
  }
  const bookmarkedSet = new Set(options.bookmarkedCropIds || []);
  const query = (options.query || '').trim();

  const subgroupCounts = getVegetableSubgroupCounts(profiles);
  const unlinkedAll = getUnlinkedLibraryCrops(options.dbCrops, options.libraryCategory, profiles);
  if (options.libraryCategory === 'Vegetables') {
    for (const crop of unlinkedAll) {
      const sub = inferHorticultureSubgroupForDbCrop(crop);
      subgroupCounts[sub] = (subgroupCounts[sub] ?? 0) + 1;
    }
  }

  const categoryProfiles = getCropsByHorticultureCategory(hCat, profiles);
  const entries: MergedHorticultureEntry[] = [];

  for (const profile of categoryProfiles) {
    const linkedCrop = profile.linkedCropId ? dbById.get(profile.linkedCropId) || null : null;

    if (
      options.libraryCategory === 'Vegetables' &&
      options.subgroup &&
      options.subgroup !== 'All' &&
      profile.vegetableSubgroup !== options.subgroup
    ) {
      continue;
    }

    if (options.showSavedOnly) {
      if (!linkedCrop || !bookmarkedSet.has(linkedCrop.id)) {
        continue;
      }
    }

    if (query && !matchesHorticultureProfileQuery(profile, query, linkedCrop)) {
      continue;
    }

    entries.push({ profile, linkedCrop });
  }

  const unlinkedDbCrops = unlinkedAll.filter((crop) => {
    if (
      options.libraryCategory === 'Vegetables' &&
      options.subgroup &&
      options.subgroup !== 'All' &&
      inferHorticultureSubgroupForDbCrop(crop) !== options.subgroup
    ) {
      return false;
    }

    if (options.showSavedOnly && !bookmarkedSet.has(crop.id)) {
      return false;
    }

    if (query && !matchesCropSearch(crop, query)) {
      return false;
    }

    return true;
  });

  return {
    entries,
    unlinkedDbCrops,
    subgroupCounts,
    totalAvailable: categoryProfiles.length + unlinkedAll.length
  };
}

export function filterUnlinkedHorticultureProfilesForAllSearch(
  query: string,
  alreadyMatchedDbCrops: readonly Crop[],
  profiles: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): HorticultureCropProfile[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const matchedDbIds = new Set(alreadyMatchedDbCrops.map((c) => c.id));

  return profiles.filter((profile) => {
    if (profile.linkedCropId && matchedDbIds.has(profile.linkedCropId)) {
      return false;
    }
    return matchesHorticultureProfileQuery(profile, q);
  });
}

export function validateHorticultureDatasetIntegrity(
  crops: readonly HorticultureCropProfile[] = HORTICULTURE_CROPS
): {
  valid: boolean;
  errors: string[];
  uniqueCount: number;
  fruitCount: number;
  vegetableCount: number;
} {
  const errors: string[] = [];
  const seenIds = new Set<string>();

  for (const crop of crops) {
    if (!crop.id || seenIds.has(crop.id)) {
      errors.push(`Duplicate or empty crop id: "${crop.id}"`);
    }
    seenIds.add(crop.id);

    if (!crop.commonName.trim()) {
      errors.push(`Missing commonName for crop "${crop.id}"`);
    }
    if (!crop.maharashtraNotes.trim()) {
      errors.push(`Missing Maharashtra recommendation notes for "${crop.id}"`);
    }
    if (!crop.sources || crop.sources.length === 0) {
      errors.push(`Missing scientific sources for "${crop.id}"`);
    }
    if (
      belongsToHorticultureCategory(crop, 'Vegetable Crops') &&
      !crop.vegetableSubgroup
    ) {
      errors.push(`Vegetable crop "${crop.id}" is missing vegetableSubgroup`);
    }

    for (const descriptor of HORTICULTURE_TEMPLATE_SECTIONS) {
      const val = crop.sections[descriptor.key];
      if (typeof val !== 'string' || val.trim().length < 2) {
        errors.push(`Crop "${crop.id}" has empty section ${descriptor.number} (${descriptor.key})`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    uniqueCount: seenIds.size,
    fruitCount: getCropsByHorticultureCategory('Fruit Crops', crops).length,
    vegetableCount: getCropsByHorticultureCategory('Vegetable Crops', crops).length
  };
}
