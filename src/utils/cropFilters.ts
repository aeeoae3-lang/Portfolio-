import type { Crop } from '../types/index.ts';

export type CropSeasonFilter = 'All Seasons' | 'Kharif' | 'Rabi' | 'Zaid';

export const SEASON_FILTERS: readonly CropSeasonFilter[] = [
  'All Seasons',
  'Kharif',
  'Rabi',
  'Zaid'
];

export const BOTANICAL_FAMILIES = [
  'Poaceae',
  'Fabaceae',
  'Solanaceae',
  'Malvaceae',
  'Brassicaceae',
  'Asteraceae',
  'Cucurbitaceae',
  'Apiaceae',
  'Amaranthaceae',
  'Euphorbiaceae',
  'Convolvulaceae',
  'Lamiaceae',
  'Alliaceae',
  'Rutaceae',
  'Rosaceae',
  'Linaceae',
  'Pedaliaceae',
  'Cannabaceae',
  'Zingiberaceae',
  'Musaceae'
] as const;

export type BotanicalFamilyFilter = 'All Families' | (typeof BOTANICAL_FAMILIES)[number];

const FAMILY_SYNONYM_RULES: Array<[RegExp, string]> = [
  [/\b(poaceae|gramineae)\b/i, 'Poaceae'],
  [/\b(fabaceae|leguminosae)\b/i, 'Fabaceae'],
  [/\b(solanaceae|solanceae)\b/i, 'Solanaceae'],
  [/\b(malvaceae|tiliaceae|bombacaceae)\b/i, 'Malvaceae'],
  [/\b(brassicaceae|cruciferae)\b/i, 'Brassicaceae'],
  [/\b(asteraceae|compositae)\b/i, 'Asteraceae'],
  [/\bcucurbitaceae\b/i, 'Cucurbitaceae'],
  [/\b(apiaceae|umbelliferae)\b/i, 'Apiaceae'],
  [/\b(amaranthaceae|chenopodiaceae)\b/i, 'Amaranthaceae'],
  [/\beuphorbiaceae\b/i, 'Euphorbiaceae'],
  [/\bconvolvulaceae\b/i, 'Convolvulaceae'],
  [/\b(lamiaceae|labiatae)\b/i, 'Lamiaceae'],
  [/\b(alliaceae|amaryllidaceae)\b/i, 'Alliaceae'],
  [/\brutaceae\b/i, 'Rutaceae'],
  [/\brosaceae\b/i, 'Rosaceae'],
  [/\blinaceae\b/i, 'Linaceae'],
  [/\bpedaliaceae\b/i, 'Pedaliaceae'],
  [/\bcannabaceae\b/i, 'Cannabaceae'],
  [/\bzingiberaceae\b/i, 'Zingiberaceae'],
  [/\bmusaceae\b/i, 'Musaceae'],
  [/\b(arecaceae|palmae)\b/i, 'Arecaceae'],
  [/\boleaceae\b/i, 'Oleaceae'],
  [/\basparagaceae\b/i, 'Asparagaceae'],
  [/\bapocynaceae\b/i, 'Apocynaceae'],
  [/\bplantaginaceae\b/i, 'Plantaginaceae'],
  [/\bpapaveraceae\b/i, 'Papaveraceae'],
  [/\brubiaceae\b/i, 'Rubiaceae'],
  [/\bmyrtaceae\b/i, 'Myrtaceae'],
  [/\banacardiaceae\b/i, 'Anacardiaceae'],
  [/\bvitaceae\b/i, 'Vitaceae'],
  [/\bsapindaceae\b/i, 'Sapindaceae'],
  [/\bbromeliaceae\b/i, 'Bromeliaceae'],
  [/\bsapotaceae\b/i, 'Sapotaceae'],
  [/\bannonaceae\b/i, 'Annonaceae'],
  [/\bmoraceae\b/i, 'Moraceae'],
  [/\brhamnaceae\b/i, 'Rhamnaceae'],
  [/\bcaricaceae\b/i, 'Caricaceae'],
  [/\blythraceae\b/i, 'Lythraceae'],
  [/\bmeliaceae\b/i, 'Meliaceae'],
  [/\basphodelaceae\b/i, 'Asphodelaceae'],
  [/\bmenispermaceae\b/i, 'Menispermaceae'],
  [/\bphyllanthaceae\b/i, 'Phyllanthaceae'],
  [/\bacanthaceae\b/i, 'Acanthaceae'],
  [/\bburseraceae\b/i, 'Burseraceae'],
  [/\bmoringaceae\b/i, 'Moringaceae'],
  [/\biridaceae\b/i, 'Iridaceae'],
  [/\bcaryophyllaceae\b/i, 'Caryophyllaceae'],
  [/\bnelumbonaceae\b/i, 'Nelumbonaceae'],
  [/\burticaceae\b/i, 'Urticaceae']
];

