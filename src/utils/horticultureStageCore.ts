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

export const VERIFIED_STAGE_LOCAL_ASSETS: ReadonlySet<string> = new Set([
  // 63 verified Fruit & Vegetable stage photos in /public/assets/horticulture/
  '/assets/horticulture/amaranthus_mature.jpg',
  '/assets/horticulture/amla_mature.jpg',
  '/assets/horticulture/apple_mature.jpg',
  '/assets/horticulture/apple_seed.jpg',
  '/assets/horticulture/banana_seed.jpg',
  '/assets/horticulture/beetroot_mature.jpg',
  '/assets/horticulture/beetroot_seed.jpg',
  '/assets/horticulture/ber_mature.jpg',
  '/assets/horticulture/ber_seed.jpg',
  '/assets/horticulture/bitter-gourd_mature.jpg',
  '/assets/horticulture/bottle-gourd_seed.jpg',
  '/assets/horticulture/broccoli_mature.jpg',
  '/assets/horticulture/cabbage_seed.jpg',
  '/assets/horticulture/carrot_mature.jpg',
  '/assets/horticulture/cauliflower_flower.jpg',
  '/assets/horticulture/cauliflower_mature.jpg',
  '/assets/horticulture/cauliflower_seed.jpg',
  '/assets/horticulture/coriander_mature.jpg',
  '/assets/horticulture/cowpea_flower.jpg',
  '/assets/horticulture/cucumber_seed.jpg',
  '/assets/horticulture/fenugreek_flower.jpg',
  '/assets/horticulture/garlic_seed.jpg',
  '/assets/horticulture/grapes_mature.jpg',
  '/assets/horticulture/guava_mature.jpg',
  '/assets/horticulture/guava_seed.jpg',
  '/assets/horticulture/knol-khol_flower.jpg',
  '/assets/horticulture/knol-khol_mature.jpg',
  '/assets/horticulture/lemon_flower.jpg',
  '/assets/horticulture/lemon_mature.jpg',
  '/assets/horticulture/lemon_seed.jpg',
  '/assets/horticulture/lettuce_mature.jpg',
  '/assets/horticulture/litchi_seed.jpg',
  '/assets/horticulture/mango_mature.jpg',
  '/assets/horticulture/muskmelon_flower.jpg',
  '/assets/horticulture/muskmelon_mature.jpg',
  '/assets/horticulture/orange_mature.jpg',
  '/assets/horticulture/orange_seed.jpg',
  '/assets/horticulture/potato_mature.jpg',
  '/assets/horticulture/potato_seed.jpg',
  '/assets/horticulture/radish_mature.jpg',
  '/assets/horticulture/ridge-gourd_seed.jpg',
  '/assets/horticulture/sapota_mature.jpg',
  '/assets/horticulture/snake-gourd_flower.jpg',
  '/assets/horticulture/snake-gourd_mature.jpg',
  '/assets/horticulture/snake-gourd_seed.jpg',
  '/assets/horticulture/spinach_flower.jpg',
  '/assets/horticulture/spinach_mature.jpg',
  '/assets/horticulture/spinach_seed.jpg',
  '/assets/horticulture/sponge-gourd_flower.jpg',
  '/assets/horticulture/sponge-gourd_mature.jpg',
  '/assets/horticulture/sweet-corn_mature.jpg',
  '/assets/horticulture/sweet-corn_seed.jpg',
  '/assets/horticulture/sweet-lime_flower.jpg',
  '/assets/horticulture/sweet-lime_mature.jpg',
  '/assets/horticulture/sweet-lime_seed.jpg',
  '/assets/horticulture/sweet-potato_flower.jpg',
  '/assets/horticulture/sweet-potato_mature.jpg',
  '/assets/horticulture/sweet-potato_seed.jpg',
  '/assets/horticulture/tomato_seed.jpg',
  '/assets/horticulture/turnip_flower.jpg',
  '/assets/horticulture/turnip_mature.jpg',
  '/assets/horticulture/turnip_seed.jpg',
  '/assets/horticulture/watermelon_mature.jpg',
  // 15 overlapping culinary crop stage photos verified in /public/assets/spices/
  '/assets/spices/chilli_seed.jpg',
  '/assets/spices/chilli_flower.jpg',
  '/assets/spices/chilli_mature.jpg',
  '/assets/spices/capsicum_seed.jpg',
  '/assets/spices/capsicum_flower.jpg',
  '/assets/spices/onion_seed.jpg',
  '/assets/spices/onion_flower.jpg',
  '/assets/spices/onion_mature.jpg',
  '/assets/spices/garlic_flower.jpg',
  '/assets/spices/garlic_mature.jpg',
  '/assets/spices/fenugreek_seed.jpg',
  '/assets/spices/fenugreek_mature.jpg',
  '/assets/spices/coriander_seed.jpg',
  '/assets/spices/coriander_flower.jpg',
  // Cereal starter & general verified fallback assets
  '/assets/stages/wheat_seed_grains_1794561239079.jpg',
  '/assets/stages/wheat_seedling_stage_1794561238785.jpg',
  '/assets/stages/wheat_flowering_stage_1794561239431.jpg',
  '/assets/stages/wheat_harvesting_stage_1794561240623.jpg',
  '/assets/images/hero_young_crops_1794716663417.jpg',
  '/assets/images/discover_soybean_crop_1794716663927.jpg'
]);

