import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  PRODUCTION_BASE_URL,
  buildPublicSitemapEntries,
  escapeXml,
  generateRobotsTxt,
  generateSitemapXml
} from './sitemap';
import { parseNavigationFromLocation } from './navigationHistory';

test('buildPublicSitemapEntries emits unique public Agrovya routes with zero private/admin/login paths', () => {
  const entries = buildPublicSitemapEntries();
  assert.ok(entries.length >= 160, `Expected comprehensive public URLs, got ${entries.length}`);

  const seen = new Set<string>();
  for (const entry of entries) {
    assert.ok(entry.loc.startsWith(`${PRODUCTION_BASE_URL}/`), `Unexpected origin: ${entry.loc}`);
    assert.ok(!seen.has(entry.loc), `Duplicate URL in sitemap: ${entry.loc}`);
    seen.add(entry.loc);

    assert.ok(!entry.loc.includes('saved=1'), `Private bookmarks filter leaked into sitemap: ${entry.loc}`);
    assert.ok(!entry.loc.includes('/api/'), `Protected API path leaked into sitemap: ${entry.loc}`);
    assert.ok(!entry.loc.includes('login') && !entry.loc.includes('admin'), `Protected route leaked: ${entry.loc}`);
    assert.ok(!entry.loc.includes('section=crop-doctor'), 'Alias route crop-doctor should not duplicate crop-intelligence');

    // Every query URL must round-trip cleanly through Agrovya navigation parser
    const parsedUrl = new URL(entry.loc);
    const nav = parseNavigationFromLocation(parsedUrl.search);
    if (parsedUrl.searchParams.has('section')) {
      assert.equal(nav.section, parsedUrl.searchParams.get('section'));
    } else {
      assert.equal(nav.section, 'home');
    }
  }
});

test('generateSitemapXml produces valid XML escaping ampersands and matching public/sitemap.xml', () => {
  const xml = generateSitemapXml();
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  assert.ok(xml.includes(`<loc>${PRODUCTION_BASE_URL}/</loc>`));
  assert.ok(!/&(?!(amp|lt|gt|quot|apos);)/.test(xml), 'XML contains unescaped ampersands');
  assert.equal(escapeXml('a&b<c>"d"\'e\''), 'a&amp;b&lt;c&gt;&quot;d&quot;&apos;e&apos;');

  const diskSitemap = fs.readFileSync(path.resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
  assert.equal(diskSitemap, xml, 'public/sitemap.xml must match generated XML output');
});

test('public/robots.txt includes exact official agrovya.online Sitemap directive and disallows /api/', () => {
  const robots = generateRobotsTxt();
  assert.ok(robots.includes('Sitemap: https://agrovya.online/sitemap.xml'));
  assert.ok(!robots.includes('agrovya.netlify.app'));
  assert.ok(robots.includes('Disallow: /api/'));

  const diskRobots = fs.readFileSync(path.resolve(process.cwd(), 'public/robots.txt'), 'utf8');
  assert.equal(diskRobots, robots, 'public/robots.txt must match expected configuration');
});