/**
 * Extracts the canonical botanical family name (e.g. "Poaceae (Gramineae)" -> "Poaceae",
 * "Amaryllidaceae (Alliaceae)" -> "Alliaceae") without mutating original display labels.
 */
export function resolveCanonicalBotanicalFamily(crop: Partial<Crop>): string {
  const explicit = (crop.botanical_family || '').trim();
  if (explicit) {
    for (const [regex, canonical] of FAMILY_SYNONYM_RULES) {
      if (regex.test(explicit)) return canonical;
    }
    return explicit;
  }

  const rawFamily = (crop.family || '').trim();
  for (const [regex, canonical] of FAMILY_SYNONYM_RULES) {
    if (regex.test(rawFamily)) return canonical;
  }

  // Fallback to primary family token stripped of parenthetical alias
  return rawFamily.replace(/\s*\(.*?\)\s*/g, '').trim() || 'Other';
}

/**
 * Derives agricultural cropping seasons ('Kharif', 'Rabi', 'Zaid') from crop.season.
 * Supports multi-season crops without creating duplicate crop entries.
 */
export function extractCropSeasons(crop: Partial<Crop>): Array<'Kharif' | 'Rabi' | 'Zaid'> {
  const raw = (crop.season || '').toLowerCase();
  if (!raw) return [];

  const matched = new Set<'Kharif' | 'Rabi' | 'Zaid'>();

  // Explicit season names
  if (/\bkharif\b/.test(raw) || /\bmonsoon\b/.test(raw)) {
    matched.add('Kharif');
  }
  if (/\brabi\b/.test(raw) || /\b(winter|autumn)\b/.test(raw)) {
    // Avoid tagging purely cool hill summer or tropical monsoon-harvest crops unless winter/rabi mentioned
    matched.add('Rabi');
  }
  if (
    /\bzaid\b/.test(raw) ||
    /\bsummer\b/.test(raw) ||
    /\bspring\b/.test(raw)
  ) {
    matched.add('Zaid');
  }

  // Year-round herbaceous crops thrive across seasons unless strictly winter-bound
  if (/\byear-round\b/.test(raw) && matched.size === 0) {
    matched.add('Kharif');
    matched.add('Zaid');
  }

  // Perennial tropical/subtropical crops explicitly harvested in monsoon/summer windows
  if (matched.size === 0 && /\bperennial\b/.test(raw)) {
    if (/(jun|jul|aug|sep|monsoon|wet)/i.test(raw)) matched.add('Kharif');
    if (/(nov|dec|jan|feb|cool)/i.test(raw)) matched.add('Rabi');
    if (/(mar|apr|may|warm|dry)/i.test(raw)) matched.add('Zaid');
  }

  return Array.from(matched);
}

/**
 * Filters crops dynamically for Farmer Corner by cropping season and inline search query.
 */
export function filterCropsBySeason(
  crops: Crop[],
  selectedSeason: CropSeasonFilter,
  searchQuery: string = ''
): Crop[] {
  const q = searchQuery.trim().toLowerCase();
  return crops.filter(crop => {
    if (selectedSeason !== 'All Seasons') {
      const seasons = extractCropSeasons(crop);
      if (!seasons.includes(selectedSeason)) return false;
    }
    if (!q) return true;
    return (
      (crop.commonName || '').toLowerCase().includes(q) ||
      (crop.scientificName || '').toLowerCase().includes(q) ||
      (crop.cropCategory || '').toLowerCase().includes(q) ||
      (crop.season || '').toLowerCase().includes(q)
    );
  });
}

/**
 * Filters crops dynamically for Student Corner by canonical botanical family and inline search query.
 */
export function filterCropsByBotanicalFamily(
  crops: Crop[],
  selectedFamily: string,
  searchQuery: string = ''
): Crop[] {
  const q = searchQuery.trim().toLowerCase();
  return crops.filter(crop => {
    const canonicalFamily = resolveCanonicalBotanicalFamily(crop);
    if (selectedFamily && selectedFamily !== 'All Families' && selectedFamily !== 'All') {
      if (canonicalFamily.toLowerCase() !== selectedFamily.trim().toLowerCase()) {
        return false;
      }
    }
    if (!q) return true;
    return (
      (crop.commonName || '').toLowerCase().includes(q) ||
      (crop.scientificName || '').toLowerCase().includes(q) ||
      canonicalFamily.toLowerCase().includes(q) ||
      (crop.family || '').toLowerCase().includes(q) ||
      (crop.cropCategory || '').toLowerCase().includes(q)
    );
  });
}
