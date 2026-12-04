import test from 'node:test';
import assert from 'node:assert/strict';
import type { Crop } from '../types/index.ts';
import { DEFAULT_CROP_FALLBACK_IMAGE, resolveCropCardImageSrc } from './cropCardImage.ts';

const baseCrop: Crop = {
  id: 'wheat-test',
  commonName: 'Wheat',
  scientificName: 'Triticum aestivum',
  family: 'Poaceae',
  cropCategory: 'Cereals',
  colour: 'Golden Amber',
  shape: 'Slender Spike',
  size: 'Medium',
  description: 'Staple winter cereal grain cultivated widely across irrigated alluvial plains.',
  imageUrl: '',
  season: 'Rabi',
  soilType: 'Loam'
};

test('resolveCropCardImageSrc prioritizes custom uploaded data or firebase URLs', () => {
  const withCustom: Crop = {
    ...baseCrop,
    imageUrl: 'data:image/png;base64,iVBORw0KGgo='
  };
  assert.equal(resolveCropCardImageSrc(withCustom), 'data:image/png;base64,iVBORw0KGgo=');
});

test('resolveCropCardImageSrc falls back across verified stage images and rejects legacy missing paths', () => {
  const withVerifiedMature: Crop = {
    ...baseCrop,
    matureImageUrl: '/assets/horticulture/apple_mature.jpg'
  };
  assert.equal(resolveCropCardImageSrc(withVerifiedMature), '/assets/horticulture/apple_mature.jpg');

  const withLegacyPath: Crop = {
    ...baseCrop,
    imageUrl: '/assets/crops/legacy_missing.jpg'
  };
  assert.equal(resolveCropCardImageSrc(withLegacyPath), DEFAULT_CROP_FALLBACK_IMAGE);
});

test('resolveCropCardImageSrc resolves verified horticultural crop cover image for fruit/vegetable', () => {
  const tomato: Crop = {
    ...baseCrop,
    id: 'tomato-1',
    commonName: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    cropCategory: 'Vegetables',
    category: 'Vegetables',
    season: 'Kharif'
  };
  const resolved = resolveCropCardImageSrc(tomato);
  assert.ok(resolved.length > 0);
  assert.ok(resolved.startsWith('/assets/'));
});
