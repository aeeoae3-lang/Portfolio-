import { HORTICULTURE_CROPS } from '../data/horticulture/index.ts';
import { HORTICULTURE_STAGE_DATA } from '../data/horticultureStages.ts';
import type {
  Crop,
  CropGrowthStageEntry,
  HorticultureCropProfile,
  HorticultureStageSet
} from '../types/index.ts';
import { resolveCropCategory } from './cropCategories.ts';

export const HORTICULTURE_ALLOWED_PHOTO_CAPTIONS = [
  'Seed',
  'Flowering stage',
  'Mature crop'
] as const;

export function isFruitOrVegetableCategory(
  cropOrCategory?: Partial<Crop> | string | null
): boolean {
  if (!cropOrCategory) return false;
  if (typeof cropOrCategory === 'string') {
    return cropOrCategory === 'Fruits' || cropOrCategory === 'Vegetables';
  }
  const cat = resolveCropCategory(cropOrCategory);
  return cat === 'Fruits' || cat === 'Vegetables';
}

function isUsableStageImageUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  // Legacy /assets/crops/... placeholder paths were unpopulated on disk; prefer verified horticulture assets or uploaded media
  if (trimmed.startsWith('/assets/crops/')) return false;
  return true;
}

function normalizeToStageTuple(
  stageSet: HorticultureStageSet
): [CropGrowthStageEntry, CropGrowthStageEntry, CropGrowthStageEntry] {
  return [
    {
      stageKey: 'seed',
      stageNumber: 1,
      emoji: '🌱',
      stageTitle: 'Seed Stage',
      imageUrl: stageSet.seed.imageUrl,
      seedName: stageSet.seed.seedName,
      caption: stageSet.seed.caption
    },
    {
      stageKey: 'flowering',
      stageNumber: 2,
      emoji: '🌼',
      stageTitle: 'Flowering Stage',
      imageUrl: stageSet.flowering.imageUrl,
      caption: stageSet.flowering.caption
    },
    {
      stageKey: 'mature',
      stageNumber: 3,
      emoji: '🌾',
      stageTitle: 'Mature Crop Stage',
      imageUrl: stageSet.mature.imageUrl,
      caption: stageSet.mature.caption
    }
  ];
}

export function getHorticultureStageSetById(
  id?: string | null
): HorticultureStageSet | null {
  if (!id) return null;
  if (HORTICULTURE_STAGE_DATA[id]) {
    return HORTICULTURE_STAGE_DATA[id];
  }
  const withoutCropPrefix = id.replace(/^crop-/, '');
  return HORTICULTURE_STAGE_DATA[withoutCropPrefix] || null;
}

/**
 * Returns strictly the 3 chronological growth stages (Seed -> Flowering -> Mature Crop)
 * for any HorticultureCropProfile, respecting owner overrides stored on the linked Crop record.
 */
export function getHorticultureGrowthStages(
  profile: HorticultureCropProfile,
  linkedCrop?: Crop | null
): [CropGrowthStageEntry, CropGrowthStageEntry, CropGrowthStageEntry] {
  const base =
    profile.stages ||
    getHorticultureStageSetById(profile.id) ||
    getHorticultureStageSetById(profile.linkedCropId) || {
      seed: {
        imageUrl: `/assets/horticulture/${profile.id}_seed.jpg`,
        seedName: `${profile.commonName} Seeds (${profile.sections.botanicalName})`,
        caption: `Viable ${profile.commonName} seed and planting material used to establish the crop.`
      },
      flowering: {
        imageUrl: `/assets/horticulture/${profile.id}_flower.jpg`,
        caption: `${profile.commonName} plant in active flowering stage showing true floral morphology.`
      },
      mature: {
        imageUrl: `/assets/horticulture/${profile.id}_mature.jpg`,
        caption: `Mature ${profile.commonName} crop bearing ripe harvestable produce on the plant.`
      }
    };

  const mergedSet: HorticultureStageSet = {
    seed: {
      imageUrl: isUsableStageImageUrl(linkedCrop?.seedImageUrl)
        ? linkedCrop.seedImageUrl
        : base.seed.imageUrl,
      seedName: linkedCrop?.seedName?.trim() || base.seed.seedName,
      caption: linkedCrop?.seedCaption?.trim() || base.seed.caption
    },
    flowering: {
      imageUrl: isUsableStageImageUrl(linkedCrop?.floweringImageUrl)
        ? linkedCrop.floweringImageUrl
        : base.flowering.imageUrl,
      caption: linkedCrop?.floweringCaption?.trim() || base.flowering.caption
    },
    mature: {
      imageUrl: isUsableStageImageUrl(linkedCrop?.matureImageUrl)
        ? linkedCrop.matureImageUrl
        : base.mature.imageUrl,
      caption: linkedCrop?.matureCaption?.trim() || base.mature.caption
    }
  };

  return normalizeToStageTuple(mergedSet);
}

/**
 * Resolves the strictly 3 chronological growth stages for any database-backed Fruit or Vegetable
 * (including unlinked presets like Sweet Potato and newly added Fruits/Vegetables from EditModal).
 */
export function getLibraryFruitOrVegGrowthStages(
  crop: Crop
): [CropGrowthStageEntry, CropGrowthStageEntry, CropGrowthStageEntry] {
  const matchedProfile = HORTICULTURE_CROPS.find(
    (p) =>
      p.linkedCropId === crop.id ||
      p.id === crop.id ||
      p.id === crop.id.replace(/^crop-/, '')
  );
  const catalogSet =
    getHorticultureStageSetById(matchedProfile?.id) ||
    getHorticultureStageSetById(crop.id);

  const defaultSeedName =
    crop.seedName?.trim() ||
    catalogSet?.seed.seedName ||
    `${crop.commonName} Seeds${crop.scientificName ? ` (${crop.scientificName})` : ''}`;

  const seedImage = isUsableStageImageUrl(crop.seedImageUrl)
    ? crop.seedImageUrl
    : catalogSet?.seed.imageUrl || '';

  const floweringImage = isUsableStageImageUrl(crop.floweringImageUrl)
    ? crop.floweringImageUrl
    : catalogSet?.flowering.imageUrl || '';

  const matureImage = isUsableStageImageUrl(crop.matureImageUrl)
    ? crop.matureImageUrl
    : catalogSet?.mature.imageUrl ||
      (isUsableStageImageUrl(crop.imageUrl) ? crop.imageUrl : '');

  return normalizeToStageTuple({
    seed: {
      imageUrl: seedImage,
      seedName: defaultSeedName,
      caption:
        crop.seedCaption?.trim() ||
        catalogSet?.seed.caption ||
        `True sowing seed / planting stock for ${crop.commonName}.`
    },
    flowering: {
      imageUrl: floweringImage,
      caption:
        crop.floweringCaption?.trim() ||
        catalogSet?.flowering.caption ||
        `Active flowering stage on ${crop.commonName} plants.`
    },
    mature: {
      imageUrl: matureImage,
      caption:
        crop.matureCaption?.trim() ||
        catalogSet?.mature.caption ||
        `Fully grown mature ${crop.commonName} produce ready for harvest.`
    }
  });
}
