import type { HorticultureCropProfile } from '../../types';

export const VEGETABLE_SOLANACEOUS_COLE: HorticultureCropProfile[] = [
  // SOLANACEOUS VEGETABLES (5)
  {
    id: 'tomato',
    commonName: 'Tomato',
    localNames: 'Tamatar (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Solanaceous vegetables',
    linkedCropId: 'crop-5',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm frost-free sunny climate (20–27 °C optimum)',
    seasonSummary: 'Kharif (Jun–Jul), Rabi (Oct–Nov) & Summer (Jan–Feb)',
    maharashtraNotes:
      'Nashik (Pimpalgaon Baswant), Pune (Narayangaon/Junnar), Satara, and Ahmednagar drive India’s fresh-market and processing tomato belts using MPKV Phule Raja, Bhagya, and IIHR triple-disease-resistant Arka Rakshak / Arka Samrat hybrids.',
    sources: [
      'ICAR–Indian Institute of Horticultural Research (IIHR), Bengaluru — Arka Rakshak & Arka Samrat Guide',
      'ICAR–IIVR Varanasi & MPKV Rahuri — Tomato Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Tomato is India’s highest-volume Solanaceous warm-season fruiting vegetable, essential for daily culinary bases, purees, ketchup, and tomato paste.',
      botanicalName: 'Solanum lycopersicum L. (Syn. Lycopersicon esculentum)',
      family: 'Solanaceae',
      origin: 'Andean region of South America (Peru / Ecuador; domesticated in Mexico)',
      economicImportance:
        'Anchors rapid 110–140 day cash horticulture across Maharashtra, Madhya Pradesh, Karnataka, and Andhra Pradesh, supporting huge fresh wholesale mandis and puree processing.',
      climateRequirements:
        'Optimum 20–27 °C; night temperatures below 13 °C or hot dry winds above 35 °C impair pollen viability and fruit set, while continuous temperatures >29 °C suppress red lycopene formation.',
      soilRequirements:
        'Deep, friable, well-drained sandy loam to medium black clay loam (pH 6.0–7.0) rich in organic humus.',
      improvedVarietiesAndHybrids:
        'ICAR-IIHR hybrids: Arka Rakshak (triple-resistant: ToLCV, Bacterial Wilt, Early Blight), Arka Samrat, Arka Abhed, Arka Vikas; IARI/IIVR: Pusa Ruby, Pusa Rohini, Kashi Vishesh, Kashi Aman; Maharashtra: Phule Raja, Vaishali, Abhinav/Saaho-type F1 commercial hybrids.',
      landPreparation:
        'Deep ploughing + 25 t well-rotted FYM/ha; shape 90–100 cm wide raised drip beds covered with silver-black plastic mulch and solarize nursery soil.',
      propagationMethod:
        'Seed propagation in 98-cell cocopeat pro-trays under insect-proof 40-mesh net nursery (transplanted at 22–28 days / 4–5 true leaves).',
      seedRateOrPlantingMaterial:
        '100–150 g F1 hybrid seed/ha (250–350 g/ha for open-pollinated varieties; ~18,000–25,000 seedlings/ha).',
      sowingOrPlantingSeason:
        'Kharif: June–July; Rabi: October–November; Summer/Late Rabi: January–February across mild Deccan plateaus.',
      spacing: '90 × 45 cm or 120 × 45 cm (paired zigzag rows on raised beds for semi-determinate/indeterminate trellised hybrids).',
      manuresAndFertilizers:
        '25 t FYM/ha basal + general F1 fertigation range ~150–200 kg N, 80–100 kg P2O5, and 100–150 kg K2O/ha split cleanly through vegetative, flowering, and picking stages (apply Calcium Nitrate + Boron to curb Blossom End Rot; verify via soil test).',
      irrigationManagement:
        'Uniform inline drip moisture is vital—erratic dry-to-wet shifts cause radial fruit cracking and calcium-induced Blossom End Rot.',
      interculturalOperations:
        'Bamboo/wire staking & vertical trellising for indeterminate hybrids (keeps fruits off wet mulch, doubles marketable grade), gentle lateral deshooting up to first flower cluster, and hand vibration/airflow in polyhouses.',
      weedManagement:
        'Silver-black mulch suppresses bed weeds and reduces whitefly attraction; shallow furrow hoeing prior to canopy sprawl.',
      majorPestsAndDiseases:
        'Pests: Tomato pinworm (Tuta absoluta), fruit borer (Helicoverpa armigera), whitefly (Bemisia tabaci — vector of Leaf Curl Virus), thrips (GBNV vector), red spider mite. Diseases: Tomato Leaf Curl Virus (ToLCV), Early blight (Alternaria solani), Late blight (Phytophthora infestans), Bacterial wilt (Ralstonia solanacearum). Follow yellow/blue sticky traps, pheromone traps, marigold trap-border rows, and KVK-verified IPM.',
      harvestingAndMaturity:
        'Pick at Breaker/Turning stage (first pink-red blush at blossom end) for distant transport, Pink stage for medium haul, and Red-ripe firm stage for local markets and ketchup processing.',
      expectedYield:
        '25–35 tonnes/ha (open-pollinated cultivars); 60–90 tonnes/ha in staked drip-fertigated F1 hybrids.',
      postHarvestManagement:
        'Pre-cool out of direct field sun immediately, sort out sunscalded/pinworm-bored fruits, and pack ≤20–25 kg inside clean ventilated plastic crates.',
      storage:
        'Mature-green tomatoes store 2–3 weeks at 12–13 °C; firm pink/red tomatoes hold 7–10 days at 8–10 °C and 85–90% RH (temps <7 °C ruin flavor and induce chilling rot).',
      usesAndNutritionalImportance:
        'Fresh salads, gravies, tomato puree, ketchup, sauces, and sun-dried powder; major dietary source of antioxidant lycopene, Vitamin C, potassium, and Vitamin K.'
    }
  },
  {
    id: 'brinjal',
    commonName: 'Brinjal (Eggplant / Aubergine)',
    localNames: 'Baingan (Hindi) / Vangi (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Solanaceous vegetables',
    linkedCropId: 'crop-brinjal',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm frost-free climate (20–32 °C)',
    seasonSummary: 'Kharif (Jun–Jul), Rabi (Sep–Oct) & Summer (Jan–Feb)',
    maharashtraNotes:
      'Maharashtra specializes in thorny green-striped Manjari Gota, Vaishali, Phule Harit, Krishna, and Dorli brinjals (MPKV Rahuri / Dr. PDKV Akola) alongside purple oval Jalgaon Bharit brinjal.',
    sources: [
      'ICAR–IIVR Varanasi — Kashi Taru & Kashi Sandesh Brinjal Guide',
      'MPKV Rahuri — Manjari Gota & Phule Harit Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Brinjal is a resilient, long-harvesting Solanaceous vegetable native to India, grown year-round across regional consumer preferences spanning purple oblong, round bharit, green-striped spiny, and cluster shapes.',
      botanicalName: 'Solanum melongena L.',
      family: 'Solanaceae',
      origin: 'Indian Subcontinent (primary center of diversity)',
      economicImportance:
        'Provides continuous 4–6 month twice-weekly cash receipts to smallholders nationwide with strong rural and urban dietary stability.',
      climateRequirements:
        'Warm humid to semi-arid climate (20–32 °C optimum); frost kills foliage while >38 °C triggers heavy flower drop in short-styled blooms.',
      soilRequirements:
        'Deep, fertile, well-drained silt loam to medium black clay loam (pH 5.8–7.2); tolerant of slightly heavier soils than tomato if drainage is open.',
      improvedVarietiesAndHybrids:
        'Maharashtra/West: Manjari Gota, Phule Harit, Vaishali, Krishna, Pragati, Jalgaon Bharit; IARI/IIVR/IIHR: Pusa Purple Long, Pusa Purple Cluster, Kashi Taru, Kashi Sandesh, Arka Keshav, Arka Shirish, Arka Anand.',
      landPreparation:
        'Plough thoroughly 2–3 times incorporating 20–25 t FYM/ha + neem cake (curbs root-knot nematodes & bacterial wilt), and form ridges/furrows or 90 cm raised drip beds.',
      propagationMethod:
        'Nursery seed sowing on solarized raised nursery beds or cocopeat pro-trays; transplant hardy 30–35 day old seedlings.',
      seedRateOrPlantingMaterial:
        '200–250 g F1 hybrid seed/ha or 350–500 g open-pollinated seed/ha (~18,000–22,000 seedlings/ha).',
      sowingOrPlantingSeason:
        'Kharif: June–July; Rabi: September–October; Summer: January–February in frost-free regions.',
      spacing: '75 × 60 cm (compact varieties) or 90 × 60–75 cm (vigorous spreading/bharit hybrids).',
      manuresAndFertilizers:
        '25 t FYM/ha + general recommendation ~100–120 kg N, 50–60 kg P2O5, and 50–80 kg K2O/ha (half N + full P & K basal, remaining N split at 30, 60, and 90 DAT; verify via soil test).',
      irrigationManagement:
        'Consistent drip or furrow moisture every 5–7 days (3–4 days in summer); avoid standing monsoon water at root collar.',
      interculturalOperations:
        'Light earthing-up at 30–40 DAT to prevent lodging, removal of dead lower leaves, and pinching off wilted shoot tips weekly (clip 2 cm below bore hole and burn/bury) to break Shoot & Fruit Borer cycles.',
      weedManagement:
        '2–3 shallow hand weedings + inter-row hoeing before canopy closes; plastic/straw mulch helps conserve summer moisture.',
      majorPestsAndDiseases:
        'Pests: Brinjal Shoot and Fruit Borer (Leucinodes orbonalis — #1 threat), jassids, whiteflies, epilachna beetle, red spider mite, root-knot nematode. Diseases: Bacterial wilt (Ralstonia solanacearum), Phomopsis blight, Little Leaf (phytoplasma spread by leafhoppers). Install Lucin-lure pheromone traps (40–60/ha) and never repeat Solanaceous crops on the same plot consecutively.',
      harvestingAndMaturity:
        'Clip glossy tender fruits with green calyx and stem intact every 3–4 days before seeds harden and flesh turns pithy/dull.',
      expectedYield:
        '25–35 tonnes/ha (open-pollinated); 45–65 tonnes/ha in well-managed F1 hybrids.',
      postHarvestManagement:
        'Separate bored/damaged fruits on harvest tarps immediately, pack gently in ventilated baskets/crates avoiding spine puncture of adjacent fruits.',
      storage:
        'Holds 7–10 days at 10–12 °C and 90–95% RH (<8 °C induces dark surface pitting and calyx browning).',
      usesAndNutritionalImportance:
        'Bharta/bharit roasting, stuffed vangi curries, sambar, and stir-fries; rich in nasunin anthocyanins (purple peel), chlorogenic acid polyphenols, potassium, and soluble dietary fiber.'
    }
  },
  {
    id: 'chilli',
    commonName: 'Chilli',
    localNames: 'Mirchi / Lal Mirch (Hindi) / Mirchi (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Solanaceous vegetables',
    linkedCropId: 'crop-spice-chilli',
    imageKey: 'vegetables_harvest',
    directImageUrl: '/assets/spices/chilli_mature.jpg',
    climateSummary: 'Warm humid to semi-arid climate (20–35 °C)',
    seasonSummary: 'Kharif (Jun–Jul), Late Kharif (Aug–Sep) & Summer (Jan–Feb)',
    maharashtraNotes:
      'Kolhapur (Lavangi), Nandurbar (Dondaicha), Bhiwapur (Nagpur GI Bhiwapur Mirchi), Sangli, and Jalna grow both green-pungent Pusa Jwala / Phule Jyoti / Agnirekha / Sankeshwari-32 (MPKV) and dry red Byadgi / Teja types.',
    sources: [
      'ICAR–IIVR Varanasi & Spices Board India — Chilli Cultivation Package',
      'MPKV Rahuri & Dr. PDKV Akola — Phule Jyoti, Agnirekha & Bhiwapur Chilli Bulletins'
    ],
    sections: {
      cropIntroduction:
        'Chilli is India’s indispensable dual-purpose Solanaceous spice-vegetable harvested both as crisp green pods and sun-dried bright crimson oleoresin/capsaicin red pods.',
      botanicalName: 'Capsicum annuum L.',
      family: 'Solanaceae',
      origin: 'Mexico and Central/South America',
      economicImportance:
        'India is the world’s largest producer, consumer, and exporter of dry chillies (Guntur, Byadgi, Teja, Sannam, Lavangi), fueling culinary spice blends and natural capsanthin red food color extraction.',
      climateRequirements:
        'Warm humid tropical/subtropical climate (20–35 °C); cold <12 °C retards germination and fruit set, while dry hot winds (>38 °C) cause flower/bud drop unless soil moisture stays steady.',
      soilRequirements:
        'Well-drained sandy loam to rich medium black soils (pH 6.0–7.5); red chilli develops superior color on well-drained black cotton soils without stagnation.',
      improvedVarietiesAndHybrids:
        'Green/Pungent: Pusa Jwala, Pusa Sadabahar, Phule Jyoti, Agnirekha, Arka Lohit, Arka Harita, Kashi Anmol, G-4; Red/Color/Oleoresin: Byadgi Dabbi/Kaddi, Teja (S-17), Sankeshwari-32, Bhiwapur Local, Arka Suphal.',
      landPreparation:
        'Deep summer ploughing + 20–25 t well-decomposed FYM/ha + neem cake, then form ridges/furrows or 90 cm raised silver-black mulched drip beds.',
      propagationMethod:
        'Nursery seed raising in insect-proof 40-mesh net pro-trays/beds (critical to stop early thrips & whitefly virus infection); transplant at 35–42 days (12–15 cm height).',
      seedRateOrPlantingMaterial:
        '250–350 g F1 hybrid seed/ha or 0.8–1.0 kg open-pollinated seed/ha.',
      sowingOrPlantingSeason:
        'Kharif (rainfed/irrigated): June–July; Rabi/Late Kharif: September–October; Summer: January–February.',
      spacing: '60 × 45 cm or 75 × 45 cm (90 × 45 cm for vigorous bushy F1 hybrids).',
      manuresAndFertilizers:
        '25 t FYM/ha basal + general irrigated recommendation ~100–150 kg N, 50–70 kg P2O5, and 50–100 kg K2O/ha split cleanly in 3–4 doses or fertigation (adjust per soil test; avoid excess urea which fuels sucking-pest leaf curl).',
      irrigationManagement:
        'Keep moisture uniform without waterlogging—drip every 3–5 days; dry stress at bloom sheds flowers abruptly while wet stagnation invites Phytophthora die-back.',
      interculturalOperations:
        'Light earthing-up at 30–35 DAT, barrier borders of 2 tall rows of maize/sorghum around perimeter to intercept migrating aphids/thrips, and prompt roguing of virus-curled plants.',
      weedManagement:
        'Silver-black mulch on beds + 2–3 shallow inter-row hoeings before canopy closure.',
      majorPestsAndDiseases:
        'Pests: Chilli thrips (Scirtothrips dorsalis — upward boat-curl), yellow broad mite (Polyphagotarsonemus latus — downward curl/murda), aphids, fruit borer (Spodoptera / Helicoverpa). Diseases: Chilli Leaf Curl Virus complex, anthracnose / fruit rot & die-back (Colletotrichum capsici), powdery mildew, bacterial wilt. Rotate sprays carefully per IIVR/SAU IPM to preserve predatory mites.',
      harvestingAndMaturity:
        'Pick green chillies at full firm size every 7–10 days (keeps plants flowering longer); pick red chillies when fully crimson and dry promptly on clean tarps/solar dryers.',
      expectedYield:
        '10–15 tonnes/ha fresh green chillies (OP) up to 25–30 tonnes/ha (F1 drip); 2.0–3.5 tonnes/ha dry red chillies.',
      postHarvestManagement:
        'Avoid drying red pods directly on dusty soil (sparks aflatoxin contamination); dry rapidly on raised clean polythene/mesh racks down to 8–10% moisture, remove white/bleached pods, and pack tightly.',
      storage:
        'Fresh green pods keep 2–3 weeks at 8–10 °C and 90% RH; dry red chillies hold 6–12 months in cold storage (4–6 °C, low RH) to preserve bright red capsanthin pigment.',
      usesAndNutritionalImportance:
        'Fresh green spice, red chilli powder, pickles, oleoresin, and capsaicin pharma ointments; rich in Vitamin C (higher by weight than citrus), Vitamin A carotenoids, and bioactive capsaicin.'
    }
  },
  {
    id: 'capsicum',
    commonName: 'Capsicum (Bell Pepper)',
    localNames: 'Shimla Mirch (Hindi) / Dhobli Mirchi (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Solanaceous vegetables',
    linkedCropId: 'crop-spice-capsicum',
    imageKey: 'vegetables_harvest',
    directImageUrl: '/assets/spices/capsicum_mature.jpg',
    climateSummary: 'Mild cool-warm climate (18–26 °C day, 15–18 °C night)',
    seasonSummary: 'Plains/Deccan: Aug–Oct · Hills: Mar–May · Polyhouse: Year-round',
    maharashtraNotes:
      'Pune (Talegaon/Junnar/Baramati), Nashik, Satara, and Sangli host India’s densest shade-net & naturally ventilated polyhouse red/yellow/green bell pepper clusters trained cleanly on vertical twin-stem nylon strings.',
    sources: [
      'ICAR–IIHR Bengaluru — Arka Mohini, Arka Gaurav & Protected Capsicum Manual',
      'MPKV Rahuri / National Committee on Plasticulture Applications in Horticulture (NCPAH) — Polyhouse Bell Pepper Guide'
    ],
    sections: {
      cropIntroduction:
        'Capsicum (Sweet Bell Pepper / Shimla Mirch) is a non-pungent, thick-walled blocky Solanaceous vegetable prized in fresh urban retail, hotels, and high-tech protected cultivation.',
      botanicalName: 'Capsicum annuum L. var. grossum',
      family: 'Solanaceae',
      origin: 'Tropical South and Central America',
      economicImportance:
        'Highest-grossing protected-cultivation vegetable (colored red/yellow F1 hybrids fetch 2–3× premium over open-field green bell peppers).',
      climateRequirements:
        'Distinctly cooler optimum than hot chilli: 18–26 °C day and 15–18 °C night; temperatures >32 °C abort buds and cause small pointed deformed fruits, while bright harsh sun causes white sunscald.',
      soilRequirements:
        'Well-drained, friable sandy loam or coco-peat/vermicompost-enriched raised polyhouse media (pH 6.0–6.8, EC < 1.0 dS/m).',
      improvedVarietiesAndHybrids:
        'Open-field green: California Wonder, Yolo Wonder, Arka Mohini, Arka Gaurav (yellow), Arka Basant, Bharat; Protected colored F1 (Red/Yellow/Orange): Indra (green), Orobelle (yellow), Bomby/Bachata/Inspiration-group hybrids.',
      landPreparation:
        'Sterilize polyhouse beds via solarization/formalin or bio-fumigation if continuous cropping; raise 30 cm high wide beds incorporating 30 t FYM + neem cake + Trichoderma + basal nutrients.',
      propagationMethod:
        'Nursery pro-trays inside insect-screened chambers using sterile cocopeat-vermiculite-perlite mix; transplant healthy 30–35 day seedlings.',
      seedRateOrPlantingMaterial:
        '150–200 g F1 hybrid seed/ha (~28,000–35,000 plants/ha in paired polyhouse beds; 350–400 g/ha open field).',
      sowingOrPlantingSeason:
        'Open field: Aug–Oct (Maharashtra/plains) or Mar–May (temperate hills); Naturally Ventilated Polyhouse: August–September or Jan–Feb.',
      spacing:
        '60 × 45 cm (open field) or 45 × 45 cm twin rows on 90 cm polyhouse beds.',
      manuresAndFertilizers:
        'Rich organic basal + water-soluble NPK-Ca-Mg fertigation 2–3 times weekly scaled to flowering and colored fruit maturity (adequate Calcium avoids Blossom End Rot; avoid high salt buildup EC in polyhouses).',
      irrigationManagement:
        'Precision inline drip keeping root zone evenly moist (40–60% water-filled pore space) plus fogging/misting in polyhouses during hot afternoons to keep RH ~60–70% for pollen set.',
      interculturalOperations:
        'Pinch crown flower bud at first Y-fork (essential so bush builds strong roots first!), train polyhouse plants to 2 or 4 main stems on overhead GI wires with plastic clips, and remove weak inner side shoots.',
      weedManagement:
        'Black-silver plastic mulch on beds + insect-proof 40-mesh net house sidewalls block weeds and insect vectors simultaneously.',
      majorPestsAndDiseases:
        'Pests: Yellow broad mite, thrips (vectors TSWV/GBNV), aphids, whitefly, Spodoptera caterpillar. Diseases: Powdery mildew (Leveillula taurica), Phytophthora blight/collar rot, Cercospora frog-eye spot, viral mosaic/ringspot. Practice double-door entry hygiene and yellow/blue sticky traps.',
      harvestingAndMaturity:
        'Harvest green bell peppers at 55–65 DAT when glossy, crisp, and 4-lobed; colored red/yellow fruits require 20–30 extra days on plant until 80–90% full color develops.',
      expectedYield:
        '25–40 tonnes/ha (open-field green cultivars); 70–100+ tonnes/ha in well-managed polyhouses.',
      postHarvestManagement:
        'Snap stems cleanly with secateurs leaving a short smooth pedicel, wipe gently dry, size-grade cleanly by color/weight, and shrink-wrap or pack in ventilated 5–10 kg CFB cartons.',
      storage:
        'Best stored at 7–8 °C and 90–95% RH for 2–3 weeks (<5 °C induces chilling pitting and decay).',
      usesAndNutritionalImportance:
        'Salads, stir-fries, pizzas, continental stuffed peppers, and roasted dips; exceptionally rich in Vitamin C (often >120 mg/100 g in red peppers), Vitamin B6, lutein/zeaxanthin, and beta-carotene.'
    }
  },
  {
    id: 'potato',
    commonName: 'Potato',
    localNames: 'Aloo (Hindi) / Batata (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Solanaceous vegetables',
    linkedCropId: 'crop-potato',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool frost-free bright days & cool nights (15–22 °C for tuberization)',
    seasonSummary: 'Rabi plains (Oct–Nov), Kharif Deccan (Jun–Jul) & Hills (Mar–Apr)',
    maharashtraNotes:
      'Pune (Khed, Ambegaon, Junnar, Manchar) and Satara (Koregaon) produce unique rainy-season Kharif potatoes (Kufri Pukhraj / Kufri Jyoti / Kufri Chipsona) alongside Rabi Deccan crops supplying Mumbai/Pune chips & table mandis.',
    sources: [
      'ICAR–Central Potato Research Institute (CPRI), Shimla — Kufri Cultivars & True Potato Cultivation Manual',
      'MPKV Rahuri — Kharif & Rabi Potato Package of Practices (Khed/Satara Zone)'
    ],
    sections: {
      cropIntroduction:
        'Potato is the world’s #1 non-cereal staple food crop and India’s most productive tuber vegetable, yielding massive carbohydrates, quality protein, and Vitamin C within 75–110 days.',
      botanicalName: 'Solanum tuberosum L.',
      family: 'Solanaceae',
      origin: 'Andes Mountains of Peru and Bolivia (Lake Titicaca basin)',
      economicImportance:
        'Cornerstone of food security and agro-processing across Uttar Pradesh, West Bengal, Bihar, Gujarat, Punjab, and Maharashtra—feeding fresh kitchens, cold storages, French fries, flakes, and crisp wafer chips.',
      climateRequirements:
        'Vegetative haulm grows well at 20–25 °C, whereas tuberization strictly peaks at 15–20 °C night temperatures; night temps >23 °C inhibit starch tuber bulking drastically.',
      soilRequirements:
        'Loose, friable, well-aerated sandy loam to alluvial loam (pH 5.2–6.5 preferred to suppress common scab). Heavy wet clay suffocates tubers and triggers soft rot.',
      improvedVarietiesAndHybrids:
        'Early: Kufri Pukhraj, Kufri Chandramukhi, Kufri Khyati, Kufri Surya (heat-tolerant); Medium/Late & Blight-tolerant: Kufri Jyoti, Kufri Bahar, Kufri Badshah, Kufri Neelkanth (antioxidant purple); Processing (Chips/Fries): Kufri Chipsona-1/3/4, Kufri Frysona, Lady Rosetta, Atlantic.',
      landPreparation:
        'Deep plough, disc, and plank to deep loose clod-free 25 cm tilth; incorporate 20–25 t well-rotted FYM/ha and form ridges at 60 cm spacing (or raised beds for drip/sprinkler).',
      propagationMethod:
        'Certified virus-free whole seed tubers (30–50 g, 3–5 cm diameter) or clean cut pieces treated and suberized (keep whole tubers in rainy Kharif to stop bacterial rot!).',
      seedRateOrPlantingMaterial:
        '2.5–3.5 tonnes certified disease-free seed tubers per hectare (pre-sprouted in diffused cool light 10–14 days for uniform sturdy sprouts).',
      sowingOrPlantingSeason:
        'Indo-Gangetic Rabi: mid-Oct to mid-Nov; Maharashtra Kharif (Pune/Satara rainfed): late June–July and Rabi: Oct–Nov; High Hills: March–April.',
      spacing: '60 × 20 cm (ridge-and-furrow; 5–7 cm planting depth above ridge shoulder).',
      manuresAndFertilizers:
        '25 t FYM/ha basal + CPRI general range ~120–180 kg N, 60–100 kg P2O5, and 100–120 kg K2O/ha (half N + full P & K at planting; remaining N top-dressed at 25–30 DAP earthing-up; Potassium Sulfate improves processing dry matter/chip color; verify via soil test).',
      irrigationManagement:
        'Pre-sprouted tubers need light pre-emergence moisture; critical irrigation stages are stolon initiation (20–25 DAP) and tuber bulking (45–70 DAP). Stop irrigation 10–12 days before harvest so skins set firm.',
      interculturalOperations:
        'Essential earthing-up at 25–30 DAP (cover developing stolons with 10–12 cm fine soil ridge so sunlight cannot turn exposed tubers green/toxic solanine!) and dehaulming (cutting tops) 10 days before harvest to harden skin.',
      weedManagement:
        'Pre-emergence Metribuzin / Pendimethalin per SAU rates or timely manual weeding right before earthing-up.',
      majorPestsAndDiseases:
        'Pests: Aphids (Myzus persicae — vectors PVY/PLRV), potato tuber moth (Phthorimaea operculella), whiteflies, cutworms, white grubs. Diseases: Late blight (Phytophthora infestans — devastating epidemic in cool fog/rain), Early blight (Alternaria solani), Black scurf, Bacterial brown rot, Common scab. Use healthy CPRI-indexed seed and proactive protective sprays per KVK blight forecasts.',
      harvestingAndMaturity:
        'Dig carefully on dry sunny mornings once haulms yellow naturally and skin does not rub off under thumb pressure (75–110 DAP).',
      expectedYield:
        '25–40 tonnes/ha (up to 45 tonnes/ha in irrigated Punjab/Gujarat processing belts).',
      postHarvestManagement:
        'Do NOT leave dug tubers exposed to hot midday sun; shade-cure in heaps for 10–15 days at 15–20 °C to heal harvest scuffs, sort out green/cut/rotted tubers, and pack in breathable 50 kg jute/leno bags.',
      storage:
        'Table potatoes store 6–8 months at 2–4 °C and 90–95% RH; processing chip/fry potatoes MUST be stored strictly at 10–12 °C (with CIPC sprout suppressant per regulations) to prevent cold-induced sweetening that darkens chips.',
      usesAndNutritionalImportance:
        'Boiled, mashed, curried, baked staple, French fries, dehydrated potato flakes, starch, and crisp chips; rich in complex carbohydrates, Vitamin C, Vitamin B6, potassium, and resistant starch.'
    }
  },
  // COLE CROPS (4)
  {
    id: 'cabbage',
    commonName: 'Cabbage',
    localNames: 'Patta Gobhi / Band Gobhi (Hindi) / Kobi (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cole crops',
    linkedCropId: 'crop-cabbage',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool moist temperate & mild winter plains (15–21 °C optimum)',
    seasonSummary: 'Plains: Aug–Nov planting · Hills: Mar–Jun · Mild Deccan: Year-round',
    maharashtraNotes:
      'Pune (Junnar/Ambegaon), Nashik (Sinnar/Niphad), and Satara grow dense green Golden Acre & Saint/Green Express F1 cabbage in mild cool seasons (avoiding March–May heat bolt/rot).',
    sources: [
      'ICAR–IARI Regional Station Katrain & IIVR Varanasi — Cole Crops Cultivation Manual',
      'MPKV Rahuri — Rabi Cabbage Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Cabbage is an economically vital leafy Brassicas head vegetable ("Cole crop") forming tight overlapping chlorophyll-rich head rosettes valued for year-round transport durability and crisp nutrition.',
      botanicalName: 'Brassica oleracea L. var. capitata',
      family: 'Brassicaceae (Cruciferae)',
      origin: 'Western Europe and Mediterranean Coast (from wild Brassica oleracea)',
      economicImportance:
        'High-tonnage leafy winter staple widely grown by smallholders across West Bengal, Odisha, Bihar, Assam, Gujarat, and Maharashtra for fresh wholesale markets and shredded fast-food chains.',
      climateRequirements:
        'Cool moist climate (15–21 °C optimum for compact head formation); temperatures above 26–28 °C make heads loose, pungent, and vulnerable to soft rot and Diamondback moth spikes.',
      soilRequirements:
        'Well-drained fertile sandy loam (early crops) to heavy clay loam rich in organic humus (pH 6.0–6.8; acidic soils <5.5 risk clubroot disease).',
      improvedVarietiesAndHybrids:
        'Open-pollinated: Golden Acre (early), Pride of India, Pusa Mukta (black-rot resistant), Pusa Drumhead, Pusa Ageti; Commercial F1 Hybrids: Green Express, Green Challenger, Rareball, Pusa Cabbage Hybrid-1, Red Acre / Primero (red cabbage).',
      landPreparation:
        'Deep plough + cross-harrow incorporating 20–25 t FYM/ha, and form flat beds, ridges/furrows, or raised drip beds.',
      propagationMethod:
        'Raised nursery bed or pro-tray seedlings transplanted at 25–30 days (4–5 true-leaf stage, hardened 4–5 days prior to lifting).',
      seedRateOrPlantingMaterial:
        '250–300 g F1 hybrid seed/ha or 400–500 g open-pollinated seed/ha (~37,000–49,000 seedlings/ha).',
      sowingOrPlantingSeason:
        'Early crop: August–September; Main Rabi plains: October–November; Temperate hills: March–June.',
      spacing: '45 × 45 cm (early compact heads) or 60 × 45 cm (late large Drumhead hybrids).',
      manuresAndFertilizers:
        '20–25 t FYM/ha basal + general recommendation ~120–150 kg N, 60–80 kg P2O5, and 60–80 kg K2O/ha (half N + full P & K at transplanting; remaining N split at 25 and 45 DAT) plus Boron/Molybdenum in deficient soils; verify via soil test.',
      irrigationManagement:
        'Shallow fibrous roots demand regular light moisture every 5–7 days; sudden heavy irrigation after dry spells splits mature tight heads.',
      interculturalOperations:
        'Shallow hoeing & light earthing-up at 3–4 weeks to keep stems upright under heavy head weight; avoid deep tillage near shallow surface roots.',
      weedManagement:
        '2 shallow hand weedings in first 40 days before wide outer wrapper leaves shade soil completely.',
      majorPestsAndDiseases:
        'Pests: Diamondback moth (Plutella xylostella — #1 pest), cabbage butterfly (Pieris brassicae), cabbage aphid (Brevicoryne brassicae), painted bug. Diseases: Black rot (Xanthomonas campestris pv. campestris — V-shaped yellow leaf margins), clubroot, damping-off, Alternaria leaf spot. Mustard trap crops (every 15–20 rows) + Bt (Bacillus thuringiensis) + hot-water seed treatment (50 °C for 25 min) control threats cleanly.',
      harvestingAndMaturity:
        'Cut firm tight heads with 2–3 protective outer green wrapper leaves at 70–100 DAT before heads crack or bolt.',
      expectedYield:
        '25–35 tonnes/ha (OP Golden Acre); 45–60 tonnes/ha in irrigated F1 hybrid fields.',
      postHarvestManagement:
        'Trim ragged outer soiled leaves keeping 2–3 tight guard leaves, hydro-cool or shade-cool immediately, and transport stacked neatly in ventilated mesh sacks/crates.',
      storage:
        'Compact winter heads store reliably for 4–8 weeks (up to 3–4 months for dense late types) at 0–1 °C and 95–98% RH.',
      usesAndNutritionalImportance:
        'Fresh slaws/salads, stir-fried sabzi, momos/spring-roll fillings, fermented sauerkraut; high in Vitamin C, Vitamin K, glucosinolates/sulforaphane, folate, and low-calorie dietary fiber.'
    }
  },
  {
    id: 'cauliflower',
    commonName: 'Cauliflower',
    localNames: 'Phool Gobhi (Hindi) / Flower / Phulavar (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cole crops',
    linkedCropId: 'crop-cauliflower',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Exact maturity-group thermal window (Early 20–27 °C; Late 10–16 °C)',
    seasonSummary: 'Early (Jun–Jul), Mid (Aug–Oct) & Late/Snowball (Oct–Dec)',
    maharashtraNotes:
      'Nashik, Pune, Satara, and Nagpur plant early & mid-maturity tropical Indian hybrids (Pusa Meghna, Pusa Sharad, Madhuri/Barkha types) tailored carefully to seasonal temperature windows to avoid premature "buttoning".',
    sources: [
      'ICAR–IARI New Delhi (Division of Vegetable Science) — Maturity-Group Cauliflower Manual',
      'ICAR–IIVR Varanasi & MPKV Rahuri — Phool Gobhi Production Advisory'
    ],
    sections: {
      cropIntroduction:
        'Cauliflower is India’s prized Brassica inflorescence ("curd") vegetable whose year-round production relies uniquely on matching specific Indian & European maturity groups accurately to regional temperature regimes.',
      botanicalName: 'Brassica oleracea L. var. botrytis',
      family: 'Brassicaceae',
      origin: 'Mediterranean Region (Cyprus / Southern Europe; tropical Indian types evolved locally)',
      economicImportance:
        'Ranks among India’s top five cash vegetables across Uttar Pradesh, Bihar, West Bengal, Maharashtra, and Haryana—delivering premium early-season autumn prices and frozen IQF florets.',
      climateRequirements:
        'Strict thermal sensitivity: Early tropical lines initiate curds at 20–27 °C, Mid-season at 16–20 °C, while Snowball temperate lines need cool 10–16 °C. Wrong planting date causes loose "ricy", "fuzzy", or miniature "button" curds!',
      soilRequirements:
        'Fertile, well-drained loam rich in organic matter (pH 6.0–7.0); highly sensitive to Boron (hollow browned stem) and Molybdenum ("whiptail" strap leaves) deficiencies on very light or acid soils.',
      improvedVarietiesAndHybrids:
        'Early Group (Sep–Oct): Pusa Early Synthetic, Pusa Meghna, Kashi Kunwari, Sabour Agrim; Mid-Group (Nov–Jan): Pusa Sharad, Pusa Paushja, Pusa Shukti, Improved Japanese; Late / Snowball (Jan–Mar): Pusa Snowball K-1, Pusa Snowball KT-25, Dania.',
      landPreparation:
        'Deep plough + 25 t well-decomposed FYM/ha; shape ridges or raised beds (critical drainage for June/August monsoon early plantings).',
      propagationMethod:
        'Raised solarized nursery beds or cocopeat pro-trays; transplant strictly 25–30 day healthy seedlings (over-aged nursery seedlings trigger premature "buttoning"!).',
      seedRateOrPlantingMaterial:
        '250–350 g F1 hybrid seed/ha or 400–600 g OP seed/ha (use slightly higher 600–700 g/ha for early monsoon group).',
      sowingOrPlantingSeason:
        'Early group: May–July sowing; Mid-early / Mid group: Aug–Oct sowing; Late Snowball group: Oct–Nov sowing (Mar–May in Himalayan hills).',
      spacing: '45 × 45 cm (Early compact plants) or 60 × 45 cm (Mid & Snowball lines).',
      manuresAndFertilizers:
        '25 t FYM/ha basal + ~120–150 kg N, 60–80 kg P2O5, 60–80 kg K2O/ha split at planting, 25 DAT, and 45 DAT; add ~10–15 kg Borax/ha and Sodium Molybdate (only if soil/deficiency test confirms—never starve N early!).',
      irrigationManagement:
        'Steady moisture throughout vegetative growth and curd initiation; moisture drought causes stunted button curds whereas heavy stagnation triggers black rot.',
      interculturalOperations:
        'CRITICAL BLANCHING: Tie or break outer wrapper leaves loosely over emerging snow-white curds 4–5 days before harvest (except self-blanching varieties) so harsh UV sun cannot turn curds yellow-brown.',
      weedManagement:
        'Shallow hand hoeing at 20 and 40 DAT avoiding injury to shallow feeder roots; ridge earth gently around stem.',
      majorPestsAndDiseases:
        'Pests: Diamondback moth, tobacco caterpillar (Spodoptera litura), cabbage aphid, painted bug. Diseases: Downy mildew, black rot (Xanthomonas), Alternaria curd brown spot, damping-off, plus physiological disorders (Whiptail/Mo, Browning/B, Buttoning/N-stress). Use hot-water seed dip (50 °C, 25 min) and SAU IPM.',
      harvestingAndMaturity:
        'Cut firm, compact snow-white curds cleanly along with a protective jacket ring of trimmed inner wrapper leaves before curd florets separate ("ricey" over-maturity).',
      expectedYield:
        '15–22 tonnes/ha (early group); 25–35 tonnes/ha (mid & late Snowball F1 hybrids).',
      postHarvestManagement:
        'Trim protruding leaves slightly above curd dome for natural transit cushion, cool quickly out of direct sun, and pack single/double face-to-face in ventilated bamboo/plastic crates.',
      storage:
        'Fresh trimmed curds store 2–4 weeks strictly at 0–1 °C and 95% RH; ambient shelf life is only 2–3 days.',
      usesAndNutritionalImportance:
        'Aloo-gobhi curries, parathas, pakoras, pickles, frozen florets, and low-carb riced cauliflower; abundant in Vitamin C, Vitamin K, choline, folate, and glucosinolate antioxidants.'
    }
  },
  {
    id: 'broccoli',
    commonName: 'Broccoli (Sprouting Broccoli)',
    localNames: 'Hari Gobhi (Hindi) / Broccoli (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cole crops',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool mild climate (15–22 °C day, 10–15 °C night)',
    seasonSummary: 'Plains/Deccan: Sep–Nov planting · Hills: Mar–Jul',
    maharashtraNotes:
      'Pune (Mulshi, Maval, Junnar), Nashik, Satara, and Mahabaleshwar grow green heading F1 broccoli (Sakata Green Magic / Lucky / Palam Samridhi) directly for Mumbai/Pune supermarkets, hotels, and gourmet export boxes.',
    sources: [
      'ICAR–IARI Katrain & CSK HPKV Palampur — Sprouting Broccoli (Pusa KTS-1 / Palam Samridhi) Guide',
      'ICAR–IIVR Varanasi Exotic Cole Crops Bulletin'
    ],
    sections: {
      cropIntroduction:
        'Sprouting Broccoli is a fast-growing, nutritionally dense green Cole crop prized for tender edible flower-bud clusters (main apical dome plus secondary axillary spears) rich in sulforaphane.',
      botanicalName: 'Brassica oleracea L. var. italica',
      family: 'Brassicaceae',
      origin: 'Eastern Mediterranean and Italy (Etruscan/Roman horticultural selection)',
      economicImportance:
        'High-margin urban & peri-urban cash vegetable commanding 2–3× cauliflower farmgate rates in metro supermarkets, hospitality chains, and IQF frozen packs.',
      climateRequirements:
        'Optimal head firmness develops at 15–22 °C days and 10–15 °C nights; heatwaves >26–28 °C rush heads into premature loose yellow flower opening.',
      soilRequirements:
        'Rich, deep, well-drained loam (pH 6.0–6.8) supplied with generous compost and adequate Boron/Molybdenum.',
      improvedVarietiesAndHybrids:
        'Indian public cultivars: Palam Samridhi, Pusa KTS-1 (IARI), Punjab Broccoli-1; Popular commercial F1 green heading hybrids: Green Magic, Fiesta, Marathon, Centauro, Imperial.',
      landPreparation:
        'Plough finely incorporating 25 t FYM/ha + neem cake, and lay 90 cm raised drip beds (with or without black mulch depending on local heat).',
      propagationMethod:
        'Nursery pro-tray seedlings transplanted carefully at 25–28 days (4–5 true leaves) so taproots suffer minimal check.',
      seedRateOrPlantingMaterial:
        '250–300 g F1 hybrid seed/ha (~32,000–37,000 plants/ha).',
      sowingOrPlantingSeason:
        'September–November in Maharashtra & North/Central plains; March–June in temperate hills.',
      spacing: '45 × 45 cm or 60 × 45 cm.',
      manuresAndFertilizers:
        '25 t FYM/ha + ~120–150 kg N, 60–80 kg P2O5, and 60–80 kg K2O/ha split at basal, 25 DAT, and 45 DAT plus foliar Boron (prevents hollow-stem core rot; adjust to soil test).',
      irrigationManagement:
        'Even drip irrigation every 4–6 days keeps head buds tightly beaded and crisp without bitterness.',
      interculturalOperations:
        'Shallow weeding and gentle earthing-up at 25 DAT; in multi-spear cultivars like Palam Samridhi, after cutting the central head cleanly on a slant, keep feeding to harvest a profitable second flush of axillary side-shoots!',
      weedManagement: '2 shallow hoeings or silver-black mulch along raised drip beds.',
      majorPestsAndDiseases:
        'Pests: Diamondback moth, cabbage aphid (hide easily inside tight broccoli florets—scout diligently!), painted bug, Spodoptera. Diseases: Black rot, downy mildew, Alternaria dark spot, stem hollowness (Boron deficiency). Favor Bt/neem biopesticides cleanly respecting harvest intervals.',
      harvestingAndMaturity:
        'Harvest in cool morning at 65–80 DAT with a crisp ~15 cm stalk when dark-green flower buds remain tightly closed and dome feels solid (BEFORE any yellow petals peek out!).',
      expectedYield:
        '15–22 tonnes/ha main compact central domes (up to 25 t/ha including side-spear harvests).',
      postHarvestManagement:
        'Broccoli respires very rapidly—hydro-cool or top-ice/pre-cool down to 0–2 °C within 2 hours of cutting, grade by head diameter, and wrap in breathable micro-perforated cling/boxes.',
      storage:
        'Holds 10–21 days strictly at 0–1 °C and 95–98% RH (yellows and wilts within 24–36 hours at warm ambient market shelves).',
      usesAndNutritionalImportance:
        'Steamed salads, stir-fries, pasta, cream soups, and roasted florets; superstar functional food dense in glucoraphanin/sulforaphane, Vitamin C, Vitamin K, folate, iron, and lutein.'
    }
  },
  {
    id: 'knol-khol',
    commonName: 'Knol-Khol (Kohlrabi / Gantha Gobhi)',
    localNames: 'Ganth Gobhi (Hindi) / Naval Kol (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cole crops',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool winter climate (15–22 °C optimum)',
    seasonSummary: 'Plains/Maharashtra: Sep–Nov planting · Hills: Mar–Jul · Quick 55–70 days',
    maharashtraNotes:
      'Pune, Nashik, Satara, and Kolhapur kitchen & urban belts value White Vienna and Purple Vienna Naval Kol as a rapid 55-day intercrop between slower vegetables.',
    sources: [
      'ICAR–IARI Katrain & TNAU Coimbatore — Knol-Khol (White Vienna / Purple Vienna) Package of Practices',
      'ICAR–IIVR Varanasi Cool-Season Cole Crops Manual'
    ],
    sections: {
      cropIntroduction:
        'Knol-Khol (Kohlrabi) is the fastest-maturing Cole crop grown for its tender, apple-like crisp swollen above-ground stem ("knob") rather than head or curd.',
      botanicalName: 'Brassica oleracea L. var. gongylodes',
      family: 'Brassicaceae',
      origin: 'Northern and Western Europe (Mediterranean–Alpine selection)',
      economicImportance:
        'Fast 55–65 day winter cash crop prized as an ultra-early intercrop and regional staple across Kashmir (Haak/Monj-haak), Maharashtra (Naval Kol), Karnataka, and Assam.',
      climateRequirements:
        'Thrives in cool mild weather (15–22 °C); mild frost tolerates better than cabbage, though hot dry weather (>26 °C) turns knobs fibrous/woody quickly.',
      soilRequirements:
        'Well-drained fertile sandy loam to medium loam (pH 6.0–7.0) with steady organic matter.',
      improvedVarietiesAndHybrids:
        'White Vienna (dominant crisp pale-green globe), Purple Vienna (striking violet skin, creamy tender interior), King of North, Large Green, Palam Tender Knob, Winner (F1).',
      landPreparation:
        'Plough and harrow to fine friable tilth incorporating 20 t well-rotted FYM/ha; shape flat beds or narrow ridges.',
      propagationMethod:
        'Nursery seed raising (transplant 25-day seedlings) OR precision direct line sowing thinned cleanly early.',
      seedRateOrPlantingMaterial:
        '800 g–1.2 kg seed/ha (transplanted nursery method) or 1.5–2.0 kg/ha (direct sowing).',
      sowingOrPlantingSeason:
        'September–November in plains and Deccan Maharashtra; March–July in hills (two crops in Kashmir).',
      spacing: '30 × 20 cm or 30 × 25 cm (compact upright rosette ideal for close spacing & intercropping).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~80–100 kg N, 50–60 kg P2O5, and 50–60 kg K2O/ha (half N + full P & K at planting, balance N top-dressed at 25 DAT; verify via soil test).',
      irrigationManagement:
        'Uniform shallow irrigation every 6–8 days keeps swollen knobs juicy and tender; irregular wet/dry stresses cause knob cracking and woodiness.',
      interculturalOperations:
        'Shallow surface weeding and very light soil firming around base (never bury the swollen stem knob in soil during earthing-up!).',
      weedManagement: '2 light manual weedings at 15 and 30 DAT.',
      majorPestsAndDiseases:
        'Pests: Diamondback moth, cabbage aphid, sawfly, painted bug. Diseases: Black rot, Alternaria leaf spot, damping-off. Because maturity takes only 55–65 days, avoid persistent synthetic insecticides and stick to neem/Bt sprays.',
      harvestingAndMaturity:
        'Harvest promptly at 55–70 DAT when tender knobs reach 6–8 cm diameter (~150–250 g) BEFORE skin thickens and internal pith turns fibrous/woody.',
      expectedYield: '18–28 tonnes/ha fresh marketable trimmed knobs.',
      postHarvestManagement:
        'Wash soil dust gently, keep 4–5 fresh green upper petiole leaves attached for crisp local markets (or trim cleanly for supermarkets), and tie in bundles/crates.',
      storage:
        'Topped clean knobs keep 3–4 weeks at 0–1 °C and 95% RH; bunched with leaves holds 5–7 days cool.',
      usesAndNutritionalImportance:
        'Diced sabzi, Kashmiri monj-haak stews, sambar, grated slaws, and mild pickles; rich in Vitamin C, potassium, Vitamin B6, dietary fiber, and Brassica glucosinolates.'
    }
  }
];
