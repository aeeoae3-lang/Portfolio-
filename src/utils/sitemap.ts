import { INITIAL_CROPS } from '../data/seedData';
import { HORTICULTURE_CROPS } from '../data/horticulture';
import type { SectionType } from '../types';
import { CROP_CATEGORIES } from './cropCategories';
import {
  HORTICULTURE_TO_LIBRARY_CATEGORY,
  findHorticultureProfileForLibraryCrop
} from './horticultureCatalog';

export const PRODUCTION_BASE_URL = 'https://agrovya.online';

export type SitemapChangeFreq =
  | 'always'
  | 'hourly'
  | 'daily'
  | 'weekly'
  | 'monthly'
  | 'yearly'
  | 'never';

export interface SitemapUrlEntry {
  loc: string;
  lastmod: string;
  changefreq: SitemapChangeFreq;
  priority: string;
}

export const PUBLIC_SITEMAP_SECTIONS: ReadonlyArray<{
  section: SectionType;
  changefreq: SitemapChangeFreq;
  priority: string;
}> = [
  { section: 'home', changefreq: 'daily', priority: '1.0' },
  { section: 'crops', changefreq: 'weekly', priority: '0.9' },
  { section: 'farmer', changefreq: 'weekly', priority: '0.9' },
  { section: 'student', changefreq: 'weekly', priority: '0.9' },
  { section: 'calculators', changefreq: 'weekly', priority: '0.9' },
  { section: 'crop-intelligence', changefreq: 'weekly', priority: '0.8' },
  { section: 'ai-assistant', changefreq: 'weekly', priority: '0.8' },
  { section: 'dashboard', changefreq: 'weekly', priority: '0.8' },
  { section: 'farmer-dashboard', changefreq: 'weekly', priority: '0.8' },
  { section: 'student-dashboard', changefreq: 'weekly', priority: '0.8' },
  { section: 'researcher-dashboard', changefreq: 'weekly', priority: '0.8' },
  { section: 'knowledge', changefreq: 'weekly', priority: '0.8' },
  { section: 'smart-farming', changefreq: 'weekly', priority: '0.8' },
  { section: 'soil-health', changefreq: 'weekly', priority: '0.8' },
  { section: 'marketplace', changefreq: 'weekly', priority: '0.8' },
  { section: 'student-research', changefreq: 'weekly', priority: '0.8' },
  { section: 'weather', changefreq: 'daily', priority: '0.8' },
  { section: 'pests', changefreq: 'weekly', priority: '0.7' },
  { section: 'diseases', changefreq: 'weekly', priority: '0.7' },
  { section: 'tips', changefreq: 'weekly', priority: '0.7' },
  { section: 'glossary', changefreq: 'monthly', priority: '0.7' },
  { section: 'articles', changefreq: 'weekly', priority: '0.7' },
  { section: 'about', changefreq: 'monthly', priority: '0.6' }
];

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildPublicSitemapEntries(
  baseUrl: string = PRODUCTION_BASE_URL,
  lastmod: string = '2026-12-03'
): SitemapUrlEntry[] {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const entries: SitemapUrlEntry[] = [];
  const seen = new Set<string>();

  const pushEntry = (loc: string, changefreq: SitemapChangeFreq, priority: string) => {
    if (seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod, changefreq, priority });
  };

  // 1. Public core modules & landing homepage
  for (const item of PUBLIC_SITEMAP_SECTIONS) {
    const loc =
      item.section === 'home'
        ? `${cleanBase}/`
        : `${cleanBase}/?section=${encodeURIComponent(item.section)}`;
    pushEntry(loc, item.changefreq, item.priority);
  }

  // 2. Public Crop Library 12 category views
  for (const category of CROP_CATEGORIES) {
    const loc = `${cleanBase}/?section=crops&category=${encodeURIComponent(category)}`;
    pushEntry(loc, 'weekly', '0.8');
  }

  // 3. Dedicated 23-section Horticulture Fruit & Vegetable crop profiles
  for (const profile of HORTICULTURE_CROPS) {
    const libCategory = HORTICULTURE_TO_LIBRARY_CATEGORY[profile.primaryCategory];
    const loc = `${cleanBase}/?section=crops&category=${encodeURIComponent(libCategory)}&hcrop=${encodeURIComponent(profile.id)}`;
    pushEntry(loc, 'monthly', '0.7');
  }

  // 4. Individual Crop Library agronomy detail entries (non-duplicate with hcrop profiles)
  for (const crop of INITIAL_CROPS) {
    if (findHorticultureProfileForLibraryCrop(crop)) {
      continue;
    }
    const loc = `${cleanBase}/?section=crops&crop=${encodeURIComponent(crop.id)}`;
    pushEntry(loc, 'monthly', '0.7');
  }

  return entries;
}

export function generateSitemapXml(
  baseUrl: string = PRODUCTION_BASE_URL,
  lastmod: string = '2026-12-03'
): string {
  const entries = buildPublicSitemapEntries(baseUrl, lastmod);
  const urlBlocks = entries
    .map(
      (entry) =>
        `  <url>\n` +
        `    <loc>${escapeXml(entry.loc)}</loc>\n` +
        `    <lastmod>${escapeXml(entry.lastmod)}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>`
    )
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urlBlocks}\n` +
    `</urlset>\n`
  );
}

export function generateRobotsTxt(baseUrl: string = PRODUCTION_BASE_URL): string {
  const cleanBase = baseUrl.replace(/\/+$/, '');
  return [
    'User-agent: *',
    'Allow: /',
    'Disallow: /api/',
    '',
    `Sitemap: ${cleanBase}/sitemap.xml`,
    ''
  ].join('\n');
}
