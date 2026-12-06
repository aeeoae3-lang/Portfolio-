import { SectionType } from '../types';
import { CROP_CATEGORIES } from './cropCategories';

export interface NavigationSnapshot {
  agrovyaNav: true;
  agrovyaDepth: number;
  section: SectionType;
  tab: string | null;
  category: string;
  vegetableSubcategory: string;
  showSavedOnly: boolean;
  cropId: string | null;
  horticultureCropId: string | null;
  zoomCropId: string | null;
  zoomIndex: number;
  scrollY: number;
}

const VALID_SECTIONS: ReadonlySet<SectionType> = new Set([
  'home',
  'dashboard',
  'farmer-dashboard',
  'student-dashboard',
  'researcher-dashboard',
  'crops',
  'knowledge',
  'farmer',
  'student',
  'smart-farming',
  'soil-health',
  'marketplace',
  'student-research',
  'crop-intelligence',
  'weather',
  'glossary',
  'articles',
  'pests',
  'diseases',
  'tips',
  'about',
  'ai-assistant',
  'crop-doctor',
  'calculators'
]);

const VALID_CATEGORY_MAP = new Map<string, string>(
  CROP_CATEGORIES.map(c => [c.toLowerCase(), c])
);

export function normalizeNavSection(section: unknown): SectionType {
  if (typeof section === 'string' && VALID_SECTIONS.has(section as SectionType)) {
    return section as SectionType;
  }
  return 'home';
}

export function normalizeNavCategory(category: unknown): string {
  if (typeof category !== 'string') return 'All';
  const trimmed = category.trim();
  if (!trimmed || trimmed.toLowerCase() === 'all') return 'All';
  return VALID_CATEGORY_MAP.get(trimmed.toLowerCase()) || 'All';
}

export function createNavigationSnapshot(
  partial: Partial<Omit<NavigationSnapshot, 'agrovyaNav'>> = {}
): NavigationSnapshot {
  const agrovyaDepth =
    typeof partial.agrovyaDepth === 'number' &&
    Number.isFinite(partial.agrovyaDepth) &&
    partial.agrovyaDepth >= 0
      ? Math.floor(partial.agrovyaDepth)
      : 0;
  const section = normalizeNavSection(partial.section);
  const tab = typeof partial.tab === 'string' && partial.tab.trim() ? partial.tab.trim() : null;
  const category = normalizeNavCategory(partial.category);
  const vegetableSubcategory =
    category === 'Vegetables' && typeof partial.vegetableSubcategory === 'string' && partial.vegetableSubcategory.trim()
      ? partial.vegetableSubcategory.trim()
      : 'All';
  const showSavedOnly = section === 'crops' && Boolean(partial.showSavedOnly);
  const cropId = typeof partial.cropId === 'string' && partial.cropId.trim() ? partial.cropId.trim() : null;
  const horticultureCropId =
    section === 'crops' && typeof partial.horticultureCropId === 'string' && partial.horticultureCropId.trim()
      ? partial.horticultureCropId.trim()
      : null;
  const zoomCropId =
    typeof partial.zoomCropId === 'string' && partial.zoomCropId.trim() ? partial.zoomCropId.trim() : null;
  const zoomIndex =
    typeof partial.zoomIndex === 'number' && Number.isFinite(partial.zoomIndex) && partial.zoomIndex >= 0
      ? Math.floor(partial.zoomIndex)
      : 0;
  const scrollY =
    typeof partial.scrollY === 'number' && Number.isFinite(partial.scrollY) && partial.scrollY > 0
      ? Math.round(partial.scrollY)
      : 0;

  return {
    agrovyaNav: true,
    agrovyaDepth,
    section,
    tab,
    category,
    vegetableSubcategory,
    showSavedOnly,
    cropId,
    horticultureCropId,
    zoomCropId,
    zoomIndex,
    scrollY
  };
}

export function isNavigationSnapshot(value: unknown): value is NavigationSnapshot {
  return (
    typeof value === 'object' &&
    value !== null &&
    (value as { agrovyaNav?: unknown }).agrovyaNav === true &&
    typeof (value as { section?: unknown }).section === 'string'
  );
}

