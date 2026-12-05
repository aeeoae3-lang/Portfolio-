import test from 'node:test';
import assert from 'node:assert/strict';
import { INITIAL_CROPS, INITIAL_PESTS, INITIAL_DISEASES, INITIAL_TIPS } from '../data/seedData.ts';
import { HORTICULTURE_CROPS } from '../data/horticulture/index.ts';
import { LATEST_AGRO_ARTICLES } from '../data/agroContent.ts';
import {
  PUBLIC_ARTICLE_PREVIEWS,
  PUBLIC_CROP_PREVIEWS,
  PUBLIC_DISEASE_PREVIEWS,
  PUBLIC_HORTICULTURE_PREVIEWS,
  PUBLIC_PEST_PREVIEWS,
  PUBLIC_TIP_PREVIEWS
} from '../data/publicPreviews.ts';
import {
  MODULE_PREVIEW_LIMITS,
  PREVIEW_LIMITS,
  buildPublicPreviewCatalog,
  canAccessFullModuleContent,
  canDisplayUnlockedCropModal,
  hasFullCropDetails,
  hasFullHorticultureDetails,
  isProtectedActionAllowed,
  slicePreviewItems,
  toPublicArticlePreview,
  toPublicCropPreview,
  toPublicDiseasePreview,
  toPublicHorticulturePreview,
  toPublicPestPreview,
  toPublicTipPreview
} from './accessControl.ts';

const RESTRICTED_CROP_KEYS = [
  'origin',
  'climate',
  'soilType',
  'waterRequirement',
  'growthDuration',
  'seedRate',
  'spacing',
  'sowingTime',
  'sowingMethod',
  'landPreparation',
  'seedTreatment',
  'fertilizerRequirements',
  'irrigation',
  'weedManagement',
  'majorPests',
  'majorDiseases',
  'harvesting',
  'yield',
  'uses',
  'importantVarieties',
  'seedImageUrl',
  'floweringImageUrl',
  'matureImageUrl',
  'seedName',
  'seedCaption',
  'floweringCaption',
  'matureCaption'
] as const;

const RESTRICTED_HORTICULTURE_SECTION_KEYS = [
  'origin',
  'economicImportance',
  'climateRequirements',
  'soilRequirements',
  'improvedVarietiesAndHybrids',
  'landPreparation',
  'propagationMethod',
  'seedRateOrPlantingMaterial',
  'sowingOrPlantingSeason',
  'spacing',
  'manuresAndFertilizers',
  'irrigationManagement',
  'interculturalOperations',
  'weedManagement',
  'majorPestsAndDiseases',
  'harvestingAndMaturity',
  'expectedYield',
  'postHarvestManagement',
  'storage',
  'usesAndNutritionalImportance'
] as const;

test('toPublicCropPreview keeps public identity/preview fields and strips all restricted agronomic details', () => {
  for (const fullCrop of INITIAL_CROPS) {
    const preview = toPublicCropPreview(fullCrop);
    assert.equal(preview.id, fullCrop.id);
    assert.equal(preview.commonName, fullCrop.commonName);
    assert.equal(preview.scientificName, fullCrop.scientificName);
    assert.equal(preview.family, fullCrop.family);
    assert.equal(preview.cropCategory, fullCrop.cropCategory);
    assert.equal(preview.season, fullCrop.season);
    assert.ok(preview.description.length <= PREVIEW_LIMITS.cropDescription + 3);
    assert.equal(hasFullCropDetails(preview, false), false);
    assert.equal(hasFullCropDetails(preview, true), false);

    for (const restrictedKey of RESTRICTED_CROP_KEYS) {
      assert.equal(
        preview[restrictedKey],
        undefined,
        `Restricted crop field "${restrictedKey}" leaked on "${fullCrop.id}"`
      );
    }
  }
});

