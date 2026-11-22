import type { HorticultureCropProfile } from '../../types';

export const VEGETABLE_CUCURBIT_LEGUME_OTHER: HorticultureCropProfile[] = [
  // CUCURBITACEOUS VEGETABLES (8 + shared Watermelon = 9 total)
  {
    id: 'cucumber',
    commonName: 'Cucumber',
    localNames: 'Kheera (Hindi) / Kakdi (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    linkedCropId: 'crop-cucumber',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm humid & mild dry tropics (20–32 °C)',
    seasonSummary: 'Summer (Jan–Mar), Kharif (Jun–Jul) & Polyhouse Year-round',
    maharashtraNotes:
      'Pune (Junnar/Narayangaon/Baramati), Nashik, and Satara dominate both open-field Poona Kheera / Phule Shubhangi / Himangi and naturally ventilated polyhouse parthenocarpic (seedless) European F1 mini-cucumbers.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Uday / Pusa Barkha / Parthenocarpic Polyhouse Lines) — Cucumber Manual',
      'MPKV Rahuri — Himangi, Phule Shubhangi & Protected Kakdi Advisory'
    ],
    sections: {
      cropIntroduction:
        'Cucumber is India’s fastest-fruiting trailing/climbing Cucurbitaceous salad vegetable, spanning crisp open-field Indian Kheera/Kakdi cultivars and high-yield greenhouse parthenocarpic (seedless) gynoecious hybrids.',
      botanicalName: 'Cucumis sativus L.',
      family: 'Cucurbitaceae',
      origin: 'Northern India (Himalayan foothills)',
      economicImportance:
        'Essential high-turnover summer/monsoon fresh salad cash crop, gherkin export pickling industry in Karnataka/Tamil Nadu, and protected polyhouse staple supplying hotels.',
      climateRequirements:
        'Grows vigorously at 20–32 °C; frost kills vines cleanly, while extreme dry heat >38 °C turns open-field fruits bitter (cucurbitacin) unless irrigated uniformly.',
      soilRequirements:
        'Loose, well-drained sandy loam to rich silt loam (pH 6.0–7.0) with high humus; sensitive to prolonged monsoon root waterlogging.',
      improvedVarietiesAndHybrids:
        'Open-field: Poona Kheera, Himangi (white-skinned crisp Maharashtra — MPKV), Phule Shubhangi, Pusa Uday, Pusa Barkha (kharif tolerant), Japanese Long Green, Swarna Ageti; Polyhouse Gynoecious/Parthenocarpic: Pusa Parthenocarpic Cucumber-6, Hilton/Multistar/Kian F1 types.',
      landPreparation:
        'Deep plough + 20 t well-rotted compost/ha; prepare 90 cm raised drip beds covered with silver-black plastic mulch (or hill channels at 1.5 m spacing) with bamboo/GI wire trellis for clean hanging straight fruits.',
      propagationMethod:
        'Direct hill sowing (2–3 seeds/hill thinned to 1–2) or 12-day cocopeat pro-tray transplants for expensive F1 polyhouse seeds.',
      seedRateOrPlantingMaterial:
        '2.5–3.5 kg open-pollinated seed/ha; ~600–800 g F1 hybrid seed/ha (single seed/hill on drip beds).',
      sowingOrPlantingSeason:
        'Summer: Jan–Mar; Kharif: Jun–Jul; Polyhouse protected: multiple 90-day crops year-round.',
      spacing: '1.5 × 0.45–0.60 m (trellised beds) or 1.5–2.0 × 0.9 m (open ground creeping vines).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~80–100 kg N, 50–60 kg P2O5, and 50–60 kg K2O/ha split carefully across basal, vining (25 DAS), and weekly pickings (polyhouse fertigation scales K:Ca higher at fruiting; verify via soil test).',
      irrigationManagement:
        'High water content (>95%) demands gentle uniform moisture every 2–4 days in summer—never stress fruits mid-growth or bitter crooked ends develop.',
      interculturalOperations:
        'Trellising on vertical nylon netting/stakes doubles straight Grade-A fruits and curbs soil-belly rot; in polyhouse parthenocarpic hybrids prune side shoots cleanly up to 45 cm height and allow 1–2 fruits per node without honeybees.',
      weedManagement: 'Silver-black mulch on beds + shallow furrow weeding before canopy covers alleys.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle, melon fruit fly (Bactrocera cucurbitae), thrips, whitefly, serpentine leaf miner, red spider mite (polyhouse). Diseases: Downy mildew (Pseudoperonospora cubensis — #1 humid threat), powdery mildew, Cucumber Mosaic Virus (CMV), angular leaf spot. Use cue-lure traps and morning-only non-bee-toxic IPM.',
      harvestingAndMaturity:
        'Pick tender immature crisp fruits at 45–55 DAS every 2–3 days before seeds stiffen and skin yellows (leaving mature seeds on vine stops new female blooms!).',
      expectedYield:
        '15–25 tonnes/ha (open field OP); 40–55 t/ha (trellised open F1); 90–120+ t/ha annually across multi-cycle polyhouses.',
      postHarvestManagement:
        'Handle without scratching delicate skin spines, hydro-cool or shade-pack quickly in perforated crates/plastic liners.',
      storage:
        'Optimal 10–12 °C and 90–95% RH for 10–14 days (<7 °C causes watery chilling pitting and rapid decay).',
      usesAndNutritionalImportance:
        'Fresh crisp salads, raita, sandwiches, pickled gherkins, and skincare hydration; ~95% water plus Vitamin K, potassium, silica, and cooling antioxidants.'
    }
  },
  {
    id: 'bottle-gourd',
    commonName: 'Bottle Gourd',
    localNames: 'Lauki / Dudhi / Ghiya (Hindi) / Dudhi Bhopala (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm tropical & frost-free subtropical (24–35 °C)',
    seasonSummary: 'Summer (Jan–Mar), Kharif (Jun–Jul) & Mild Rabi (Oct–Nov)',
    maharashtraNotes:
      'Pune, Nashik, Satara, and Nagpur cultivate Samrat, Pusa Naveen, and Warad-type long cylindrical Dudhi Bhopala vertically on bamboo mandap / bower trellises for blemish-free exportable green cylinders.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Naveen / Pusa Samridhi) & ICAR–IIVR Varanasi (Kashi Ganga) — Bottle Gourd Guide',
      'MPKV Rahuri — Samrat & Trellised Dudhi Bhopala Advisory'
    ],
    sections: {
      cropIntroduction:
        'Bottle Gourd (Calabash / Lauki / Dudhi Bhopala) is a vigorous trailing or mandap-climbing Cucurbitaceous staple prized across Indian kitchens for light digestibility and high summer/monsoon yield stability.',
      botanicalName: 'Lagenaria siceraria (Molina) Standl.',
      family: 'Cucurbitaceae',
      origin: 'Tropical Africa (one of humanity’s earliest domesticated vessel gourds)',
      economicImportance:
        'High-tonnage smallholder vegetable supplying continuous twice-weekly mandis year-round in mild zones and supporting lauki-barfi/sweet & juice outlets.',
      climateRequirements:
        'Warm sunny weather (24–35 °C); cold <12 °C slows vine growth and suppresses female flowers opening at dusk/night.',
      soilRequirements:
        'Deep, fertile, well-drained sandy loam to medium alluvial/black loam (pH 6.0–7.5) enriched with decomposed compost.',
      improvedVarietiesAndHybrids:
        'Long Cylindrical: Pusa Naveen, Pusa Samridhi, Pusa Santushti, Kashi Ganga, Arka Bahar, Samrat (MPKV), Narendra Rashmi; Round/Club: Pusa Sandesh, Kashi Bahar; Commercial F1 long hybrids (Warad/Sarita/Mahi-type).',
      landPreparation:
        'Plough thoroughly, incorporate 20–25 t well-decomposed FYM/ha, and lay 2.5–3.0 m raised beds with bamboo/GI bower ("mandap") overhead trellis (2 m height) for clean hanging straight fruits.',
      propagationMethod:
        'Direct hill sowing (soak hard thick seed coats 12–24 hours in water prior to dibbling) or 12-day pro-tray nursery plugs.',
      seedRateOrPlantingMaterial: '2.5–3.5 kg OP seed/ha or 1.2–1.5 kg F1 hybrid seed/ha.',
      sowingOrPlantingSeason:
        'Summer: January–March; Kharif: June–July; Frost-free Deccan/South winter: October–November.',
      spacing: '2.5–3.0 m rows × 0.75–1.0 m plants along trellis/beds.',
      manuresAndFertilizers:
        '25 t FYM/ha basal + general range ~80–100 kg N, 50 kg P2O5, and 50 kg K2O/ha (half N + full P & K basal; remaining N split at 25 and 45 DAS; verify via soil test).',
      irrigationManagement:
        'Regular drip/channel moisture every 4–6 days in summer (rainfed in Kharif except during mid-monsoon dry spells); avoid stagnant water at stem collar.',
      interculturalOperations:
        'Mandap/bower staking keeps vines off wet monsoon soil and makes fruits hang straight naturally; pinch main shoot tip at 6–8 nodes (3G pruning!) to stimulate fruit-bearing secondary & tertiary lateral vines.',
      weedManagement: '2 shallow hand weedings in first month before broad vine canopy shades soil.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle, melon fruit fly (severe egg-laying sting on young ovaries!), mirid bug, aphids. Diseases: Downy mildew, powdery mildew, anthracnose, bottle gourd mosaic virus. Hang cue-lure fruit fly traps and avoid bitter stress (never market bitter lauki!).',
      harvestingAndMaturity:
        'Harvest tender smooth pale-green fruits at 55–70 DAS (30–40 cm length, soft velvety skin yielding gently to thumbnail pressure) leaving a 3–4 cm stalk before seeds harden.',
      expectedYield:
        '25–35 tonnes/ha (open field OP); 45–60 tonnes/ha on overhead mandap F1 hybrids.',
      postHarvestManagement:
        'Handle very gently (thumbnail bruises turn black within 12 hours!), wrap or cushion between paddy straw/kraft paper inside airy crates.',
      storage:
        'Holds 10–14 days at 8–10 °C and 90–95% RH; stays market-fresh 3–5 days in cool shade.',
      usesAndNutritionalImportance:
        'Lauki dal/sabzi, kofta, raita, dudhi halwa, and morning wellness juice (strictly verify sweet taste before juicing—never consume bitter cucurbitacin fruits!); ~94% water, low calorie, Vitamin C, potassium, and choline.'
    }
  },
  {
    id: 'bitter-gourd',
    commonName: 'Bitter Gourd',
    localNames: 'Karela (Hindi) / Karle (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm humid tropical & frost-free summer (24–35 °C)',
    seasonSummary: 'Summer (Jan–Mar) & Kharif (Jun–Jul) · Harvest starts ~55–65 days',
    maharashtraNotes:
      'Pune, Nashik, Solapur, Jalgaon, and Kolhapur commercialize dark-green spiny Phule Green Gold / Hirkani (MPKV Rahuri) and Abhishek/Pali-type F1 hybrids vertically on vertical GI-wire kniffin trellises.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Do Mausami / Pusa Vishesh) & IIVR Varanasi (Kashi Mayuri) — Bitter Gourd Guide',
      'MPKV Rahuri — Phule Green Gold & Hirkani Karle Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Bitter Gourd (Karela / Balsam Pear) is India’s highest-value medicinal-cum-culinary Cucurbitaceous vine, treasured for tender tuberculate green pods and glycemic-modulating charantin/momordicin bioactives.',
      botanicalName: 'Momordica charantia L.',
      family: 'Cucurbitaceae',
      origin: 'Tropical Asia / Indo-Burma region',
      economicImportance:
        'Commands steady premium pricing across fresh urban mandis, air-cargo Middle East/UK ethnic exports, and booming diabetic karela juice & dehydrated chip industries.',
      climateRequirements:
        'Thrives in warm weather (24–35 °C); germinates poorly below 18 °C (soak seeds overnight in warm water during Jan sowing!).',
      soilRequirements:
        'Well-drained sandy loam to rich medium silt loam (pH 6.0–7.0) with abundant compost and zero standing water.',
      improvedVarietiesAndHybrids:
        'Maharashtra/MPKV: Phule Green Gold, Hirkani, Phule Ujwala; ICAR/Public: Pusa Do Mausami, Pusa Vishesh, Arka Harit (short spindle), Kashi Mayuri, Priya (long green), CO-1; Commercial dark-spiny F1s: Abhishek/Pali/Aman Shree groups.',
      landPreparation:
        'Deep plough + incorporate 20–25 t FYM/ha + neem cake; shape 1.5–2.0 m raised drip beds with silver-black mulch and erect vertical bamboo-wire kniffin trellis (1.8 m height).',
      propagationMethod:
        'Direct hill sowing (soak thick grooved seeds 12–18 hours in tepid water and wrap in damp gunny cloth 24 hours until radical peeks) OR pro-tray transplanting.',
      seedRateOrPlantingMaterial: '3.5–5.0 kg OP seed/ha or 1.5–2.5 kg F1 hybrid seed/ha.',
      sowingOrPlantingSeason:
        'Kharif: June–July; Summer: January–March; Mild South/Deccan: October–November.',
      spacing: '1.5–2.0 m rows × 45–60 cm plants on vertical trellis.',
      manuresAndFertilizers:
        '25 t FYM/ha basal + general range ~80–100 kg N, 50 kg P2O5, and 50–60 kg K2O/ha split cleanly across basal, 30 DAS vining, and every 3rd week of harvest (verify via soil test).',
      irrigationManagement:
        'Steady light drip every 3–5 days in summer and rainfed with emergency supplementation in Kharif.',
      interculturalOperations:
        'Train young tendrils cleanly up vertical plastic/jute strings onto 3-tier trellis wires; remove weak side-shoots below 45 cm for airflow and cleaner fruit-fly spotting.',
      weedManagement: 'Silver-black plastic mulch on beds + shallow inter-row hoeing before canopy closes.',
      majorPestsAndDiseases:
        'Pests: Melon fruit fly (Bactrocera cucurbitae — #1 cause of curled maggot-rotted karela!), red pumpkin beetle, epilachna beetle, aphids, mites. Diseases: Downy mildew, powdery mildew, bitter gourd yellow mosaic virus (whitefly-borne). Use cue-lure traps + food-bait traps + fruit bagging for export grades.',
      harvestingAndMaturity:
        'Pick crisp dark/bright-green fruits every 2–3 days at 55–65 DAS BEFORE ridges spread apart or skin turns orange-yellow and pops open.',
      expectedYield:
        '12–18 tonnes/ha (OP varieties); 22–32 tonnes/ha on irrigated vertical trellis F1 hybrids.',
      postHarvestManagement:
        'Harvest early morning, wipe dry gently, separate yellow/fruit-fly stung fruits immediately, and pack in ventilated CFB boxes or crates lined with soft paper.',
      storage:
        'Stores 2–3 weeks cleanly at 10–12 °C and 85–90% RH (yellows rapidly if stored with ethylene-emitting ripe fruits!).',
      usesAndNutritionalImportance:
        'Stuffed bharwan karela, crispy fried chips, karle pickles, and cold-pressed wellness juice; rich in Vitamin C, folate, iron, potassium, charantin, and polypeptide-p.'
    }
  },
  {
    id: 'ridge-gourd',
    commonName: 'Ridge Gourd',
    localNames: 'Torai / Kali Tori (Hindi) / Dodka (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm humid tropical monsoon & summer (24–35 °C)',
    seasonSummary: 'Kharif (Jun–Jul) & Summer (Jan–Mar) · Harvest starts ~55 days',
    maharashtraNotes:
      'Pune, Nashik, Solapur, Satara, and Konkan grow Phule Sucheta (MPKV) and Konkan Harita (BSKKV) plus Naga/Mayuri-type F1 long ribbed Dodka on overhead mandap trellises.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Nasdar / Pusa Nutan) & IIHR (Arka Sumeet / Arka Prasan) — Ridge Gourd Manual',
      'MPKV Rahuri & Dr. BSKKV Dapoli — Phule Sucheta & Konkan Harita Dodka Guide'
    ],
    sections: {
      cropIntroduction:
        'Ridge Gourd (Ribbed Luffa / Torai / Dodka) is a fast-growing warm-season Cucurbitaceous climbing vine celebrated across Indian households for ten sharp longitudinal fruit ribs enclosing delicate low-calorie white flesh.',
      botanicalName: 'Luffa acutangula (L.) Roxb.',
      family: 'Cucurbitaceae',
      origin: 'India (Primary center of domestication)',
      economicImportance:
        'Low-input hardy cash vine suited to both small farm mandap trellises and homestead arbors across Maharashtra, Uttar Pradesh, Karnataka, Telangana, and West Bengal.',
      climateRequirements:
        'Warm humid tropical climate (24–35 °C); excessive dry heat >40 °C increases male flowers at expense of female flowers, while cool weather (<15 °C) slows emergence.',
      soilRequirements:
        'Well-drained fertile sandy loam to medium alluvial/black loam (pH 6.0–7.0) with good organic humus.',
      improvedVarietiesAndHybrids:
        'Maharashtra: Phule Sucheta (MPKV), Konkan Harita (BSKKV); ICAR Public: Pusa Nasdar, Pusa Nutan, Arka Sumeet, Arka Prasan, Kashi Shivani, CO-1, Jaipuri Long (satputia cluster types); Commercial long F1s (Naga/Pallavi types).',
      landPreparation:
        'Deep plough + incorporate 15–20 t well-rotted FYM/ha; shape 1.5–2.0 m raised beds/ridges and erect vertical or overhead bamboo-wire mandap trellis.',
      propagationMethod: 'Direct hill sowing (2 seeds/hill thinned to 1) or short 12-day pro-tray nursery.',
      seedRateOrPlantingMaterial: '3.0–4.0 kg OP seed/ha (1.5–2.0 kg F1 hybrid seed/ha).',
      sowingOrPlantingSeason: 'Kharif: June–July (main); Summer: January–March.',
      spacing: '1.5–2.0 m rows × 60–75 cm plants along trellis.',
      manuresAndFertilizers:
        '15–20 t FYM/ha basal + ~60–80 kg N, 40–50 kg P2O5, and 40–50 kg K2O/ha (half N + full P & K basal, balance N split at 25 and 45 DAS; verify via soil test).',
      irrigationManagement:
        'Irrigate every 4–6 days during dry summer; mainly rainfed in Kharif with drainage furrows during cloudbursts.',
      interculturalOperations:
        'Train vines vertically on trellis so fruits hang straight without bruising ribs on wet ground; note that Ridge Gourd flowers open in late afternoon/evening—spray plant protection strictly early morning or dusk safely.',
      weedManagement: '2 shallow hoeings during first 35 days or plastic bed mulch.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle, melon fruit fly, serpentine leaf miner, pumpkin caterpillar. Diseases: Downy mildew, powdery mildew, anthracnose, mosaic viruses. Use cue-lure traps and clean sanitation.',
      harvestingAndMaturity:
        'Cut tender immature green pods every 2–3 days at 55–65 DAS (before ribs toughen and inner sponge fiber develops—check tender stem snap!).',
      expectedYield:
        '12–16 tonnes/ha (OP varieties); 20–28 tonnes/ha on trellised F1 hybrids.',
      postHarvestManagement:
        'Handle gently without crushing crisp green ridges, wrap or layer cleanly in ventilated crates/baskets lined with soft newspaper.',
      storage:
        'Fresh tender pods hold 7–10 days at 10–12 °C and 90% RH (turn fibrous and dry quickly after 2–3 days at ambient room temperature).',
      usesAndNutritionalImportance:
        'Dodka bharit, turai-chana dal sabzi, and chutneys made from tender ribs; ultra-low calorie, rich in dietary fiber, Vitamin C, zinc, magnesium, and iron.'
    }
  },
  {
    id: 'sponge-gourd',
    commonName: 'Sponge Gourd',
    localNames: 'Nenua / Ghia Torai / Gilki (Hindi) / Ghosale (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm humid monsoon & sunny summer (24–35 °C)',
    seasonSummary: 'Kharif (Jun–Jul) & Summer (Jan–Mar) · Harvest starts ~55 days',
    maharashtraNotes:
      'Nagpur/Vidarbha, Marathwada, Konkan, and Western Maharashtra grow Pusa Chikni / Phule Prajakta (MPKV) smooth-skinned Ghosale on trellises and homestead arbors, plus mature dried loofah bath-scrub sponges.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Chikni / Pusa Supriya / Pusa Sneha) & IIVR (Kashi Divya) — Sponge Gourd Guide',
      'MPKV Rahuri — Phule Prajakta Ghosale Package'
    ],
    sections: {
      cropIntroduction:
        'Sponge Gourd (Smooth Loofah / Gilki / Ghosale) is a prolific smooth-cylindrical Cucurbitaceous climber valued both as a sweet-tender green kitchen vegetable and, when fully vine-dried, as natural fibrous loofah scrubber sponges.',
      botanicalName: 'Luffa cylindrica (L.) M. Roem. (Syn. Luffa aegyptiaca Mill.)',
      family: 'Cucurbitaceae',
      origin: 'Tropical Asia / India',
      economicImportance:
        'Dual-market horticulture crop serving high-volume North/Central Indian daily vegetable mandis (Nenua/Gilki) plus eco-friendly natural loofah scrubber crafts and bio-filters.',
      climateRequirements:
        'Warm humid tropical/subtropical climate (24–35 °C); tolerates heavy monsoon humidity better than muskmelon and resumes fruiting briskly after rains.',
      soilRequirements:
        'Fertile, well-drained sandy loam to rich alluvial clay loam (pH 6.0–7.5) with good organic matter.',
      improvedVarietiesAndHybrids:
        'Pusa Chikni (day-neutral early summer & monsoon), Pusa Supriya, Pusa Sneha, Kashi Divya (IIVR), Kalyanpur Hari Chikni, Phule Prajakta (MPKV), Rajendra Nenua-1; Commercial smooth dark/light-green F1s (Alok/Nutan types).',
      landPreparation:
        'Plough thoroughly, incorporate 15–20 t FYM/ha, and lay 1.5–2.0 m raised beds with overhead bamboo-wire trellis (2 m height) for clean hanging cylinders.',
      propagationMethod: 'Direct hill sowing (2–3 seeds/hill thinned to 1–2) or 12-day pro-trays.',
      seedRateOrPlantingMaterial: '2.5–3.5 kg OP seed/ha (1.5–2.0 kg F1 seed/ha).',
      sowingOrPlantingSeason: 'Kharif: June–July (main); Summer: February–March.',
      spacing: '1.5–2.0 m rows × 60–75 cm plants on trellis.',
      manuresAndFertilizers:
        '15–20 t FYM/ha basal + ~60–80 kg N, 40 kg P2O5, and 40 kg K2O/ha split at basal, vining (25 DAS), and peak harvest (verify via soil test).',
      irrigationManagement:
        'Irrigate every 4–6 days during dry summer; purely rainfed in monsoon with good drainage.',
      interculturalOperations:
        'Train vines onto trellis for straight blemish-free fruits; note Sponge Gourd blooms open early morning (bees forage actively 5–9 AM — protect pollinators!).',
      weedManagement: '2 shallow weedings in initial 35 days before canopy closes.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle, melon fruit fly, blister beetle (eats bright yellow morning flowers!), aphids. Diseases: Downy mildew, powdery mildew, anthracnose, mosaic virus.',
      harvestingAndMaturity:
        'For tender kitchen vegetable: cut smooth glossy green pods at 50–65 DAS every 2–3 days before spongy mesh develops. For commercial loofah scrubbers: leave selected late pods on vine until skin dries crisp brown and seeds rattle.',
      expectedYield:
        '14–20 tonnes/ha tender green vegetable (up to 25–30 t/ha on F1 trellis); 15,000–20,000 dried loofah sponges/ha.',
      postHarvestManagement:
        'Smooth tender skin bruises/darkens quickly under rough handling—pack gently in padded crates/baskets out of midday sun; retted dried loofah sponges are washed, seeded, and sun-bleached clean.',
      storage:
        'Fresh green pods store 7–10 days at 10–12 °C and 90% RH (turn limp/spongy in 2–3 days at room temp).',
      usesAndNutritionalImportance:
        'Ghosale/Nenua bharit & mild curries, fried pakodas, and eco-biodegradable exfoliating bath/kitchen loofah sponges; rich in water, dietary fiber, Vitamin C, folate, and potassium.'
    }
  },
  {
    id: 'pumpkin',
    commonName: 'Pumpkin',
    localNames: 'Kaddu / Sitaphal (Hindi) / Lal Bhopala / Dangar (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm tropical & subtropical (20–32 °C)',
    seasonSummary: 'Kharif (Jun–Jul) & Summer (Jan–Mar) · Long 3–6 month shelf life!',
    maharashtraNotes:
      'Kolhapur, Satara, Pune, and Nashik grow Arka Suryamukhi, Pusa Vishwas, and heavy golden-fleshed Lal Bhopala (Cucurbita moschata — superior fruit-borer tolerance & ambient shelf life across rural Maharashtra).',
    sources: [
      'ICAR–IIHR Bengaluru (Arka Suryamukhi / Arka Chandan) & IARI New Delhi (Pusa Vishwas / Pusa Vikas) — Pumpkin Manual',
      'ICAR–IIVR Varanasi — Kashi Harit & High-Carotenoid Pumpkin Guide'
    ],
    sections: {
      cropIntroduction:
        'Tropical Pumpkin (Lal Bhopala / Kaddu / Squash) is India’s sturdiest trailing Cucurbitaceous storage vegetable—predominantly Cucurbita moschata in Indian plains for unmatched heat, borer, and 4-month ambient storage resilience.',
      botanicalName: 'Cucurbita moschata Duchesne ex Poir. (Tropical Indian Pumpkin)',
      family: 'Cucurbitaceae',
      origin: 'Central America and Northern South America',
      economicImportance:
        'Zero-cold-storage rural food security crop yielding cheap nutrient-dense golden calories across festivals, catering, baby foods, petha/halwa sweets, and magnesium-rich pepita snack seeds.',
      climateRequirements:
        'Warm sunny climate (20–32 °C); mild tolerance to slightly cooler nights than cucumber yet killed cleanly by frost.',
      soilRequirements:
        'Deep, fertile sandy loam to rich medium clay loam (pH 6.0–7.0) with free drainage.',
      improvedVarietiesAndHybrids:
        'Arka Chandan (high beta-carotene), Arka Suryamukhi (fruit-fly resistant small golden C. maxima), Pusa Vishwas, Pusa Vikas (semi-bush), Pusa Hybrid-1, Kashi Harit, Ambili, CO-1/2.',
      landPreparation:
        'Plough and incorporate 15–20 t FYM/ha; open wide channels/basins at 2.5–3.0 m row spacing (or raised drip lines).',
      propagationMethod: 'Direct hill dibbling (2–3 seeds per hill thinned to 1–2 vigorous seedlings at 2 true leaves).',
      seedRateOrPlantingMaterial: '3.0–4.0 kg seed/ha (OP); 1.2–1.5 kg/ha (bushy F1 hybrids).',
      sowingOrPlantingSeason: 'Kharif: June–July; Summer: January–March (October in South India).',
      spacing: '2.5–3.0 m rows × 1.0–1.5 m hills (trailing); 1.5 × 0.75 m (bushy Pusa Vikas).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + general low-cost range ~60–80 kg N, 40–50 kg P2O5, and 40–50 kg K2O/ha (half N + full P & K basal, balance N at 30 DAS vining; adjust to soil test).',
      irrigationManagement:
        'Irrigate every 6–8 days in dry summer (rainfed in Kharif); stop irrigation 2 weeks before harvest of ripe storage pumpkins to thicken hard rind.',
      interculturalOperations:
        'Spread dry paddy straw under heavy ripening fruits during monsoon so belly contact doesn’t rot, train runners evenly across alleys, and protect morning bee pollinators.',
      weedManagement: '1–2 early manual hoeings at 20 and 35 DAS before giant overlapping broad leaves smother weeds naturally.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle (severe on tiny cotyledons), melon fruit fly, squash vine borer, aphids. Diseases: Powdery mildew, downy mildew, Pumpkin Yellow Vein Mosaic Virus (PYVMV). Arka Suryamukhi offers strong genetic fruit-fly tolerance.',
      harvestingAndMaturity:
        'Pick young tender green kaddu at 65–75 DAS for immediate markets OR harvest fully mature storage Lal Bhopala at 100–120 DAS when peduncle corks brown-dry and rind resists fingernail denting.',
      expectedYield: '25–40 tonnes/ha in well-managed plains plots (fruits 3–8 kg each).',
      postHarvestManagement:
        'Cut leaving 3–5 cm corky stem handle (never pull off stem—causes stem-end rot in storage!), cure 7–10 days in dry airy shade.',
      storage:
        'Remarkable ambient longevity: well-cured ripe C. moschata pumpkins store cleanly 3–6 months in cool dry ventilated godowns (10–15 °C, 55–70% RH—do NOT chill <10 °C!).',
      usesAndNutritionalImportance:
        'Bhopala bharit, kaddu-puri sabzi, sambar, roasted soup, sweet halwa, and shelled green pepita seeds; super-dense in beta-carotene (Vitamin A), lutein, potassium, and Vitamin E (seeds: zinc & protein).'
    }
  },
  {
    id: 'ash-gourd',
    commonName: 'Ash Gourd (Winter Melon)',
    localNames: 'Petha / Safed Kaddu (Hindi) / Kohala (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm tropical & frost-free humid/semi-arid plains (24–35 °C)',
    seasonSummary: 'Kharif (Jun–Jul) & Summer (Feb–Mar) · Stores 6–12 months!',
    maharashtraNotes:
      'Kolhapur, Satara, Sangli, and Vidarbha grow waxy ash-white Kohala (Pusa Ujjwal / CO-1/2 / Kashi Dhawal) both for traditional auspicious kitchen curries (kohala vadi/sandge) and Agra/Maharashtra petha confectioneries.',
    sources: [
      'ICAR–IIVR Varanasi (Kashi Dhawal / Kashi Ujwal / Kashi Surbhi) — Ash Gourd Package',
      'ICAR–IARI New Delhi (Pusa Ujjwal) & TNAU Coimbatore — Winter Melon Cultivation Guide'
    ],
    sections: {
      cropIntroduction:
        'Ash Gourd (White Wax Gourd / Petha / Kohala) is a vigorous trailing Cucurbitaceous crop celebrated for giant white-wax-coated fruits possessing India’s longest ambient vegetable shelf life (up to 12 months!).',
      botanicalName: 'Benincasa hispida (Thunb.) Cogn.',
      family: 'Cucurbitaceae',
      origin: 'Indo-Malayan and Southeast Asian region',
      economicImportance:
        'Primary raw material for Agra & North Indian Petha sweet industry, South Indian kootu/majjige-huli curries, Ayurveda Kushmanda rasayana, and crispy dried kohala vadis.',
      climateRequirements:
        'Warm humid tropical climate (24–35 °C); tolerates dry heat and monsoon rains well once established, though cool winters <15 °C stall vine growth.',
      soilRequirements:
        'Deep, well-drained sandy loam to rich riverine alluvial silt (pH 6.0–7.5) free of monsoon stagnation.',
      improvedVarietiesAndHybrids:
        'Kashi Dhawal (IIVR high-flesh white petha leader), Kashi Ujwal, Kashi Surbhi, Pusa Ujjwal (IARI), CO-1, CO-2 (compact small 3 kg kitchen size), APAU Shakti, Indu (KAU).',
      landPreparation:
        'Deep plough + incorporate 15–20 t well-rotted FYM/ha; prepare 2.5–3.0 m wide channels/ridges or raised beds.',
      propagationMethod: 'Direct hill sowing (2–3 seeds per hill thinned to 1–2 sturdy vines).',
      seedRateOrPlantingMaterial: '4.0–5.0 kg clean seed/ha (hard white seeds germinate better after 12-hour soak).',
      sowingOrPlantingSeason: 'Kharif: June–July (main petha crop); Summer: February–March.',
      spacing: '2.5–3.0 m between rows × 1.0–1.5 m between hills (trailing ground vines; bamboo trellis option boosts small kitchen grades).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + general range ~60–80 kg N, 40 kg P2O5, and 40 kg K2O/ha split at basal and 35 DAS vining (avoid excess late nitrogen which produces soft watery petha flesh with poor storage life).',
      irrigationManagement:
        'Irrigate every 6–8 days in dry summer; rainfed in monsoon. Halt watering 15–20 days before harvest of mature petha gourds.',
      interculturalOperations:
        'Place straw pads under large maturing fruits (5–12 kg each!), turn vines along bed ridges, and pollinate/encourage bees during morning bloom.',
      weedManagement: '2 early hoeings before aggressive hairy vines completely blanket ground.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle, fruit fly (only on very young soft ovaries before waxy skin forms), aphids. Diseases: Downy mildew, powdery mildew, gummy stem blight, mosaic virus. Remarkably pest-hardy once chalky wax layer coats maturing fruit.',
      harvestingAndMaturity:
        'For fresh small kitchen vegetables: pick tender hairy greens at 70–80 DAS. For petha candy & long storage: harvest mature heavy fruits at 110–130 DAS once surface hairs drop off and thick white chalky ash-wax coats entire fruit.',
      expectedYield: '25–40 tonnes/ha (single Kashi Dhawal/Pusa Ujjwal fruits weigh 6–12 kg).',
      postHarvestManagement:
        'Cut with 4 cm woody stalk intact, do NOT wipe off natural white protective wax coating (the wax seals out moisture loss & microbes naturally!), and stack cleanly on dry slatted bamboo racks.',
      storage:
        'Phenomenal ambient storage: intact wax-coated ash gourds store 6–12 months in dry ventilated dark rooms (12–16 °C, 65–75% RH) with zero refrigeration!',
      usesAndNutritionalImportance:
        'Agra Petha translucent crystallized sweets, Kushmanda Lehyam Ayurvedic tonic, kootu/sambar stews, morning detox juice, and dried kohala vadis; ~96% water, cooling electrolytes, Vitamin C, zinc, and soluble fiber.'
    }
  },
  {
    id: 'snake-gourd',
    commonName: 'Snake Gourd',
    localNames: 'Chichinda / Chichinga (Hindi) / Padwal (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm humid tropical monsoon & coastal tropics (24–34 °C)',
    seasonSummary: 'Kharif (Jun–Jul) & Summer (Jan–Mar) · Harvest starts ~60 days',
    maharashtraNotes:
      'Konkan (Ratnagiri/Sindhudurg/Palghar), Pune, and Kolhapur cultivate long striped-green Konkan Sweta (BSKKV Dapoli) & Phule Padwal on high overhead bamboo-wire mandaps tying small stone weights to bottom tips for razor-straight pods.',
    sources: [
      'Dr. BSKKV Dapoli (Konkan Sweta) & TNAU Coimbatore (CO-1 / CO-2 / PKM-1) — Snake Gourd Manual',
      'KAU Thrissur (Kaumudi / Baby / Manusree) — Homestead & Commercial Padwal Guide'
    ],
    sections: {
      cropIntroduction:
        'Snake Gourd (Serpent Gourd / Chichinda / Padwal) is a striking tropical monsoon-loving Cucurbitaceous pandal vine producing slender 50–150 cm hanging waxy green/white-striped pods.',
      botanicalName: 'Trichosanthes cucumerina L. (var. anguina)',
      family: 'Cucurbitaceae',
      origin: 'Indian Subcontinent and Indo-Malayan tropics',
      economicImportance:
        'Major rainy-season dietary vegetable staple across South India (Pudalangai), Maharashtra/Konkan (Padwal), West Bengal, and Odisha, fetching strong consistent wet-season mandi value.',
      climateRequirements:
        'Loves warm humid tropical weather (24–34 °C) and thrives steadily through heavy monsoon showers where dry-zone melons rot; stops setting below 18 °C.',
      soilRequirements:
        'Deep, rich, well-drained sandy loam to lateritic/alluvial loam (pH 6.0–7.0) enriched with compost.',
      improvedVarietiesAndHybrids:
        'Konkan Sweta (Dr. BSKKV Dapoli), CO-1, CO-2 (short 30 cm bushy, no pandal needed!), PKM-1, MDU-1, Kaumudi (KAU long white), Baby (compact tender white), TA-19.',
      landPreparation:
        'Dig 45 × 45 × 45 cm pits or raised beds at 2.0 × 1.5 m spacing incorporating 15–20 kg FYM/pit (15–20 t/ha); build sturdy 2 m high overhead bamboo/wire pandal (mandap) trellis (mandatory for all long 1 m+ types!).',
      propagationMethod: 'Direct seed dibbling in pits (2–3 seeds/pit thinned to 1–2 vigorous vines).',
      seedRateOrPlantingMaterial: '4.0–5.0 kg bold ribbed seed/ha.',
      sowingOrPlantingSeason: 'Kharif: June–July (primary); Summer: January–March (irrigated); Sep–Oct in mild southern belts.',
      spacing: '2.0 × 1.5 m (pandal climbers) or 1.5 × 0.9 m (short bushy CO-2).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~60–75 kg N, 40 kg P2O5, and 40 kg K2O/ha split cleanly across basal, vining (25 DAS), and every 30 days during long harvest flush (verify via soil test).',
      irrigationManagement:
        'Mostly rainfed in humid coastal Kharif; irrigate every 4–5 days during dry summer without waterlogging pits.',
      interculturalOperations:
        'SIGNATURE TECHNIQUE: Tie a small ~50–100 g stone/pebble gently with twine to the blossom end of young 15 cm hanging long pods so gravity pulls them cleanly straight instead of coiling into useless spirals! Note flowers open at night (moths/hawk-moths pollinate at dusk).',
      weedManagement: 'Basin weeding + dry leaf mulch around pit base; leguminous fodder/pulse in early alleys.',
      majorPestsAndDiseases:
        'Pests: Snake gourd semilooper (Anadevidia peponis — voracious leaf feeder), fruit fly, red pumpkin beetle, leaf folder. Diseases: Downy mildew, anthracnose, mosaic virus. Remove semilooper caterpillars early via Bt/handpicking and hang cue-lure fruit fly traps.',
      harvestingAndMaturity:
        'Cut hanging tender green/white-striped pods at 60–75 DAS (~12–15 days after fruit set) when skin yields gently and inner red arils have not formed yet.',
      expectedYield:
        '18–25 tonnes/ha in well-managed pandal crops (CO-2 yields 20–22 t/ha in shorter 105-day cycle).',
      postHarvestManagement:
        'Handle very carefully to avoid snapping fragile 1 m long pods in half—pack straight inside full-length bamboo baskets or cushioned crates lined with damp banana leaves.',
      storage:
        'Tender pods hold 7–10 days at 10–12 °C and 90–95% RH (stay fresh 2–3 days at cool shaded ambient market).',
      usesAndNutritionalImportance:
        'Stuffed padwal rings, South Indian pudalangai kootu/poriyal, curries, and stir-fries; very low calorie (~18 kcal/100 g), rich in dietary fiber, magnesium, potassium, and Vitamin C.'
    }
  },
  // LEGUMINOUS VEGETABLES (4)
  {
    id: 'pea',
    commonName: 'Pea (Garden / Vegetable Pea)',
    localNames: 'Matar / Hari Matar (Hindi) / Watana / Hirava Watana (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leguminous vegetables',
    linkedCropId: 'crop-field-pea',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool frost-free crisp winter climate (13–20 °C optimum)',
    seasonSummary: 'Plains/Maharashtra: Oct–Nov · Himalayan Hills: Mar–May & Oct–Nov',
    maharashtraNotes:
      'Pune (Khed/Manchar/Purandar), Nashik, Satara, and Kolhapur cultivate early crisp Arkel / Kashi Nandini / Phule Priya sweet green pods on winter residual or light drip irrigation for peak winter green watana & frozen IQF supply.',
    sources: [
      'ICAR–IIVR Varanasi (Kashi Nandini / Kashi Udai / Kashi Mukti) — Vegetable Pea Package of Practices',
      'ICAR–IARI New Delhi (Arkel / Pusa Pragati) & MPKV Rahuri — Watana Cultivation Guide'
    ],
    sections: {
      cropIntroduction:
        'Garden Pea (Sweet Green Vegetable Pea — distinct from dry grain Matar) is India’s highest-demand cool-season leguminous pod crop, fixing atmospheric nitrogen while yielding sweet tender pods within 55–85 days.',
      botanicalName: 'Pisum sativum L. var. hortense',
      family: 'Fabaceae (Leguminosae)',
      origin: 'Mediterranean Basin and Near East / Ethiopian Highlands',
      economicImportance:
        'Premier Rabi cash legume powering Uttar Pradesh, Madhya Pradesh, Punjab, Himachal Pradesh (summer off-season green peas), and Maharashtra markets plus massive IQF frozen green pea processors.',
      climateRequirements:
        'Strictly cool climate: optimum 13–20 °C during flowering and pod filling; frost during bloom kills open blossoms, while heatwaves >26–28 °C dry pods fast and convert sweet sugars into starchy mealiness.',
      soilRequirements:
        'Well-drained sandy loam to medium silt/clay loam (pH 6.0–7.5; highly sensitive to soil acidity <5.5 and waterlogging!).',
      improvedVarietiesAndHybrids:
        'Early Dwarf (55–65 days): Arkel, Kashi Nandini, Kashi Udai, Matar Ageta-6, Pant Sabzi Matar-3; Mid-Season Sweet Wrinkled-Seeded (75–90 days): Bonneville, Azad P-1/P-3, Pusa Pragati, Phule Priya (MPKV), Kashi Samrath, Kashi Mukti (powdery mildew resistant); Edible-Pod Snow Pea: Oregon Sugar Pod.',
      landPreparation:
        'Deep plough once + 2 cross-harrowings incorporating 15–20 t well-rotted FYM/ha into friable seedbed free of clods.',
      propagationMethod:
        'Direct line sowing at 3–4 cm depth; ALWAYS treat seed cleanly with Rhizobium leguminosarum biofertilizer + Trichoderma (never apply excess urea that suppresses root nodules!).',
      seedRateOrPlantingMaterial:
        '80–100 kg/ha for early close-spaced dwarf Arkel/Kashi Nandini; 60–75 kg/ha for mid-season Bonneville/Azad P-1.',
      sowingOrPlantingSeason:
        'Plains & Maharashtra: mid-October to late November (sowing in warm Sept causes fatal root-rot damping off!); High Himalayan off-season hills: March–May.',
      spacing: '30 × 10 cm (early dwarf) or 45 × 10 cm (tall mid-season lines).',
      manuresAndFertilizers:
        '15–20 t FYM/ha basal + starter legume dose ~20–25 kg N, 50–60 kg P2O5, and 40–50 kg K2O/ha drilled along seed furrows (Phosphorus + Sulfur drive strong Rhizobium nodulation & pod sweetness; verify via soil test).',
      irrigationManagement:
        'Requires just 2–3 critical light irrigations (avoiding stagnation!): pre-sowing moisture, 40–45 DAS pre-flowering, and 60–65 DAS pod-filling.',
      interculturalOperations:
        'Erect simple bamboo/twig staking along rows ONLY for tall climbing varieties (e.g. Bonneville / snow peas); dwarf Arkel/Kashi Nandini stand unsupported.',
      weedManagement: 'Pre-emergence Pendimethalin per IIVR rate OR 1 prompt shallow hand weeding at 25–30 DAS.',
      majorPestsAndDiseases:
        'Pests: Pea stem fly (Ophiomyia phaseoli — kills early Sept sowings!), pea leaf miner, pod borer (Etiella zinckenella / Helicoverpa), aphids. Diseases: Powdery mildew (Erysiphe pisi — white flour dust on pods in Feb), Fusarium wilt/root rot, Ascochyta blight, rust. Sow strictly at cool optimal date and choose Kashi Mukti / resistant mid lines.',
      harvestingAndMaturity:
        'Pick bright well-filled crisp green pods selectively in 3–4 pickings every 5–7 days BEFORE pods turn pale yellowish-white and wrinkled seeds turn hard starchy.',
      expectedYield:
        '8–10 tonnes/ha fresh green pods (early 60-day Arkel); 11–15 tonnes/ha (mid-season Bonneville / Azad P-1 / Phule Priya).',
      postHarvestManagement:
        'Hydro-cool or force-air cool rapidly within hours of harvest (sugars convert to starch fast in warm sacks!), discard flat/bored pods, and pack cleanly in ventilated 20 kg gunny/leno sacks.',
      storage:
        'Fresh unshelled sweet green peas keep 1–2 weeks strictly at 0–1 °C and 95% RH; blanched IQF frozen green peas keep 12+ months at -18 °C.',
      usesAndNutritionalImportance:
        'Fresh matarpaneer/matar-pulao, chat, roasted winter pods, blanched IQF frozen packs, and protein-rich snacks; dense in plant protein (~5.4 g/100 g fresh), Vitamin K, Vitamin C, folate, thiamine (B1), and manganese.'
    }
  },
  {
    id: 'french-bean',
    commonName: 'French Bean (Snap / Kidney Bean)',
    localNames: 'Frasbean / Rajma Fali (Hindi) / Shravan Ghevda (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leguminous vegetables',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Mild cool-warm frost-free climate (16–26 °C)',
    seasonSummary: 'Kharif Deccan (Jun–Aug), Rabi Plains (Oct–Nov) & Hills (Apr–Jul)',
    maharashtraNotes:
      'Pune (Junnar/Ambegaon/Purandar), Satara (Wai/Koregaon — famous Shravan Ghevda), Sangli, and Nashik grow Arka Komal, Phule Surekha (MPKV), and Contender bush snap beans alongside trellised Pole Rajma.',
    sources: [
      'ICAR–IIHR Bengaluru (Arka Komal / Arka Suvidha / Arka Anoop) — French Bean Production Manual',
      'MPKV Rahuri — Phule Surekha & Contender Shravan Ghevda Package'
    ],
    sections: {
      cropIntroduction:
        'French Bean (Snap Bean / Stringless Bush Bean / Shravan Ghevda) is a prized tender-pod Fabaceae vegetable grown widely across cool hills and mild Deccan plateaus for crisp stringless green pods harvested inside 50–65 days.',
      botanicalName: 'Phaseolus vulgaris L.',
      family: 'Fabaceae (Leguminosae)',
      origin: 'Central and South America (Mexico & Andean Peru)',
      economicImportance:
        'Fast 55-day high-margin fresh vegetable powering Maharashtra’s Shravan-season markets, Bengaluru/Ooty/Himachal hill off-season supplies, and frozen mixed-vegetable packs.',
      climateRequirements:
        'Mild frost-free climate (16–26 °C optimum); temperatures >30–32 °C drop blossoms abruptly, while frost <2 °C scorches tender leaves.',
      soilRequirements:
        'Well-drained loamy to light clay loam (pH 5.8–6.8; intolerant of high soil salinity EC > 1.2 dS/m and wet stagnation).',
      improvedVarietiesAndHybrids:
        'Bush Types (Non-staking 50–60 days): Contender, Arka Komal (IIHR), Arka Suvidha, Arka Anoop (rust & bacterial blight resistant), Pusa Parvati, Pant Anupama, Phule Surekha (MPKV); Pole/Climbing Types (trellised): Kentucky Wonder, Pusa Himlata, Lakshmi.',
      landPreparation:
        'Deep plough + fine harrowing incorporating 15–20 t well-rotted FYM/ha; shape raised beds or ridges & furrows for monsoon drainage.',
      propagationMethod:
        'Direct line sowing at 3–4 cm depth; treat seed with Rhizobium tropici/phaseoli + Trichoderma.',
      seedRateOrPlantingMaterial: '65–80 kg/ha (bush varieties); 25–30 kg/ha (trellised pole varieties).',
      sowingOrPlantingSeason:
        'Maharashtra/South Deccan: June–August (Kharif Ghevda) & October–November (Rabi); North plains: Oct–Nov & Feb (spring); Hills: April–July.',
      spacing: '45 × 15 cm (bush cultivars) or 75–90 × 20–30 cm (pole cultivars on stakes).',
      manuresAndFertilizers:
        '20 t FYM/ha basal + ~40–50 kg N, 60 kg P2O5, and 40–50 kg K2O/ha (note Phaseolus vulgaris nodulates less aggressively than cowpea, so split ~20 kg N at 25 DAS alongside good P & K; verify via soil test).',
      irrigationManagement:
        'Light uniform moisture every 5–7 days in dry periods—critical at bloom and pod-fill stages so pods stay tender and stringless.',
      interculturalOperations:
        'Erect bamboo-string trellises for pole varieties at 20 DAS; gently earth up bush stems at 25 DAS to stop wind lodging.',
      weedManagement: '2 shallow hoeings at 20 and 35 DAS (pre-emergence Pendimethalin optional per SAU rate).',
      majorPestsAndDiseases:
        'Pests: Bean fly / stem fly, pod borer (Maruca vitrata), aphids, thrips, two-spotted mite. Diseases: Bean rust (Uromyces appendiculatus), anthracnose, angular leaf spot, Common Bean Mosaic Virus (BCMV). Choose Arka Anoop / resistant lines and avoid working wet foliage.',
      harvestingAndMaturity:
        'Hand-pick crisp stringless pods every 3–4 days starting 48–55 DAS when seeds are tiny swells and pods snap crisply cleanly without fibrous strings.',
      expectedYield:
        '10–14 tonnes/ha green pods (bush Contender / Arka Komal); 15–20 tonnes/ha (trellised pole types).',
      postHarvestManagement:
        'Keep harvested baskets shaded from hot sun, discard fibrous/diseased pods, hydro-cool lightly, and pack dry in ventilated crates/liners.',
      storage:
        'Holds 7–10 days at 4–7 °C and 95% RH (<4 °C causes rusty russet chilling spots!).',
      usesAndNutritionalImportance:
        'Ghevda stir-fry/bhaji, pulao, continental sautéed green beans, and frozen mixed-veg blends; rich in dietary fiber, Vitamin K, Vitamin C, folate, silicon, and plant protein.'
    }
  },
  {
    id: 'cowpea',
    commonName: 'Cowpea (Vegetable / Yardlong Bean)',
    localNames: 'Lobia / Boda (Hindi) / Chavali Shenga (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leguminous vegetables',
    linkedCropId: 'crop-cowpea',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm heat-tolerant tropical & semi-arid (22–35 °C)',
    seasonSummary: 'Kharif (Jun–Jul) & Summer (Feb–Mar) · Harvest starts ~45–55 days',
    maharashtraNotes:
      'Konkan, Pune, Satara, and Vidarbha cultivate bushy Pusa Komal / Phule Pandhari / Konkan Sadabahar & long fleshy Chavali pods (Yardlong Lal/Green) effortlessly across summer and monsoon rotations.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Sukomal / Pusa Komal) & IIVR Varanasi (Kashi Kanchan / Kashi Nidhi) — Vegetable Cowpea Manual',
      'Dr. BSKKV Dapoli & MPKV Rahuri — Konkan Sadabahar & Phule Pandhari Advisory'
    ],
    sections: {
      cropIntroduction:
        'Vegetable Cowpea (Chavali / Lobia / Asparagus Yardlong Bean) is India’s toughest warm-season leguminous pod vegetable—thriving cleanly through scorching 35 °C summers and heavy monsoons where cool-weather French beans fail.',
      botanicalName: 'Vigna unguiculata (L.) Walp. (Bush) & subsp. sesquipedalis (Yardlong)',
      family: 'Fabaceae',
      origin: 'West Africa (Sub-Saharan Savanna)',
      economicImportance:
        'Low-input nitrogen-fixing rotation partner supplying tender green pods in summer scarcity periods when green peas disappear.',
      climateRequirements:
        'Warm sunny tropical weather (22–35 °C); tolerates dry heat and marginal drought remarkably well, though frost <5 °C kills vines.',
      soilRequirements:
        'Adaptable from poor sandy loams to medium red/lateritic and black soils (pH 5.5–7.5) with good surface drainage.',
      improvedVarietiesAndHybrids:
        'Bush Vegetable: Pusa Komal, Pusa Sukomal, Kashi Kanchan, Kashi Nidhi, Kashi Unnati (IIVR — mosaic resistant!), Arka Garima, Arka Suman, Konkan Sadabahar; Trailing Yardlong: Arka Mangala, Vaijayanti, Lola (KAU), NS-621.',
      landPreparation:
        '1–2 ploughings + incorporation of 10–15 t FYM/ha; shape flat beds in dry summer or raised ridges/beds in rainy Kharif.',
      propagationMethod:
        'Direct line sowing at 3 cm depth; inoculate seed with cowpea-group Bradyrhizobium biofertilizer for effortless root nodulation.',
      seedRateOrPlantingMaterial: '20–25 kg/ha (bush Pusa Komal/Kashi Kanchan); 12–15 kg/ha (trellised yardlong).',
      sowingOrPlantingSeason: 'Kharif: June–July; Summer: February–March; Coastal/Konkan Rabi: Oct–Nov.',
      spacing: '45 × 15 cm (bush varieties) or 90–120 × 30 cm (trellised yardlong climbers).',
      manuresAndFertilizers:
        '15 t FYM/ha basal + modest legume starter ~20 kg N, 50–60 kg P2O5, and 30–40 kg K2O/ha basal (avoid excess Urea—over-fertilized cowpea produces leafy vines with few flowers!; verify via soil test).',
      irrigationManagement:
        'Rainfed in monsoon Kharif; light irrigation every 7–10 days in summer especially at bloom & pod fill.',
      interculturalOperations:
        'Staking/trellising doubles clean hanging length and prevents soil rot in Yardlong subsp. sesquipedalis; bush Kashi Kanchan needs zero stakes.',
      weedManagement: '1–2 prompt hand/wheel-hoe weedings at 20 and 35 DAS.',
      majorPestsAndDiseases:
        'Pests: Pod borer (Maruca vitrata), black aphid (Aphis craccivora — coats growing tips thick black!), pod-sucking bugs, leafhoppers. Diseases: Cowpea Golden/Yellow Mosaic Virus (whitefly-borne), bacterial blight, Cercospora leaf spot, rust. Choose Kashi Kanchan / Kashi Nidhi for strong viral tolerance.',
      harvestingAndMaturity:
        'Pick tender brittle immature pods every 2–3 days starting 45–55 DAS BEFORE pod walls turn puffy/pithy and seeds bulge.',
      expectedYield:
        '10–14 tonnes/ha tender green pods (bush Kashi Kanchan); 18–25 tonnes/ha (trellised Yardlong Arka Mangala).',
      postHarvestManagement:
        'Cool rapidly out of field sun, discard curved/aphid-soiled pods, and pack loosely in airy bamboo/plastic crates without heavy stacking.',
      storage:
        'Fresh green pods hold 5–7 days at 4–6 °C and 90–95% RH (lose crispness within 36 hours in dry summer heat).',
      usesAndNutritionalImportance:
        'Chavali shenga bhaaji, Kerala payar thoran, and stir-fries; rich in plant protein, folate, dietary fiber, Vitamin A, Vitamin C, and manganese.'
    }
  },
  {
    id: 'cluster-bean',
    commonName: 'Cluster Bean (Guar)',
    localNames: 'Gawar / Guar Fali (Hindi) / Gawar (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Leguminous vegetables',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Hot arid & semi-arid drought-hardy (25–40 °C)',
    seasonSummary: 'Summer (Feb–Mar) & Kharif (Jun–Jul) · Harvest starts ~45–55 days',
    maharashtraNotes:
      'Nashik, Jalgaon, Ahmednagar, Solapur, and Vidarbha market tender smooth-podded Pusa Navbahar / Sharad Bahar / Gomati vegetable guar year-round across drylands with minimal water.',
    sources: [
      'ICAR–IARI New Delhi (Pusa Navbahar / Pusa Sadabahar) & ICAR–CIAH Bikaner (Thar Bhadavi) — Vegetable Guar Guide',
      'MPKV Rahuri — Dryland Kharif & Summer Gawar Advisory'
    ],
    sections: {
      cropIntroduction:
        'Vegetable Cluster Bean (Gawar / Guar) is India’s premier drought-tolerant arid legume vegetable—single-stemmed or branched plants bearing dense axillary clusters of tender crisp green pods even on meager rainfall.',
      botanicalName: 'Cyamopsis tetragonoloba (L.) Taub.',
      family: 'Fabaceae (Leguminosae)',
      origin: 'Indian Subcontinent / Arid Northwestern Indo-Pakistan (from wild African/arid progenitor)',
      economicImportance:
        'Dual economic power: daily steady vegetable cash crop across Western & Central India (Gawar) alongside Rajasthan/Haryana industrial guar-gum seed exports.',
      climateRequirements:
        'Thrives in bright sunny dry heat (25–40 °C) with just 350–650 mm rain; prolonged waterlogged cloudiness invites bacterial blight and poor pod set.',
      soilRequirements:
        'Well-drained sandy loam to medium alluvial/black soils (pH 6.5–8.0) free of standing monsoon puddles.',
      improvedVarietiesAndHybrids:
        'Vegetable Pod Winners: Pusa Navbahar (single-stem large fleshy smooth pods — national leader!), Pusa Sadabahar, Pusa Mausami, Sharad Bahar, Thar Bhadavi (CIAH arid smooth pod), MDU-1, Gomati (smooth high-yielding private/commercial benchmark).',
      landPreparation:
        '1–2 ploughings + planking incorporating 10–15 t FYM/ha into clean flat beds or gentle ridges.',
      propagationMethod: 'Direct line sowing at 2.5–3.0 cm depth; treat seed with Rhizobium + Trichoderma.',
      seedRateOrPlantingMaterial: '15–20 kg clean seed/ha (vegetable guar) or 25–30 kg/ha for dense summer stand.',
      sowingOrPlantingSeason: 'Kharif: June–July; Summer: February–March (Oct in frost-free South/coastal pockets).',
      spacing: '45 × 15 cm (unbranched Pusa Navbahar can run closer at 30–45 × 15 cm).',
      manuresAndFertilizers:
        '10–15 t FYM/ha basal + starter legume nutrition ~20 kg N, 40–50 kg P2O5, and 20–30 kg K2O/ha at sowing (excess N cuts fruiting clusters; verify via soil test).',
      irrigationManagement:
        'Purely rainfed in Kharif; 4–5 light irrigations every 10–12 days during dry summer keep pods smooth, fleshy, and fiber-free.',
      interculturalOperations:
        'Shallow inter-row hoeing at 20–25 DAS aerates soil around taproots cleanly; zero staking required.',
      weedManagement: 'Pre-emergence Pendimethalin OR 1–2 hand weedings at 20 and 35 DAS.',
      majorPestsAndDiseases:
        'Pests: Jassids, aphids, whitefly, Bihar hairy caterpillar, pod gall midge. Diseases: Bacterial blight (Xanthomonas axonopodis pv. cyamopsidis — #1 rain-splash threat causing black stem streaks!), powdery mildew, Alternaria leaf spot. Use hot-water seed soak (56 °C for 10 min) + disease-free seed.',
      harvestingAndMaturity:
        'Hand-pick tender smooth green pods every 3–4 days starting 45–55 DAS BEFORE pods turn hairy, dull, or fibrous inside.',
      expectedYield: '8–12 tonnes/ha tender green vegetable pods (Pusa Navbahar/Gomati).',
      postHarvestManagement:
        'Harvest in cool morning, sort out over-mature woody pods cleanly, and pack into breathable 15–20 kg mesh bags/crates.',
      storage: 'Fresh tender gawar holds 5–7 days at 4–6 °C and 90% RH (turns limp/fibrous rapidly in dry heat).',
      usesAndNutritionalImportance:
        'Traditional Gawar-batata / spiced peanut dry bhaji, stir-fries, and sun-dried gawar papad/curdai; rich in soluble galactomannan gum fiber (helps glycemic/cholesterol balance), plant protein, calcium, and iron.'
    }
  },
  // OTHER VEGETABLES (4)
  {
    id: 'okra',
    commonName: "Okra (Lady's Finger / Bhindi)",
    localNames: 'Bhindi (Hindi) / Bhendi (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Other vegetables',
    linkedCropId: 'crop-okra',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm frost-free humid & sunny climate (24–35 °C)',
    seasonSummary: 'Summer (Jan–Mar) & Kharif (Jun–Jul) · First harvest: 45–50 days',
    maharashtraNotes:
      'Nashik, Jalgaon, Dhule, Pune, and Nagpur grow YVMV-resistant Phule Vimukta / Phule Utkarsha / Parbhani Kranti (VNMKV) and Kashi Kranti / Radhika-type F1 hybrids cleanly for domestic mandis and air-freighted Middle East/UK cartons.',
    sources: [
      'ICAR–IIVR Varanasi (Kashi Kranti / Kashi Chaman / Kashi Lalima) — Okra Cultivation Manual',
      'ICAR–IIHR (Arka Anamika / Arka Nikita) & VNMKV Parbhani / MPKV Rahuri — Parbhani Kranti & Phule Utkarsha Guide'
    ],
    sections: {
      cropIntroduction:
        'Okra (Lady’s Finger / Bhindi / Bhendi) is India’s highest-value Malvaceae pod vegetable—ranking India #1 globally in production and providing steady twice-weekly cash harvests across summer and monsoon seasons.',
      botanicalName: 'Abelmoschus esculentus (L.) Moench',
      family: 'Malvaceae',
      origin: 'Ethiopia / Tropical Northeast Africa and South Asia (India wild relatives)',
      economicImportance:
        'Backbone of warm-season smallholder income nationwide plus booming air-freight fresh baby-bhindi exports to the Gulf, UK, and Europe.',
      climateRequirements:
        'Thrives in long warm frost-free weather (24–35 °C); seed germination drops steeply below 18 °C, and cold <12 °C stunts stems.',
      soilRequirements:
        'Well-drained fertile sandy loam to medium black clay loam (pH 6.0–7.5) free from prolonged stagnant water.',
      improvedVarietiesAndHybrids:
        'YVMV/OELCV-tolerant Public: Parbhani Kranti (VNMKV milestone), Arka Anamika, Arka Abhay, Arka Nikita, Kashi Kranti, Kashi Chaman, Kashi Lalima (red pods!), Pusa A-4, Hisar Unnat, Phule Utkarsha, Phule Vimukta; Commercial F1s: Radhika/Singham/Samrat-type export greens.',
      landPreparation:
        'Plough thoroughly 2–3 times incorporating 20–25 t well-rotted FYM/ha + neem cake (curbs root-knot nematodes!), and prepare 60 cm ridges/furrows or 90 cm raised drip beds.',
      propagationMethod:
        'Direct seed dibbling along ridge slopes/drip lines (soak seeds 12 hours in water for brisk germination during cool Jan–Feb sowing).',
      seedRateOrPlantingMaterial:
        '8–10 kg/ha (Kharif wider spacing); 12–15 kg/ha (Summer closer spacing); ~4–6 kg/ha for precision F1 hybrids.',
      sowingOrPlantingSeason:
        'Summer: January–March; Kharif: June–July (most intense YVMV whitefly pressure—use resistant hybrids!); Oct–Nov in frost-free South/coastal belts.',
      spacing: '45–60 × 30 cm (Kharif taller branching) or 45 × 15–20 cm (Summer compact plants).',
      manuresAndFertilizers:
        '20–25 t FYM/ha basal + general range ~80–120 kg N, 50–60 kg P2O5, and 50–60 kg K2O/ha (half N + full P & K basal, balance N split at 30 and 50 DAS; verify via soil test).',
      irrigationManagement:
        'Irrigate every 4–6 days in dry summer (pre-sowing moisture critical—avoid flood-irrigating before emergence or crusting blocks seedlings!).',
      interculturalOperations:
        'Gap filling within 7–10 days, gentle earthing-up at 30 DAS so tall monsoon plants never lodge, and planting tall sorghum/maize border barriers against incoming whiteflies.',
      weedManagement: 'Pre-emergence Pendimethalin per IIVR rate + 2 shallow hoeings at 20 and 40 DAS.',
      majorPestsAndDiseases:
        'Pests: Shoot and fruit borer (Earias vittella — curves/bores pods!), jassids (hopperburn edge curl), whitefly (Bemisia tabaci — vector of YVMV & Enation Leaf Curl!), red spider mite, root-knot nematode. Diseases: Yellow Vein Mosaic Virus (YVMV — yellow netted veins), Okra Enation Leaf Curl Virus (OELCV), powdery mildew, Fusarium wilt. Always choose resistant varieties + yellow sticky traps + pheromone traps.',
      harvestingAndMaturity:
        'Pick tender 8–10 cm bright green pods strictly every 48 hours (alternative mornings!) wearing protective cotton gloves against fine plant hairs—skipping even 1 day turns pods oversized and woody!',
      expectedYield:
        '10–14 tonnes/ha (OP cultivars); 16–22 tonnes/ha in well-managed F1 drip crops.',
      postHarvestManagement:
        'Hydro-cool/shade-sort instantly discarding curved, bored, or tough-tipped pods (test snap tip cleanly), and pack loosely in dry ventilated crates/export CFB cartons.',
      storage:
        'Fresh tender okra keeps 7–10 days strictly at 7–10 °C and 90–95% RH (<7 °C causes dark chilling water-soak spots!).',
      usesAndNutritionalImportance:
        'Stuffed bharwan bhindi, crispy bhindi fry, sambar, curries, and dehydrated okra snacks; rich in soothing mucilage soluble fiber, folate, Vitamin K, Vitamin C, and manganese.'
    }
  },
  {
    id: 'sweet-corn',
    commonName: 'Sweet Corn',
    localNames: 'Meetha Makka / Sweet Corn (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Other vegetables',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm sunny frost-free climate (20–32 °C)',
    seasonSummary: 'Kharif (Jun–Jul), Rabi Deccan (Oct–Nov) & Spring (Jan–Feb)',
    maharashtraNotes:
      'Pune (Baramati/Daund/Junnar), Nashik, Satara, and Sangli earn brisk 75-day returns raising Sugar-75 / Madhuri / Priya sweet corn cobs for urban boiled-bhutta stalls, pizza chains, and frozen kernel packers, while selling green stover silage to dairies!',
    sources: [
      'ICAR–Indian Institute of Maize Research (IIMR), Ludhiana — Sweet Corn & Baby Corn Cultivation Manual',
      'MPKV Rahuri & PJTSAU Hyderabad — Madhuri / Priya / Sugar-75 Sweet Corn Package'
    ],
    sections: {
      cropIntroduction:
        'Sweet Corn (Zea mays var. saccharata / rugosa) carries recessive sugary (su1/sh2) endosperm genes that arrest starch conversion—producing sweet, juicy, golden milk-stage cobs harvested fresh at 70–85 days.',
      botanicalName: 'Zea mays L. convar. saccharata Koern.',
      family: 'Poaceae (Gramineae)',
      origin: 'Mesoamerica (Mexico; modern sweet mutations selected in North America)',
      economicImportance:
        'Highest-margin specialty maize enterprise—delivering dual income from fresh sweet cobs/frozen kernels PLUS nutritious lush green fodder stover worth substantial dairy value right after picking.',
      climateRequirements:
        'Warm sunny frost-free weather (20–32 °C); cool soil <13 °C rots delicate shrunken (sh2) sweet-corn seeds rapidly!',
      soilRequirements:
        'Well-drained fertile sandy loam to medium black clay loam (pH 6.0–7.5) zero tolerance for standing monsoon waterlogging.',
      improvedVarietiesAndHybrids:
        'Public ICAR/SAU: Madhuri, Priya, Win Orange, HSC-1, FSCH-75 (PAU); Commercial super-sweet (sh2) market leaders: Sugar-75, Bright Jean, Golden Bantam/Hybrid series.',
      landPreparation:
        'Deep plough + cross-harrow incorporating 15–20 t well-rotted FYM/ha; shape 60 cm ridges & furrows (critical for monsoon drainage and flood/drip irrigation).',
      propagationMethod:
        'Direct dibbling (2.5–3 cm shallow depth; isolate ≥250–300 m or stagger sowing by 25 days from normal field maize or cross-pollination immediately ruins sweet kernels into starchy cattle corn!!).',
      seedRateOrPlantingMaterial:
        '8–10 kg clean treated sweet corn seed/ha (shrunken sh2 seeds are lighter so fewer kg cover 1 ha than field maize!).',
      sowingOrPlantingSeason:
        'Kharif: June–July; Rabi (frost-free South/Maharashtra): October–November; Spring: January–February.',
      spacing: '60 × 20–25 cm (~67,000–83,000 uniform plants/ha).',
      manuresAndFertilizers:
        '15–20 t FYM/ha basal + ~120–150 kg N, 60 kg P2O5, and 50–60 kg K2O/ha (1/3 N + full P & K basal; 1/3 N at knee-high 25 DAS; 1/3 N at pre-tasseling 45 DAS; add ZnSO4 20–25 kg/ha if soil test shows Zn deficiency).',
      irrigationManagement:
        'Zero stagnation at seedling stage; CRITICAL moisture stages are knee-high, tasseling, silking, and milk-stage cob filling—drought at silking leaves half-empty tip-back cobs!',
      interculturalOperations:
        'Earth up soil firmly at 30 DAS to prevent monsoon wind lodging, ensure block planting (≥4 rows wide, never 1 long single strip!) for wind pollination, and avoid detasseling sweet corn.',
      weedManagement:
        'Pre-emergence Atrazine (within 48 hours of sowing — ONLY if pure sweet corn, NOT if intercropped with pulses!) OR 2 timely inter-row hoeings at 20 and 35 DAS.',
      majorPestsAndDiseases:
        'Pests: Fall armyworm (Spodoptera frugiperda — #1 threat chewing central leaf whorl & cob tips!), spotted stem borer (Chilo partellus), corn earworm (Helicoverpa). Diseases: Turcicum leaf blight, maydis leaf blight, charcoal rot, sorghum downy mildew. Scout leaf whorls weekly per IIMR Fall Armyworm IPM.',
      harvestingAndMaturity:
        'Harvest early at cool dawn 18–22 days after silking (~70–85 DAS) when husks stay tight green, silks dry dark chocolate-brown, and piercing a top kernel squirts sweet milky juice (never wait until dough stage!).',
      expectedYield:
        '10–14 tonnes/ha green husked market cobs (~45,000–55,000 uniform cobs/ha) PLUS 20–25 tonnes/ha nutritious green dairy fodder.',
      postHarvestManagement:
        'Super-critical cooling: sweet corn loses half its sugars within 24 hours at 30 °C! Hydro-cool or pack immediately with ice/reefer at 0–2 °C inside ventilated sacks/crates.',
      storage:
        'Holds 5–8 days at 0–2 °C and 95% RH (sh2 super-sweet types hold longer than su1 types); blanched IQF sweet kernels hold 12 months at -18 °C.',
      usesAndNutritionalImportance:
        'Steamed buttered corn cups, roasted bhutta, crispy corn, soups, pizza toppings, and canned/frozen kernels; rich in lutein & zeaxanthin (eye carotenoids), B-vitamins, potassium, and fiber.'
    }
  },
  {
    id: 'drumstick',
    commonName: 'Drumstick (Moringa)',
    localNames: 'Sahjan (Hindi) / Shevga (Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Other vegetables',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Warm frost-free semi-arid & humid tropics (20–40 °C)',
    seasonSummary: 'Planting: Jun–Aug (Perennial/Annual PKM-1) · Peak pods: Feb–May',
    maharashtraNotes:
      'Solapur, Sangli, Pune (Baramati/Indapur), Beed, and Jalna grow Bhagya (KDM-1), Konkan Ruchira (BSKKV), PKM-1, and Rohit-1 perennial/annual Shevga on light rocky soils and bunds for crisp pods and export moringa leaf powder.',
    sources: [
      'TNAU Coimbatore (PKM-1 / PKM-2 Annual Moringa) & UHS Bagalkot (Bhagya KDM-1) — Drumstick Manual',
      'Dr. BSKKV Dapoli & MPKV Rahuri — Konkan Ruchira & Dryland Shevga Guide'
    ],
    sections: {
      cropIntroduction:
        'Drumstick (Moringa / Sahjan / Shevga) is India’s climate-resilient "Miracle Tree" vegetable—cultivated both as intensive 1-year seed-grown dwarf PKM-1 orchards and long-lived perennial dryland pod & superfood leaf blocks.',
      botanicalName: 'Moringa oleifera Lam.',
      family: 'Moringaceae',
      origin: 'Sub-Himalayan Foothills of Northern India',
      economicImportance:
        'High-ROI arid & semi-arid cash crop with booming global moringa leaf powder nutraceutical exports alongside profitable off-season Dec–May fresh green pod markets.',
      climateRequirements:
        'Warm tropical/subtropical climate (20–40 °C); withstands prolonged heat drought, though severe cold/frost <5 °C drops flowers and wet foggy cold slows pod set.',
      soilRequirements:
        'Deep sandy loam to light gravelly red/murum soils (pH 6.0–8.0) with strict root drainage—waterlogging even for 2–3 days causes rapid root asphyxiation & tree death!',
      improvedVarietiesAndHybrids:
        'Seed-propagated Annual Types (fruit in 6–8 months!): PKM-1 (tender 65–75 cm pods, national champion), PKM-2 (extra-long 120 cm), Bhagya / KDM-1 (Dharwad/Maharashtra star); Perennial Types: Konkan Ruchira (BSKKV), Jaffna, Chavakacheri, Rohit-1.',
      landPreparation:
        'Plough and dig 45 × 45 × 45 cm pits at 2.5 × 2.5 m (annual PKM-1) or 4 × 4 m (perennial/Bhagya); fill with topsoil + 15–20 kg well-rotted FYM + 500 g SSP + neem cake.',
      propagationMethod:
        'Seed propagation in polybags/direct pits for PKM-1 / Bhagya (2–3 seeds/pit); 1.0–1.5 m mature limb cuttings (5 cm thick) for true perennial Jaffna/Konkan Ruchira.',
      seedRateOrPlantingMaterial:
        '500–625 g bold clean seed/ha (PKM-1 at 2.5 × 2.5 m = 1,600 plants/ha) or 625–1,111 clonal limb cuttings/ha.',
      sowingOrPlantingSeason:
        'June–August (monsoon start — preferred) or February–March with drip irrigation.',
      spacing:
        '2.5 × 2.5 m (annual PKM-1), 3 × 3 m / 4 × 4 m (perennial pod orchards), or ultra-high-density 0.6 × 0.3 m purely for leaf-powder cutting!',
      manuresAndFertilizers:
        '15–20 kg FYM/pit basal + ~45–50 g N, 15–20 g P2O5, and 30–35 g K2O per tree at 3 months + repeat split at flowering (6 months); keep trees pruned rather than over-pushing nitrogen.',
      irrigationManagement:
        'Thrives on minimal water—light drip/basin irrigation before and during flowering & pod-fill curbs blossom drop, whereas heavy over-watering triggers soft vegetative growth without pods.',
      interculturalOperations:
        'ESSENTIAL PINCHING: Nip primary leader tip at 75–90 cm height (~60 DAS) to force sturdy 4–6 lateral fruiting branches (unpinched trees shoot 6 m tall and snap in wind!); ratoon-cut whole orchard down to 90 cm stump after main harvest each May/June for clean fresh crop.',
      weedManagement:
        'Keep pit basins clean manually; intercrop short vegetables/pulses (onion, groundnut, cowpea) in wide alleys during year 1.',
      majorPestsAndDiseases:
        'Pests: Moringa pod fly (Gitona distigma — rots pods from inside!), hairy caterpillar (Eupterote mollifera — gregarious bark cluster defoliator!), budworm (Noorda moringae). Diseases: Twig/stem rot (Diplodia/Pythium in wet clay), powdery mildew on pods. Collect/burn caterpillar clusters on trunks manually and spray neem/SAU IPM before pod fly stings.',
      harvestingAndMaturity:
        'Cut bright tender pods every 4–5 days starting 170–190 DAS (PKM-1) when pencil-to-finger thick (1.5–2.0 cm diameter) and flexible—never wait until thick woody ridges harden!',
      expectedYield:
        '30–45 tonnes/ha fresh tender pods/year (200–250 pods/tree in well-managed PKM-1/Bhagya drip orchards).',
      postHarvestManagement:
        'Grade strictly by uniform straight green length, tie neatly into 5–10 kg tight bundles wrapped in moist gunny/ventilated sacks to stay turgid.',
      storage:
        'Fresh pods hold 2–3 weeks at 10–12 °C and 85–90% RH (dry out and turn fibrous after 3–4 days at ambient sun).',
      usesAndNutritionalImportance:
        'Sambar, shevga amti, moringa pickle, and global superfood dried leaf powder capsules/smoothies; packed with Vitamin C, calcium, iron, potassium, beta-carotene, and all 9 essential amino acids in leaves.'
    }
  },
  {
    id: 'lettuce',
    commonName: 'Lettuce',
    localNames: 'Salad Patta / Lettuce (Hindi & Marathi)',
    primaryCategory: 'Vegetable Crops',
    vegetableSubgroup: 'Other vegetables',
    imageKey: 'vegetables_harvest',
    climateSummary: 'Cool temperate & mild plateau climate (12–20 °C optimum)',
    seasonSummary: 'Plains/Deccan: Oct–Dec planting · Hills: Mar–Jul · Hydroponics Year-round',
    maharashtraNotes:
      'Pune (Maval/Mulshi/Junnar), Mahabaleshwar, and Mumbai-belt hydroponic/NFT & shade-net farms supply Iceberg (crisphead), Romaine, and Lollo Rosso gourmet salad greens directly to QSR burger chains and hospitality.',
    sources: [
      'ICAR–IARI Katrain (Great Lakes / Chinese Yellow / Alamo-1) — Temperate Salad Crops Manual',
      'ICAR–IIHR Bengaluru — Protected & Hydroponic Leafy Salad Production Guide'
    ],
    sections: {
      cropIntroduction:
        'Lettuce is the world’s leading crisp salad leaf crop, expanding rapidly across Indian peri-urban farms, cool-season open beds, and urban hydroponic/NFT farms spanning Iceberg (crisphead), Romaine (cos), Butterhead, and loose-leaf Lollo Rosso types.',
      botanicalName: 'Lactuca sativa L.',
      family: 'Asteraceae (Compositae)',
      origin: 'Eastern Mediterranean Basin and Egypt',
      economicImportance:
        'High-value QSR burger, urban supermarket, and gourmet catering salad crop delivering fast 45–65 day returns in cool seasons and year-round inside temperature-controlled greenhouses.',
      climateRequirements:
        'Cool crisp days (15–20 °C) and chilly nights (8–12 °C); warm temperatures >24–26 °C cause bitter milky sap, tipburn, loose puffy heads, and rapid flower bolting!',
      soilRequirements:
        'Light, fertile, humus-rich sandy loam or cocopeat/hydroponic channels (pH 6.0–6.8; intolerant of high salinity EC > 1.2 dS/m).',
      improvedVarietiesAndHybrids:
        'Crisphead (Iceberg): Great Lakes, Alamo-1, Iceberg; Loose-leaf (Heat-tolerant fastest): Simpson / Black Seeded Simpson, Lollo Rosso (red ruffled), Grand Rapids, Chinese Yellow; Cos/Romaine: Parris Island Cos, Little Gem.',
      landPreparation:
        'Fine shallow tilth incorporating 20–25 t well-decomposed FYM/compost/ha; prepare 90 cm raised beds with inline drip or clean NFT hydroponic gullies.',
      propagationMethod:
        'Nursery pro-tray sowing (NOTE: lettuce seed needs light & cool 15–20 °C to germinate—warm soil >26 °C induces thermodormancy! Barely dust 3–5 mm vermiculite over seed); transplant at 22–28 days (4 true leaves).',
      seedRateOrPlantingMaterial: '400–500 g clean pelleted/raw seed/ha (~55,000–75,000 seedlings/ha).',
      sowingOrPlantingSeason:
        'Plains/Deccan open field: October–December; Cool hills: March–August; Controlled-environment greenhouses/hydroponics: year-round.',
      spacing: '30 × 25 cm (loose-leaf & Romaine) or 45 × 30 cm (large heading Iceberg).',
      manuresAndFertilizers:
        '20–25 t compost/ha basal + light balanced feed ~60–80 kg N, 40 kg P2O5, and 40–50 kg K2O/ha (ensure steady Calcium availability + uniform water to stop internal leaf-margin "Tipburn"; in hydroponics keep EC 1.2–1.6 mS/cm; verify via soil/solution test).',
      irrigationManagement:
        'Shallow fragile roots demand frequent light moisture (drip/mist every 2–3 days); never allow afternoon wilt or leaf bitterness spikes, yet keep water off mature heading cores late day to curb bottom rot.',
      interculturalOperations:
        'Shallow surface weeding only; in warm autumn shoulder months provide 35–50% white/green shade-net overhead cooling to stop bolting.',
      weedManagement: 'Black-silver or white plastic bed mulch cleanly keeps delicate bottom leaves grit-free and weed-free.',
      majorPestsAndDiseases:
        'Pests: Lettuce aphids (Nasonovia / Myzus), thrips, cutworms, slugs/snails in damp beds. Diseases: Bottom rot (Rhizoctonia solani), Sclerotinia drop, downy mildew (Bremia lactucae), tipburn (Calcium/transpiration disorder). Strictly respect raw-salad food safety: use clean sanitized water & biological/yellow sticky traps instead of persistent sprays.',
      harvestingAndMaturity:
        'Cut early in cool dawn hours cleanly above soil line at 45–55 DAT (loose-leaf/Romaine) or 65–75 DAT (when Iceberg head feels firm to gentle palm squeeze).',
      expectedYield:
        '15–25 tonnes/ha (open-field cool beds); 30–40 tonnes/ha equivalent per multi-cycle greenhouse.',
      postHarvestManagement:
        'Trim dirty bottom wrapper leaves cleanly in field, mist/vacuum-cool or hydro-cool down to 1–2 °C within 1 hour of cutting, and pack upright in perforated plastic food-grade liners.',
      storage:
        'Strictly cold-chain dependent: crisp heads/leaves store 2–3 weeks at 0–1 °C and 95–98% RH (never store near ethylene fruits like apples/bananas—triggers brown russet spotting!).',
      usesAndNutritionalImportance:
        'Fresh crisp Caesar/garden salads, burger/wrap layers, cold sandwiches, and hydroponic gourmet mixes; ultra-low calorie (~15 kcal/100 g), rich in Vitamin K, Vitamin A carotenoids (especially dark green Romaine & red Lollo Rosso), folate, and water.'
    }
  }
];
