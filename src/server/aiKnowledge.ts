import type {
  AiGroundedContextRefs,
  AiGroundedCropRef,
  AiGroundedDiseaseRef,
  AiGroundedPestRef,
  AiGroundedTipRef,
  Crop,
  Disease,
  FarmingTip,
  Pest
} from '../types/index.ts';
import { resolveCropCategory } from '../utils/cropCategories.ts';
import { resolveStudentCropRow } from '../utils/studentAgronomy.ts';

export interface CatalogKnowledgeSource {
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
}

export interface GroundedKnowledgeResult {
  refs: AiGroundedContextRefs;
  hasMatches: boolean;
  promptContext: string;
}

const MULTILINGUAL_ALIASES: Array<[RegExp, string]> = [
  [/गहू|गेहूं|gehu|gahu/gi, 'wheat triticum'],
  [/भात|धान|चावल|तांदूळ|dhan|chawal|bhat/gi, 'rice paddy oryza'],
  [/सोयाबीन|soyabean/gi, 'soybean glycine'],
  [/कापूस|कपास|kapus|kapas/gi, 'cotton gossypium'],
  [/ऊस|गन्ना|oos|ganna/gi, 'sugarcane saccharum'],
  [/टोमॅटो|टमाटर|tamatar/gi, 'tomato solanum'],
  [/बटाटा|आलू|batata|aalu|aloo/gi, 'potato solanum'],
  [/कांदा|प्याज|kanda|pyaz|pyaj/gi, 'onion allium'],
  [/हरभरा|चना|harbhara|chana/gi, 'chickpea gram cicer'],
  [/तूर|अरहर|तुवर|tur|toor|arhar/gi, 'pigeon pea cajanus'],
  [/मूग|मूंग|moong|mug/gi, 'green gram mungbean vigna'],
  [/उडीद|उड़द|udid|urad/gi, 'black gram vigna'],
  [/ज्वारी|ज्वार|jwari|jowar/gi, 'sorghum jowar'],
  [/बाजरी|बाजरा|bajri|bajra/gi, 'pearl millet bajra'],
  [/मका|मक्का|maka|makka/gi, 'maize corn zea'],
  [/भुईमूग|मूंगफली|bhuimug|moongfali|mungfali/gi, 'groundnut peanut arachis'],
  [/हळद|हल्दी|halad|haldi/gi, 'turmeric curcuma'],
  [/आले|अदरक|ale|adrak/gi, 'ginger zingiber'],
  [/मिरची|मिर्च|mirchi|mirch/gi, 'chilli pepper capsicum'],
  [/केळी|केला|keli|kela/gi, 'banana musa'],
  [/द्राक्षे|अंगूर|drakshe|angoor/gi, 'grape vitis'],
  [/आंबा|आम|amba|aam/gi, 'mango mangifera'],
  [/डाळिंब|अनार|dalimb|anaar|anar/gi, 'pomegranate punica'],
  [/मोहरी|सरसों|mohari|sarson/gi, 'mustard brassica'],
  [/सूर्यफूल|सूरजमुखी|suryaphool|surajmukhi/gi, 'sunflower helianthus'],
  [/तुळस|तुलसी|tulas|tulsi/gi, 'tulsi basil ocimum'],
  [/कोरफड|एलोवेरा|korfad|aloe/gi, 'aloe vera'],
  [/खरीप|खरीफ/gi, 'kharif monsoon'],
  [/रब्बी|रबी/gi, 'rabi winter'],
  [/उन्हाळी|जायद|zaid/gi, 'zaid summer'],
  [/माती|मिट्टी|मृदा|soil/gi, 'soil fertility ph'],
  [/सिंचन|सिंचाई|पाणी|पानी/gi, 'irrigation water'],
  [/खत|उर्वरक|खाद/gi, 'fertilizer nutrient npk'],
  [/कीड|कीट|अळी|इल्ली/gi, 'pest insect caterpillar aphid'],
  [/रोग|बुरशी|करपा|भुरी/gi, 'disease fungal blight rust mildew']
];

