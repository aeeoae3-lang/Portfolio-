import type { Crop, CropCategory, VegetableSubcategory } from '../types/index.ts';
import { resolveCanonicalBotanicalFamily } from './cropFilters.ts';

export const CROP_CATEGORIES: CropCategory[] = [
  'Cereals',
  'Pulses',
  'Oilseeds',
  'Fibre Crops',
  'Spices and Condiments',
  'Drug Crops',
  'Fodder Crops',
  'Sugar Crops',
  'Vegetables',
  'Fruits',
  'Flowers',
  'Medicinal Plants'
];

export const VEGETABLE_SUBCATEGORIES: VegetableSubcategory[] = [
  'Leafy Vegetables',
  'Root and Tuber Vegetables',
  'Fruiting Vegetables',
  'Bulb Vegetables',
  'Flower Vegetables'
];

/**
 * Matches a crop text against the 12 agricultural categories in strict agronomic priority.
 */
function classifyByText(text: string, allowBroadFodderKeywords: boolean): CropCategory | null {
  // 1. Medicinal Plants (Strictly separate from Drug Crops and Spices)
  if (
    /\b(tulsi|holy basil|ocimum|aloe vera|aloe barbadensis|aloe|ashwagandha|asgandh|withania|neem|azadirachta|turmeric|haldi|curcuma|ginger|adrak|zingiber|giloy|guduchi|tinospora|amla|indian gooseberry|phyllanthus emblica|emblica|shatavari|asparagus racemosus|brahmi|water hyssop|bacopa|kalmegh|andrographis|safed musli|chlorophytum|sarpagandha|rauvolfia|mulethi|licorice|glycyrrhiza|guggul|commiphora|shankhpushpi|convolvulus prostratus|peppermint|mentha piperita|moringa|drumstick)\b/i.test(text)
  ) {
    return 'Medicinal Plants';
  }

  // 2. Spices and Condiments
  if (
    /\b(black pepper|white pepper|long pepper|cubeb pepper|sichuan pepper|pepper|cardamom|elaichi|cumin|jeera|coriander|dhania|fenugreek|clove|cinnamon|cassia|fennel|saunf|dill|ajwain|caraway|anise|nigella|kalonji|asafoetida|hing|nutmeg|mace|saffron|kokum|tamarind|vanilla|curry leaf|bay leaf|tej patta|lemongrass|galangal|allspice|star anise|wasabi|horseradish|capers|stone flower|amchur|anardana|oregano|thyme|rosemary|sage|parsley|marjoram|chamomile|pandan|chives|gondhoraj|piper nigrum|elettaria|cuminum)\b/i.test(text)
  ) {
    return 'Spices and Condiments';
  }

  // 3. Fibre Crops
  if (
    /\b(cotton|jute|tossa jute|flax|industrial hemp|hemp|kenaf|mesta|sunn hemp|sisal|ramie|gossypium|corchorus|crotalaria|hibiscus cannabinus|agave sisalana|boehmeria nivea)\b/i.test(text)
  ) {
    return 'Fibre Crops';
  }

  // 4. Oilseeds (Check Soybean & Groundnut before Pulses even though both share Fabaceae family)
  if (
    /\b(mustard|raya|sarson|rapeseed|canola|sunflower|groundnut|peanut|soybean|soya|glycine max|sesame|til|linseed|flaxseed|safflower|castor|niger|ramtil|oil palm|olive|brassica juncea|brassica napus|helianthus|arachis|sesamum|ricinus|carthamus|guizotia|elaeis|olea europaea)\b/i.test(text)
  ) {
    return 'Oilseeds';
  }

  // 5. Pulses
  if (
    /\b(chickpea|gram|lentil|masoor|pigeon pea|arhar|tur|moong|mung|urad|black gram|green gram|cowpea|lobia|kidney bean|rajma|field pea|matar|moth bean|horse gram|kulthi|faba bean|broad bean|grass pea|khesari|rice bean|cicer|lens culinaris|cajanus|vigna|phaseolus|pisum|macrotyloma|lathyrus)\b/i.test(text) &&
    !/fodder|leaf/i.test(text)
  ) {
    return 'Pulses';
  }

  // 6. Drug Crops (Strictly separate from Medicinal Plants)
  if (
    /\b(opium|poppy|papaver|tobacco|nicotiana|isabgol|psyllium|plantago|belladonna|atropa|cinchona|quinine|senna|sonamukhi|periwinkle|sadabahar|catharanthus|foxglove|digitalis)\b/i.test(text)
  ) {
    return 'Drug Crops';
  }

  // 7. Sugar Crops (Check before Cereals & Flowers since Sugarcane is Poaceae and Stevia is Asteraceae)
  if (
    /\b(sugarcane|sugar cane|sugarbeet|sugar beet|sweet sorghum|palmyra sugar palm|stevia|saccharum|beta vulgaris|borassus flabellifer)\b/i.test(text)
  ) {
    return 'Sugar Crops';
  }

  // 8. Cereals (Include millets, jowar, bajra, ragi, oats, rye, triticale before broad fodder fallback)
  if (
    /\b(wheat|rice|paddy|maize|corn|barley|oat|oats|rye|triticale|sorghum|jowar|millet|foxtail|kodo|proso|barnyard|little millet|bajra|ragi|triticum|oryza|zea mays|hordeum|avena|secale|eleusine|panicum|setaria|paspalum|echinochloa|echinochla|pennisetum)\b/i.test(text)
  ) {
    return 'Cereals';
  }

  // 9. Fodder Crops
  if (
    /\b(berseem|egyptian clover|alfalfa|lucerne|trifolium|medicago|napier|guinea grass|megathyrsus|stylo|stylosanthes|para grass|urochloa|rhodes grass|chloris gayana|sudan grass|cenchrus)\b/i.test(text) ||
    (allowBroadFodderKeywords && /\b(fodder|forage)\b/i.test(text))
  ) {
    return 'Fodder Crops';
  }

  // 10. Vegetables
  if (
    /\b(tomato|potato|aloo|sweet potato|shakarkand|spinach|palak|onion|pyaz|garlic|lahsun|cauliflower|gobhi|cabbage|patta gobhi|broccoli|brinjal|eggplant|baingan|okra|bhindi|ladyfinger|lady's finger|carrot|gajar|radish|mooli|beetroot|cucumber|kheera|bitter gourd|bottle gourd|pumpkin|capsicum|chilli|solanum lycopersicum|solanum tuberosum|solanum melongena|abelmoschus|daucus|raphanus|allium|brassica oleracea)\b/i.test(text)
  ) {
    return 'Vegetables';
  }

  // 11. Fruits
  if (
    /\b(mango|aam|apple|seb|banana|kela|citrus|mandarin|orange|santra|acid lime|kagzi lime|lemon|nimbu|guava|amrood|papaya|papita|grape|angoor|pomegranate|anar|pineapple|ananas|litchi|lychee|watermelon|tarbooz|sapota|chikoo|custard apple|sitaphal|jackfruit|kathal|ber|jujube|date palm|khajoor|strawberry|mangifera|malus|musa|psidium|carica|punica|vitis|manilkara|annona|artocarpus|ziziphus|phoenix dactylifera|fragaria)\b/i.test(text)
  ) {
    return 'Fruits';
  }

  // 12. Flowers
  if (
    /\b(marigold|genda|damask rose|rose|gulab|jasmine|chameli|mogra|carnation|chrysanthemum|shevanti|guldaudi|gladiolus|tuberose|rajnigandha|gerbera|crossandra|kanakambaram|china aster|gaillardia|sacred lotus|lotus|kamal|orchid|tagetes|rosa|jasminum|dianthus|callistephus|nelumbo)\b/i.test(text)
  ) {
    return 'Flowers';
  }

  return null;
}

/**
 * Robust classifier for any legacy or user-entered crop missing an explicit Crop Category.
 * Uses cropCategory first, then legacy category alias, then commonName+scientificName, then description.
 */
export function resolveCropCategory(crop: Partial<Crop>): CropCategory {
  if (crop.id === 'crop-ashwagandha' && (!crop.cropCategory || crop.cropCategory === 'Drug Crops')) {
    return 'Medicinal Plants';
  }
  if (crop.id === 'crop-turmeric' && (!crop.cropCategory || crop.cropCategory === 'Spices and Condiments')) {
    return 'Medicinal Plants';
  }

  if (crop.cropCategory && CROP_CATEGORIES.includes(crop.cropCategory as CropCategory)) {
    return crop.cropCategory as CropCategory;
  }
  if (crop.category && CROP_CATEGORIES.includes(crop.category as CropCategory)) {
    return crop.category as CropCategory;
  }

  const name = (crop.commonName || '').toLowerCase();
  const sci = (crop.scientificName || '').toLowerCase();
  const fam = (crop.family || '').toLowerCase();
  const desc = (crop.description || '').toLowerCase();

  // Pass 1: Classify primarily from crop name & scientific name so dual-use mentions in description
  // (e.g., "Jowar is an important cereal and fodder crop") do not override true Cereal classification.
  const primaryMatch = classifyByText(`${name} ${sci}`, false);
  if (primaryMatch) return primaryMatch;

  // Pass 2: Fall back to description + family keywords
  const secondaryMatch = classifyByText(`${name} ${sci} ${fam} ${desc}`, true);
  if (secondaryMatch) return secondaryMatch;

  return 'Cereals';
}

/**
 * Classifies vegetable crops into the 5 agronomic subcategories:
 * 1. Leafy Vegetables
 * 2. Root and Tuber Vegetables
 * 3. Fruiting Vegetables
 * 4. Bulb Vegetables
 * 5. Flower Vegetables
 */
export function resolveVegetableSubcategory(crop: Partial<Crop>): VegetableSubcategory {
  if (crop.subcategory && VEGETABLE_SUBCATEGORIES.includes(crop.subcategory as VegetableSubcategory)) {
    return crop.subcategory as VegetableSubcategory;
  }

  const name = (crop.commonName || '').toLowerCase();
  const sci = (crop.scientificName || '').toLowerCase();
  const desc = (crop.description || '').toLowerCase();
  const combined = `${name} ${sci} ${desc}`;

  if (/\b(spinach|palak|lettuce|methi|fenugreek leaves|amaranth|chaulai|kale|swiss chard|coriander leaves|cabbage|spinacia)\b/i.test(combined)) {
    return 'Leafy Vegetables';
  }

  if (/\b(potato|aloo|sweet potato|shakarkand|carrot|gajar|radish|mooli|beetroot|chukandar|turnip|shalgam|tapioca|cassava|yam|jimikand|solanum tuberosum|daucus|raphanus)\b/i.test(combined)) {
    return 'Root and Tuber Vegetables';
  }

  if (/\b(onion|pyaz|garlic|lahsun|leek|shallot|scallion|allium)\b/i.test(combined)) {
    return 'Bulb Vegetables';
  }

  if (/\b(cauliflower|phool gobhi|broccoli|globe artichoke|artichoke)\b/i.test(combined)) {
    return 'Flower Vegetables';
  }

  return 'Fruiting Vegetables';
}

/**
 * Ensures every crop record has a populated `cropCategory` (and `category` mirror for compatibility),
 * and a valid `subcategory` when `cropCategory === 'Vegetables'`, without altering user data or images.
 */
export function normalizeCropRecord(crop: Crop): Crop {
  const resolvedCategory = resolveCropCategory(crop);
  const resolvedBotanicalFamily = resolveCanonicalBotanicalFamily(crop);
  const normalized: Crop = {
    ...crop,
    botanical_family: resolvedBotanicalFamily,
    cropCategory: resolvedCategory,
    category: resolvedCategory
  };

  if (resolvedCategory === 'Vegetables') {
    normalized.subcategory = resolveVegetableSubcategory(crop);
  } else {
    delete normalized.subcategory;
  }

  return normalized;
}

function getBaseCropName(commonName?: string): string {
  return (commonName || '')
    .toLowerCase()
    .replace(/\s*\(.*?\)\s*/g, '')
    .trim();
}

function parseTimestampMs(iso?: string): number {
  if (!iso) return 0;
  const parsed = Date.parse(iso);
  return Number.isFinite(parsed) ? parsed : 0;
}

function isUploadedMediaUrl(url?: string): boolean {
  if (!url) return false;
  const u = url.trim();
  return u.startsWith('data:image/') || u.includes('firebasestorage.googleapis.com');
}

function countUploadedImages(crop: Crop): number {
  let count = 0;
  if (isUploadedMediaUrl(crop.imageUrl)) count++;
  if (isUploadedMediaUrl(crop.seedImageUrl)) count++;
  if (isUploadedMediaUrl(crop.floweringImageUrl)) count++;
  if (isUploadedMediaUrl(crop.matureImageUrl)) count++;
  return count;
}

function pickNonEmptyField(primary?: string, fallback?: string): string | undefined {
  if (typeof primary === 'string' && primary.trim().length > 0) {
    return primary;
  }
  if (typeof fallback === 'string' && fallback.trim().length > 0) {
    return fallback;
  }
  return primary ?? fallback;
}

function pickFullDescription(currentDesc?: string, seedDesc?: string): string {
  const cur = typeof currentDesc === 'string' ? currentDesc.trim() : '';
  const seed = typeof seedDesc === 'string' ? seedDesc.trim() : '';
  if (!cur) return seedDesc || '';
  if (cur.endsWith('...') && seed.length > cur.length && !seed.endsWith('...')) {
    return seedDesc!;
  }
  return currentDesc!;
}

function mergeMissingCropFields(current: Crop, seed: Crop): Crop {
  return {
    ...seed,
    ...current,
    description: pickFullDescription(current.description, seed.description),
    imageUrl: pickNonEmptyField(current.imageUrl, seed.imageUrl) || seed.imageUrl,
    seedImageUrl: pickNonEmptyField(current.seedImageUrl, seed.seedImageUrl),
    floweringImageUrl: pickNonEmptyField(current.floweringImageUrl, seed.floweringImageUrl),
    matureImageUrl: pickNonEmptyField(current.matureImageUrl, seed.matureImageUrl),
    seedName: pickNonEmptyField(current.seedName, seed.seedName),
    seedCaption: pickNonEmptyField(current.seedCaption, seed.seedCaption),
    floweringCaption: pickNonEmptyField(current.floweringCaption, seed.floweringCaption),
    matureCaption: pickNonEmptyField(current.matureCaption, seed.matureCaption),
    season: pickNonEmptyField(current.season, seed.season),
    soilType: pickNonEmptyField(current.soilType, seed.soilType),
    waterRequirement: pickNonEmptyField(current.waterRequirement, seed.waterRequirement),
    growthDuration: pickNonEmptyField(current.growthDuration, seed.growthDuration),
    origin: pickNonEmptyField(current.origin, seed.origin),
    climate: pickNonEmptyField(current.climate, seed.climate),
    landPreparation: pickNonEmptyField(current.landPreparation, seed.landPreparation),
    seedRate: pickNonEmptyField(current.seedRate, seed.seedRate),
    seedTreatment: pickNonEmptyField(current.seedTreatment, seed.seedTreatment),
    spacing: pickNonEmptyField(current.spacing, seed.spacing),
    sowingTime: pickNonEmptyField(current.sowingTime, seed.sowingTime),
    sowingMethod: pickNonEmptyField(current.sowingMethod, seed.sowingMethod),
    fertilizerRequirements: pickNonEmptyField(current.fertilizerRequirements, seed.fertilizerRequirements),
    irrigation: pickNonEmptyField(current.irrigation, seed.irrigation),
    weedManagement: pickNonEmptyField(current.weedManagement, seed.weedManagement),
    majorPests: pickNonEmptyField(current.majorPests, seed.majorPests),
    majorDiseases: pickNonEmptyField(current.majorDiseases, seed.majorDiseases),
    harvesting: pickNonEmptyField(current.harvesting, seed.harvesting),
    yield: pickNonEmptyField(current.yield, seed.yield),
    uses: pickNonEmptyField(current.uses, seed.uses),
    importantVarieties: pickNonEmptyField(current.importantVarieties, seed.importantVarieties)
  };
}

/**
 * Non-destructively merges existing crop records (from localStorage/IndexedDB/Firestore/server store) with secondary/seed records,
 * preserving newer edits by `updatedAt` timestamp and all user images/custom crops while ensuring every record
 * has `cropCategory`, category-scoped deduplication, and all 12 categories have representative crops.
 */
export function mergeAndNormalizeCrops(existingCrops: Crop[], seedCrops: Crop[]): Crop[] {
  const byId = new Map<string, Crop>();
  const existingScopedNames = new Set<string>();

  const toScopedKey = (crop: Crop): string => {
    const base = getBaseCropName(crop.commonName);
    const cat = resolveCropCategory(crop);
    return base ? `${cat}::${base}` : '';
  };

  for (const crop of existingCrops) {
    if (crop && crop.id) {
      const normalized = normalizeCropRecord(crop);
      byId.set(crop.id, normalized);
      const scopedKey = toScopedKey(normalized);
      if (scopedKey) existingScopedNames.add(scopedKey);
    }
  }

  for (const seed of seedCrops) {
    if (!seed || !seed.id) continue;
    const normalizedSeed = normalizeCropRecord(seed);
    const seedScopedKey = toScopedKey(normalizedSeed);
    const current = byId.get(seed.id);

    if (current) {
      const seedTs = parseTimestampMs(normalizedSeed.updatedAt);
      const currentTs = parseTimestampMs(current.updatedAt);
      if (seedTs > currentTs) {
        byId.set(seed.id, mergeMissingCropFields(normalizedSeed, current));
        if (seedScopedKey) existingScopedNames.add(seedScopedKey);
      } else if (seedTs === currentTs && countUploadedImages(normalizedSeed) > countUploadedImages(current)) {
        const merged = mergeMissingCropFields(current, normalizedSeed);
        byId.set(seed.id, {
          ...merged,
          imageUrl: isUploadedMediaUrl(normalizedSeed.imageUrl) ? normalizedSeed.imageUrl : merged.imageUrl,
          seedImageUrl: normalizedSeed.seedImageUrl || merged.seedImageUrl,
          floweringImageUrl: normalizedSeed.floweringImageUrl || merged.floweringImageUrl,
          matureImageUrl: normalizedSeed.matureImageUrl || merged.matureImageUrl
        });
      } else {
        byId.set(seed.id, mergeMissingCropFields(current, normalizedSeed));
      }
    } else if (!seedScopedKey || !existingScopedNames.has(seedScopedKey)) {
      byId.set(seed.id, normalizedSeed);
      if (seedScopedKey) existingScopedNames.add(seedScopedKey);
    }
  }

  return Array.from(byId.values());
}

/**
 * Checks if a single crop matches a text search query across common name, scientific name,
 * Crop Category, vegetable subcategory, description, botanical family, origin, and uses.
 */
export function matchesCropSearch(crop: Crop, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const cropCategory = resolveCropCategory(crop).toLowerCase();
  const normalizedAlias =
    q === 'oilseed crops' || q === 'oilseed' ? 'oilseeds' :
    q === 'flower crops' || q === 'flower' ? 'flowers' :
    q === 'fruit crops' || q === 'fruit' ? 'fruits' :
    q;
  const subcategory = cropCategory === 'vegetables' ? resolveVegetableSubcategory(crop).toLowerCase() : '';

  return (
    (crop.commonName || '').toLowerCase().includes(q) ||
    (crop.scientificName || '').toLowerCase().includes(q) ||
    cropCategory.includes(normalizedAlias) ||
    (subcategory !== '' && subcategory.includes(q)) ||
    (crop.family || '').toLowerCase().includes(q) ||
    (crop.description || '').toLowerCase().includes(q) ||
    (crop.origin || '').toLowerCase().includes(q) ||
    (crop.uses || '').toLowerCase().includes(q) ||
    (crop.importantVarieties || '').toLowerCase().includes(q) ||
    (crop.majorPests || '').toLowerCase().includes(q) ||
    (crop.majorDiseases || '').toLowerCase().includes(q)
  );
}

/**
 * Filters crops based on active Crop Category, Vegetable Subcategory, and optional search query.
 * Strictly filters by Crop Category (NOT botanical family).
 */
export function filterCropsByCategory(
  crops: Crop[],
  selectedCategory: string,
  selectedVegetableSubcategory: string,
  searchQuery: string = ''
): Crop[] {
  return crops.filter(crop => {
    const category = resolveCropCategory(crop);

    // 1. Match main Crop Category filter ('All' shows all categories)
    if (selectedCategory !== 'All' && category !== selectedCategory) {
      return false;
    }

    // 2. Match Vegetable Subcategory only when 'Vegetables' is active
    if (selectedCategory === 'Vegetables' && selectedVegetableSubcategory !== 'All') {
      const subcategory = resolveVegetableSubcategory(crop);
      if (subcategory !== selectedVegetableSubcategory) {
        return false;
      }
    }

    // 3. Match search query (works together with category filter)
    if (searchQuery.trim() && !matchesCropSearch(crop, searchQuery)) {
      return false;
    }

    return true;
  });
}