export function isUsableStageImageUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/assets/crops/')) return false;
  if (
    trimmed.startsWith('/assets/horticulture/') ||
    trimmed.startsWith('/assets/stages/') ||
    trimmed.startsWith('/assets/images/')
  ) {
    return VERIFIED_STAGE_LOCAL_ASSETS.has(trimmed);
  }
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
      imageUrl: isUsableStageImageUrl(stageSet.seed.imageUrl) ? stageSet.seed.imageUrl : '',
      seedName: stageSet.seed.seedName,
      caption: stageSet.seed.caption
    },
    {
      stageKey: 'flowering',
      stageNumber: 2,
      emoji: '🌼',
      stageTitle: 'Flowering Stage',
      imageUrl: isUsableStageImageUrl(stageSet.flowering.imageUrl) ? stageSet.flowering.imageUrl : '',
      caption: stageSet.flowering.caption
    },
    {
      stageKey: 'mature',
      stageNumber: 3,
      emoji: '🌾',
      stageTitle: 'Mature Crop Stage',
      imageUrl: isUsableStageImageUrl(stageSet.mature.imageUrl) ? stageSet.mature.imageUrl : '',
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

  const matureFallbackFromLinked = isUsableStageImageUrl(linkedCrop?.imageUrl)
    ? linkedCrop.imageUrl
    : '';

  const mergedSet: HorticultureStageSet = {
    seed: {
      imageUrl: isUsableStageImageUrl(linkedCrop?.seedImageUrl)
        ? linkedCrop.seedImageUrl
        : isUsableStageImageUrl(base.seed.imageUrl)
          ? base.seed.imageUrl
          : '',
      seedName: linkedCrop?.seedName?.trim() || base.seed.seedName,
      caption: linkedCrop?.seedCaption?.trim() || base.seed.caption
    },
    flowering: {
      imageUrl: isUsableStageImageUrl(linkedCrop?.floweringImageUrl)
        ? linkedCrop.floweringImageUrl
        : isUsableStageImageUrl(base.flowering.imageUrl)
          ? base.flowering.imageUrl
          : '',
      caption: linkedCrop?.floweringCaption?.trim() || base.flowering.caption
    },
    mature: {
      imageUrl: isUsableStageImageUrl(linkedCrop?.matureImageUrl)
        ? linkedCrop.matureImageUrl
        : isUsableStageImageUrl(base.mature.imageUrl)
          ? base.mature.imageUrl
          : matureFallbackFromLinked,
      caption: linkedCrop?.matureCaption?.trim() || base.mature.caption
    }
  };

  return normalizeToStageTuple(mergedSet);
}

const LINKED_CROP_STAGE_ID_MAP: Readonly<Record<string, string>> = {
  'crop-mandarin': 'orange',
  'crop-grape': 'grapes',
  'crop-acid-lime': 'lemon',
  'crop-5': 'tomato',
  'crop-spice-chilli': 'chilli',
  'crop-spice-capsicum': 'capsicum',
  'crop-spice-garlic': 'garlic',
  'crop-spice-fenugreek': 'fenugreek',
  'crop-spice-coriander': 'coriander',
  'crop-field-pea': 'pea'
};

export function getLibraryFruitOrVegGrowthStagesWithProfiles(
  crop: Crop,
  profiles: readonly HorticultureCropProfile[] = []
): [CropGrowthStageEntry, CropGrowthStageEntry, CropGrowthStageEntry] {
  const matchedProfile = profiles.find(
    (p) =>
      p.linkedCropId === crop.id ||
      p.id === crop.id ||
      p.id === crop.id.replace(/^crop-/, '')
  );
  const aliasId = LINKED_CROP_STAGE_ID_MAP[crop.id];
  const catalogSet =
    getHorticultureStageSetById(matchedProfile?.id) ||
    getHorticultureStageSetById(aliasId) ||
    getHorticultureStageSetById(crop.id);

  const defaultSeedName =
    crop.seedName?.trim() ||
    catalogSet?.seed.seedName ||
    `${crop.commonName} Seeds${crop.scientificName ? ` (${crop.scientificName})` : ''}`;

  const seedImage = isUsableStageImageUrl(crop.seedImageUrl)
    ? crop.seedImageUrl
    : isUsableStageImageUrl(catalogSet?.seed.imageUrl)
      ? catalogSet.seed.imageUrl
      : '';

  const floweringImage = isUsableStageImageUrl(crop.floweringImageUrl)
    ? crop.floweringImageUrl
    : isUsableStageImageUrl(catalogSet?.flowering.imageUrl)
      ? catalogSet.flowering.imageUrl
      : '';

  const matureImage = isUsableStageImageUrl(crop.matureImageUrl)
    ? crop.matureImageUrl
    : isUsableStageImageUrl(catalogSet?.mature.imageUrl)
      ? catalogSet.mature.imageUrl
      : isUsableStageImageUrl(crop.imageUrl)
        ? crop.imageUrl
        : '';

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