const STOP_WORDS = new Set([
  'the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'for', 'to', 'of', 'in',
  'how', 'what', 'when', 'where', 'why', 'with', 'about', 'can', 'you', 'tell', 'me',
  'please', 'explain', 'crop', 'crops', 'plant', 'plants', 'farming', 'agriculture',
  'agricultural', 'cultivation', 'practice', 'practices', 'best', 'good', 'grow',
  'growing', 'manage', 'management', 'control', 'use', 'used', 'give', 'info',
  'information', 'detail', 'details', 'recommend', 'recommendation', 'seed', 'seeds',
  'rate', 'spacing', 'sowing', 'fertilizer', 'fertilizers', 'npk', 'irrigation',
  'water', 'yield', 'harvest', 'harvesting', 'schedule', 'stage', 'stages', 'season',
  'duration', 'time', 'method', 'methods', 'soil', 'critical', 'first', 'needed', 'needs',
  'leaf', 'leaves', 'foliar', 'stem', 'stems', 'root', 'roots', 'pod', 'pods', 'fruit',
  'fruits', 'canopy', 'vigor', 'spot', 'spots', 'lesion', 'lesions', 'symptom', 'symptoms',
  'inspect', 'check', 'visible', 'general', 'early', 'deficiency', 'possible', 'field'
]);

export function expandQueryWithAgroAliases(text: string): string {
  let enriched = text || '';
  for (const [pattern, expansion] of MULTILINGUAL_ALIASES) {
    if (pattern.test(enriched)) {
      enriched += ` ${expansion}`;
    }
  }
  return enriched;
}

export function tokenizeQuery(text: string): string[] {
  const expanded = expandQueryWithAgroAliases(text).toLowerCase();
  const rawTokens = expanded
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .map(t => t.trim())
    .filter(t => t.length >= 2 && !STOP_WORDS.has(t));
  return Array.from(new Set(rawTokens));
}

function scoreFieldMatch(haystack: string, tokens: string[], weight: number): number {
  if (!haystack || tokens.length === 0) return 0;
  const lower = haystack.toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (lower.includes(token)) {
      score += weight;
    }
  }
  return score;
}