test('toPublicHorticulturePreview keeps identity & short intro while clearing restricted sections 4-23', () => {
  for (const profile of HORTICULTURE_CROPS) {
    const preview = toPublicHorticulturePreview(profile);
    assert.equal(preview.id, profile.id);
    assert.equal(preview.commonName, profile.commonName);
    assert.equal(preview.sections.botanicalName, profile.sections.botanicalName);
    assert.equal(preview.sections.family, profile.sections.family);
    assert.ok(preview.sections.cropIntroduction.length <= PREVIEW_LIMITS.horticultureIntro + 3);
    assert.equal(preview.maharashtraNotes, '');
    assert.deepEqual(preview.sources, []);
    assert.equal(preview.stages, undefined);
    assert.equal(hasFullHorticultureDetails(preview, false), false);
    assert.equal(hasFullHorticultureDetails(preview, true), false);

    for (const key of RESTRICTED_HORTICULTURE_SECTION_KEYS) {
      assert.equal(
        preview.sections[key],
        '',
        `Restricted horticulture section "${key}" leaked on "${profile.id}"`
      );
    }
  }
});

test('pest, disease, tip, and article previews strip treatment/control/prevention/fullGuide/body', () => {
  for (const pest of INITIAL_PESTS) {
    const p = toPublicPestPreview(pest);
    assert.equal(p.name, pest.name);
    assert.equal(p.scientificName, pest.scientificName);
    assert.equal(p.severity, pest.severity);
    assert.equal(p.controlMethod, '');
    assert.equal(p.prevention, '');
  }

  for (const disease of INITIAL_DISEASES) {
    const d = toPublicDiseasePreview(disease);
    assert.equal(d.name, disease.name);
    assert.equal(d.causalOrganism, disease.causalOrganism);
    assert.equal(d.pathogenType, disease.pathogenType);
    assert.equal(d.treatment, '');
    assert.equal(d.prevention, '');
  }

  for (const tip of INITIAL_TIPS) {
    const t = toPublicTipPreview(tip);
    assert.equal(t.title, tip.title);
    assert.equal(t.summary, tip.summary);
    assert.equal(t.fullGuide, '');
  }

  for (const article of LATEST_AGRO_ARTICLES) {
    const a = toPublicArticlePreview(article);
    assert.equal(a.title, article.title);
    assert.equal(a.body, '');
  }
});

test('PUBLIC_*_PREVIEWS bundle snapshot contains zero restricted cultivation data and matches source counts', () => {
  assert.ok(PUBLIC_CROP_PREVIEWS.length >= INITIAL_CROPS.length);
  assert.equal(PUBLIC_HORTICULTURE_PREVIEWS.length, HORTICULTURE_CROPS.length);
  assert.equal(PUBLIC_PEST_PREVIEWS.length, INITIAL_PESTS.length);
  assert.equal(PUBLIC_DISEASE_PREVIEWS.length, INITIAL_DISEASES.length);
  assert.equal(PUBLIC_TIP_PREVIEWS.length, INITIAL_TIPS.length);
  assert.equal(PUBLIC_ARTICLE_PREVIEWS.length, LATEST_AGRO_ARTICLES.length);

  for (const c of PUBLIC_CROP_PREVIEWS) {
    for (const key of RESTRICTED_CROP_KEYS) {
      assert.equal(c[key], undefined, `Public crop snapshot leaked "${key}" on "${c.id}"`);
    }
  }

  for (const h of PUBLIC_HORTICULTURE_PREVIEWS) {
    for (const key of RESTRICTED_HORTICULTURE_SECTION_KEYS) {
      assert.equal(h.sections[key], '', `Public horticulture snapshot leaked "${key}" on "${h.id}"`);
    }
  }

  for (const a of PUBLIC_ARTICLE_PREVIEWS) {
    assert.equal(a.body, '');
  }

  const serverProjection = buildPublicPreviewCatalog({
    crops: INITIAL_CROPS,
    pests: INITIAL_PESTS,
    diseases: INITIAL_DISEASES,
    tips: INITIAL_TIPS
  });
  assert.equal(serverProjection.accessTier, 'public');
  assert.deepEqual(serverProjection.cropPhotos, {});
});

