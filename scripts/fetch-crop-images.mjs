import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { CEREAL_CROPS } from '../src/data/crops/cereals.ts';
import { PULSE_CROPS } from '../src/data/crops/pulses.ts';
import { OILSEED_CROPS } from '../src/data/crops/oilseeds.ts';
import { FIBRE_CROPS } from '../src/data/crops/fibreCrops.ts';
import { DRUG_CROPS } from '../src/data/crops/drugCrops.ts';
import { FODDER_CROPS } from '../src/data/crops/fodderCrops.ts';
import { SUGAR_CROPS } from '../src/data/crops/sugarCrops.ts';
import { MEDICINAL_PLANTS } from '../src/data/crops/medicinalPlants.ts';
import { FLOWER_CROPS } from '../src/data/crops/flowers.ts';
import { FRUIT_CROPS } from '../src/data/crops/fruits.ts';
import { VEGETABLE_CROPS } from '../src/data/crops/vegetables.ts';

const ALL_CROPS = [
  ...CEREAL_CROPS,
  ...PULSE_CROPS,
  ...OILSEED_CROPS,
  ...FIBRE_CROPS,
  ...DRUG_CROPS,
  ...FODDER_CROPS,
  ...SUGAR_CROPS,
  ...MEDICINAL_PLANTS,
  ...FLOWER_CROPS,
  ...FRUIT_CROPS,
  ...VEGETABLE_CROPS,
];

const UA = 'AgroVyaBotanicalAtlas/1.0 (https://agrovya.org; botanical-education)';
const OUT_DIR = path.resolve('public/assets/crops');
fs.mkdirSync(OUT_DIR, { recursive: true });

const seenSha = new Set();
const seenTitles = new Set();

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

// Pre-seed hashes of all existing assets so zero duplicates can ever occur across the entire database
function seedExistingHashes(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) seedExistingHashes(full);
    else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      seenSha.add(sha256(fs.readFileSync(full)));
    }
  }
}
seedExistingHashes(path.resolve('public/assets'));

const BAD_WORDS = [
  'illustration', 'drawing', 'sketch', 'herbarium', 'specimen', 'starr',
  'koehler', 'kops', 'thome', 'lindman', 'flora_von', 'map', 'range',
  'distribution', 'chart', 'diagram', 'logo', 'icon', 'stamp', 'coat_of_arms',
  'flag', 'coin', 'chemical', 'structure', 'molecule', 'formula', 'chromosome',
  'microscope', 'cross_section', 'curry', 'soup', 'cooked', 'plate', 'dish',
  'bowl_of', 'recipe', 'menu', 'bottle', 'package', 'label', 'packaging',
  'museum', 'archive', 'scanned', 'book', 'page_'
];

const STAGE_BOOST = {
  seed: ['seed', 'seeds', 'grain', 'grains', 'kernel', 'pod', 'pods', 'bean', 'beans', 'corm', 'bulb', 'tuber', 'rhizome', 'nut', 'stone', 'cutting', 'setts', 'achene'],
  flower: ['flower', 'flowers', 'blossom', 'bloom', 'inflorescence', 'floret', 'spike', 'panicle', 'tassel', 'umbel', 'floral', 'anther', 'flowering'],
  mature: ['plant', 'field', 'crop', 'harvest', 'mature', 'ripe', 'fruit', 'fruits', 'tree', 'orchard', 'ear', 'boll', 'stalk', 'leaves', 'foliage', 'habit', 'farm']
};

const STAGE_PENALTY = {
  seed: ['flower', 'blossom', 'orchard', 'landscape', 'field'],
  flower: ['seed', 'grain', 'harvest', 'dried', 'market', 'crate'],
  mature: ['seed_pod', 'dried_seed', 'closeup_seed']
};

function cleanScientific(sci) {
  return sci
    .replace(/×/g, ' ')
    .replace(/\([^)]*\)/g, '')
    .replace(/subsp\.|var\./g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .join(' ');
}

function cleanCommon(name) {
  return name.replace(/\([^)]*\)/g, '').split('/')[0].trim();
}

function isValidImageBytes(buf) {
  if (!buf || buf.length < 5000) return false;
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  return isJpg || isPng;
}

async function fetchJson(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 1200 * (i + 1)));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  return null;
}

async function searchCommons(query, limit = 18) {
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    '&generator=search&gsrnamespace=6&gsrlimit=' + limit +
    '&gsrsearch=' + encodeURIComponent(query) +
    '&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=960';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];
  return Object.values(data.query.pages).map((p) => ({
    title: p.title,
    info: p.imageinfo?.[0],
  })).filter((x) => x.info);
}

async function fetchWikipediaPageImages(term) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1' +
    '&titles=' + encodeURIComponent(term) +
    '&prop=images&imlimit=30';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];
  const page = Object.values(data.query.pages)[0];
  const titles = (page?.images || [])
    .map((x) => x.title)
    .filter((t) => /\.(jpe?g|png)$/i.test(t));
  if (!titles.length) return [];
  const infoUrl =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    '&titles=' + encodeURIComponent(titles.slice(0, 25).join('|')) +
    '&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=960';
  const infoData = await fetchJson(infoUrl);
  if (!infoData?.query?.pages) return [];
  return Object.values(infoData.query.pages).map((p) => ({
    title: p.title,
    info: p.imageinfo?.[0],
  })).filter((x) => x.info);
}

