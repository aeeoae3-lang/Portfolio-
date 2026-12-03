import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { HORTICULTURE_CROPS } from '../data/horticulture';
import { HORTICULTURE_STAGE_DATA } from '../data/horticultureStages';
import { INITIAL_CROPS } from '../data/seedData';
import type { Crop } from '../types';
import { getStarterPhotosForCrop } from './cropGallery';
import {
  HORTICULTURE_ALLOWED_PHOTO_CAPTIONS,
  VERIFIED_STAGE_LOCAL_ASSETS,
  getHorticultureGrowthStages,
  getLibraryFruitOrVegGrowthStages,
  isFruitOrVegetableCategory,
  isUsableStageImageUrl
} from './horticultureStages';

const FORBIDDEN_STAGE_PATTERN = /\b(germination|seedling|vegetative)\b/i;

test('Horticulture 3-Stage Growth: all 55 Fruit & Vegetable profiles plus Sweet Potato have strictly 3 chronological stages', () => {
  assert.equal(HORTICULTURE_CROPS.length, 55);

  const stageUrls = new Set<string>();

  for (const profile of HORTICULTURE_CROPS) {
    const stages = getHorticultureGrowthStages(profile);
    assert.equal(stages.length, 3, `${profile.commonName}: expected strictly 3 growth stages`);

    assert.deepEqual(
      stages.map((s) => s.stageKey),
      ['seed', 'flowering', 'mature'],
      `${profile.commonName}: stages must be in chronological seed -> flowering -> mature order`
    );
    assert.deepEqual(
      stages.map((s) => s.stageNumber),
      [1, 2, 3]
    );
    assert.deepEqual(
      stages.map((s) => s.emoji),
      ['🌱', '🌼', '🌾']
    );
    assert.deepEqual(
      stages.map((s) => s.stageTitle),
      ['Seed Stage', 'Flowering Stage', 'Mature Crop Stage']
    );

    assert.ok(
      stages[0].seedName && stages[0].seedName.trim().length > 3,
      `${profile.commonName}: Stage 1 must include a clear seed name`
    );

    for (const s of stages) {
      assert.ok(s.caption && s.caption.trim().length > 10, `${profile.commonName} ${s.stageKey}: missing caption`);
      assert.ok(
        !FORBIDDEN_STAGE_PATTERN.test(s.stageTitle) && !FORBIDDEN_STAGE_PATTERN.test(s.caption),
        `${profile.commonName}: forbidden growth stage wording in ${s.stageTitle} / ${s.caption}`
      );
      if (s.imageUrl) {
        assert.ok(
          isUsableStageImageUrl(s.imageUrl),
          `${profile.commonName}: runtime URL must be verified on-disk or remote, got ${s.imageUrl}`
        );
        const diskPath = path.join(process.cwd(), 'public', s.imageUrl.replace(/^\//, ''));
        assert.ok(fs.existsSync(diskPath), `${profile.commonName}: resolved local URL missing on disk: ${diskPath}`);
        assert.ok(!stageUrls.has(s.imageUrl), `Duplicate resolved imageUrl reused across crops/stages: ${s.imageUrl}`);
        stageUrls.add(s.imageUrl);
      }
    }
  }

  // Also check raw catalog keys + Sweet Potato DB preset crop
  const sweetPotato = INITIAL_CROPS.find((c) => c.id === 'crop-sweet-potato');
  assert.ok(sweetPotato, 'Expected crop-sweet-potato in INITIAL_CROPS');
  assert.equal(isFruitOrVegetableCategory(sweetPotato), true);

  const spStages = getLibraryFruitOrVegGrowthStages(sweetPotato);
  assert.equal(spStages.length, 3);
  assert.deepEqual(spStages.map((s) => s.stageKey), ['seed', 'flowering', 'mature']);
  assert.ok(spStages[0].seedName && spStages[0].seedName.includes('Ipomoea batatas'));
  for (const s of spStages) {
    assert.ok(s.imageUrl && isUsableStageImageUrl(s.imageUrl));
    assert.ok(!stageUrls.has(s.imageUrl), `Duplicate imageUrl on Sweet Potato: ${s.imageUrl}`);
    stageUrls.add(s.imageUrl);
  }

  // Total 56 unique Fruits & Vegetables catalog entries defined in HORTICULTURE_STAGE_DATA
  assert.equal(Object.keys(HORTICULTURE_STAGE_DATA).length, 56);
  // Every runtime-resolved stage URL across Fruits & Vegetables is verified on disk (63 horticulture + 14 unique spices = 77 unique stage photos)
  assert.equal(stageUrls.size, 77);
});

test('Horticulture 3-Stage Growth: Fruits & Vegetables starter galleries and caption options forbid germination, seedling, and vegetative stages', () => {
  assert.deepEqual([...HORTICULTURE_ALLOWED_PHOTO_CAPTIONS], [
    'Seed',
    'Flowering stage',
    'Mature crop'
  ]);

  const tomato = INITIAL_CROPS.find((c) => c.commonName.startsWith('Tomato'));
  assert.ok(tomato, 'Expected Tomato in INITIAL_CROPS');
  const tomatoGallery = getStarterPhotosForCrop(tomato);
  assert.equal(tomatoGallery.length, 2);
  assert.deepEqual(
    tomatoGallery.map((p) => p.caption),
    ['Seed', 'Mature crop']
  );

  // Field crops like Wheat preserve their existing stage photos unaffected
  const wheat = INITIAL_CROPS.find((c) => c.id === 'crop-1');
  assert.ok(wheat);
  assert.equal(isFruitOrVegetableCategory(wheat), false);
  const wheatGallery = getStarterPhotosForCrop(wheat);
  assert.ok(wheatGallery.some((p) => p.caption === 'Seedling'));
});

test('Horticulture 3-Stage Growth: newly added Fruit or Vegetable crop resolves 3 stages cleanly and rejects missing/legacy paths', () => {
  const newlyAddedFruit: Crop = {
    id: 'crop-dragon-fruit',
    commonName: 'Dragon Fruit',
    scientificName: 'Selenicereus undatus',
    family: 'Cactaceae',
    cropCategory: 'Fruits',
    colour: 'Magenta skin with white speckled flesh',
    shape: 'Oval with leafy scales',
    size: '10-12 cm',
    description: 'Climbing cactus fruit crop.',
    imageUrl: '/assets/crops/dragon_mature.jpg',
    seedImageUrl: '/assets/horticulture/nonexistent_seed.jpg',
    floweringImageUrl: 'data:image/jpeg;base64,customFlowering',
    matureImageUrl: 'data:image/jpeg;base64,customMature',
    seedName: 'Dragon Fruit Black Seeds & Cladode Cuttings',
    seedCaption: 'Tiny glossy black seeds extracted for nursery propagation.',
    floweringCaption: 'Large fragrant nocturnal white flower in full bloom.',
    matureCaption: 'Ripe magenta dragon fruit ready on trellis stem.',
    season: 'Summer - Monsoon',
    soilType: 'Well-drained sandy loam',
    waterRequirement: '400 mm',
    growthDuration: '12 months'
  };

  assert.equal(isFruitOrVegetableCategory(newlyAddedFruit), true);
  const stages = getLibraryFruitOrVegGrowthStages(newlyAddedFruit);
  assert.equal(stages.length, 3);
  assert.deepEqual(stages.map((s) => s.stageKey), ['seed', 'flowering', 'mature']);
  // Legacy /assets/crops/ and missing local paths are filtered out cleanly
  assert.equal(stages[0].imageUrl, '');
  assert.equal(stages[0].seedName, 'Dragon Fruit Black Seeds & Cladode Cuttings');
  assert.equal(stages[0].caption, 'Tiny glossy black seeds extracted for nursery propagation.');
  assert.equal(stages[1].imageUrl, 'data:image/jpeg;base64,customFlowering');
  assert.equal(stages[1].caption, 'Large fragrant nocturnal white flower in full bloom.');
  assert.equal(stages[2].imageUrl, 'data:image/jpeg;base64,customMature');
  assert.equal(stages[2].caption, 'Ripe magenta dragon fruit ready on trellis stem.');

  const starter = getStarterPhotosForCrop(newlyAddedFruit);
  assert.deepEqual(
    starter.map((p) => p.caption),
    ['Flowering stage', 'Mature crop']
  );
});

test('Horticulture 3-Stage Growth: every verified local stage photograph exists on disk, is a valid JPG/PNG, and shares zero duplicate bytes', () => {
  const shaSet = new Set<string>();

  for (const relPath of VERIFIED_STAGE_LOCAL_ASSETS) {
    const diskPath = path.join(process.cwd(), 'public', relPath.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Verified local asset missing on disk: ${diskPath}`);
    const buf = fs.readFileSync(diskPath);
    assert.ok(buf.length > 5000, `Image asset too small (${buf.length} bytes): ${relPath}`);

    const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
    assert.ok(isJpg || isPng, `Invalid JPEG/PNG signature on ${diskPath}`);

    const digest = crypto.createHash('sha256').update(buf).digest('hex');
    assert.ok(!shaSet.has(digest), `Duplicate image bytes reused on ${relPath}`);
    shaSet.add(digest);
  }

  // Also ensure raw unpopulated local paths remain inventoried cleanly without emitting 404s at runtime
  let missingCount = 0;
  for (const stageSet of Object.values(HORTICULTURE_STAGE_DATA)) {
    for (const entry of [stageSet.seed, stageSet.flowering, stageSet.mature]) {
      const diskPath = path.join(process.cwd(), 'public', entry.imageUrl.replace(/^\//, ''));
      if (!fs.existsSync(diskPath)) {
        missingCount += 1;
        assert.equal(isUsableStageImageUrl(entry.imageUrl), false, `Missing disk file leaked past isUsableStageImageUrl: ${entry.imageUrl}`);
      } else {
        assert.equal(isUsableStageImageUrl(entry.imageUrl), true, `Existing disk file should be usable: ${entry.imageUrl}`);
      }
    }
  }
  assert.equal(missingCount, 91);
});