test('global module gating helpers restrict guests to preview slices and unlock full content after login', () => {
  const sampleItems = ['a', 'b', 'c', 'd', 'e', 'f'];
  assert.deepEqual(slicePreviewItems(sampleItems, false, MODULE_PREVIEW_LIMITS.glossary), ['a', 'b', 'c']);
  assert.deepEqual(slicePreviewItems(sampleItems, true, MODULE_PREVIEW_LIMITS.glossary), sampleItems);
  assert.deepEqual(slicePreviewItems(sampleItems, false, 0), []);

  assert.equal(canAccessFullModuleContent(false, 'public'), true);
  assert.equal(canAccessFullModuleContent(false, 'full'), false);
  assert.equal(canAccessFullModuleContent(true, 'full'), true);

  assert.equal(isProtectedActionAllowed(false), false);
  assert.equal(isProtectedActionAllowed(true), true);
});

test('all 112 INITIAL_CROPS and all 55 HORTICULTURE_CROPS unlock complete details for authenticated users and stay within Firestore bounds', () => {
  assert.equal(INITIAL_CROPS.length, 112);
  for (const crop of INITIAL_CROPS) {
    assert.equal(
      hasFullCropDetails(crop, false),
      false,
      `Guest should never have full crop access for ${crop.id}`
    );
    assert.equal(
      hasFullCropDetails(crop, true),
      true,
      `Signed-in user must have full agronomic access for ${crop.id} (${crop.commonName})`
    );
    assert.equal(
      canDisplayUnlockedCropModal({ crop, isSignedIn: false, catalogAccessTier: 'public' }),
      false
    );
    assert.equal(
      canDisplayUnlockedCropModal({ crop, isSignedIn: true, catalogAccessTier: 'full' }),
      true
    );
    assert.equal(
      canDisplayUnlockedCropModal({
        crop: toPublicCropPreview(crop),
        isSignedIn: true,
        catalogAccessTier: 'public'
      }),
      false
    );

    const firestoreLimits: Array<[keyof typeof crop, number]> = [
      ['origin', 300],
      ['climate', 400],
      ['seedRate', 300],
      ['seedTreatment', 400],
      ['spacing', 250],
      ['sowingTime', 200],
      ['sowingMethod', 500],
      ['landPreparation', 500],
      ['fertilizerRequirements', 500],
      ['irrigation', 400],
      ['weedManagement', 500],
      ['majorPests', 400],
      ['majorDiseases', 400],
      ['harvesting', 500],
      ['yield', 300],
      ['importantVarieties', 400],
      ['uses', 600]
    ];
    for (const [field, maxLen] of firestoreLimits) {
      const val = crop[field];
      if (typeof val === 'string') {
        assert.ok(
          val.length <= maxLen,
          `${crop.id}.${String(field)} exceeds Firestore clamp (${val.length} > ${maxLen})`
        );
      }
    }
  }

  assert.equal(HORTICULTURE_CROPS.length, 55);
  for (const profile of HORTICULTURE_CROPS) {
    assert.equal(hasFullHorticultureDetails(profile, false), false);
    assert.equal(
      hasFullHorticultureDetails(profile, true),
      true,
      `Signed-in user must have full 23-section guide for ${profile.id}`
    );
  }

  // Minimal owner-added custom crop should still unlock once full tier is active, whereas stripped preview stays locked until healed
  const minimalCustomCrop = {
    id: 'crop-custom-minimal',
    commonName: 'Custom Millet',
    scientificName: 'Panicum sumatrense',
    family: 'Poaceae',
    cropCategory: 'Cereals',
    colour: 'Straw',
    shape: 'Oval',
    size: '2mm',
    description: 'User created millet entry without optional extended fields',
    imageUrl: 'https://example.com/custom.jpg',
    soilType: 'Sandy loam'
  };
  assert.equal(
    canDisplayUnlockedCropModal({
      crop: minimalCustomCrop,
      isSignedIn: true,
      catalogAccessTier: 'full'
    }),
    true
  );
});