function scoreCandidate(cand, sci, common, stage) {
  const info = cand.info;
  if (!info) return -9999;
  if (!['image/jpeg', 'image/png'].includes(info.mime)) return -9999;
  if ((info.width || 0) < 480 || (info.height || 0) < 320) return -9999;
  const ratio = info.width / Math.max(1, info.height);
  if (ratio > 3.2 || ratio < 0.35) return -9999;
  if (seenTitles.has(cand.title)) return -9999;

  const lower = cand.title.toLowerCase();
  for (const b of BAD_WORDS) {
    if (lower.includes(b)) return -500;
  }

  let score = 0;
  const [genus, species] = sci.toLowerCase().split(/\s+/);
  const commWords = common.toLowerCase().split(/\s+/).filter((w) => w.length >= 4);

  if (genus && lower.includes(genus)) score += 35;
  if (species && lower.includes(species)) score += 35;
  for (const cw of commWords) {
    if (lower.includes(cw)) score += 20;
  }
  for (const kw of STAGE_BOOST[stage]) {
    if (lower.includes(kw)) score += 18;
  }
  for (const pen of STAGE_PENALTY[stage]) {
    if (lower.includes(pen)) score -= 12;
  }
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) score += 6;
  return score;
}

async function resolveStageImage(crop, stage, destPath) {
  const sci = cleanScientific(crop.scientificName);
  const common = cleanCommon(crop.commonName);
  const [genus] = sci.split(/\s+/);

  const stageQueryTerms = {
    seed: ['seeds', 'seed', 'grain', 'pod', 'rhizome tuber corm'],
    flower: ['flower', 'blossom inflorescence', 'flowering'],
    mature: ['plant fruit crop', 'mature harvest', 'field tree'],
  }[stage];

  const queries = [
    `${sci} ${stageQueryTerms[0]}`,
    `${sci} ${stageQueryTerms[1]}`,
    `${common} ${stageQueryTerms[0]}`,
    `${common} ${stageQueryTerms[2]}`,
    `${sci}`,
  ];

  // Collect candidates from Commons searches + Wikipedia page images
  let candidates = [];
  for (const q of queries.slice(0, 3)) {
    const res = await searchCommons(q, 14);
    candidates.push(...res);
  }
  const wpImgs = await fetchWikipediaPageImages(sci);
  candidates.push(...wpImgs);

  // Deduplicate candidate titles before scoring
  const byTitle = new Map();
  for (const c of candidates) {
    if (!byTitle.has(c.title)) byTitle.set(c.title, c);
  }
  let ranked = [...byTitle.values()]
    .map((c) => ({ c, score: scoreCandidate(c, sci, common, stage) }))
    .filter((x) => x.score > -100)
    .sort((a, b) => b.score - a.score);

  // If weak matches (< 30), try broader queries
  if (!ranked.length || ranked[0].score < 30) {
    for (const q of [...queries.slice(3), `${genus} ${stageQueryTerms[0]}`, `${common}`]) {
      const extra = await searchCommons(q, 16);
      for (const c of extra) {
        if (!byTitle.has(c.title)) byTitle.set(c.title, c);
      }
    }
    const wpCommon = await fetchWikipediaPageImages(common);
    for (const c of wpCommon) {
      if (!byTitle.has(c.title)) byTitle.set(c.title, c);
    }
    ranked = [...byTitle.values()]
      .map((c) => ({ c, score: scoreCandidate(c, sci, common, stage) }))
      .filter((x) => x.score > -100)
      .sort((a, b) => b.score - a.score);
  }

  for (const { c, score } of ranked.slice(0, 8)) {
    const downloadUrl = c.info.thumburl || c.info.url;
    if (!downloadUrl) continue;
    try {
      const res = await fetch(downloadUrl, { headers: { 'User-Agent': UA } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (!isValidImageBytes(buf)) continue;
      const hash = sha256(buf);
      if (seenSha.has(hash)) continue;
      seenSha.add(hash);
      seenTitles.add(c.title);
      fs.writeFileSync(destPath, buf);
      return { ok: true, title: c.title, score, bytes: buf.length };
    } catch {
      continue;
    }
  }
  return { ok: false };
}

const tasks = [];
for (const crop of ALL_CROPS) {
  for (const [stage, field] of [
    ['seed', 'seedImageUrl'],
    ['flower', 'floweringImageUrl'],
    ['mature', 'matureImageUrl'],
  ]) {
    const rel = crop[field];
    if (!rel.startsWith('/assets/crops/')) continue;
    const disk = path.resolve('public' + rel);
    if (fs.existsSync(disk) && fs.statSync(disk).size > 5000) continue;
    tasks.push({ crop, stage, disk, rel });
  }
}

console.log(`Remaining to fetch: ${tasks.length}`);

const CONCURRENCY = 4;
let idx = 0;
let okCount = 0;
const failed = [];

async function worker() {
  while (idx < tasks.length) {
    const cur = tasks[idx++];
    const res = await resolveStageImage(cur.crop, cur.stage, cur.disk);
    if (res.ok) {
      okCount++;
      if (okCount % 25 === 0 || res.score < 20) {
        console.log(`[${okCount}/${tasks.length}] ${cur.rel} <- ${res.title} (score=${res.score})`);
      }
    } else {
      failed.push({ id: cur.crop.id, name: cur.crop.commonName, sci: cur.crop.scientificName, stage: cur.stage, rel: cur.rel });
      console.warn(`FAILED: ${cur.rel} (${cur.crop.commonName} / ${cur.crop.scientificName})`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
console.log(`Done! Success: ${okCount}, Failed: ${failed.length}`);
if (failed.length) {
  fs.writeFileSync('scripts/failed-crop-images.json', JSON.stringify(failed, null, 2));
}
