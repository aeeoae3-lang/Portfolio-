import type {
  Crop,
  Disease,
  FarmingTip,
  HorticultureCropProfile,
  HorticultureCropSections,
  Pest,
  SectionType
} from '../types/index.ts';
import type { AgroArticle } from '../data/agroMeta.ts';

export type CatalogAccessTier = 'public' | 'full';

export type PendingUnlockTarget =
  | { type: 'crop'; cropId: string; title?: string }
  | {
      type: 'horticulture';
      profileId: string;
      libraryCategory: 'Fruits' | 'Vegetables';
      title?: string;
    }
  | { type: 'pest'; pestId: string; title?: string }
  | { type: 'disease'; diseaseId: string; title?: string }
  | { type: 'tip'; tipId: string; title?: string }
  | { type: 'article'; articleId: string; title?: string }
  | { type: 'section'; section: SectionType; title?: string }
  | { type: 'bookmark'; crop: Crop; title?: string };

export const PREVIEW_LIMITS = {
  cropDescription: 170,
  pestSymptoms: 140,
  diseaseSymptoms: 140,
  horticultureIntro: 185,
  articleSummary: 180
} as const;

export function truncatePreviewText(
  text: string | undefined | null,
  maxLen: number
): string {
  const clean = (text || '').replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen).trim();
  const lastSpace = sliced.lastIndexOf(' ');
  const boundary = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${boundary.replace(/[.,;:!?-]+$/, '')}...`;
}

/**
 * Projects a full Crop record down to public-preview fields only.
 * Visitors without login see identity, botanical name, family, category,
 * growing season, primary preview image, and a short intro description.
 * All detailed cultivation practices, varieties, land prep, spacing, seed rate,
 * fertilizer, irrigation, weed/pest/disease management, yield, and stage photos
 * are strictly stripped.
 */
export function toPublicCropPreview(crop: Crop): Crop {
  const preview: Crop = {
    id: crop.id,
    commonName: crop.commonName,
    scientificName: crop.scientificName,
    family: crop.family,
    cropCategory: crop.cropCategory,
    category: crop.category,
    colour: crop.colour,
    shape: crop.shape,
    size: crop.size,
    description: truncatePreviewText(crop.description, PREVIEW_LIMITS.cropDescription),
    imageUrl: crop.imageUrl
  };

  if (crop.botanical_family) preview.botanical_family = crop.botanical_family;
  if (crop.subcategory) preview.subcategory = crop.subcategory;
  if (crop.season) preview.season = crop.season;
  if (typeof crop.featured === 'boolean') preview.featured = crop.featured;
  if (crop.createdAt) preview.createdAt = crop.createdAt;
  if (crop.updatedAt) preview.updatedAt = crop.updatedAt;

  return preview;
}

/**
 * Projects a Pest record to basic public preview (name, scientific name,
 * severity, host crops, short symptom preview). Strips controlMethod & prevention.
 */
export function toPublicPestPreview(pest: Pest): Pest {
  return {
    id: pest.id,
    name: pest.name,
    scientificName: pest.scientificName,
    affectedCrops: [...(pest.affectedCrops || [])],
    symptoms: truncatePreviewText(pest.symptoms, PREVIEW_LIMITS.pestSymptoms),
    controlMethod: '',
    prevention: '',
    imageUrl: pest.imageUrl,
    severity: pest.severity,
    ...(pest.createdAt ? { createdAt: pest.createdAt } : {}),
    ...(pest.updatedAt ? { updatedAt: pest.updatedAt } : {})
  };
}

/**
 * Projects a Disease record to basic public preview (name, causal organism,
 * pathogenType, affected crops, short symptom preview). Strips treatment & prevention.
 */
export function toPublicDiseasePreview(disease: Disease): Disease {
  return {
    id: disease.id,
    name: disease.name,
    causalOrganism: disease.causalOrganism,
    pathogenType: disease.pathogenType,
    affectedCrops: [...(disease.affectedCrops || [])],
    symptoms: truncatePreviewText(disease.symptoms, PREVIEW_LIMITS.diseaseSymptoms),
    treatment: '',
    prevention: '',
    imageUrl: disease.imageUrl,
    ...(disease.createdAt ? { createdAt: disease.createdAt } : {}),
    ...(disease.updatedAt ? { updatedAt: disease.updatedAt } : {})
  };
}

/**
 * Projects a FarmingTip guide to public preview (title, category, summary,
 * target audience, readTime). Strips fullGuide.
 */
export function toPublicTipPreview(tip: FarmingTip): FarmingTip {
  return {
    id: tip.id,
    title: tip.title,
    category: tip.category,
    summary: tip.summary,
    fullGuide: '',
    targetAudience: tip.targetAudience,
    readTime: tip.readTime,
    ...(tip.imageUrl ? { imageUrl: tip.imageUrl } : {}),
    ...(tip.createdAt ? { createdAt: tip.createdAt } : {}),
    ...(tip.updatedAt ? { updatedAt: tip.updatedAt } : {})
  };
}

/**
 * Projects an AgroArticle to public preview (title, category, readTime,
 * audience, summary). Strips full article body.
 */
export function toPublicArticlePreview(article: AgroArticle): AgroArticle {
  return {
    id: article.id,
    title: article.title,
    category: article.category,
    readTime: article.readTime,
    audience: article.audience,
    summary: truncatePreviewText(article.summary, PREVIEW_LIMITS.articleSummary),
    body: '',
    ...(article.relatedCropId ? { relatedCropId: article.relatedCropId } : {})
  };
}

const EMPTY_RESTRICTED_HORTICULTURE_SECTIONS: Omit<
  HorticultureCropSections,
  'cropIntroduction' | 'botanicalName' | 'family' | 'origin'
> = {
  economicImportance: '',
  climateRequirements: '',
  soilRequirements: '',
  improvedVarietiesAndHybrids: '',
  landPreparation: '',
  propagationMethod: '',
  seedRateOrPlantingMaterial: '',
  sowingOrPlantingSeason: '',
  spacing: '',
  manuresAndFertilizers: '',
  irrigationManagement: '',
  interculturalOperations: '',
  weedManagement: '',
  majorPestsAndDiseases: '',
  harvestingAndMaturity: '',
  expectedYield: '',
  postHarvestManagement: '',
  storage: '',
  usesAndNutritionalImportance: ''
};

/**
 * Projects a 23-section HorticultureCropProfile to public preview only:
 * identity fields (name, localNames, category, subgroup, climateSummary,
 * seasonSummary, botanicalName, family, short intro). Sections 4-23 cultivation,
 * varieties, fertilizers, irrigation, pests, harvesting, yield, storage, and
 * Maharashtra recommendations are stripped.
 */
export function toPublicHorticulturePreview(
  profile: HorticultureCropProfile
): HorticultureCropProfile {
  return {
    id: profile.id,
    commonName: profile.commonName,
    localNames: profile.localNames,
    primaryCategory: profile.primaryCategory,
    ...(profile.secondaryCategories ? { secondaryCategories: [...profile.secondaryCategories] } : {}),
    ...(profile.vegetableSubgroup ? { vegetableSubgroup: profile.vegetableSubgroup } : {}),
    ...(profile.linkedCropId ? { linkedCropId: profile.linkedCropId } : {}),
    imageKey: profile.imageKey,
    ...(profile.directImageUrl ? { directImageUrl: profile.directImageUrl } : {}),
    climateSummary: profile.climateSummary,
    seasonSummary: profile.seasonSummary,
    maharashtraNotes: '',
    sources: [],
    sections: {
      cropIntroduction: truncatePreviewText(
        profile.sections.cropIntroduction,
        PREVIEW_LIMITS.horticultureIntro
      ),
      botanicalName: profile.sections.botanicalName,
      family: profile.sections.family,
      origin: '',
      ...EMPTY_RESTRICTED_HORTICULTURE_SECTIONS
    }
  };
}

export function buildPublicPreviewCatalog(input: {
  crops: readonly Crop[];
  pests: readonly Pest[];
  diseases: readonly Disease[];
  tips: readonly FarmingTip[];
  updatedAt?: string;
}) {
  return {
    crops: input.crops.map(toPublicCropPreview),
    pests: input.pests.map(toPublicPestPreview),
    diseases: input.diseases.map(toPublicDiseasePreview),
    tips: input.tips.map(toPublicTipPreview),
    cropPhotos: {},
    deletedCropIds: [],
    deletedPestIds: [],
    deletedDiseaseIds: [],
    deletedTipIds: [],
    deletedCropPhotoIds: [],
    updatedAt: input.updatedAt || new Date().toISOString(),
    accessTier: 'public' as const
  };
}

export function hasFullCropDetails(crop: Crop | null | undefined, isSignedIn: boolean): boolean {
  if (!isSignedIn || !crop) return false;
  return Boolean(
    crop.importantVarieties ||
      crop.landPreparation ||
      crop.sowingMethod ||
      crop.seedRate ||
      crop.spacing ||
      crop.fertilizerRequirements ||
      crop.irrigation ||
      crop.harvesting ||
      crop.yield ||
      crop.origin
  );
}

export function canDisplayUnlockedCropModal(params: {
  crop: Crop | null | undefined;
  isSignedIn: boolean;
  catalogAccessTier?: CatalogAccessTier;
}): boolean {
  const { crop, isSignedIn, catalogAccessTier } = params;
  if (!isSignedIn || !crop) return false;
  if (hasFullCropDetails(crop, true)) return true;
  if (catalogAccessTier === 'full') {
    const desc = (crop.description || '').trim();
    const isLikelyStrippedPreview =
      desc.endsWith('...') &&
      !crop.soilType &&
      !crop.waterRequirement &&
      !crop.growthDuration;
    return !isLikelyStrippedPreview;
  }
  return false;
}

export function hasFullHorticultureDetails(
  profile: HorticultureCropProfile | null | undefined,
  isSignedIn: boolean
): boolean {
  if (!isSignedIn || !profile) return false;
  return Boolean(
    profile.sections.improvedVarietiesAndHybrids ||
      profile.sections.landPreparation ||
      profile.sections.manuresAndFertilizers ||
      profile.sections.harvestingAndMaturity
  );
}

export const MODULE_PREVIEW_LIMITS = {
  glossary: 3,
  farmerCornerCrops: 4,
  farmerChecklist: 2,
  govtSchemes: 2,
  mspBenchmarks: 3,
  studyNotes: 2,
  practicals: 2,
  quizQuestions: 2,
  researchPapers: 2,
  terminology: 3,
  cropIdKeys: 1,
  internships: 2,
  soilTypes: 2,
  shcGroups: 1,
  seedVarieties: 2,
  starterPrompts: 2
} as const;

export function canAccessFullModuleContent(
  isAuthenticated: boolean,
  requiredTier: CatalogAccessTier = 'full'
): boolean {
  if (requiredTier === 'public') return true;
  return Boolean(isAuthenticated);
}

export function slicePreviewItems<T>(
  items: readonly T[],
  isAuthenticated: boolean,
  previewCount: number
): T[] {
  if (isAuthenticated) return [...items];
  return items.slice(0, Math.max(0, previewCount));
}

export function isProtectedActionAllowed(isAuthenticated: boolean): boolean {
  return Boolean(isAuthenticated);
}

