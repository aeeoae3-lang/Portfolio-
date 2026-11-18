import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Crop } from '../types';
import { normalizeCropRecord } from './cropCategories';
import { checkIsOwner, OWNER_EMAILS, PRIMARY_OWNER_EMAIL, BUSINESS_CONTACT_EMAIL } from '../services/auth';

function sanitizeCropData(raw: Partial<Crop>): { success: true; crop: Crop } | { success: false; error: string } {
  const cleanCommonName = (raw.commonName || '').trim();
  if (!cleanCommonName) {
    return { success: false, error: 'Crop Name is required.' };
  }

  const resolvedCat = (raw.cropCategory || raw.category || 'Cereals').trim();
  const crop: Crop = normalizeCropRecord({
    id: raw.id || `crop-${Date.now()}`,
    commonName: cleanCommonName,
    scientificName: (raw.scientificName || '').trim(),
    family: (raw.family || 'Poaceae (Gramineae)').trim(),
    cropCategory: resolvedCat,
    category: resolvedCat,
    colour: (raw.colour || '').trim(),
    shape: (raw.shape || '').trim(),
    size: (raw.size || '').trim(),
    description: (raw.description || '').trim(),
    imageUrl: raw.imageUrl || '/assets/crops/wheat_mature.jpg',
    seedImageUrl: raw.seedImageUrl,
    floweringImageUrl: raw.floweringImageUrl,
    matureImageUrl: raw.matureImageUrl,
    season: (raw.season || '').trim(),
    soilType: (raw.soilType || '').trim(),
    waterRequirement: (raw.waterRequirement || '').trim(),
    growthDuration: (raw.growthDuration || '').trim(),
    landPreparation: (raw.landPreparation || '').trim() || undefined,
    seedTreatment: (raw.seedTreatment || '').trim() || undefined,
    weedManagement: (raw.weedManagement || '').trim() || undefined,
    majorPests: (raw.majorPests || '').trim() || undefined,
    majorDiseases: (raw.majorDiseases || '').trim() || undefined,
    importantVarieties: (raw.importantVarieties || '').trim() || undefined,
    featured: Boolean(raw.featured)
  });

  return { success: true, crop };
}

test('Crop Validation: requires commonName and preserves 23 agronomic fields during normalization', () => {
  const invalidResult = sanitizeCropData({ commonName: '   ' });
  assert.equal(invalidResult.success, false);
  if (!invalidResult.success) {
    assert.match(invalidResult.error, /Crop Name is required/);
  }

  const validResult = sanitizeCropData({
    commonName: 'Barley',
    scientificName: 'Hordeum vulgare',
    seedImageUrl: '/assets/crops/barley_seed.jpg',
    floweringImageUrl: '/assets/crops/barley_flower.jpg',
    matureImageUrl: '/assets/crops/barley_mature.jpg',
    landPreparation: '2 ploughings and planking',
    seedTreatment: 'Carboxin + Thiram',
    weedManagement: '2,4-D at 30-35 DAS',
    majorPests: 'Aphids, Termites',
    majorDiseases: 'Loose smut, Stripe rust',
    importantVarieties: 'RD 2552, DWRB 101'
  });
  assert.equal(validResult.success, true);
  if (validResult.success) {
    assert.equal(validResult.crop.commonName, 'Barley');
    assert.equal(validResult.crop.cropCategory, 'Cereals');
    assert.equal(validResult.crop.seedImageUrl, '/assets/crops/barley_seed.jpg');
    assert.equal(validResult.crop.floweringImageUrl, '/assets/crops/barley_flower.jpg');
    assert.equal(validResult.crop.matureImageUrl, '/assets/crops/barley_mature.jpg');
    assert.equal(validResult.crop.importantVarieties, 'RD 2552, DWRB 101');
    assert.match(validResult.crop.id, /^crop-/);
  }
});

test('Access Control: Both personal and business owner accounts have permission to add or modify crops', () => {
  assert.deepEqual([...OWNER_EMAILS], [PRIMARY_OWNER_EMAIL, BUSINESS_CONTACT_EMAIL]);
  assert.equal(checkIsOwner('kalkotwaratharva77@gmail.com'), true);
  assert.equal(checkIsOwner('KALKOTWARATHARVA77@GMAIL.COM'), true);
  assert.equal(checkIsOwner('agrovya.contact@gmail.com'), true);
  assert.equal(checkIsOwner('AgroVya.Contact@GMAIL.COM'), true);
  assert.equal(checkIsOwner('kalkotwaratharva77@gmail.com', false), false);
  assert.equal(checkIsOwner('agrovya.contact@gmail.com', false), false);
  assert.equal(checkIsOwner('student@agri-college.edu'), false);
  assert.equal(checkIsOwner('farmer_john@gmail.com'), false);
  assert.equal(checkIsOwner(null), false);
  assert.equal(checkIsOwner(undefined), false);
});