export function buildNavigationUrl(
  snapshot: NavigationSnapshot,
  currentLocation: { pathname?: string; search?: string; hash?: string } = {}
): string {
  const pathname = currentLocation.pathname || '/';
  const params = new URLSearchParams(currentLocation.search || '');

  params.delete('section');
  params.delete('tab');
  params.delete('category');
  params.delete('subcategory');
  params.delete('saved');
  params.delete('crop');
  params.delete('hcrop');
  params.delete('zoom');

  if (snapshot.section !== 'home') {
    params.set('section', snapshot.section);
  }
  if (snapshot.tab) {
    params.set('tab', snapshot.tab);
  }
  if (snapshot.section === 'crops') {
    if (snapshot.category !== 'All') {
      params.set('category', snapshot.category);
    }
    if (snapshot.category === 'Vegetables' && snapshot.vegetableSubcategory !== 'All') {
      params.set('subcategory', snapshot.vegetableSubcategory);
    }
    if (snapshot.showSavedOnly) {
      params.set('saved', '1');
    }
    if (snapshot.horticultureCropId) {
      params.set('hcrop', snapshot.horticultureCropId);
    }
  }
  if (snapshot.cropId) {
    params.set('crop', snapshot.cropId);
  }
  if (snapshot.zoomCropId) {
    params.set('zoom', snapshot.zoomCropId);
    if (snapshot.zoomIndex > 0) {
      params.set('zoomIdx', String(snapshot.zoomIndex));
    } else {
      params.delete('zoomIdx');
    }
  } else {
    params.delete('zoomIdx');
  }

  const query = params.toString();
  const hash = currentLocation.hash || '';
  return `${pathname}${query ? `?${query}` : ''}${hash}`;
}

export function parseNavigationFromLocation(
  search: string,
  historyState?: unknown
): NavigationSnapshot {
  if (isNavigationSnapshot(historyState)) {
    return createNavigationSnapshot(historyState);
  }

  const params = new URLSearchParams(search || '');
  const rawSection = params.get('section');
  const rawTab = params.get('tab');
  const rawCategory = params.get('category');
  const rawSubcategory = params.get('subcategory');
  const rawSaved = params.get('saved');
  const rawCrop = params.get('crop');
  const rawHorticultureCrop = params.get('hcrop');
  const rawZoom = params.get('zoom');
  const rawZoomIdx = params.get('zoomIdx');

  const inferredSection: SectionType = rawSection
    ? normalizeNavSection(rawSection)
    : rawCategory || rawSaved === '1' || rawHorticultureCrop
      ? 'crops'
      : 'home';

  const parsedZoomIdx = rawZoomIdx ? Number.parseInt(rawZoomIdx, 10) : 0;

  return createNavigationSnapshot({
    section: inferredSection,
    tab: rawTab,
    category: rawCategory || 'All',
    vegetableSubcategory: rawSubcategory || 'All',
    showSavedOnly: rawSaved === '1',
    cropId: rawCrop,
    horticultureCropId: rawHorticultureCrop,
    zoomCropId: rawZoom,
    zoomIndex: Number.isFinite(parsedZoomIdx) && parsedZoomIdx >= 0 ? parsedZoomIdx : 0,
    scrollY: 0
  });
}

export function areNavigationSnapshotsEqual(
  a: NavigationSnapshot,
  b: NavigationSnapshot
): boolean {
  return (
    a.section === b.section &&
    a.tab === b.tab &&
    a.category === b.category &&
    a.vegetableSubcategory === b.vegetableSubcategory &&
    a.showSavedOnly === b.showSavedOnly &&
    a.cropId === b.cropId &&
    a.horticultureCropId === b.horticultureCropId &&
    a.zoomCropId === b.zoomCropId &&
    a.zoomIndex === b.zoomIndex
  );
}

export function getBackButtonLabel(
  snapshot: Pick<NavigationSnapshot, 'section' | 'category' | 'showSavedOnly'>
): string {
  if (snapshot.section === 'crops') {
    if (snapshot.showSavedOnly) return 'Back to Saved Crops';
    if (snapshot.category && snapshot.category !== 'All') {
      return `Back to ${snapshot.category}`;
    }
    return 'Back to Crop Library';
  }
  if (snapshot.section === 'home') return 'Back to Home';
  if (snapshot.section === 'dashboard') return 'Back to Dashboard';
  if (snapshot.section === 'farmer-dashboard') return 'Back to Farmer Dashboard';
  if (snapshot.section === 'student-dashboard') return 'Back to Student Dashboard';
  if (snapshot.section === 'researcher-dashboard') return 'Back to Researcher Dashboard';
  if (snapshot.section === 'farmer') return 'Back to Farmer Corner';
  if (snapshot.section === 'student') return 'Back to Student Corner';
  if (snapshot.section === 'smart-farming') return 'Back to Smart Farming Hub';
  if (snapshot.section === 'soil-health') return 'Back to Soil Health Hub';
  if (snapshot.section === 'marketplace') return 'Back to Agri Marketplace';
  if (snapshot.section === 'student-research') return 'Back to Student & Research Hub';
  if (snapshot.section === 'crop-intelligence') return 'Back to Crop Intelligence';
  if (snapshot.section === 'knowledge') return 'Back to Knowledge';
  if (snapshot.section === 'weather') return 'Back to Weather';
  if (snapshot.section === 'glossary') return 'Back to Glossary';
  if (snapshot.section === 'articles') return 'Back to Articles';
  if (snapshot.section === 'ai-assistant') return 'Back to Agrovya AI Assistant';
  if (snapshot.section === 'crop-doctor') return 'Back to AI Crop Doctor';
  if (snapshot.section === 'calculators') return 'Back to Farmer Calculator Hub';
  return 'Back';
}