export function retrieveGroundedAgrovyaContext(
  queryText: string,
  catalog: CatalogKnowledgeSource,
  options: { maxCrops?: number; maxPests?: number; maxDiseases?: number; maxTips?: number } = {}
): GroundedKnowledgeResult {
  const maxCrops = options.maxCrops ?? 6;
  const maxPests = options.maxPests ?? 4;
  const maxDiseases = options.maxDiseases ?? 4;
  const maxTips = options.maxTips ?? 4;

  const trimmed = (queryText || '').trim();
  const expandedLower = expandQueryWithAgroAliases(trimmed).toLowerCase();
  const tokens = tokenizeQuery(trimmed);

  const rawScoredCrops = (catalog.crops || [])
    .map((crop) => {
      const commonLower = (crop.commonName || '').toLowerCase();
      const sciLower = (crop.scientificName || '').toLowerCase();
      let score = 0;

      if (commonLower && expandedLower.includes(commonLower)) {
        score += 35;
      }
      if (sciLower && expandedLower.includes(sciLower)) {
        score += 28;
      }

      score += scoreFieldMatch(crop.commonName, tokens, 14);
      score += scoreFieldMatch(crop.scientificName, tokens, 11);
      score += scoreFieldMatch(crop.importantVarieties || '', tokens, 9);
      score += scoreFieldMatch(crop.family || crop.botanical_family || '', tokens, 7);
      score += scoreFieldMatch(resolveCropCategory(crop), tokens, 6);
      score += scoreFieldMatch(`${crop.majorPests || ''} ${crop.majorDiseases || ''}`, tokens, 5);
      score += scoreFieldMatch(crop.season || '', tokens, 4);
      score += scoreFieldMatch(`${crop.description || ''} ${crop.uses || ''}`, tokens, 2);

      return { crop, score };
    })
    .filter((entry) => entry.score >= 6)
    .sort((a, b) => b.score - a.score);

  const topCropScore = rawScoredCrops[0]?.score ?? 0;
  const scoredCrops = rawScoredCrops
    .filter((entry) => (topCropScore >= 30 ? entry.score >= 16 : true))
    .slice(0, maxCrops)
    .map((entry) => entry.crop);

  const matchedCropNamesLower = scoredCrops.map((c) => c.commonName.toLowerCase());

  const scoredPests = (catalog.pests || [])
    .map((pest) => {
      let score = 0;
      const nameLower = (pest.name || '').toLowerCase();
      if (nameLower && expandedLower.includes(nameLower)) score += 28;
      score += scoreFieldMatch(pest.name, tokens, 10);
      score += scoreFieldMatch(pest.scientificName, tokens, 8);
      score += scoreFieldMatch((pest.affectedCrops || []).join(' '), tokens, 6);
      score += scoreFieldMatch(`${pest.symptoms} ${pest.controlMethod} ${pest.prevention}`, tokens, 3);
      // Boost pests targeting top matched crops
      for (const mc of matchedCropNamesLower) {
        if ((pest.affectedCrops || []).some((ac) => ac.toLowerCase().includes(mc) || mc.includes(ac.toLowerCase()))) {
          score += 9;
        }
      }
      return { pest, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxPests)
    .map((entry) => entry.pest);

  const scoredDiseases = (catalog.diseases || [])
    .map((disease) => {
      let score = 0;
      const nameLower = (disease.name || '').toLowerCase();
      if (nameLower && expandedLower.includes(nameLower)) score += 28;
      score += scoreFieldMatch(disease.name, tokens, 10);
      score += scoreFieldMatch(`${disease.causalOrganism} ${disease.pathogenType}`, tokens, 8);
      score += scoreFieldMatch((disease.affectedCrops || []).join(' '), tokens, 6);
      score += scoreFieldMatch(`${disease.symptoms} ${disease.treatment} ${disease.prevention}`, tokens, 3);
      for (const mc of matchedCropNamesLower) {
        if ((disease.affectedCrops || []).some((ac) => ac.toLowerCase().includes(mc) || mc.includes(ac.toLowerCase()))) {
          score += 9;
        }
      }
      return { disease, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxDiseases)
    .map((entry) => entry.disease);

  const scoredTips = (catalog.tips || [])
    .map((tip) => {
      let score = 0;
      score += scoreFieldMatch(tip.title, tokens, 8);
      score += scoreFieldMatch(tip.category, tokens, 5);
      score += scoreFieldMatch(`${tip.summary} ${tip.fullGuide}`, tokens, 2);
      return { tip, score };
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, maxTips)
    .map((entry) => entry.tip);

  const cropRefs: AiGroundedCropRef[] = scoredCrops.map((crop) => ({
    id: crop.id,
    commonName: crop.commonName,
    scientificName: crop.scientificName,
    family: crop.family || crop.botanical_family || '',
    cropCategory: resolveCropCategory(crop),
    season: crop.season
  }));

  const pestRefs: AiGroundedPestRef[] = scoredPests.map((p) => ({
    id: p.id,
    name: p.name,
    scientificName: p.scientificName,
    severity: p.severity,
    affectedCrops: p.affectedCrops || []
  }));

  const diseaseRefs: AiGroundedDiseaseRef[] = scoredDiseases.map((d) => ({
    id: d.id,
    name: d.name,
    causalOrganism: d.causalOrganism,
    pathogenType: d.pathogenType,
    affectedCrops: d.affectedCrops || []
  }));

  const tipRefs: AiGroundedTipRef[] = scoredTips.map((t) => ({
    id: t.id,
    title: t.title,
    category: t.category
  }));

  const lines: string[] = [
    `AGROVYA DATABASE INVENTORY SUMMARY: ${(catalog.crops || []).length} crops across 12 agricultural categories, ${(catalog.pests || []).length} pest profiles, ${(catalog.diseases || []).length} disease profiles, and ${(catalog.tips || []).length} farming guides.`
  ];

  if (scoredCrops.length > 0) {
    lines.push('\nVERIFIED AGROVYA CROP RECORDS (USE AS PRIMARY REFERENCE):');
    scoredCrops.forEach((crop, idx) => {
      const row = resolveStudentCropRow(crop, idx + 1);
      lines.push(
        [
          `${idx + 1}. [ID: ${crop.id}] ${crop.commonName} (${crop.scientificName})`,
          `   - Botanical Family: ${row.botanicalFamily} | Category: ${row.cropCategory}`,
          crop.origin ? `   - Origin: ${crop.origin}` : '',
          `   - Season: ${row.cropSeason} | Sowing Time: ${row.sowingTime}`,
          crop.landPreparation ? `   - Land Preparation: ${crop.landPreparation}` : '',
          `   - Seed Rate: ${row.seedRate} | Spacing: ${row.spacing}`,
          crop.seedTreatment ? `   - Seed Treatment: ${crop.seedTreatment}` : '',
          `   - Fertilizer Recommendation: ${row.fertilizerRecommendation}`,
          `   - Irrigation: ${row.irrigation}`,
          crop.weedManagement ? `   - Weed Management: ${crop.weedManagement}` : '',
          crop.majorPests ? `   - Major Pests: ${crop.majorPests}` : '',
          crop.majorDiseases ? `   - Major Diseases: ${crop.majorDiseases}` : '',
          `   - Harvesting: ${row.harvesting}`,
          crop.soilType ? `   - Soil Type: ${crop.soilType}` : '',
          crop.climate ? `   - Climate: ${crop.climate}` : '',
          crop.growthDuration ? `   - Duration: ${crop.growthDuration}` : '',
          crop.yield ? `   - Yield: ${crop.yield}` : '',
          crop.importantVarieties ? `   - Important Varieties: ${crop.importantVarieties}` : '',
          crop.uses ? `   - Uses: ${crop.uses}` : '',
          crop.description ? `   - Description: ${crop.description}` : ''
        ]
          .filter(Boolean)
          .join('\n')
      );
    });
  } else {
    lines.push('\nVERIFIED AGROVYA CROP RECORDS: No exact crop record matched the current phrasing in the AgroVya database.');
  }

  if (scoredPests.length > 0) {
    lines.push('\nVERIFIED AGROVYA PEST RECORDS:');
    scoredPests.forEach((p, idx) => {
      lines.push(
        `${idx + 1}. [ID: ${p.id}] ${p.name} (${p.scientificName}) | Severity: ${p.severity} | Affected Crops: ${(p.affectedCrops || []).join(', ')} | Symptoms: ${p.symptoms} | Control: ${p.controlMethod} | Prevention: ${p.prevention}`
      );
    });
  }

  if (scoredDiseases.length > 0) {
    lines.push('\nVERIFIED AGROVYA DISEASE RECORDS:');
    scoredDiseases.forEach((d, idx) => {
      lines.push(
        `${idx + 1}. [ID: ${d.id}] ${d.name} (${d.causalOrganism} - ${d.pathogenType}) | Affected Crops: ${(d.affectedCrops || []).join(', ')} | Symptoms: ${d.symptoms} | Treatment: ${d.treatment} | Prevention: ${d.prevention}`
      );
    });
  }

  if (scoredTips.length > 0) {
    lines.push('\nVERIFIED AGROVYA FARMING GUIDES:');
    scoredTips.forEach((t, idx) => {
      lines.push(`${idx + 1}. [ID: ${t.id}] ${t.title} (${t.category}): ${t.summary} — ${t.fullGuide}`);
    });
  }

  const hasMatches =
    cropRefs.length > 0 || pestRefs.length > 0 || diseaseRefs.length > 0 || tipRefs.length > 0;

  return {
    refs: {
      crops: cropRefs,
      pests: pestRefs,
      diseases: diseaseRefs,
      tips: tipRefs
    },
    hasMatches,
    promptContext: lines.join('\n')
  };
}
