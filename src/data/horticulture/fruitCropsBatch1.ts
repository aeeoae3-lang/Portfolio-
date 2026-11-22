import type { HorticultureCropProfile } from '../../types';

export const FRUIT_CROPS_BATCH_1: HorticultureCropProfile[] = [
  {
    id: 'mango',
    commonName: 'Mango',
    localNames: 'Aam (Hindi) / Amba (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-mango',
    imageKey: 'fruits_orchard',
    climateSummary: 'Tropical & frost-free subtropical (24–38 °C)',
    seasonSummary: 'Planting: Jul–Aug · Harvest: Mar–Jul',
    maharashtraNotes:
      'Konkan (Ratnagiri, Sindhudurg, Raigad, Palghar) is globally renowned for GI-tagged Alphonso (Hapus) under Dr. BSKKV Dapoli advisories; Marathwada & Western Maharashtra commercialize Kesar and Paiyri with paclobutrazol canopy regulation only under SAU label supervision.',
    sources: [
      'ICAR–Central Institute for Subtropical Horticulture (CISH), Lucknow — Mango Cultivation Bulletin',
      'Dr. Balasaheb Sawant Konkan Krishi Vidyapeeth (BSKKV), Dapoli — Alphonso & Ratna/Sindhu Package of Practices',
      'MPKV Rahuri & National Horticulture Board (NHB) Production Manual'
    ],
    sections: {
      cropIntroduction:
        'Mango is India’s flagship perennial tropical evergreen fruit tree ("King of Fruits"), occupying over one-third of India’s total fruit area and anchoring domestic fresh consumption, pulp processing, and export horticulture.',
      botanicalName: 'Mangifera indica L.',
      family: 'Anacardiaceae',
      origin: 'Indo-Myanmar region (Northeastern India and Myanmar)',
      economicImportance:
        'Major foreign-exchange earner among Indian fruits via fresh Alphonso and Kesar exports plus canned/aseptic mango pulp, nectar, pickles, and dried amchur value chains supporting millions of orchardists.',
      climateRequirements:
        'Thrives at 24–30 °C during active growth and up to 38–40 °C during ripening. Frost below 2 °C kills young grafts; dry cool winter (10–15 °C) before panicle emergence induces flowering, whereas rain or fog at bloom lowers fruit set.',
      soilRequirements:
        'Deep, well-drained alluvial, red loamy, or Konkan lateritic soils (minimum 1.5–2.0 m effective depth, pH 5.5–7.5). Avoid waterlogged heavy clays, high-lime calcareous pans, and saline/alkaline profiles (EC > 1.5 dS/m).',
      improvedVarietiesAndHybrids:
        'Commercial & Maharashtra picks: Alphonso (Hapus), Kesar, Pairi, Ratna, Sindhu (seedless hybrid), Suvarna (Konkan); North/South India: Dasheri, Langra, Chausa, Banganapalli, Totapuri; ICAR-IARI/IIHR hybrids: Amrapali (dwarf HDP), Mallika, Arka Puneet, Arka Anmol, Arka Suprabhath.',
      landPreparation:
        'Deep plough and cross-harrow during summer. Dig 1 × 1 × 1 m pits before monsoon at planned spacing, expose to sunlight for 15–20 days, and refill with topsoil blended with 30–40 kg well-rotted FYM, 1 kg single super phosphate, and neem cake.',
      propagationMethod:
        'Clonal vegetative propagation is mandatory for true-to-type orchards: stone (epicotyl) grafting in Konkan, veneer grafting, and softwood grafting onto vigorous polyembryonic/local mango rootstocks.',
      seedRateOrPlantingMaterial:
        '100 grafted saplings/ha at 10 × 10 m standard spacing; 400 saplings/ha at 5 × 5 m medium density; up to 1,600 saplings/ha at 2.5 × 2.5 m for dwarf Amrapali high-density planting.',
      sowingOrPlantingSeason:
        'June–August with onset of monsoon rains across rainfed and Konkan tracts; February–March under assured drip irrigation.',
      spacing:
        '10 × 10 m (vigorous Alphonso/Dasheri), 5 × 5 m (Kesar medium-density), or 2.5 × 2.5 m (Amrapali triangular HDP).',
      manuresAndFertilizers:
        'Young trees receive progressive annual increments from Year 1. A bearing tree (≥10 years) generally receives 75–100 kg FYM plus ~1.0 kg N, 0.5 kg P2O5, and 1.0 kg K2O/tree/year in ring basins (apply after harvest in June–July; adjust strictly to leaf/soil test values and KVK advisory).',
      irrigationManagement:
        'Young grafts need watering every 4–7 days during dry seasons. Bearing orchards require deliberate moisture stress during Oct–Dec to encourage floral induction, followed by irrigation every 10–15 days from marble stage through fruit development to curb drop.',
      interculturalOperations:
        'Train grafts to an open vase with 3–4 well-spaced primary scaffolds above 75 cm trunk height. Prune deadwood, overlapping center shoots, and post-harvest crowded branches; de-blossom early winter panicles if tree vigour is weak.',
      weedManagement:
        'Keep basins clean by shallow hand-hoeing and dry grass/poly-mulch. Intercrop short-duration vegetables, pulses (cowpea, green gram), or groundnut in alleys during the first 4–5 pre-bearing years.',
      majorPestsAndDiseases:
        'Pests: Mango hopper (Amritodus atkinsoni), mealybug (Drosicha mangiferae), oriental fruit fly (Bactrocera dorsalis), stone weevil. Diseases: Powdery mildew (Oidium mangiferae), anthracnose (Colletotrichum gloeosporioides), mango malformation, and bacterial canker. Follow sticky/pheromone traps and CIB&RC-approved label recommendations via local KVK.',
      harvestingAndMaturity:
        'Harvest at physiological maturity ("tapka" stage, specific gravity 1.01–1.02, raised shoulders above pedicel, usually 90–110 days after fruit set) using cushioned pole harvesters leaving a 1–2 cm stalk to prevent sap-burn.',
      expectedYield:
        '8–15 tonnes/ha in well-managed standard orchards (variety and biennial bearing dependent); 18–22 tonnes/ha achievable under irrigated high-density Amrapali/Kesar systems.',
      postHarvestManagement:
        'De-sap fruits inverted on slotted racks, wash in clean water, hot-water treat for anthracnose control per export protocols, grade by weight, and cure in ethylene ripening chambers or ventilated CFB boxes without calcium carbide.',
      storage:
        'Mature green Alphonso stores 2–3 weeks at 12–13 °C and 85–90% RH (temperatures below 10 °C cause chilling injury pitting and poor aroma development).',
      usesAndNutritionalImportance:
        'Consumed fresh and processed into pulp, aamras, juice, squash, jam, pickles, and amchur. Rich in beta-carotene (Vitamin A precursor), Vitamin C, dietary fiber, potassium, and antioxidant mangiferin.'
    }
  },
  {
    id: 'banana',
    commonName: 'Banana',
    localNames: 'Kela (Hindi) / Keli (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-banana',
    imageKey: 'fruits_orchard',
    climateSummary: 'Warm humid tropical (20–35 °C, wind-sheltered)',
    seasonSummary: 'Mrig (Jun–Jul) & Kande (Oct–Nov) · Year-round harvest',
    maharashtraNotes:
      'Jalgaon (Khandesh), Solapur, Nanded, and Hingoli form India’s top tissue-culture Grand Naine belt using MPKV Jalgaon Banana Research Station & NRCB protocols for drip fertigation and export-grade bunch sleeving.',
    sources: [
      'ICAR–National Research Centre for Banana (NRCB), Tiruchirappalli — Production Technology',
      'MPKV Banana Research Station, Jalgaon (Maharashtra) — Grand Naine Fertigation Schedule',
      'NHB Commercial Banana Technical Bulletin'
    ],
    sections: {
      cropIntroduction:
        'Banana is a giant herbaceous perennial monocot fruit crop grown commercially in single-cycle and ratoon systems across tropical and subtropical India, delivering unmatched biomass and calorie productivity per hectare.',
      botanicalName: 'Musa × paradisiaca L. (Syn. Musa acuminata / AAA & AAB groups)',
      family: 'Musaceae',
      origin: 'Maritime Southeast Asia and Papua New Guinea',
      economicImportance:
        'Supports year-round rural employment, domestic table markets, export-grade Cavendish cartons from Maharashtra/Gujarat/Andhra Pradesh, and Nendran chip & fiber industries.',
      climateRequirements:
        'Requires warm humid weather (20–35 °C optimum); growth stalls below 13 °C and leaf scorching occurs above 38–40 °C under hot dry winds. Windbreaks (Sesbania/bamboo/casuarina) prevent lodging.',
      soilRequirements:
        'Deep (≥60 cm aerated profile), fertile, well-drained alluvial or medium black soils (pH 6.0–7.5). Highly sensitive to prolonged waterlogging and soil salinity (EC > 1.0 dS/m).',
      improvedVarietiesAndHybrids:
        'Grand Naine (G-9, leading export clone), Robusta, Dwarf Cavendish (Basrai), Shrimanti, Mahalatxmi, Poovan, Rasthali, Ney Poovan (Yelakki), Nendran, Red Banana, Udhayam.',
      landPreparation:
        'Deep plough 2–3 times, laser level if needed, and prepare raised beds or 45 × 45 × 45 cm pits incorporating 10 kg well-decomposed FYM, neem cake, and Trichoderma/Pseudomonas-enriched compost per pit.',
      propagationMethod:
        'Disease-free hardened secondary-nursery Tissue Culture (TC) plantlets are strongly preferred to prevent nematode/Fusarium/virus carryover; trimmed healthy sword suckers (1.5–2 kg) are traditional alternatives.',
      seedRateOrPlantingMaterial:
        '3,086 plantlets/ha (1.8 × 1.8 m), 4,444 plantlets/ha (1.5 × 1.5 m), or ~3,200–3,600 plantlets/ha in paired-row drip systems.',
      sowingOrPlantingSeason:
        'Mrig bahar (June–July) and Kande bahar (October–November) in Maharashtra; January–March or August–September in southern states.',
      spacing:
        '1.8 × 1.8 m or 1.5 × 1.5 m (Grand Naine / Basrai); 2.1 × 2.1 m for tall culinary/Nendran cultivars.',
      manuresAndFertilizers:
        'Per plant crop cycle: 10 kg FYM basal plus ~200 g N, 40–60 g P2O5, and 200–300 g K2O delivered in split soil or weekly water-soluble fertigation doses per NRCB/Jalgaon soil-test charts (apply micronutrients Zn, B if deficient).',
      irrigationManagement:
        'Shallow fibrous roots demand uninterrupted moisture without stagnation: inline drip delivering 15–25 L/plant/day based on pan evaporation saves ~40% water and raises bunch weight.',
      interculturalOperations:
        'Perform regular desuckering (remove side suckers every 30–40 days, retaining only one follower sucker at 5–6 months for ratoon), propping heavy bunches with bamboo/nylon cord, denavelling (removing male bud after hand opening), and bunch sleeving.',
      weedManagement:
        'Black-silver polythene mulch on raised beds or 3–4 shallow hand weedings in initial 4 months; sunn-hemp green manure smother intercrop in early stage.',
      majorPestsAndDiseases:
        'Pests: Rhizome weevil (Cosmopolites sordidus), pseudostem weevil (Odoiporus longicollis), banana aphid (BBTV vector), burrowing nematode. Diseases: Fusarium Panama wilt (including TR4 race), Sigatoka leaf spot (Mycosphaerella musicola), Banana Bunchy Top Virus (BBTV). Use certified TC plants and KVK-verified IPM.',
      harvestingAndMaturity:
        'Harvest 110–130 days after shooting at 75–80% maturity (disappearance of sharp finger ridges) for distant markets, or 85–90% for local ripening.',
      expectedYield:
        '60–90 tonnes/ha in well-managed drip-fertigated Grand Naine orchards (average bunch 24–32 kg); 35–45 tonnes/ha in traditional rainfed/furrow basins.',
      postHarvestManagement:
        'Cut hands cleanly into clean chlorinated water wash tanks to remove latex stain, dip crown against crown-rot fungi per packinghouse SOP, dry, and pack into cushioned export CFB boxes.',
      storage:
        'Green unripe bananas hold 3–4 weeks at 13–14 °C and 85–90% RH (temperatures <12 °C induce dull grey chilling skin discoloration).',
      usesAndNutritionalImportance:
        'Fresh dessert fruit, fried chips, flour, baby purees, and culinary plantain dishes; dense source of potassium, Vitamin B6, Vitamin C, digestible energy, and prebiotic resistant starch.'
    }
  },
  {
    id: 'orange',
    commonName: 'Orange (Mandarin)',
    localNames: 'Santra / Narangi (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    imageKey: 'citrus_berries',
    linkedCropId: 'crop-mandarin',
    climateSummary: 'Dry subtropical & mild monsoon tropics (13–37 °C)',
    seasonSummary: 'Planting: Jun–Aug · Ambia & Mrig bahar harvests',
    maharashtraNotes:
      'Vidarbha (Nagpur, Amravati, Wardha) produces GI-tagged Nagpur Santra under ICAR–Central Citrus Research Institute (CCRI), Nagpur and Dr. PDKV Akola guidelines using Rangpur lime rootstock and bahar regulation.',
    sources: [
      'ICAR–Central Citrus Research Institute (CCRI), Nagpur — Nagpur Mandarin Package of Practices',
      'Dr. Panjabrao Deshmukh Krishi Vidyapeeth (Dr. PDKV), Akola — Vidarbha Citrus Advisory',
      'NHB Citrus Crop Manual'
    ],
    sections: {
      cropIntroduction:
        'Mandarin orange (Nagpur Santra and Kinnow) is India’s premier loose-skinned citrus group celebrated for balanced sugar-acid flavor, easy peeling, and deep subtropical adaptability.',
      botanicalName: 'Citrus reticulata Blanco',
      family: 'Rutaceae',
      origin: 'Northeastern India, Southern China, and Indochina',
      economicImportance:
        'Backbone of Vidarbha (Maharashtra), Punjab/Rajasthan (Kinnow), and Northeast (Khasi Mandarin) horticulture, sustaining massive fresh-fruit mandis, cold storages, and juice concentrates.',
      climateRequirements:
        'Subtropical climate (13–37 °C). Dry pre-bloom stress (Ambia or Mrig bahar) induces synchronized flowering; severe frost below 0 °C and extreme hot dry winds (>42 °C) cause fruit drop and sunburn.',
      soilRequirements:
        'Well-drained medium loamy soils at least 1.2–1.5 m deep with pH 6.0–7.5, free calcium carbonate below 5–8% (to avoid lime-induced iron chlorosis), and low water table.',
      improvedVarietiesAndHybrids:
        'Nagpur Santra, Nagpur Seedless (NRCC-2/4), Kinnow (Punjab/Rajasthan), Khasi Mandarin, Coorg Mandarin, Mudkhed Seedless, Darjeeling Mandarin.',
      landPreparation:
        'Deep chisel ploughing to break hardpans, leveling for gentle drainage slope, and digging 75 × 75 × 75 cm pits in summer filled with topsoil + 25–30 kg FYM + 1 kg SSP + Trichoderma-enriched neem cake.',
      propagationMethod:
        'Shield (T) budding onto disease-free nucellar Rangpur lime (Citrus limonia) or rough lemon (Jamberi) rootstocks certified free of citrus tristeza virus and Phytophthora.',
      seedRateOrPlantingMaterial:
        '277 budded grafts/ha at 6 × 6 m standard spacing (or up to 555 plants/ha at 6 × 3 m under mechanized hedgerow orchards).',
      sowingOrPlantingSeason:
        'July–August during active monsoon (planting bud union strictly 20–25 cm above ground level to prevent collar rot).',
      spacing:
        '6 × 6 m (standard Nagpur Mandarin); 6 × 3 m (medium-high density with canopy pruning).',
      manuresAndFertilizers:
        'Full-bearing tree (≥7 yrs): 50 kg FYM + ~600 g N, 200–300 g P2O5, 300–400 g K2O/tree/year plus zinc & boron foliar correction based on soil/leaf nutrient status (ICAR-CCRI Nagpur schedule).',
      irrigationManagement:
        'Withhold water 30–45 days prior to desired bahar (Dec–Jan for Ambia; Apr–May for Mrig) until slight leaf wilt, then restore double-ring or dual-lateral drip carefully to prevent sudden flower-drop and Phytophthora root rot.',
      interculturalOperations:
        'Remove water sprouts below bud union immediately, keep trunk skirt clear 45 cm above soil, apply Bordeaux paste on lower trunks annually, and prune dried twigs after harvest.',
      weedManagement:
        'Clean basin management with shallow harrowing or organic mulch; intercrop low-growing legumes (green gram, soybean, chickpea) only in years 1–3.',
      majorPestsAndDiseases:
        'Pests: Citrus psylla (vector of Huanglongbing/Greening), leaf miner, blackfly, bark-eating caterpillar, fruit-sucking moth. Diseases: Phytophthora gummosis/root rot, Citrus Greening (HLB), Tristeza, powdery mildew, canker. Manage strictly per CCRI Nagpur IPM advisories.',
      harvestingAndMaturity:
        'Clip fruits with secateurs retaining a short button when rind shifts from green to 75%+ orange-yellow and TSS:acid ratio reaches 12:1 (Ambia Oct–Dec; Mrig Feb–Apr).',
      expectedYield:
        '15–25 tonnes/ha (800–1,200 fruits/mature tree/year in healthy Nagpur Mandarin orchards; higher in irrigated Kinnow).',
      postHarvestManagement:
        'Wash in chlorine/fungicide packhouse bath, wax coat gently to slow moisture loss, size-grade, and pack in ventilated CFB cartons.',
      storage:
        'Nagpur Mandarin holds 4–6 weeks at 6–8 °C and 85–90% RH (Kinnow up to 8 weeks at 4–6 °C).',
      usesAndNutritionalImportance:
        'Eaten fresh, pressed into fresh juice, squashes, marmalades, and peel essential oil (limonene). Packed with Vitamin C, hesperidin flavonoids, potassium, and soluble pectin.'
    }
  },
  {
    id: 'sweet-lime',
    commonName: 'Sweet Lime (Mosambi)',
    localNames: 'Mosambi (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    imageKey: 'citrus_berries',
    climateSummary: 'Semi-arid & dry tropical (15–40 °C)',
    seasonSummary: 'Planting: Jun–Aug · Ambia & Mrig bahars',
    maharashtraNotes:
      'Jalna, Chhatrapati Sambhajinagar (Aurangabad), Ahmednagar (Ahilyanagar), and Nanded make Maharashtra India’s #1 Mosambi bowl; MPKV Rahuri recommends certified Nucellar Mosambi budded on Rangpur lime.',
    sources: [
      'Mahatma Phule Krishi Vidyapeeth (MPKV), Rahuri — Sweet Orange (Mosambi) Package of Practices',
      'ICAR–Central Citrus Research Institute (CCRI), Nagpur — Nucellar Mosambi Production Advisory',
      'VNMKV Parbhani Dryland Citrus Bulletin'
    ],
    sections: {
      cropIntroduction:
        'Sweet Lime / Sweet Orange (Mosambi) is India’s signature non-acidic, mildly aromatic juice citrus, prized for refreshing low-acid hydration across semi-arid Deccan plateaus.',
      botanicalName: 'Citrus sinensis (L.) Osbeck (Indian Mosambi Sweet Orange; distinct from Citrus limettioides Mitha Nimbu)',
      family: 'Rutaceae',
      origin: 'Southern China / Northeastern India hybrid belt',
      economicImportance:
        'Provides crucial drought-resilient orchard income in Marathwada and Western Maharashtra, supplying millions of tonnes to fresh street-juice and wellness retail chains.',
      climateRequirements:
        'Performs best in dry semi-arid tropical climates (15–40 °C) with distinct cool winters that enhance juice TSS and rind smoothness; excessive rain favors scab and gummosis.',
      soilRequirements:
        'Medium-deep well-drained black or loamy soils (minimum 1 m depth, pH 6.5–7.5) without impervious calcium carbonate sub-layers.',
      improvedVarietiesAndHybrids:
        'Nucellar Mosambi (MPKV Rahuri & CCRI Nagpur virus-free clone), Phule Mosambi, Katol Gold, Sathgudi, Blood Red Malta, Jaffa, Valencia.',
      landPreparation:
        'Summer deep ploughing, digging 75 × 75 × 75 cm pits at 6 × 6 m spacing, solarizing 2 weeks, and refilling with topsoil + 25 kg compost + 500 g SSP + neem cake.',
      propagationMethod:
        'Shield (T) budding using indexed virus-free Nucellar Mosambi scion wood onto Rangpur lime (for heavy/black soils) or Rough Lemon rootstock.',
      seedRateOrPlantingMaterial:
        '277 budded grafts/ha at 6 × 6 m square planting (ensure graft union sits ≥20 cm above ground).',
      sowingOrPlantingSeason:
        'June–August (monsoon rains) or January–February where drip water is assured.',
      spacing: '6 × 6 m standard orchard spacing (5 × 5 m in lighter shallow red soils).',
      manuresAndFertilizers:
        'Bearing tree (≥6 yrs): 40–50 kg FYM + ~600–800 g N, 200–300 g P2O5, and 300–400 g K2O/tree/year split across pre-bahar and fruit-growth stages; supplement ZnSO4 and FeSO4 only on soil/foliar deficiency confirmation.',
      irrigationManagement:
        'Regulate bahar (Mrig or Ambia) with a controlled 30–40 day water stress period, then resume drip irrigation gradually so trees avoid fruit cracking or excessive vegetative flush.',
      interculturalOperations:
        'Keep trunks free of suckers below the bud union, whitewash trunks with Bordeaux paste annually to shield against sunscald and Phytophthora, and stake bearing limbs.',
      weedManagement:
        'Clean tree basins via shallow hoeing and dry mulch; avoid deep tractor tilling close to canopy drip line so feeder roots remain uninjured.',
      majorPestsAndDiseases:
        'Pests: Citrus psylla (greening vector), blackfly, mites, fruit-sucking moth, leaf miner. Diseases: Citrus Greening (HLB), Phytophthora root/collar rot, dieback/decline, anthracnose. Prioritize certified disease-free nursery stock and CCRI/MPKV IPM.',
      harvestingAndMaturity:
        'Harvest when green-yellow rind loosens slightly, juice content exceeds 42–45%, and TSS reaches 9–11 °Brix (7–8 months from bahar flowering).',
      expectedYield:
        '18–28 tonnes/ha in well-maintained irrigated drip orchards (500–800 fruits/tree/year).',
      postHarvestManagement:
        'Handle gently without bruising oil glands, sort out split/pest-stung fruits, wash, and pack in ventilated crates/cartons.',
      storage:
        'Stores 6–8 weeks at 6–8 °C and 85–90% RH; remains market-fresh for 10–14 days at ambient shade.',
      usesAndNutritionalImportance:
        'Fresh squeezed digestive juice, Vitamin C immunity drink, convalescent hydration, and candied peel; rich in Vitamin C, potassium, folate, and bioflavonoids.'
    }
  },
  {
    id: 'grapes',
    commonName: 'Grapes',
    localNames: 'Angoor (Hindi) / Draksha (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-grape',
    imageKey: 'citrus_berries',
    climateSummary: 'Semi-arid warm sunny dry season (15–38 °C)',
    seasonSummary: 'Foundation pruning: Apr · Fruit pruning: Oct · Harvest: Jan–Apr',
    maharashtraNotes:
      'Nashik (Niphad, Dindori), Sangli, Solapur, and Pune districts produce ~75–80% of India’s export table & raisin grapes; ICAR–NRC Grapes (Manjri, Pune) sets national export MRL, Dogridge rootstock, and double-pruning protocols.',
    sources: [
      'ICAR–National Research Centre for Grapes (NRCG), Pune — Annual Double-Pruning & Export Residue Manual',
      'MPKV Rahuri & Maharashtra State Grape Growers Association (MRDBS) Advisories'
    ],
    sections: {
      cropIntroduction:
        'Table and raisin grapevine is India’s highest-value export horticultural vine crop, grown on engineered overhead trellises under precision double-pruning and fertigation.',
      botanicalName: 'Vitis vinifera L.',
      family: 'Vitaceae',
      origin: 'Transcaucasia (Black Sea to Caspian Sea / West Asia)',
      economicImportance:
        'Generates peak per-hectare farm revenue through European/Middle-Eastern fresh table grape exports and Sangli–Tasgaon–Solapur golden/black raisin (kismis) clusters.',
      climateRequirements:
        'Warm dry sunny ripening window (22–38 °C) with zero rain during Feb–April harvest. Rain or high humidity at bloom/veraison sparks downy mildew and berry cracking.',
      soilRequirements:
        'Well-drained sandy loam to medium black clay loam (pH 6.5–8.0). Heavy calcareous or saline soils require tolerant Dogridge rootstocks.',
      improvedVarietiesAndHybrids:
        'Export white seedless: Thompson Seedless, Tas-A-Ganesh, Sonaka, Manjari Naveen, Sudhakar Seedless; Colored/seeded/wine: Sharad Seedless, Jumbo Seedless, Flame Seedless, Manjari Medika, Cabernet Sauvignon, Shiraz.',
      landPreparation:
        'Subsoil deep chiseling, trenching (75 × 75 cm) along rows filled with 25–40 tonnes compost/ha, gypsum/sulfur if sodic, and installation of Y-trellis or flat bower/telephone galvanized support structures.',
      propagationMethod:
        'Hardwood cuttings or bench/in-situ wedge grafting onto salt-, drought-, and nematode-tolerant rootstocks (predominantly Dogridge or 110R in Maharashtra).',
      seedRateOrPlantingMaterial:
        '1,481 to 2,222 rooted vines/ha depending on row × vine layout.',
      sowingOrPlantingSeason:
        'Rootstock planted Jan–Feb or Jul–Aug; grafted with scion in Sept–Oct once rootstock stem reaches pencil thickness.',
      spacing:
        '3.0 × 1.8 m (1,851 vines/ha) or 2.7 × 1.5 m (2,469 vines/ha) on raised Y-trellis.',
      manuresAndFertilizers:
        'High nutrient demand governed strictly by petiole testing at 45 days post-pruning and NRCG Pune stage-wise fertigation curves (FYM/compost applied in April trenching plus N-P-K-Ca-Mg-B split across shoot, flowering, and berry enlargement; restrict N after veraison).',
      irrigationManagement:
        'Precision inline drip timed to open-pan evaporation and growth phase; mild controlled deficit near harvest raises TSS (°Brix) and crispness while preventing berry split.',
      interculturalOperations:
        'Maharashtra uses double pruning: April "foundation/back pruning" (1 bud) builds fruitful canes; October "forward/fruit pruning" triggers fruiting clusters. Canopy thinning, shoot tying, cluster thinning, and regulated GA3 dipping strictly per NRCG export standards follow.',
      weedManagement:
        'Inter-row shallow rotavation + organic straw mulch on bunds to preserve soil moisture and cut herbicide load.',
      majorPestsAndDiseases:
        'Pests: Thrips (Scirtothrips dorsalis), flea beetle, mealybug, stem borer, red spider mite. Diseases: Downy mildew (Plasmopara viticola), powdery mildew (Erysiphe necator), anthracnose, bacterial leaf spot. Follow NRCG Annexure-5 MRL-compliant spray schedules.',
      harvestingAndMaturity:
        'Harvest clusters manually when berries achieve cultivar color/size and 17–20 °Brix TSS with balanced acidity; trim damaged berries directly in vineyard crates.',
      expectedYield:
        '25–35 tonnes/ha fresh export-quality table grapes (40+ tonnes/ha in intensive bower vineyards).',
      postHarvestManagement:
        'Pre-cool within 4–6 hours to 0–1 °C, pack with SO2-releasing dual-phase pads inside perforated liners in 4.5–5 kg CFB export cartons, and move through unbroken reefer chain.',
      storage:
        'At 0 °C, 90–95% RH with SO2 generator pads, table grapes store cleanly for 6–10 weeks; raisins dry to <15% moisture.',
      usesAndNutritionalImportance:
        'Fresh table clusters, dried raisins (golden & black kismis), cold-pressed juice, and varietal wines; supplies resveratrol polyphenols, potassium, Vitamin K, and rapid natural glucose/fructose.'
    }
  },
  {
    id: 'pomegranate',
    commonName: 'Pomegranate',
    localNames: 'Anar (Hindi) / Dalimb (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-pomegranate',
    imageKey: 'fruits_orchard',
    climateSummary: 'Semi-arid hot dry summer & cool winter (18–40 °C)',
    seasonSummary: 'Planting: Jun–Aug · Ambia, Mrig & Hasta bahars',
    maharashtraNotes:
      'Solapur, Sangli, Nashik, Pune (Indapur/Baramati), and Ahilyanagar lead India’s pomegranate output; ICAR–NRC on Pomegranate (Solapur) and MPKV Rahuri developed Bhagawa, Phule Bhagawa Super, Phule Arakta, and Mridula alongside bacterial-blight rest/hygiene protocols.',
    sources: [
      'ICAR–National Research Centre on Pomegranate (NRCP), Solapur — Bhagawa Production & Blight Management Manual',
      'MPKV Rahuri — Phule Bhagawa Super & Bahar Advisory'
    ],
    sections: {
      cropIntroduction:
        'Pomegranate is an arid-adapted high-value deciduous/semi-evergreen shrub fruit whose ruby arils drive India’s top domestic fruit returns and international air/sea exports.',
      botanicalName: 'Punica granatum L.',
      family: 'Lythraceae (formerly Punicaceae)',
      origin: 'Iranian Plateau and adjoining Central Asia',
      economicImportance:
        'Transformative cash crop for drought-prone Deccan rain-shadow zones (especially Solapur belt), generating high returns via Bhagawa fresh fruits, chilled aril punnets, anardana, and polyphenol concentrates.',
      climateRequirements:
        'Requires semi-arid climate with hot dry summers (30–40 °C) during fruit coloring and sweetening plus cool dry winters (10–18 °C). Persistent humid monsoon weather triggers bacterial oily spot blight.',
      soilRequirements:
        'Deep sandy loam to light/medium black soils (pH 6.5–8.0) with strict surface and internal drainage; tolerates moderate salinity better than heavy stagnant clays.',
      improvedVarietiesAndHybrids:
        'Bhagawa (commercial export leader), Phule Bhagawa Super, Phule Arakta, Mridula, Ganesh, Solapur Lal (biofortified high Fe/Zn/Vit C — NRCP), Solapur Anardana, Ruby, Arka Mridula.',
      landPreparation:
        'Deep plough and prepare 60 × 60 × 60 cm pits in summer at 4.5 × 3.0 m spacing; fill with topsoil + 20 kg compost + 500 g SSP + 1 kg neem cake + Trichoderma.',
      propagationMethod:
        'Air layering (gootee) or semi-hardwood cuttings from indexed bacterial-blight-free mother blocks (tissue-culture/clean-nursery Bhagawa plants also expanding).',
      seedRateOrPlantingMaterial:
        '740–833 rooted plants/ha (4.5 × 3.0 m or 4.0 × 3.0 m).',
      sowingOrPlantingSeason:
        'June–August (monsoon) or January–February with assured drip irrigation.',
      spacing: '4.5 × 3.0 m (standard MPKV/NRCP recommendation) or 4.0 × 3.0 m in light shallow murum soils.',
      manuresAndFertilizers:
        'Bearing bush (≥4–5 yrs): 25–30 kg FYM + ~600–625 g N, 250 g P2O5, and 250–500 g K2O/plant/year tailored to target yield and soil test, supplemented with Zn/B/Mg during fruiting.',
      irrigationManagement:
        'Select one clean bahar per year (Hasta Sept–Oct or Ambia Jan–Feb preferred in blight-prone pockets), give 4–6 weeks stress rest (with defoliation/pruning), then resume steady drip irrigation—erratic dry/wet swings cause severe fruit cracking.',
      interculturalOperations:
        'Train bushes cleanly with 3–4 sturdy main stems (multi-stem system reduces stem-borer wipeout vs single stem); prune infested/dead twigs and sanitize tools with sodium hypochlorite after every bush.',
      weedManagement:
        'Keep under-canopy strips clean via shallow hand weeding and dry mulch; avoid damaging shallow surface feeder roots.',
      majorPestsAndDiseases:
        'Pests: Fruit borer (Deudorix isocrates), thrips, fruit-sucking moth, shot-hole borer (Xyleborus). Diseases: Bacterial blight / Telya (Xanthomonas axonopodis pv. punicae), wilt (Ceratocystis fimbriata), Alternaria fruit spot, Cercospora spot. Strict NRCP orchard sanitation + rest period + bagging are critical.',
      harvestingAndMaturity:
        'Harvest 150–180 days post-bloom when calyx lobes turn inward, rind develops deep saffron-red gloss, and tapping produces a crisp metallic sound (15–16 °Brix TSS).',
      expectedYield:
        '12–20 tonnes/ha in well-managed drip orchards (60–100 exportable fruits/bush).',
      postHarvestManagement:
        'Wash gently, shade-cure briefly, grade strictly by weight (200 g to 450+ g export grades), and wrap individual fruits in foam sleeves inside ventilated CFB boxes.',
      storage:
        'Stores cleanly for 8–12 weeks at 5–7 °C and 90–95% RH without weight shrivel (temperatures <5 °C cause husk scald chilling injury).',
      usesAndNutritionalImportance:
        'Fresh arils, cold-pressed juice, dried anardana spice, and molasses; prized for punicalagin ellagitannins, anthocyanins, potassium, iron (especially Solapur Lal), and Vitamin C.'
    }
  },
  {
    id: 'guava',
    commonName: 'Guava',
    localNames: 'Amrood (Hindi) / Peru (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-guava',
    imageKey: 'fruits_orchard',
    climateSummary: 'Tropical & frost-free subtropical (15–38 °C)',
    seasonSummary: 'Planting: Jul–Aug · Mrig (winter) & Ambe harvests',
    maharashtraNotes:
      'Pune (Saswad/Purandar), Ahmednagar (Rahata/Shrirampur), Beed, and Nashik grow Sardar (L-49) and pink Thai/Arka varieties under MPKV Rahuri high-density meadow orcharding and foam-net fruit bagging.',
    sources: [
      'ICAR–CISH Lucknow — Guava High-Density & Meadow Orcharding Manual',
      'MPKV Rahuri — Sardar (L-49) & Winter Bahar Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Guava ("Apple of the Tropics") is a hardy, precocious, vitamin-dense Myrtaceae orchard crop thriving across diverse Indian soils with quick return on investment.',
      botanicalName: 'Psidium guajava L.',
      family: 'Myrtaceae',
      origin: 'Tropical America (Mexico to Peru)',
      economicImportance:
        'Fourth most important fruit of India by volume, prized for low orchard establishment cost, high Vitamin C density, and expanding pink-pulp juice, RTS beverage, jelly, and pectin processing.',
      climateRequirements:
        'Grows across 15–38 °C in dry and humid belts alike; dry cool winters (8–15 °C nights) markedly boost sweetness, pulp firmness, and Vitamin C in Mrig-bahar winter crops.',
      soilRequirements:
        'Remarkably adaptable from alluvial loams to shallow gravelly red and medium black soils (pH 5.5–8.0), provided root zones do not stagnate during monsoon.',
      improvedVarietiesAndHybrids:
        'Sardar (Lucknow-49, Maharashtra standard), Allahabad Safeda, Lalit (pink pulp — CISH), Shweta, Arka Mridula, Arka Kiran (high lycopene pink — IIHR), Dhawal, Thai Pink / VNR Bihi.',
      landPreparation:
        'Dig 60 × 60 × 60 cm or 75 × 75 × 75 cm pits in May, solarize, and backfill with topsoil + 25 kg compost + 500 g SSP + neem cake.',
      propagationMethod:
        'Wedge grafting, mound/stool layering, or air layering onto wilt-tolerant Psidium guajava rootstocks (avoid seedling propagation due to genetic variability).',
      seedRateOrPlantingMaterial:
        '277 plants/ha (6 × 6 m standard), 1,111 plants/ha (3 × 3 m HDP), or 5,000 plants/ha (2 × 1 m ultra-high-density meadow system).',
      sowingOrPlantingSeason:
        'June–August (monsoon) across rainfed and irrigated orchards; Feb–Mar under drip.',
      spacing:
        '6 × 6 m (traditional); 3 × 3 m or 2 × 1 m (canopy-pruned high-density systems).',
      manuresAndFertilizers:
        'Mature bearing tree (6 × 6 m): 40–50 kg FYM + ~500–600 g N, 250–300 g P2O5, 300–500 g K2O/tree/year split in June and October; verify via soil/leaf test for HDP meadow blocks.',
      irrigationManagement:
        'Withhold irrigation Feb–May (flower/crop regulation to skip rainy Ambe crop prone to fruit fly) and resume drip from June onward for superior Mrig winter harvest.',
      interculturalOperations:
        'Annual canopy pruning (heading back 50% shoots in May for HDP), fruit bagging at marble stage with non-woven + foam nets to ensure blemish-free export skin and block fruit flies.',
      weedManagement:
        'Basin hoeing + organic straw mulching; pulse intercrops in years 1–2 of standard orchards.',
      majorPestsAndDiseases:
        'Pests: Oriental fruit fly (Bactrocera dorsalis), bark-eating caterpillar, mealybug, tea mosquito bug. Diseases: Guava wilt (Fusarium oxysporum f. sp. psidii — serious in alkaline waterlogged soils), anthracnose fruit rot, stylar end rot. Control via bagging, methyl eugenol traps, and CISH-recommended biological/IPM measures.',
      harvestingAndMaturity:
        'Pick hand-graded mature fruits when dark green shifts cleanly to light greenish-yellow (~110–130 days post-bloom), usually 2–3 harvests per week.',
      expectedYield:
        '20–25 tonnes/ha in standard 6 × 6 m orchards; 35–50 tonnes/ha under pruned drip HDP.',
      postHarvestManagement:
        'Remove foam sleeves carefully, sort out bruised/canker fruits, pre-cool rapidly, and pack single/double layer in ventilated corrugated boxes.',
      storage:
        'Fresh ripe-green guava stores 2–3 weeks at 8–10 °C and 85–90% RH; stays crisp 4–6 days at ambient conditions.',
      usesAndNutritionalImportance:
        'Fresh table fruit, pink guava pulp/nectar, clear guava jelly (high natural pectin), and jam; contains 4× more Vitamin C than oranges plus lycopene (pink varieties), dietary fiber, and potassium.'
    }
  },
  {
    id: 'papaya',
    commonName: 'Papaya',
    localNames: 'Papita (Hindi) / Papai (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-papaya',
    imageKey: 'fruits_orchard',
    climateSummary: 'Frost-free warm tropical (22–36 °C)',
    seasonSummary: 'Planting: Jun–Jul or Feb–Mar · Harvest from Month 9–10',
    maharashtraNotes:
      'Jalgaon, Nandurbar, Dhule, and Solapur produce commercial Red Lady (Taiwan 786) and Pune Selection lines using raised drip beds with insect-proof net houses or border barrier maize crops against PRSV.',
    sources: [
      'ICAR–IIHR Bengaluru & TNAU Coimbatore — Papaya Cultivation & Papain Guidelines',
      'MPKV Rahuri — Raised-Bed Papaya & Viral Vector Management Bulletin'
    ],
    sections: {
      cropIntroduction:
        'Papaya is a fast-growing, short-lived giant herbaceous dicot fruit yielding continuous weekly harvests within 9–10 months of transplanting.',
      botanicalName: 'Carica papaya L.',
      family: 'Caricaceae',
      origin: 'Southern Mexico and Central America',
      economicImportance:
        'High cash-flow short-duration orchard crop supplying fresh dessert markets, fruit salads, urban hospitality, and crude papain proteolytic enzyme tapped from unripe fruits.',
      climateRequirements:
        'Warm frost-free climate (22–36 °C); temperatures below 12 °C impair pollination, sweetness, and latex flow. Prolonged monsoon cloudiness increases collar rot.',
      soilRequirements:
        'Light, porous sandy loam to medium alluvial soil (pH 6.0–7.0) with strict zero waterlogging—even 48 hours of standing root water can cause fatal Phytophthora collar rot.',
      improvedVarietiesAndHybrids:
        'Gynodioecious hybrids/lines: Red Lady (Taiwan-786), Arka Surya, Arka Prabhath, Pusa Nanha (dwarf kitchen/HDP), Pusa Delicious, CO-2/CO-7, Pune Selection.',
      landPreparation:
        'Deep plough and raise 30 cm high drainage beds (1.2 m wide) with furrow channels along alleys; incorporate 15–20 t FYM/ha + Trichoderma-fortified compost before planting.',
      propagationMethod:
        'Seed propagation raised in black polybags/pro-trays inside insect-proof nursery nets (to block aphid-borne Ringspot Virus at seedling stage).',
      seedRateOrPlantingMaterial:
        'Gynodioecious Red Lady / Arka Surya: 150–250 g seed/ha (~2,500–3,000 seedlings/ha); Dioecious Pusa cultivars: 400–500 g/ha (planting 2–3 seedlings/pit and roguing excess males leaving 10% male pollinators at bloom).',
      sowingOrPlantingSeason:
        'June–July (monsoon), September–October (post-monsoon), or February–March (spring).',
      spacing: '1.8 × 1.8 m or 2.0 × 2.0 m (1.2 × 1.2 m for dwarf Pusa Nanha).',
      manuresAndFertilizers:
        'Heavy continuous feeder: ~20 kg FYM/plant + ~200–250 g N, 200 g P2O5, and 250–400 g K2O/plant/year split bi-monthly or via weekly drip fertigation plus Boron (for smooth lump-free fruit development).',
      irrigationManagement:
        'Inline double-lateral drip delivering steady moisture without wetting trunk collar; keep water away from stem base (double-ring basin if surface irrigated).',
      interculturalOperations:
        'Earthing-up beds gently before rains, roguing excess male plants in dioecious plots at first bloom (retaining 1 male per 10–15 females), thinning clustered fruits to prevent misshapen fruit squeeze, and growing 2 rows of tall barrier maize around plot borders.',
      weedManagement:
        'Shallow hand weeding and plastic/straw mulch on raised beds; avoid herbicides near shallow green stems.',
      majorPestsAndDiseases:
        'Pests: Papaya mealybug (Paracoccus marginatus — manage via Acerophagus papayae parasitoid), aphids (PRSV vector), whitefly, red spider mite, root-knot nematode. Diseases: Papaya Ringspot Virus (PRSV), foot/collar rot (Pythium aphanidermatum), powdery mildew, anthracnose.',
      harvestingAndMaturity:
        'Harvest when dark green skin develops clear yellow streaks at the blossom end (1–2 yellow stripes for distant haul; 50% yellow for local sale); use long-handled twist/blade picking without bruising latex.',
      expectedYield:
        '70–100+ tonnes/ha over a 24-month fruiting cycle in well-managed Red Lady drip plots.',
      postHarvestManagement:
        'Clean stem-end latex droplets immediately, wipe dry, grade by size, wrap individually in paper/foam sleeves, and layer single/double inside padded crates.',
      storage:
        'Green-mature papayas hold 2–3 weeks at 10–12 °C and 85–90% RH (<7 °C causes chilling injury skin scald and failed ripening).',
      usesAndNutritionalImportance:
        'Fresh ripe table fruit, raw green papaya salads/curries, and industrial papain enzyme (meat tenderizer, brewing, pharmaceuticals); rich in beta-carotene, Vitamin C, folate, and digestive papain.'
    }
  },
  {
    id: 'apple',
    commonName: 'Apple',
    localNames: 'Seb (Hindi) / Safarchand (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-apple',
    imageKey: 'citrus_berries',
    climateSummary: 'Temperate mountains (1,500–2,700 m; 700–1,200 chill hrs)',
    seasonSummary: 'Planting: Dec–Feb · Harvest: Jul–Oct',
    maharashtraNotes:
      'Apple is a temperate chilling crop unsuitable for tropical Maharashtra plains; only experimental low-chill selections (HRMN-99 / Anna) are trailed in cool Western Ghats pockets while commercial cultivation centers in Himachal Pradesh, Jammu & Kashmir, and Uttarakhand.',
    sources: [
      'ICAR–Central Institute of Temperate Horticulture (CITH), Srinagar — High-Density Apple Guide',
      'Dr. Y.S. Parmar University of Horticulture & Forestry (YSPUHF), Nauni, Solan — Himachal Apple Manual'
    ],
    sections: {
      cropIntroduction:
        'Apple is the premier temperate deciduous pome fruit crop of Himalayan mountain valleys, prized globally for crisp texture, varietal diversity, and long cold-storage shelf life.',
      botanicalName: 'Malus × domestica Borkh.',
      family: 'Rosaceae',
      origin: 'Tian Shan Mountains of Central Asia (Kazakhstan)',
      economicImportance:
        'Anchors rural mountain economies of Jammu & Kashmir, Himachal Pradesh, and Uttarakhand, increasingly modernized via clonal M-9 / MM-106 high-density trellised orchards.',
      climateRequirements:
        'Standard Delicious lines demand 700–1,200 winter chilling hours below 7 °C to break bud dormancy cleanly, plus cool sunny 20–25 °C summers for red anthocyanin coloring; hailstorms at fruit set pose major risk.',
      soilRequirements:
        'Deep, well-drained fertile hill loams (1.2–1.5 m depth, pH 5.8–6.8) on gentle sunlit south/southeast mountain slopes.',
      improvedVarietiesAndHybrids:
        'Delicious & Spur types: Royal Delicious, Red Chief, Oregon Spur, Jeromine, Gale Gala, Fuji, Granny Smith; Essential Pollinizers: Golden Delicious, Red Gold, Manchurian Crab; Low-chill plains/mid-hill trials: HRMN-99, Anna, Dorsett Golden.',
      landPreparation:
        'Terrace sloping hill sites cleanly on contour; dig 1 × 1 × 1 m pits in October and refill with topsoil + 40 kg compost + 500 g SSP.',
      propagationMethod:
        'Tongue/whip or cleft grafting during winter dormancy onto seedling crab-apple stock (standard orchards) or clonal dwarfing M-9 / semi-dwarf MM-106 / MM-111 rootstocks (HDP orchards).',
      seedRateOrPlantingMaterial:
        '277 saplings/ha (6 × 6 m standard) up to 2,200–3,300 clonal M-9 feathered whips/ha (3.0 × 1.0–1.5 m trellised HDP), always planting 20–30% compatible pollinizers.',
      sowingOrPlantingSeason: 'December–February while grafted nursery whips remain fully dormant.',
      spacing: '6 × 6 m (standard seedling), 4 × 4 m (MM-106 semi-dwarf), or 3.0 × 1.0–1.5 m (M-9 tall spindle trellis).',
      manuresAndFertilizers:
        'Full-bearing tree (standard): 60–70 kg FYM + ~700 g N, 350 g P2O5, 700 g K2O/tree/year split across late winter, petal fall, and fruit set; apply foliar calcium & boron to prevent bitter pit and corking.',
      irrigationManagement:
        'Critical at spring pink-bud, petal fall, and mid-summer fruit swelling; drip fertigation under black/reflective mulch raises fruit size and red coloration.',
      interculturalOperations:
        'Annual dormant pruning (modified central leader for standard trees; tall spindle training on 4-wire trellis for M-9), honeybee hive placement (4–5 colonies/ha) at bloom, fruit thinning, and anti-hail nets.',
      weedManagement:
        'Clean tree basins via hand/mechanical weeding plus pine-needle or grass mulch to conserve hillside moisture.',
      majorPestsAndDiseases:
        'Pests: Woolly apple aphid, San Jose scale, European red mite, codling moth. Diseases: Apple scab (Venturia inaequalis), Marssonina premature leaf fall, powdery mildew, Phytophthora collar rot. Follow university spray calendars strictly.',
      harvestingAndMaturity:
        'Harvest manually in 2–3 pickings when ground color shifts greenish-yellow, seeds turn dark brown, starch-iodine score hits cultivar index, and TSS reaches 11–13 °Brix.',
      expectedYield:
        '12–18 tonnes/ha (traditional standard orchards); 40–60 tonnes/ha in irrigated M-9 trellised HDP blocks.',
      postHarvestManagement:
        'Pre-cool immediately to 0–2 °C, hydro-brush gently, wax if destined for long retail, sort into Extra Fancy/Fancy grades, and pack in telescopic tray CFB boxes.',
      storage:
        'Stored 4–6 months in Controlled Atmosphere (CA) chambers at 0–1 °C, 90–95% RH, 1.5–2.5% O2 and 1–2% CO2.',
      usesAndNutritionalImportance:
        'Fresh crisp snack fruit, clear & cloudy cold-pressed juice, cider, vinegar, dehydrated rings, and pectin; rich in quercetin flavonoids, soluble pectin fiber, and potassium.'
    }
  },
  {
    id: 'sapota',
    commonName: 'Sapota (Chikoo)',
    localNames: 'Chikoo (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-sapota',
    imageKey: 'fruits_orchard',
    climateSummary: 'Warm humid coastal & semi-arid tropics (12–38 °C)',
    seasonSummary: 'Planting: Jun–Aug · Two main flushes (Nov–Feb & May–Jun)',
    maharashtraNotes:
      'Dahanu and Gholvad (Palghar district, Maharashtra) cultivate GI-tagged Dahanu Gholvad Chikoo (Kalipatti) under Dr. BSKKV Dapoli and MPKV Rahuri advisories for coastal humidity and Khirni rootstock.',
    sources: [
      'Dr. BSKKV Dapoli — Dahanu Gholvad Kalipatti Sapota Cultivation Guide',
      'ICAR–IIHR Bengaluru & Navsari Agricultural University (NAU) — Sapota Manual'
    ],
    sections: {
      cropIntroduction:
        'Sapota (Chikoo) is a hardy evergreen tropical orchard tree revered across Indian coasts and river plains for honey-sweet malty pulp and year-round pest resilience compared to many delicate fruits.',
      botanicalName: 'Manilkara zapota (L.) P. Royen (Syn. Achras zapota)',
      family: 'Sapotaceae',
      origin: 'Southern Mexico, Yucatan, and Central America',
      economicImportance:
        'Major coastal cash orchard crop in Gujarat (Navsari/Valsad) and Maharashtra (Palghar/Dahanu), thriving near saline sea breezes and delivering steady fresh fruit, dehydrated chikoo chips, and milkshake powder.',
      climateRequirements:
        'Prefers warm humid coastal tropics (12–38 °C; 1,250–2,500 mm rain), yet adapts well under irrigated inland conditions; frost below 2 °C and hot desert winds damage young flushes.',
      soilRequirements:
        'Deep sandy loam, alluvial, or red lateritic soils (pH 6.0–8.0) with free drainage; notably more tolerant of mild salinity and shallow coastal soils than mango.',
      improvedVarietiesAndHybrids:
        'Kalipatti (GI Dahanu/Gujarat standard), Cricket Ball (large round), PKM-1, PKM-4, CO-2, CO-3, Murabba, DHS-1, DHS-2.',
      landPreparation:
        'Deep plough, mark 10 × 10 m or 8 × 8 m layout, dig 1 × 1 × 1 m summer pits, solarize 15 days, and refill with topsoil + 40 kg FYM + 1 kg SSP + neem cake.',
      propagationMethod:
        'Approach grafting (inarching) or softwood grafting strictly onto vigorous wild Khirni / Rayan (Manilkara hexandra) seedling rootstocks.',
      seedRateOrPlantingMaterial:
        '100 grafted trees/ha (10 × 10 m standard) or 156–277 trees/ha (8 × 8 m / 6 × 6 m pruned HDP).',
      sowingOrPlantingSeason: 'June–August (monsoon rains) or February–March under assured drip water.',
      spacing: '10 × 10 m (mature spreading Kalipatti); 8 × 8 m or 5 × 5 m with light annual canopy opening.',
      manuresAndFertilizers:
        'Mature bearing tree (≥10 yrs): 50–100 kg FYM + ~1.0 kg N, 0.5 kg P2O5, and 0.5–1.0 kg K2O/tree/year split in June and October; ensure soil-test calibration in coastal calcareous pockets.',
      irrigationManagement:
        'Drip or basin irrigation every 10–15 days during dry winter and summer fruit sizing improves fruit weight and curbs drop.',
      interculturalOperations:
        'Stake young grafts upright against coastal wind, remove Khirni rootstock sprouts promptly, and selectively thin lower crowded center branches once canopy closes.',
      weedManagement:
        'Clean basins with shallow weeding and dry paddy straw mulch; intercrop short vegetables, banana (temporary filler), or papaya in first 5 years.',
      majorPestsAndDiseases:
        'Pests: Chikoo moth / bud borer (Nephopteryx eugraphella), seed borer (Trymalitis margarias), mealybug, scale insects. Diseases: Leaf spot (Phaeophleospora indica), sooty mold, Phytophthora fruit rot in heavy rains. Keep fallen buds/fruits collected and follow SAU IPM.',
      harvestingAndMaturity:
        'Harvest fully mature hard fruits when skin shifts from dull rusty green to smooth potato-brown with yellow undertone when scratched lightly (zero green chlorophyll streak or milky latex ooze).',
      expectedYield:
        '15–22 tonnes/ha in full-bearing healthy orchards (1,500–2,500 fruits/mature tree/year).',
      postHarvestManagement:
        'Wash gently to remove dry scurf dust, cure in warm ventilated rooms or ethylene chambers for 3–5 days until soft sweet aroma develops, and pack in cushioned crates.',
      storage:
        'Firm mature-green chikoo holds 2–3 weeks at 12–15 °C and 85–90% RH (<10 °C causes uneven chilling ripening).',
      usesAndNutritionalImportance:
        'Fresh sweet dessert fruit, chikoo milkshake, dehydrated chikoo chips/powder, and sapota halwa; rich in natural glucose/fructose energy, dietary fiber, iron, potassium, and antioxidant tannins.'
    }
  }
];
