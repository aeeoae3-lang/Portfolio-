import type { HorticultureCropProfile } from '../../types';

export const VEGETABLE_ROOT_BULB_LEAFY: HorticultureCropProfile[] = [
  // ROOT CROPS (4)
  {
    id: 'carrot',
    commonName: 'Carrot',
    localNames: 'Gajar (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Root crops',
    linkedCropId: 'crop-carrot',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Cool bright winter climate (15–22 °C for best color & sugars)',
    seasonSummary: 'Asiatic: Aug–Oct · European/Nantes: Oct–Nov (Mar–Jun hills)',
    maharashtraNotes:
      'Pune (Khed/Baramati), Nashik, Satara, and Nagpur cultivate both vibrant red Asiatic Pusa Rudhira / Kesar-type roots (early winter halwa/salad) and tender coreless Nantes orange roots.',
    sources: [
      'ICAR–IARI New Delhi — Pusa Rudhira, Pusa Asita & Pusa Kesar Carrot Bulletin',
      'ICAR–IIVR Varanasi Root Crops Production Guide'
    ],
    sections: {
      cropIntroduction:
        'Carrot is India’s top cool-season taproot vegetable, bifurcated into tropical Asiatic red/purple roots (high lycopene/anthocyanin, juicy winter halwa types) and temperate European orange roots (coreless sweet Nantes/Kuroda types).',
      botanicalName: 'Daucus carota L.',
      family: 'Apiaceae (Umbelliferae)',
      origin: 'Afghanistan / Central Asia (purple-yellow roots; orange types bred in Netherlands)',
      economicImportance:
        'High-demand winter cash crop spanning urban salad punnets, seasonal gajar-halwa spikes, juice blends, dehydrated flakes, and natural food coloring.',
      climateRequirements:
        'Optimal root color and sugar accumulation occur at 15–22 °C; warm >26 °C produces pale short woody roots while severe cold vernalizes Asiatic types into premature flowering ("bolting").',
      soilRequirements:
        'Deep (≥30 cm), loose, stone-free sandy loam or alluvial silt loam (pH 6.0–7.0). Heavy cloddy clays or fresh undecomposed manure cause ugly forked/split roots!',
      improvedVarietiesAndHybrids:
        'Asiatic Red/Purple/Black: Pusa Rudhira (deep red high lycopene), Pusa Kesar, Pusa Vrishti (heat-tolerant early), Pusa Asita (black anthocyanin), Hisar Gairic; European Orange: Nantes, Pusa Yamdagni, Kuroda / New Kuroda, Chantenay.',
      landPreparation:
        'Deep ploughing to 30 cm removing every stone/clod; mix ONLY fully rotted FYM (never fresh raw dung!) 3–4 weeks ahead and shape 15–20 cm raised beds or flat ridges.',
      propagationMethod:
        'Direct field seed sowing (carrots cannot be transplanted—taproot bends irreversibly!) blended 1:4 with fine dry sand for even distribution.',
      seedRateOrPlantingMaterial: '5–6 kg clean seed/ha (3–4 kg/ha with precision pneumatic seed drills).',
      sowingOrPlantingSeason:
        'Asiatic types: mid-August to early October; European orange types: mid-October to November (plains); March–June (temperate hills).',
      spacing: '30 × 8–10 cm (1.0–1.5 cm shallow sowing depth; thin seedlings strictly at 15–20 DAS).',
      manuresAndFertilizers:
        '20 t well-rotted FYM/ha applied well in advance + ~60–80 kg N, 40–50 kg P2O5, and 60–80 kg K2O/ha (half N + full P & K basal, balance N at 30 DAS earthing-up; verify via soil test).',
      irrigationManagement:
        'Fine pre-emergence moisture is critical during slow 10–14 day germination; thereafter irrigate lightly every 7–10 days (irregular wetting cracks roots cleanly).',
      interculturalOperations:
        'Mandatory thinning at 15–20 DAS leaving 8–10 cm between plants for straight cylindrical size; gentle earthing-up over root shoulders prevents green chlorophyll crown discoloration.',
      weedManagement:
        'Pre-emergence Pendimethalin per SAU guidance or 2 careful hand weedings before feathery foliage closes rows.',
      majorPestsAndDiseases:
        'Pests: Carrot rust fly (hills), root-knot nematode (Meloidogyne — severe root galls!), aphids, Lygus bug. Diseases: Alternaria leaf blight, powdery mildew, soft bacterial rot. Rotate outside Apiaceae (coriander/fennel/celery) plots every 3 years.',
      harvestingAndMaturity:
        'Give a light irrigation 2–3 days before pulling if soil is crusty, then harvest tenderly at 85–110 DAS when shoulders reach 2.5–4.0 cm diameter.',
      expectedYield:
        '25–35 tonnes/ha (Asiatic red cultivars); 20–28 tonnes/ha (Nantes/Kuroda orange cultivars).',
      postHarvestManagement:
        'Wash soil cleanly in gentle drum washers, clip green tops to 2–3 cm (prevents root moisture wicking), discard forked/cracked roots, and grade by length.',
      storage:
        'Topped mature carrots keep 4–6 months strictly at 0–1 °C and 95–98% RH (never store alongside ethylene-producing apples/tomatoes—ethylene triggers bitter isocoumarin flavor!).',
      usesAndNutritionalImportance:
        'Fresh sticks/salads, gajar ka halwa, spiced kanjika/kanji pickles, juices, and soups; richest vegetable source of beta-carotene (Vitamin A precursor), plus lycopene (red types), anthocyanins (black), and potassium.'
    }
  },
  {
    id: 'radish',
    commonName: 'Radish',
    localNames: 'Mooli (Hindi) / Mula (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Root crops',
    linkedCropId: 'crop-radish',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Cool to mild warm weather (12–25 °C; fastest 35–55 day crop)',
    seasonSummary: 'Year-round on mild plateaus · Peak: Aug–Jan plains',
    maharashtraNotes:
      'Pune, Nashik, Satara, and Nagpur grow Pusa Chetki (early warm-tolerant) and Pusa Himani / Japanese White year-round on narrow raised ridges for fresh leafy-topped morning mandi bundles.',
    sources: [
      'ICAR–IARI New Delhi & IIVR Varanasi — Tropical & European Radish Cultivation Manual',
      'MPKV Rahuri — Short-Duration Mula Intercrop Advisory'
    ],
    sections: {
      cropIntroduction:
        'Radish is India’s fastest-maturing edible taproot vegetable (30–55 days), ideal for sole sequential cash harvests and companion intercropping along slow-growing orchard or vegetable ridges.',
      botanicalName: 'Raphanus sativus L.',
      family: 'Brassicaceae',
      origin: 'Eastern Mediterranean and China/East Asia',
      economicImportance:
        'Provides instant 40-day liquidity to smallholders nationwide while breaking monoculture pest cycles as a fast brassica trap/intercrop.',
      climateRequirements:
        'Best mild crisp roots develop at 12–20 °C; heat-tolerant Asiatic selections like Pusa Chetki tolerate 25–32 °C monsoon conditions, though extreme heat makes flesh spongy and fiercely pungent.',
      soilRequirements:
        'Light, friable sandy loam (pH 6.0–7.0) free from hard stones and raw fresh manure (prevents forked roots).',
      improvedVarietiesAndHybrids:
        'Asiatic/Tropical: Pusa Chetki (summer/monsoon 40–45 days), Pusa Desi, Pusa Reshmi, Kashi Sweta, Kashi Hans, Arka Nishant (disease-resistant), Japanese White (snow-white crisp); European salad: Scarlet Globe, White Icicle, Rapid Red White Tipped (25–30 days).',
      landPreparation:
        'Fine 20–25 cm ploughing incorporating 15–20 t well-rotted FYM/ha; prepare 15–20 cm high loose ridges at 30–45 cm spacing.',
      propagationMethod: 'Direct seed sowing on ridge crests (~1.5 cm deep).',
      seedRateOrPlantingMaterial: '8–10 kg seed/ha (5–6 kg/ha for shorter round European types).',
      sowingOrPlantingSeason:
        'Asiatic long types: July–January across plains (year-round on mild Deccan); European round types: October–December plains / March–August hills.',
      spacing: '30–45 × 8–10 cm (thin ruthlessly at 10–12 DAS to single sturdy seedlings!).',
      manuresAndFertilizers:
        '15–20 t well-rotted FYM/ha + ~50–80 kg N, 40–50 kg P2O5, and 40–50 kg K2O/ha (half N + full P & K at sowing, balance N top-dressed cleanly at 20 DAS; adjust to soil test).',
      irrigationManagement:
        'Rapid growth demands uninterrupted light moisture every 4–6 days—moisture stress makes roots woody, forked, and overly sharp.',
      interculturalOperations:
        'Thin crowded seedlings cleanly at 10–12 DAS and lightly earth up exposed white root shoulders at 20–25 DAS.',
      weedManagement: '1–2 prompt shallow hand weedings at 15 and 25 DAS.',
      majorPestsAndDiseases:
        'Pests: Mustard sawfly (Athalia lugens proxima), aphids, flea beetle, painted bug. Diseases: White rust (Albugo candida), Alternaria blight, radish mosaic virus. Because harvest occurs within 35–50 days, rely on cultural rotation and short-persistence neem/KVK advisories.',
      harvestingAndMaturity:
        'Pull promptly at 30–55 DAS (variety dependent) when roots feel plump and tender—delaying by even 7–10 days causes hollow pithiness!',
      expectedYield:
        '20–30 tonnes/ha (Asiatic long crisp cultivars); 8–12 tonnes/ha (25–30 day European salad globes).',
      postHarvestManagement:
        'Wash gently in cool clean water keeping fresh green tops intact, tie cleanly into uniform bundles of 5–10 roots, and haul promptly.',
      storage:
        'Bunched with tops keeps 5–7 days at 0–2 °C; topped clean roots keep 3–4 weeks at 0–1 °C and 95% RH.',
      usesAndNutritionalImportance:
        'Fresh crunchy salads, mooli parathas, sambar, pickles, and edible vitamin-rich greens (mula bhaji); contains Vitamin C, potassium, folate, and digestive isothiocyanates.'
    }
  },
  {
    id: 'beetroot',
    commonName: 'Beetroot',
    localNames: 'Chukandar (Hindi) / Beet (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Root crops',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Cool winter weather (15–22 °C)',
    seasonSummary: 'Plains/Deccan: Sep–Nov · Hills: Mar–Jul · Harvest: 60–75 days',
    maharashtraNotes:
      'Pune, Nashik, Satara, and Kolhapur supply Detroit Dark Red and Crimson Globe beets directly to urban salad markets, juice bars, and natural betalain food-color extractors.',
    sources: [
      'ICAR–IARI New Delhi & IIHR Bengaluru — Beetroot Production Guide',
      'TNAU Agritech Portal — Cool-Season Beetroot Cultivation Advisory'
    ],
    sections: {
      cropIntroduction:
        'Beetroot (Garden Beet) is a ruby-crimson cool-season Amaranthaceae taproot vegetable celebrated for natural betalain pigments, earthy sweetness, and athletic nitrate-boost popularity.',
      botanicalName: 'Beta vulgaris L. subsp. vulgaris',
      family: 'Amaranthaceae (formerly Chenopodiaceae)',
      origin: 'Mediterranean Sea Coast (from wild Sea Beet, Beta maritima)',
      economicImportance:
        'Fast-growing 65-day specialty root vegetable enjoying soaring urban wellness demand across fresh salads, cold-pressed ABC juices, natural ruby colorants, and baby beets.',
      climateRequirements:
        'Cool dry winter climate (15–22 °C) maximizes dark ruby betalain pigment and sugar; high summer heat (>28 °C) creates unattractive pale zoning rings inside roots.',
      soilRequirements:
        'Deep, friable, well-drained loam (pH 6.0–7.5; tolerates mild alkalinity & salinity notably better than most vegetables—never plant in strongly acidic soil <5.5!).',
      improvedVarietiesAndHybrids:
        'Detroit Dark Red (uniform dark blood-red globe — standard), Crimson Globe, Crosby Egyptian (early flat-round), Early Wonder, Ruby Queen.',
      landPreparation:
        'Deep ploughing to 25–30 cm tilth + 20 t well-rotted compost/ha; prepare flat beds or low ridges.',
      propagationMethod:
        'Direct sowing of multi-germ "seed-balls" (each corky fruit capsule holds 2–4 embryos—so thinning is strictly mandatory!).',
      seedRateOrPlantingMaterial: '6–8 kg multi-germ seed clusters/ha (soak overnight 8–10 hours in water before sowing for brisk germination).',
      sowingOrPlantingSeason: 'September–November across Indian plains and Deccan plateaus; March–July in hills.',
      spacing: '30–45 × 10 cm (thin strictly to single plants per spot at 2–3 true-leaf stage!).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~70–80 kg N, 50–60 kg P2O5, and 60–80 kg K2O/ha + Borax (10–15 kg/ha ONLY on confirmed Boron-deficient soils—Boron deficiency triggers black corky "internal heart rot"!).',
      irrigationManagement:
        'Regular light irrigation every 6–8 days (~300 mm total season requirement) keeps globes smooth and free of woody rings.',
      interculturalOperations:
        'Mandatory seedling thinning at 15–20 DAS (since each sown cluster sprouts 2–4 seedlings!), shallow weeding, and keeping root shoulders lightly covered.',
      weedManagement: '2 careful shallow hand weedings in first 35 days.',
      majorPestsAndDiseases:
        'Pests: Beet webworm, leaf miner, aphids, Bihar hairy caterpillar. Diseases: Cercospora leaf spot (distinct purple-bordered tan circles), damping-off, Rhizoctonia root rot, internal Boron black-heart. Rotate out of spinach/Swiss chard plots cleanly.',
      harvestingAndMaturity:
        'Pull selectively at 60–75 DAS when tender crimson globes measure 5–7 cm diameter (oversized >9 cm roots turn fibrous).',
      expectedYield: '20–30 tonnes/ha marketable trimmed roots.',
      postHarvestManagement:
        'Twist/cut leafy tops leaving 3–4 cm stem stubs (never cut flush into crown or dark red juice bleeds out!), wash gently, cool immediately, and grade cleanly.',
      storage:
        'Topped beets store exceptionally well: 3–5 months strictly at 0–2 °C and 95–98% RH.',
      usesAndNutritionalImportance:
        'Fresh grated salads, detox juices, roasted roots, natural red food dye (betanin), and tender edible leafy tops; dense in dietary nitrates (cardiovascular blood-flow support), betalains, folate, manganese, and iron.'
    }
  },
  {
    id: 'turnip',
    commonName: 'Turnip',
    localNames: 'Shalgam (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Root crops',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Cool winter climate (12–20 °C optimum)',
    seasonSummary: 'Asiatic: Aug–Oct · European: Oct–Dec · Quick 45–60 days',
    maharashtraNotes:
      'Limited niche winter production around Pune, Nashik, and Mumbai green-grocer belts (mostly Purple Top White Globe & Pusa Sweti) serving North Indian winter cuisine & urban markets.',
    sources: [
      'ICAR–IARI New Delhi (Katrain & Regional Stations) — Turnip Cultivation Bulletin',
      'PAU Ludhiana — Winter Root Crops Package'
    ],
    sections: {
      cropIntroduction:
        'Turnip is a fast-growing cool-season Brassicaceae root vegetable grown for crisp mild-sweet white/purple-capped swollen hypocotyl-taproots and nutritious leafy tops.',
      botanicalName: 'Brassica rapa L. subsp. rapa',
      family: 'Brassicaceae',
      origin: 'Northern Europe / Central Asia',
      economicImportance:
        'Quick 50-day winter cash crop especially popular across Punjab, Haryana, Jammu & Kashmir (traditional pickled/curried gogji), Himachal Pradesh, and urban salad belts.',
      climateRequirements:
        'Prefers cool moist weather (12–20 °C); tolerant of light winter frost, whereas hot temperatures make flesh bitter, pithy, and woody.',
      soilRequirements:
        'Deep, friable sandy loam or silt loam (pH 5.8–6.8) free of fresh dung clumps and waterlogging.',
      improvedVarietiesAndHybrids:
        'Asiatic/Tropical: Pusa Sweti, Pusa Kanchan, Punjab Safed-4; Temperate/European (purple-crowned fine texture): Purple Top White Globe (PTWG), Pusa Chandrima, Golden Ball, Snowball.',
      landPreparation:
        'Plough and harrow to fine 20–25 cm tilth incorporating 15–20 t well-rotted FYM/ha; prepare flat beds or 45 cm ridges.',
      propagationMethod: 'Direct line sowing mixed with dry sand at ~1.5 cm depth.',
      seedRateOrPlantingMaterial: '3–4 kg clean seed/ha.',
      sowingOrPlantingSeason:
        'Asiatic cultivars: August–October; Temperate PTWG cultivars: October–December (plains) and March–August (hills).',
      spacing: '30–45 × 10–12 cm (thin early at 12–15 DAS).',
      manuresAndFertilizers:
        '15–20 t well-decomposed FYM/ha + ~60 kg N, 40 kg P2O5, and 40 kg K2O/ha (half N + full P & K basal, balance N at 25 DAS; supplement Borax only if brown heart occurs in Boron-poor soil).',
      irrigationManagement:
        'Light uniform irrigations every 6–8 days prevent root splitting and sharp bitterness.',
      interculturalOperations:
        'Thin crowded seedlings cleanly at 12–15 DAS and pull/keep loose soil gently up to neck line.',
      weedManagement: '1–2 shallow hand weedings at 15 and 30 DAS before broad rough leaves shade rows.',
      majorPestsAndDiseases:
        'Pests: Mustard aphid, sawfly, painted bug, flea beetle. Diseases: White rust, clubroot, Alternaria leaf spot, phyllody. Avoid planting successively after cabbage/radish/mustard.',
      harvestingAndMaturity:
        'Pull tender juicy roots promptly at 45–60 DAS when root diameter reaches 5–7 cm (before roots turn hollow/spongy).',
      expectedYield: '20–30 tonnes/ha fresh marketable roots.',
      postHarvestManagement:
        'Wash soil clean, retain fresh green tops if sold in same-day local bundles or clip tops to 2 cm for crate haul, and hydro-cool rapidly.',
      storage: 'Topped sound winter turnips store 2–4 months strictly at 0 °C and 95% RH.',
      usesAndNutritionalImportance:
        'Winter spiced sabzi, Kashmiri shalgam meat/paneer curries, pickled slices (shalgam gajar achaar), roasted root wedges, and steamed greens; rich in Vitamin C, potassium, calcium (especially tops), and dietary fiber.'
    }
  },
  // BULB CROPS (2)
  {
    id: 'onion',
    commonName: 'Onion',
    localNames: 'Pyaz (Hindi) / Kanda (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Bulb crops',
    linkedCropId: 'crop-onion',
    imageKey: 'cucurbits_roots',
    directImageUrl: '/assets/spices/onion_mature.jpg',
    climateSummary: 'Cool mild vegetative phase (13–21 °C) + dry warm bulbing (20–30 °C)',
    seasonSummary: 'Kharif (Jun–Aug), Late Kharif/Rangda (Aug–Oct) & Rabi (Nov–Jan)',
    maharashtraNotes:
      'Nashik (Lasalgaon — Asia’s largest onion mandi, Pimpalgaon, Yeola), Pune, Ahmednagar, and Solapur drive ~35–40% of India’s onions using ICAR–DOGR (Rajgurunagar, Pune) Bhima Super, Bhima Shakti, Bhima Kiran, and N-2-4-1 / Phule Samarth storage cultivars.',
    sources: [
      'ICAR–Directorate of Onion and Garlic Research (DOGR), Rajgurunagar (Pune) — 3-Season Onion Manual',
      'MPKV Rahuri — N-2-4-1, N-53 & Phule Samarth Onion Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Onion is India’s indispensable Allium bulb crop cultivated across three distinct photoperiodic seasons—Kharif, Late Kharif (Rangda), and long-storing Rabi—governing national culinary pricing and exports.',
      botanicalName: 'Allium cepa L.',
      family: 'Amaryllidaceae (formerly Alliaceae)',
      origin: 'Central Asia (Iran, Afghanistan, Tajikistan belt)',
      economicImportance:
        'Most politically and economically sensitive horticultural crop in India, supplying massive fresh red/white/yellow mandis, dehydrated onion flakes/powder hubs (Mahuva), and global maritime exports.',
      climateRequirements:
        'Requires mild cool weather (13–21 °C) for lush leaf growth and warm sunny long-day conditions (20–30 °C) for tight bulb swelling and curing; short-day cultivars bulb cleanly under 11–13 h Indian daylengths.',
      soilRequirements:
        'Deep, friable sandy loam to rich medium silt/alluvial loams (pH 6.0–7.5) with strict drainage—heavy stagnant clay produces deformed small bulbs and storage rot.',
      improvedVarietiesAndHybrids:
        'Kharif Red: Bhima Super, Bhima Raj, Bhima Dark Red, Baswant-780, N-53, Agrifound Dark Red; Late Kharif & Rabi Red (Long storage): Bhima Shakti, Bhima Kiran, Bhima Light Red, N-2-4-1, Agrifound Light Red, Phule Samarth; White (Dehydration): Bhima Shubhra, Bhima Shweta, Phule Safed.',
      landPreparation:
        'Deep ploughing to fine friable tilth + 20–25 t well-rotted FYM/ha + Trichoderma, forming narrow flat beds (3 × 2 m flood) or 1.2 m broad-bed furrow (BBF) raised beds with inline drip/micro-sprinklers.',
      propagationMethod:
        'Seedlings raised on solarized narrow raised nursery beds for 6–8 weeks (transplant at ~15 cm height, never deep-bury neck—keep planting depth ≤2.5 cm!).',
      seedRateOrPlantingMaterial:
        '8–10 kg fresh viable seed/ha (onion seed loses viability within 12–18 months—always germination-test old lots!).',
      sowingOrPlantingSeason:
        'Kharif: May–June nursery -> Jul–Aug transplant; Rangda (Late Kharif): Aug–Sep nursery -> Oct transplant; Main Rabi (storage): Oct–Nov nursery -> Dec–Jan transplant.',
      spacing: '15 × 10 cm (raised BBF drip beds double quality vs flood basins).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + DOGR general range ~100–110 kg N, 40–50 kg P2O5, 50–60 kg K2O, plus 30–50 kg elemental Sulfur/ha (S is essential for pungent pyruvic flavor & skin integrity; stop N after 60 DAT so necks cure thin!).',
      irrigationManagement:
        'Shallow fibrous roots (top 15 cm) need light frequent drip/micro-sprinkler moisture; CRITICAL: Stop irrigation 12–15 days before harvest once ~50% tops fall over ("neckfall").',
      interculturalOperations:
        'Shallow hand weeding without bruising shallow bulbs; never bend standing green tops artificially before physiological maturity (causes thick hollow rot-prone necks!).',
      weedManagement:
        'Pre-transplant Oxyfluorfen or Pendimethalin per DOGR rates + 1–2 gentle hand weedings at 25 and 45 DAT.',
      majorPestsAndDiseases:
        'Pests: Onion thrips (Thrips tabaci — #1 pest & vector of Iris Yellow Spot Virus), onion maggot, Spodoptera. Diseases: Purple blotch (Alternaria porri), Stemphylium blight, Anthracnose/Twister disease (Colletotrichum gloeosporioides — severe in Kharif!), Basal/Storage rot (Fusarium). Rotate cleanly and use DOGR sticker-mixed IPM.',
      harvestingAndMaturity:
        'Kharif crops pull cleanly at leaf yellowing/full bulb size; Rabi storage onions harvest when 50–75% of green pseudostems soften and topple naturally ("neckfall", 100–130 DAT).',
      expectedYield:
        '20–25 tonnes/ha (Kharif); 30–40 tonnes/ha in well-managed Rabi drip BBF fields.',
      postHarvestManagement:
        'CRITICAL CURING: Shade/field-cure bulbs in covered windrows for 3–5 days (foliage shielding next row’s bulbs from sunscald), trim dried tops leaving 2.5–3.0 cm intact neck above bulb, then shadow-cure 10–14 days in airy chawls before grading.',
      storage:
        'Kharif onions hold only 3–4 weeks (sell fresh!). Properly cured Rabi N-2-4-1 / Bhima Kiran store 4–6 months in ventilated bamboo/wire-mesh onion chawls (25–30 °C, 65–70% RH) OR 6–8 months in cold chambers strictly at 0–2 °C and 65–70% RH.',
      usesAndNutritionalImportance:
        'Universal savory culinary base, raw salads, dehydrated flakes/powder for export, and fried birista; rich in quercetin flavonoids, prebiotic fructans, organosulfur thiosulfinates, and Vitamin B6.'
    }
  },
  {
    id: 'garlic',
    commonName: 'Garlic',
    localNames: 'Lahsun (Hindi) / Lasun (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Bulb crops',
    linkedCropId: 'crop-spice-garlic',
    imageKey: 'cucurbits_roots',
    directImageUrl: '/assets/spices/garlic_mature.jpg',
    climateSummary: 'Cool winter growth (12–18 °C) + dry warm ripening (25–30 °C)',
    seasonSummary: 'Rabi Plains/Deccan: Oct–Nov planting · Harvest: Feb–Apr (130–150 days)',
    maharashtraNotes:
      'Pune, Nashik, Satara, and Ahmednagar cultivate Phule Baswant, Godavari (MPKV), and Bhima Omkar / Bhima Purple (DOGR Rajgurunagar) short-day cloves under raised-bed drip irrigation.',
    sources: [
      'ICAR–DOGR Rajgurunagar (Pune) — Bhima Omkar & Bhima Purple Garlic Cultivation Guide',
      'MPKV Rahuri & NHRDF Nashik — Godavari & Yamuna Safed Garlic Manual'
    ],
    sections: {
      cropIntroduction:
        'Garlic is India’s second major Allium bulb crop, propagated vegetatively via dormant cloves and prized globally for aromatic allicin pungency, culinary depth, and high long-term storability.',
      botanicalName: 'Allium sativum L.',
      family: 'Amaryllidaceae',
      origin: 'Central Asia (Tian Shan / Kazakhstan mountains)',
      economicImportance:
        'High-value winter spice crop anchoring Madhya Pradesh (Mandsaur/Neemuch), Rajasthan, Gujarat, Uttar Pradesh, and Maharashtra mandis alongside dehydrated powder & paste export.',
      climateRequirements:
        'Requires cool dry weather (12–18 °C) during leafy vegetative phase and mild longer warmer spring days (25–30 °C) for crisp clove differentiation and curing; excessive heat/rain induces "sprouting/rubberization" defects.',
      soilRequirements:
        'Rich, well-drained sandy loam to medium alluvial/black loam (pH 6.0–7.5) loose enough for clean clove expansion without mechanical distortion.',
      improvedVarietiesAndHybrids:
        'ICAR-DOGR: Bhima Omkar, Bhima Purple; NHRDF: Agrifound White (G-41), Yamuna Safed (G-1), Yamuna Safed-2 (G-50), Yamuna Safed-3 (G-282 bold cloves), Agrifound Parvati (hills); Maharashtra/MPKV: Godavari, Shweta, Phule Baswant.',
      landPreparation:
        'Deep plough + cross-harrow incorporating 20–25 t well-decomposed FYM/ha + neem cake, and lay 1.2 m BBF raised beds with drip/sprinklers.',
      propagationMethod:
        'Vegetative propagation strictly via healthy, plump outer cloves (≥1.5 g; discard skinny center cloves & diseased soft cloves) planted upright pointed-tip UP at 3–4 cm depth.',
      seedRateOrPlantingMaterial: '500–600 kg healthy separated planting cloves per hectare (up to 700 kg for extra-bold G-282/Parvati).',
      sowingOrPlantingSeason:
        'October–November across plains and Deccan Maharashtra (early Oct yields largest bulbs!); September–October or March–April in northern hills.',
      spacing: '15 × 10 cm (or 15 × 7.5 cm on flat/BBF beds).',
      manuresAndFertilizers:
        '20–25 t FYM/ha basal + general range ~100 kg N, 50 kg P2O5, 50 kg K2O, plus 30–40 kg Sulfur/ha (sulfur directly drives pungent allicin oils; stop N by 60–70 DAP to curb "rubberization" and improve curing).',
      irrigationManagement:
        'Light uniform moisture every 8–10 days (weekly in hot Feb–Mar bulbing); halt irrigation completely 12–15 days prior to lifting.',
      interculturalOperations:
        'Shallow gentle weeding without cutting shallow lateral roots; in rare bolting hardneck hills lines, nip flower scapes early so energy enters cloves.',
      weedManagement:
        'Pre-emergence Pendimethalin per DOGR/NHRDF recommendation + 2 careful shallow hand weedings at 30 and 60 DAP.',
      majorPestsAndDiseases:
        'Pests: Onion thrips (Thrips tabaci — #1 threat), eriophyid garlic mite (causes twisted stunted leaves & storage shrivel), stem & bulb nematode. Diseases: Purple blotch, Stemphylium blight, Fusarium basal rot, white rot (Sclerotium cepivorum). Treat seed cloves carefully per DOGR advisory before dibbling.',
      harvestingAndMaturity:
        'Lift bulbs gently with khurpi/fork at 130–150 DAP when 50–70% tops turn yellow-brown and soften cleanly at neck.',
      expectedYield:
        '8–12 tonnes/ha (standard short-day Bhima Omkar/G-1); 14–18 tonnes/ha in bold G-282/Parvati irrigated plots.',
      postHarvestManagement:
        'Shade-cure whole plants tied in small bundles for 7–10 days in airy racks, trim roots to 1 cm and dry tops either 2–3 cm above neck (loose bulbs) or keep braided.',
      storage:
        'Well-cured dry garlic stores 5–7 months in cool airy ventilated stores (ambient 20–25 °C at <65% RH) or up to 8–10 months in cold rooms strictly at 0 °C and 60–65% RH.',
      usesAndNutritionalImportance:
        'Universal savory seasoning, roasted & pickled cloves, dehydrated powder/granules, and cardio-protective allicin supplements; rich in organosulfur allicin/ajoene, manganese, Vitamin B6, and selenium.'
    }
  },
  // LEAFY VEGETABLES (4)
  {
    id: 'spinach',
    commonName: 'Spinach (Indian Spinach Beet / Palak)',
    localNames: 'Palak (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leafy vegetables',
    linkedCropId: 'crop-spinach',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool to mild warm climate (15–25 °C; year-round Deshi Palak)',
    seasonSummary: 'Main plains: Sep–Nov (cuts every 15–20 days) · Mild Plateau: Year-round',
    maharashtraNotes:
      'Pune, Nashik, Thane, and Nagpur peri-urban growers harvest rapid multi-cut All Green / Pusa Bharati / Jobner Green palak (5–6 cuttings per crop) for morning vegetable bundles.',
    sources: [
      'ICAR–IARI New Delhi — Pusa All Green, Pusa Jyoti & Pusa Bharati Palak Manual',
      'ICAR–IIVR Varanasi Leafy Greens Cultivation Guide'
    ],
    sections: {
      cropIntroduction:
        'Indian Spinach Beet / Palak (Beta vulgaris var. bengalensis) dominates Indian markets with succulent multi-cut winter-to-spring greens—complementary to true European cold-weather Spinach (Spinacia oleracea) grown in winter plains and hills.',
      botanicalName: 'Beta vulgaris L. var. bengalensis (Indian Palak) & Spinacia oleracea L. (True Spinach)',
      family: 'Amaranthaceae (Chenopodiaceae)',
      origin: 'Indo-Chinese region (Indian Palak) / Persia & Southwest Asia (True Spinach)',
      economicImportance:
        'Low-cost, rapid 30-day first-cut peri-urban cash green yielding 4–7 harvests over 3 months.',
      climateRequirements:
        'Indian Palak thrives across 15–30 °C (remarkably heat-tolerant compared to Spinacia oleracea which bolts fast above 22–24 °C or long days).',
      soilRequirements:
        'Well-drained fertile sandy loam to medium loam (pH 6.0–7.5; Indian palak even tolerates mild soil salinity better than most greens).',
      improvedVarietiesAndHybrids:
        'Indian Palak: All Green, Pusa Jyoti (giant thick leaves), Pusa Harit, Pusa Bharati, Jobner Green, Arka Anupama (IIHR), Punjab Green; European Spinacia: Virginia Savoy (prickly frost-hardy), Early Smooth Leaf.',
      landPreparation:
        'Fine shallow tilth incorporating 20 t well-rotted FYM/ha + vermicompost; lay flat irrigation beds (2 × 1.5 m) free of clods.',
      propagationMethod:
        'Direct line sowing at 1.5–2.0 cm depth (soak seed 8–10 hours before sowing for brisk uniform sprouting).',
      seedRateOrPlantingMaterial: '20–25 kg/ha (Indian Palak winter); up to 30 kg/ha (summer close sowing).',
      sowingOrPlantingSeason:
        'Main peak: September–November; mild Deccan plateaus sow year-round (February summer crops yield fewer cuts before bolting).',
      spacing: '20–25 × 5–8 cm (shallow rows allow clean cutting and weeding vs broadcasting).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~60–80 kg N, 30–40 kg P2O5, and 30–40 kg K2O/ha (half N + full P & K basal, plus ~15–20 kg N top-dressing + light watering right after each leaf cutting to drive rapid lush regrowth!).',
      irrigationManagement:
        'Light uniform moisture every 5–7 days in summer and 8–10 days in winter keeps leaves tender and delays premature flowering stalks.',
      interculturalOperations:
        'Clean cut with sharp sickle 5 cm above crown (leaving growing heart bud intact!) every 15–20 days; nip early bolting stems.',
      weedManagement: '1–2 prompt hand weedings between rows at 15 DAS; avoid herbicides on short-cycle greens.',
      majorPestsAndDiseases:
        'Pests: Spinach aphids (Myzus persicae), leaf-eating caterpillars, leaf miner. Diseases: Cercospora leaf spot, downy mildew, damping-off. Because leaves are eaten whole within days, strictly avoid persistent chemical insecticides—rely on neem oil/clean water spray and safe waiting periods!',
      harvestingAndMaturity:
        'First tender cut starts 28–35 DAS (~18–20 cm tall crisp leaves); subsequent cuts follow every 15–20 days across 4–6 harvests.',
      expectedYield: '15–25 tonnes/ha cumulative across 5–6 multi-cut harvests (Pusa Jyoti/Bharati).',
      postHarvestManagement:
        'Wash gently in cool sanitized water to remove grit, drain well without crushing tender leaves, tie crisp 250–500 g bunches, and market at dawn.',
      storage:
        'Highly perishable: holds 7–10 days strictly at 0–2 °C and 95–98% RH (wilts quickly within 24 hours at warm market stalls).',
      usesAndNutritionalImportance:
        'Palak paneer, dal palak, purees, soups, and green smoothies; packed with Vitamin K, Vitamin A carotenoids, folate, magnesium, potassium, non-heme iron, and lutein.'
    }
  },
  {
    id: 'fenugreek',
    commonName: 'Fenugreek (Methi)',
    localNames: 'Methi (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leafy vegetables',
    linkedCropId: 'crop-spice-fenugreek',
    imageKey: 'vegetables_harvest',
    directImageUrl: '/assets/spices/fenugreek_mature.jpg',
    climateSummary: 'Cool winter & mild dry plateau climate (15–28 °C)',
    seasonSummary: 'Main plains: Sep–Nov · Maharashtra peri-urban: Year-round (25–35 days)',
    maharashtraNotes:
      'Pune, Nashik, Kolhapur, and Thane/Mumbai belts grow rapid whole-pulling "Methi" greens (25–30 day cycle) alongside Kasuri Methi & seed crops using Pusa Early Bunching and RMT selections.',
    sources: [
      'ICAR–IARI New Delhi — Pusa Early Bunching & Pusa Kasuri Fenugreek Manual',
      'ICAR–NRC on Seed Spices (NRCSS), Ajmer — Fenugreek Cultivation Guide'
    ],
    sections: {
      cropIntroduction:
        'Fenugreek (Methi) is a fast-growing annual Fabaceae herb grown both as an aromatic winter-to-year-round leafy green vegetable (whole-pulled or multi-cut Kasuri) and a high-value seed spice.',
      botanicalName: 'Trigonella foenum-graecum L. (Common Methi) & T. corniculata (Kasuri Methi)',
      family: 'Fabaceae (Leguminosae)',
      origin: 'Eastern Mediterranean and Western Asia',
      economicImportance:
        'Ultra-fast 25-day peri-urban cash green yielding 6–8 rapid sequential crops per year on small irrigated beds, plus Rajasthan/Gujarat dried seed & Kasuri methi exports.',
      climateRequirements:
        'Cool frost-free to mild warm climate (15–28 °C); common Methi tolerates mild plateau summers under frequent light irrigation better than Kasuri Methi.',
      soilRequirements:
        'Well-drained loamy to clay-loam soils (pH 6.0–7.5); avoid heavy wet salinity or soggy waterlogging.',
      improvedVarietiesAndHybrids:
        'Leafy/Dual: Pusa Early Bunching (PEB — upright rapid pulling), Pusa Kasuri (slow-maturing aromatic multi-cut rosette), Lam Selection-1, CO-1/CO-2, Hisar Sonali, RMT-1 / RMT-305 (seed).',
      landPreparation:
        'Fine shallow tilth with 15–20 t well-rotted FYM/ha laid out into flat micro-beds (2 × 1.5 m) for uniform hand watering or micro-sprinklers.',
      propagationMethod:
        'Direct line sowing (15 cm rows) or uniform broadcast sowing lightly raked 1–1.5 cm into moist topsoil; inoculate with Rhizobium meliloti if grown to seed.',
      seedRateOrPlantingMaterial: '30–35 kg/ha for dense leafy greens (20–25 kg/ha for seed crops).',
      sowingOrPlantingSeason:
        'Main Rabi plains: September–November; Mild Deccan Maharashtra: almost year-round for 25–30 day tender leafy harvests under afternoon shade/sprinklers.',
      spacing: '15–20 cm shallow lines (continuous thin stand inside rows for tender stems).',
      manuresAndFertilizers:
        '15–20 t FYM/ha basal + modest starter ~30–40 kg N, 30–40 kg P2O5, and 20–30 kg K2O/ha (being a nitrogen-fixing legume, minimal N suffices; apply ~15 kg N top-dress after 1st cut ONLY in multi-cut Kasuri Methi).',
      irrigationManagement:
        'Light mist/bed irrigation every 4–6 days keeps leaves crisp and sweet; dry moisture stress turns stems tough and fibrous.',
      interculturalOperations:
        'Keep beds scrupulously weed-free manually at day 10–12 (weeds like Bathua/Chaulai reduce leafy bunch purity directly!).',
      weedManagement: 'Prompt hand pulling of young weeds at 10–14 DAS; zero herbicides on 25-day salad/bhaji greens.',
      majorPestsAndDiseases:
        'Pests: Aphids (Aphis craccivora), leaf miner. Diseases: Powdery mildew (Erysiphe polygoni), downy mildew (Peronospora trigonellae), Rhizoctonia root rot/damping-off. Avoid overhead watering late evening and maintain strict soil drainage.',
      harvestingAndMaturity:
        'For Maharashtra-style whole-pulling Methi: pull gently by roots at 25–32 DAS (12–15 cm tender height before flowering!). For multi-cut Kasuri Methi: clip 4 cm above ground at 30 DAS and take 3–5 cuts.',
      expectedYield:
        '7–10 tonnes/ha (single whole-pulling 28-day crop); 12–16 tonnes/ha cumulative (multi-cut Kasuri Methi); 1.5–2.0 t/ha dried seeds.',
      postHarvestManagement:
        'Mist lightly with clean cool water, tie uniform market bunches cleanly removing muddy roots if retail-packed, and ship in open airy baskets to prevent yellow heating.',
      storage:
        'Fresh greens hold 5–7 days at 0–2 °C and 95% RH; sun/shade-dried Kasuri methi leaves hold 12 months airtight.',
      usesAndNutritionalImportance:
        'Methi thepla, aloo-methi sabzi, dal, paratha, dried Kasuri aroma, and galactagogue/glycemic-control seeds; rich in iron, Vitamin K, folate, calcium, and soluble galactomannan fiber.'
    }
  },
  {
    id: 'amaranthus',
    commonName: 'Amaranthus (Chaulai / Lal Math)',
    localNames: 'Chaulai / Lal Saag (Hindi) / Rajgira / Lal Math (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leafy vegetables',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm tropical summer & monsoon greens (22–36 °C)',
    seasonSummary: 'Spring-Summer (Feb–May) & Kharif (Jun–Sep) · Harvest: 25–45 days',
    maharashtraNotes:
      'Konkan, Pune, Satara, and Mumbai/Thane peri-urban growers prize vibrant crimson Lal Math (Amaranthus tricolor) and Green Chaulai (Pusa Kiran / Arka Arunima / Konkan Durangi) as India’s best summer leafy vegetable when spinach bolts.',
    sources: [
      'ICAR–IARI New Delhi & IIHR Bengaluru — Vegetable Amaranth (Pusa Kirti / Arka Suguna) Guide',
      'KAU Thrissur & Dr. BSKKV Dapoli — Konkan Durangi / Lal Math Leafy Package'
    ],
    sections: {
      cropIntroduction:
        'Vegetable Amaranthus (Chaulai / Lal Math / Thotakura) is India’s fastest warm-season leafy green, thriving cleanly through intense summer & monsoon heat when cool-season spinach fails.',
      botanicalName: 'Amaranthus tricolor L. (Red/Green Lal Math) & A. dubius / A. viridis',
      family: 'Amaranthaceae',
      origin: 'Tropical Asia and South/Central America (wide ancient diversity in India)',
      economicImportance:
        'Provides high-iron summer nutrition and continuous 15-day multi-cut cash flow across Maharashtra, Kerala, Tamil Nadu, Andhra Pradesh, and West Bengal.',
      climateRequirements:
        'Loves warm sunny tropical weather (22–36 °C); cold <15 °C checks sprouting and slows regrowth.',
      soilRequirements:
        'Well-drained fertile sandy loam to rich alluvial loam (pH 5.5–7.5) rich in compost; tolerates mild acidity better than beet-spinach.',
      improvedVarietiesAndHybrids:
        'Green: Pusa Kirti, Pusa Kiran, CO-1/2/3, Arka Suguna (IIHR), Arka Samraksha; Red/Crimson Lal Math: Arka Arunima, Pusa Lal Chaulai, Kannara Local, Konkan Durangi (BSKKV bicolored).',
      landPreparation:
        'Fine shallow tilth incorporating 20 t well-rotted FYM/ha; shape clean flat beds (2 × 1.5 m) free of large clods.',
      propagationMethod:
        'Direct line sowing (20–30 cm rows) mixing tiny shiny black seeds 1:10 with fine dry sand for even distribution (1 cm shallow rake coverage).',
      seedRateOrPlantingMaterial: '2.0–2.5 kg clean seed/ha (direct sown); 1.0 kg/ha if transplanted.',
      sowingOrPlantingSeason:
        'Spring-Summer: February–May; Kharif: June–September; frost-free coastal & South India grow virtually year-round.',
      spacing: '20–30 × 5–10 cm (thin at 12–15 DAS for vigorous multi-cut branching stems).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~60–75 kg N, 40 kg P2O5, and 40 kg K2O/ha (half N + full P & K basal, plus 15–20 kg N split after every 2nd cutting to fuel rapid lush shoots).',
      irrigationManagement:
        'Frequent light irrigation every 3–5 days in dry summer keeps stems brittle-tender and prevents premature flowering spikes.',
      interculturalOperations:
        'Pinch main flower spikes if bolting starts; cut stems cleanly 6–8 cm above soil level so axillary basal buds regrow rapidly across 5–7 cuttings.',
      weedManagement: '1–2 shallow hand weedings in initial 20 days prior to canopy closure.',
      majorPestsAndDiseases:
        'Pests: Leaf webber (Hymenia recurvalis — curls leaves with silk webs), stem weevil (Hypolixus truncatulus), aphids. Diseases: White rust (Albugo bliti — white chalky pustules under leaves), damping-off. Harvest cuts frequently and remove white-rust infected leaves early.',
      harvestingAndMaturity:
        'First whole-pull or cut harvest at 25–30 DAS (20–25 cm tender height); repeat cuts every 10–15 days up to day 75.',
      expectedYield:
        '15–25 tonnes/ha cumulative across 4–6 multi-cut harvests (Arka Suguna/CO-2/Pusa Lal Chaulai).',
      postHarvestManagement:
        'Dip cut roots briefly in cool clean water if pulled whole, wash grit carefully, shade-drain, and bundle crisply in banana-leaf/damp cloth lined baskets for dawn sale.',
      storage:
        'Extremely tender: holds 4–6 days strictly at 0–2 °C and 95% RH (wilts quickly in afternoon heat).',
      usesAndNutritionalImportance:
        'Lal Math bhaji stir-fry, Kerala thoran, Dal Chaulai, and bright crimson natural food tint; exceptional plant calcium, iron, Vitamin A carotenoids, Vitamin C, and lysine-rich leaf protein.'
    }
  },
  {
    id: 'coriander',
    commonName: 'Coriander (Leafy Greens / Kothimbir)',
    localNames: 'Hara Dhania (Hindi) / Kothimbir (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leafy vegetables',
    linkedCropId: 'crop-spice-coriander',
    imageKey: 'vegetables_harvest',
    directImageUrl: '/assets/spices/coriander_mature.jpg',
    climateSummary: 'Cool to mild dry weather (15–26 °C; summer requires 35–50% shade-net)',
    seasonSummary: 'Main Rabi: Sep–Nov · Maharashtra Shade-Net Kothimbir: Year-round',
    maharashtraNotes:
      'Pune (Saswad/Baramati/Junnar), Nashik, Satara, and Nagpur earn exceptional summer margins growing leafy Kothimbir under 50% green shade-nets (DWD-3 / Phule Dhania / Sadhana / Arka Isha) on drip/micro-sprinklers.',
    sources: [
      'ICAR–IIHR Bengaluru (Arka Isha Multi-cut Leafy) & ICAR–NRCSS Ajmer Coriander Manual',
      'MPKV Rahuri — Summer Shade-Net Kothimbir Cultivation Advisory'
    ],
    sections: {
      cropIntroduction:
        'Coriander Leafy Herb (Hara Dhania / Kothimbir) is India’s highest-frequency culinary garnish crop, distinct in crop management from longer-duration dried grain dhania because it targets lush fragrant foliage in 30–45 days.',
      botanicalName: 'Coriandrum sativum L.',
      family: 'Apiaceae (Umbelliferae)',
      origin: 'Mediterranean Region and Near East',
      economicImportance:
        'Every Indian household and restaurant demands daily fresh sprigs—making off-season April–June summer shade-net Kothimbir one of Maharashtra’s highest-ROI short-cycle peri-urban enterprises.',
      climateRequirements:
        'Cool frost-free mild sunshine (15–26 °C) produces peak lush aromatic leaves without bolting; summer >32 °C triggers instant premature bolting unless cooled under 50% green shade-net + micro-foggers.',
      soilRequirements:
        'Well-drained fertile loamy or medium black soil (pH 6.0–7.5) enriched with crumbly organic compost.',
      improvedVarietiesAndHybrids:
        'Leafy/Dual Winners: Arka Isha (IIHR high-aroma multi-cut slow-bolting!), Pusa Harit, Pant Haritima, Hisar Anand, Sadhana (CS-4), RCr-41, ACr-1 (Powdery mildew/stem gall tolerant — NRCSS).',
      landPreparation:
        'Fine seedbed free of clods incorporating 15–20 t well-rotted FYM/ha; shape narrow micro-sprinkler beds (1.2 m wide).',
      propagationMethod:
        'CRITICAL: Gently rub/split round double-seeded schizocarp fruits into TWO halves (mericarps) with a wooden plank or shoe before sowing (never crush embryos!) and soak 8–12 hours to ensure brisk germination in 8–10 days.',
      seedRateOrPlantingMaterial: '20–30 kg split seed halves/ha for dense lush leafy harvests (12–15 kg/ha for seed crops).',
      sowingOrPlantingSeason:
        'Open field: September–December (plains) and March–June (hills); Deccan Maharashtra grows year-round using 50% shade-net tunnels during Mar–June.',
      spacing: '20 × 5 cm shallow lines (1.5 cm depth; avoid burying >2.5 cm deep!).',
      manuresAndFertilizers:
        '15–20 t FYM/ha basal + ~40–60 kg N, 30–40 kg P2O5, and 20–30 kg K2O/ha (half N + full P & K basal, remaining N top-dressed at 20 DAS or after 1st cut in multi-cut Arka Isha; verify via soil test).',
      irrigationManagement:
        'Consistent light moisture (micro-sprinklers) during germination and active leaf expansion prevents premature bolting and stem toughness.',
      interculturalOperations:
        'Thin slightly if overcrowded for taller thick leafy bunches; erect 50% green shade-net hoops in March–June heatwaves to cut leaf temperature by 5–7 °C.',
      weedManagement: 'Prompt careful hand weeding at 15 DAS (clean beds yield crisp weed-free bundles!).',
      majorPestsAndDiseases:
        'Pests: Aphids, whitefly, cutworm, spider mites (summer). Diseases: Damping-off (Pythium/Rhizoctonia in hot wet soil), powdery mildew, stem gall (Protomyces macrosporus). Treat seed with Trichoderma viride and enforce strict drainage.',
      harvestingAndMaturity:
        'Pull whole crisp plants gently (25 cm tall) at 30–40 DAS before central flower umbel stalks emerge—OR cut 4 cm above ground in slow-bolting Arka Isha for 2–3 lush harvests.',
      expectedYield:
        '8–12 tonnes/ha (single whole-pulling crop); 14–18 tonnes/ha in multi-cut Arka Isha shade-net plots.',
      postHarvestManagement:
        'Shake soil gently, wash in chilled clean water ONLY if soil-splashed (otherwise mist dry-cool), drain cleanly without bruising aromatic oil glands, and tie crisp bunches lined in ventilated baskets.',
      storage:
        'Ultra-delicate herb: holds 7–12 days strictly at 0–1 °C and 95–98% RH in perforated liners (yellows within 24 hours at ambient summer temps).',
      usesAndNutritionalImportance:
        'Fresh green chutneys, kothimbir vadi, universal dal/curry garnish, soups, and detox beverages; abundant in Vitamin K, Vitamin A carotenoids, Vitamin C, potassium, and linalool essential oils.'
    }
  }
];
