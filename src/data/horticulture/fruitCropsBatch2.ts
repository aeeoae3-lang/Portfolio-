import type { HorticultureCropProfile } from '../../types';

export const FRUIT_CROPS_BATCH_2: HorticultureCropProfile[] = [
  {
    id: 'pineapple',
    commonName: 'Pineapple',
    localNames: 'Ananas (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-pineapple',
    imageKey: 'fruits_orchard',
    climateSummary: 'Warm humid coastal & high-rainfall hills (20–32 °C)',
    seasonSummary: 'Planting: Apr–Sep · Harvest: 15–18 months after planting',
    maharashtraNotes:
      'Sindhudurg and Ratnagiri coastal Konkan pockets intercrop Kew and Queen pineapples beneath mature coconut/arecanut plantations under Dr. BSKKV Dapoli acid-lateritic management.',
    sources: [
      'ICAR–IIHR Bengaluru & ICAR Research Complex for NEH Region — Pineapple Package of Practices',
      'Kerala Agricultural University (KAU) & Dr. BSKKV Dapoli Intercrop Advisory'
    ],
    sections: {
      cropIntroduction:
        'Pineapple is a drought-tolerant CAM (Crassulacean Acid Metabolism) tropical monocot multiple-fruit crop prized for juicy bromelain-rich golden flesh and strong adaptability as a coconut/arecanut intercrop.',
      botanicalName: 'Ananas comosus (L.) Merr.',
      family: 'Bromeliaceae',
      origin: 'Parana–Paraguay River Basin of South America',
      economicImportance:
        'Generates high returns across humid Northeast India (Tripura, Meghalaya, Assam), Kerala, West Bengal, and Konkan via fresh table sales and canned pineapple slices, rings, and concentrate.',
      climateRequirements:
        'Humid frost-free tropical weather (20–32 °C, optimum 22–28 °C) with 1,000–2,500 mm rainfall; excessive dry heat (>36 °C) causes sunscald on upright fruits.',
      soilRequirements:
        'Light, porous acidic sandy loams or lateritic soils (strictly pH 4.5–6.0). Intolerant of poorly drained heavy clays and alkaline high-lime soils.',
      improvedVarietiesAndHybrids:
        'Kew / Giant Kew (leading smooth-leaved canning & commercial cultivar), Queen (sweet golden aromatic NEH/Tripura cultivar), Mauritius, MD-2 (sweet low-acid gold export clone), Amritha.',
      landPreparation:
        'Plough 20–25 cm deep, incorporate 20–25 t well-rotted FYM/compost/ha, and form raised two-row trench beds (15–20 cm deep trenches across gentle slopes for drainage and firm anchoring).',
      propagationMethod:
        'Vegetative propagation exclusively using size-graded Slips (from base of fruit — preferred for uniform bloom at 14–16 months), Suckers (axillary, fruit in ~12 months), or Crowns (top of fruit, ~18–20 months).',
      seedRateOrPlantingMaterial:
        '40,000–63,000 uniform slips/suckers per hectare in double-row high-density beds.',
      sowingOrPlantingSeason:
        'May–September with pre-monsoon/monsoon showers (avoid deep waterlogging inside central heart whorl during planting).',
      spacing:
        'Double-row trench geometry: 30 cm plant-to-plant × 45–60 cm row-to-row × 90 cm between paired beds.',
      manuresAndFertilizers:
        '25 t FYM/ha basal + general recommendation ~12 g N, 4 g P2O5, and 12 g K2O per plant per crop cycle applied in 4–6 soil/foliar splits (verify with local KVK soil test; avoid excess urea falling into leaf heart).',
      irrigationManagement:
        'Mostly rainfed in high-rainfall belts; 2–3 fortnightly summer irrigations in dry coastal zones double fruit weight and reduce sunburn.',
      interculturalOperations:
        'Tie upper leaves lightly around maturing fruit or use straw shade caps against summer sunscald; controlled flower forcing (ethrel induction) only on ≥35–40 leaf vigorous plants per KAU/ICAR guidelines.',
      weedManagement:
        'Black polythene mulch between double rows or hand weeding + straw mulch; pre-emergence weed control per SAU advisory.',
      majorPestsAndDiseases:
        'Pests: Pineapple mealybug (Dysmicoccus brevipes — vectors Mealybug Wilt), scale insects, white grubs. Diseases: Heart rot / base rot (Phytophthora cinnamomi / P. parasitica), black rot (Ceratocystis paradoxa). Cure planting slips in shade and treat per ICAR guidance.',
      harvestingAndMaturity:
        'Harvest with a sharp knife keeping 2–3 cm peduncle when basal 1–2 eyes turn yellow and crown leaves pull slightly freely (140–160 days post-bloom for fresh market; half-yellow for distant shipping).',
      expectedYield:
        '45–70 tonnes/ha in high-density commercial Kew blocks (1.3–2.0 kg/fruit); 20–30 tonnes/ha as coconut intercrop.',
      postHarvestManagement:
        'Do not strip crown completely for fresh markets; trim stalk cleanly to 2 cm, dip cut stalk in food-safe anti-rot solution for long haul, and pack upright or sideways in ventilated wooden/CFB crates.',
      storage:
        'Mature-green pineapples hold 2–4 weeks at 8–10 °C and 85–90% RH (<7 °C causes internal browning chilling injury).',
      usesAndNutritionalImportance:
        'Fresh table rings, canned slices/tidbits, juice, jam, and leaf piña textile fiber; abundant in Vitamin C, manganese, and proteolytic bromelain enzyme.'
    }
  },
  {
    id: 'watermelon',
    commonName: 'Watermelon',
    localNames: 'Tarbooz (Hindi) / Kalingad (Marathi)',
    primaryCategory: 'Fruit Crops',
    secondaryCategories: ['Vegetable Crops'],
    vegetableSubgroup: 'Cucurbitaceous vegetables',
    linkedCropId: 'crop-watermelon',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Warm sunny frost-free dry summer (24–36 °C)',
    seasonSummary: 'Summer (Jan–Feb sowing) & Riverbed Diara · Harvest: 80–100 days',
    maharashtraNotes:
      'Solapur, Nashik, Satara, Pune, and Buldhana harvest early-summer silver-black mulched Sugar Baby & Icebox F1 hybrids (Kiran/Simran types) under MPKV drip fertigation for peak Holi/Ramadan/summer demand.',
    sources: [
      'ICAR–Indian Institute of Horticultural Research (IIHR), Bengaluru — Arka Manik & Arka Jyoti Guide',
      'ICAR–IARI New Delhi — Sugar Baby & Riverbed Cucurbit Production Manual',
      'MPKV Rahuri Summer Mulched Watermelon Advisory'
    ],
    sections: {
      cropIntroduction:
        'Watermelon is a fast-maturing trailing annual cucurbit grown commercially both as a refreshing summer fruit crop and within India’s cucurbitaceous vegetable farming rotations.',
      botanicalName: 'Citrullus lanatus (Thunb.) Matsum. & Nakai',
      family: 'Cucurbitaceae',
      origin: 'Southern & Northeastern Africa (Kalahari & Sudan Savanna)',
      economicImportance:
        'High-turnover 90-day summer cash crop supporting riverbed (diara) growers and silver-mulch drip farmers nationwide with steady summer retail demand.',
      climateRequirements:
        'Requires long warm frost-free sunshine (24–36 °C day, 18–22 °C night) with low humidity at ripening; rain/cloudiness at maturity sharply drops sugar Brix and invites downy mildew.',
      soilRequirements:
        'Well-drained sandy loam to rich riverine alluvial silt (pH 6.0–7.5) that warms rapidly in spring; avoid waterlogged heavy clays.',
      improvedVarietiesAndHybrids:
        'Open-pollinated: Sugar Baby, Arka Manik (IIHR triple-resistant), Arka Jyoti, Durgapura Meetha, Durgapura Kesar (yellow flesh), Asahi Yamato; Commercial Icebox/F1 hybrids: Kiran/Melody/Augusta-type dark striped icebox hybrids.',
      landPreparation:
        'Plough and cross-harrow finely, incorporate 15–20 t well-rotted FYM/ha, and lay 90 cm raised drip beds covered with 25-micron silver-black reflective plastic mulch (or river-trench channels).',
      propagationMethod:
        'Direct dibbling on mulched beds or early nursery raising in cocopeat pro-trays (12–15 days) to bypass cool January frost and save expensive F1 hybrid seed.',
      seedRateOrPlantingMaterial:
        '750 g–1.0 kg F1 hybrid seed/ha (single seed per hill on raised mulched beds); 2.5–3.5 kg/ha for open-pollinated dibbled crops.',
      sowingOrPlantingSeason:
        'January–March across North/Central/Maharashtra plains for March–May summer harvest; October–November in frost-free South/coastal Maharashtra.',
      spacing:
        'Beds at 2.0–2.5 m center-to-center × 45–60 cm plant-to-plant along drip line.',
      manuresAndFertilizers:
        '20 t FYM/ha basal + general recommendation ~80–100 kg N, 50–60 kg P2O5, and 60–100 kg K2O/ha delivered via fertigation (boost K + Boron during fruit fill for crispness & sugar; adjust to local soil test).',
      irrigationManagement:
        'Regular drip every 2–3 days from flowering through rapid fruit expansion; reduce irrigation gradually 7–10 days before harvest so TSS concentrates without fruit splitting.',
      interculturalOperations:
        'Promote honeybee pollination (do not spray insecticides during morning anthesis!), turn trailing vines back onto raised beds, prune crooked early crown fruits, and place paddy straw under resting fruits.',
      weedManagement:
        'Silver-black mulch suppresses bed weeds and thrips; run shallow inter-row cultivator in furrow alleys before vines sprawl across.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle (Aulacophora foveicollis), melon fruit fly (Bactrocera cucurbitae), thrips (vectors Bud Necrosis Virus), aphids, serpentine leaf miner. Diseases: Fusarium wilt, powdery mildew, downy mildew, anthracnose, watermelon bud necrosis virus. Use cue-lure traps and KVK-approved IPM.',
      harvestingAndMaturity:
        'Harvest at 80–100 days using 4 joint clues: tendril right beside fruit stem dries completely, ground spot turns creamy yellow, rind loses powdery sheen, and knuckle tapping sounds dull/hollow (10–12 °Brix).',
      expectedYield:
        '25–35 tonnes/ha (open-pollinated Sugar Baby/Arka Manik); 45–65 tonnes/ha in mulched F1 drip fields.',
      postHarvestManagement:
        'Cut leaving 2–3 cm stem stub (never pull vines), stack ≤4 layers high lined cleanly with dry paddy straw inside ventilated trucks to prevent transit bruising.',
      storage:
        'Holds 2–3 weeks at 10–13 °C and 85–90% RH (temps <7 °C cause pitting and watery breakdown; never store beside high-ethylene bananas/apples).',
      usesAndNutritionalImportance:
        'Consumed fresh as summer coolant, cold-pressed juice, pickled rind, and roasted protein-rich magaj seeds; ~92% water plus rich lycopene, L-citrulline amino acid, Vitamin C, and potassium.'
    }
  },
  {
    id: 'muskmelon',
    commonName: 'Muskmelon',
    localNames: 'Kharbooja (Hindi) / Kharbuj (Marathi)',
    primaryCategory: 'Fruit Crops',
    imageKey: 'cucurbits_roots',
    climateSummary: 'Hot dry sunny summer (25–38 °C, low humidity)',
    seasonSummary: 'Sowing: Jan–Mar · Harvest: Apr–Jun (75–90 days)',
    maharashtraNotes:
      'Pune (Junnar/Baramati), Satara, Solapur, and Nashik river-basin growers raise netted Bobby/Madhu-type F1 hybrids on mulched drip beds for premium Mumbai & Pune summer markets.',
    sources: [
      'ICAR–IARI New Delhi & PAU Ludhiana — Muskmelon (Hara Madhu & Punjab Sunheri) Manual',
      'ICAR–IIHR Bengaluru — Arka Jeet & Arka Rajhans Cultivation Guide'
    ],
    sections: {
      cropIntroduction:
        'Muskmelon (Cantaloupe / Kharbuj) is an aromatic, high-sugar warm-season annual cucurbit thriving on dry sunny spring days and river-sand warmth.',
      botanicalName: 'Cucumis melo L.',
      family: 'Cucurbitaceae',
      origin: 'India (Primary/secondary diversity center) and Persia / East Africa',
      economicImportance:
        'Fast 80-day summer cash crop yielding top seasonal prices in urban fresh-fruit chains and juice parlors.',
      climateRequirements:
        'Demands dry sunny heat (25–38 °C) with cool dry nights during ripening to maximize TSS above 11–13 °Brix; untimely rain during ripening causes bland watery flesh and fruit cracking.',
      soilRequirements:
        'Deep, loose sandy loam and river-bed diara sands rich in organic humus (pH 6.0–7.5) with rapid drainage.',
      improvedVarietiesAndHybrids:
        'Open-pollinated: Hara Madhu, Pusa Madhuras, Pusa Sharbati, Punjab Sunheri, Arka Jeet, Arka Rajhans, Kashi Madhu (IIVR); Commercial F1 netted/honeydew hybrids (Bobby/Kundan/Madhuri groups).',
      landPreparation:
        'Fine tilth ploughing + 15–20 t compost/ha, raised 90 cm drip beds with silver-black plastic mulch (or 2 m channels/ridges in river-sand trenches).',
      propagationMethod:
        'Seed propagation via direct hill dibbling or 12-day cocopeat pro-tray transplants.',
      seedRateOrPlantingMaterial:
        '750 g–1.25 kg hybrid seed/ha on mulched drip beds; 3–4 kg/ha open-pollinated direct sowing.',
      sowingOrPlantingSeason:
        'January–March in plains (earliest in protected poly-tunnels Dec–Jan); Oct–Nov in frost-free southern pockets.',
      spacing: '1.5–2.0 m between beds × 45–60 cm between plants.',
      manuresAndFertilizers:
        '15–20 t FYM/ha + ~80–100 kg N, 50 kg P2O5, and 60–80 kg K2O/ha split carefully across vegetative, bloom, and fruit-fill stages (limit nitrogen late in cycle so netted rind strengthens; adjust via soil test).',
      irrigationManagement:
        'Moderate frequent drip moisture during flowering and fruit set; taper off irrigation cleanly 7–10 days before harvest so sugars spike and slip-stage aroma peaks.',
      interculturalOperations:
        'Protect honeybee pollinators during morning flowering, guide vines gently onto beds, and set straw pads beneath developing melons in clay-loam plots.',
      weedManagement:
        'Black-silver mulch controls early bed weeds; hand-weed furrow alleys before canopy closure.',
      majorPestsAndDiseases:
        'Pests: Red pumpkin beetle, melon fruit fly, aphids (CMV vector), whitefly, mites. Diseases: Downy mildew, powdery mildew, Fusarium wilt, Cucumber Mosaic Virus. Follow cue-lure fruit fly trapping and SAU IPM.',
      harvestingAndMaturity:
        'Harvest at "Half-Slip" stage (for distant shipping: stem separates cleanly half-way under gentle thumb pressure) or "Full-Slip" stage (for local peak aroma & 12–14 °Brix sweetness; non-slip honeydew lines by skin cream-gold turn and floral scent).',
      expectedYield:
        '15–22 tonnes/ha (open-pollinated); 28–38 tonnes/ha in mulched F1 drip blocks.',
      postHarvestManagement:
        'Harvest early in cool morning, hydro-cool or shade-cool immediately, size-grade, and pack single-layer cushioned in ventilated cartons.',
      storage:
        'Full-slip muskmelons keep 10–14 days at 2–4 °C and 90% RH (half-slip up to 3 weeks at 4–5 °C).',
      usesAndNutritionalImportance:
        'Fresh chilled slices, smoothies, desserts, and edible dried magaj seeds; rich in beta-carotene (orange-fleshed types), Vitamin C, potassium, and hydrating electrolytes.'
    }
  },
  {
    id: 'strawberry',
    commonName: 'Strawberry',
    localNames: 'Strawberry (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-strawberry',
    imageKey: 'citrus_berries',
    climateSummary: 'Cool sunny hills & mild plateau winters (15–25 °C day, 8–12 °C night)',
    seasonSummary: 'Planting: Sep–Oct (Mahabaleshwar/plains) · Harvest: Dec–Apr',
    maharashtraNotes:
      'Mahabaleshwar & Panchgani (Satara district) produce ~80–85% of India’s commercial strawberries (GI-tagged Mahabaleshwar Strawberry), growing Camarosa, Winter Dawn, Sabrina, and Sweet Charlie on solarized black-mulched raised beds.',
    sources: [
      'MPKV Regional Wheat/Fruit Research Station, Mahabaleshwar — Strawberry Package of Practices',
      'ICAR–CITH Srinagar & Dr. YSPUHF Solan — Strawberry Runner Production Manual'
    ],
    sections: {
      cropIntroduction:
        'Strawberry is a fast-fruiting temperate-to-cool-plateau perennial stoloniferous herb cultivated commercially as an annual high-value dessert berry crop yielding returns within 75 days.',
      botanicalName: 'Fragaria × ananassa Duch.',
      family: 'Rosaceae',
      origin: 'Brittany, France (18th-century hybrid of Fragaria virginiana × F. chiloensis)',
      economicImportance:
        'Premier agri-tourism and high-value berry industry powering Mahabaleshwar’s fresh punnet trade, jams, crushes, freeze-dried snacks, and artisanal dairy processing.',
      climateRequirements:
        'Short-day temperate/cool-plateau climate: 15–25 °C day and 8–12 °C cool nights drive continuous flower trusses and sweet red coloring; above 30 °C berries soften and shrink.',
      soilRequirements:
        'Well-drained light sandy loam rich in organic matter (strictly pH 5.5–6.5). Very sensitive to soil salinity (EC < 0.7 dS/m) and heavy wet clays.',
      improvedVarietiesAndHybrids:
        'Winter Dawn, Camarosa, Sabrina, Sweet Charlie, Chandler, Festival, Nabila, Ofra.',
      landPreparation:
        'Deep till, soil-solarize with clear polythene for 3–4 weeks before monsoon end, incorporate 30–40 t well-rotted compost/ha + Trichoderma, and shape 25–30 cm raised beds (90 cm wide) with double drip lines covered by black-silver plastic mulch.',
      propagationMethod:
        'Virus-free cold-stored daughter stolon Runners multiplied in high-altitude cool nurseries (Himachal/Kashmir/Wai-Panchgani poly-nurseries).',
      seedRateOrPlantingMaterial:
        '50,000–65,000 healthy rooted runner plantlets per hectare.',
      sowingOrPlantingSeason:
        'September–October in Mahabaleshwar and North Indian plains for December–April harvest; March–April in higher temperate Himalayan hills.',
      spacing:
        '30 × 30 cm in staggered twin or triple rows on 90 cm raised mulched beds (30–40 cm walkways between beds).',
      manuresAndFertilizers:
        '30 t compost/ha basal + frequent low-concentration drip fertigation tailored to vegetative flush vs fruiting (boost Potassium, Calcium, and Boron from bloom onward for firm shiny berries; avoid excess chloride fertilizers).',
      irrigationManagement:
        'Frequent short daily/alternate-day inline drip pulses under mulch keeping top 15 cm moist; never overhead sprinkler-irrigate open flowers or ripe fruit (sparks gray mold).',
      interculturalOperations:
        'CRITICAL: Plant crown strictly flush at soil level (burying crown rots bud; exposing roots dries plant). Nip initial runners and remove senescent outer leaves for airflow; cover rows with low UV frost tunnels when winter nights dip near freezing.',
      weedManagement:
        'Black plastic mulch completely suppresses bed weeds and isolates delicate berries cleanly from soil splash.',
      majorPestsAndDiseases:
        'Pests: Two-spotted red spider mite (Tetranychus urticae), thrips, aphids, white grubs, slugs. Diseases: Gray mold (Botrytis cinerea), Verticillium wilt, anthracnose crown/fruit rot, powdery mildew. Rely on clean runners, Trichoderma drenching, and strict pre-harvest interval sprays.',
      harvestingAndMaturity:
        'Hand-pick berries at 85–100% red color in cool early mornings every 2–3 days snapping calyx + 1 cm stem directly into retail 200–250 g ventilated PET punnets without re-handling.',
      expectedYield:
        '20–35 tonnes/ha across the 4-month harvest window (350–600 g quality berries/plant).',
      postHarvestManagement:
        'Force-air pre-cool punnets within 1–2 hours of harvest down to 2 °C; never wash berries before packing (only wash immediately before eating/processing).',
      storage:
        'Ultra-perishable non-climacteric berry: holds 5–7 days strictly at 0–2 °C and 90–95% RH.',
      usesAndNutritionalImportance:
        'Fresh gourmet punnet fruit, Mahabaleshwar strawberry crushes, jams, preserves, ice creams, and freeze-dried snacks; exceptional Vitamin C, manganese, folate, and ellagic/anthocyanin antioxidants.'
    }
  },
  {
    id: 'custard-apple',
    commonName: 'Custard Apple',
    localNames: 'Sitaphal (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-custard-apple',
    imageKey: 'fruits_orchard',
    climateSummary: 'Semi-arid frost-free tropical hills & plateaus (18–40 °C)',
    seasonSummary: 'Planting: Jun–Aug · Harvest: Aug–Nov',
    maharashtraNotes:
      'Beed (Balaghat ranges — GI Beed Sitaphal), Solapur (Barshi), Osmanabad (Dharashiv), and Pune (Purandar) grow Balanagar and MPKV NMK-1 Golden on shallow rocky murum soils with minimal irrigation.',
    sources: [
      'MPKV Rahuri & VNMKV Parbhani — Dryland Sitaphal (NMK-1 / Balanagar) Guide',
      'ICAR–IIHR Bengaluru — Arka Sahan Hybrid Custard Apple Advisory'
    ],
    sections: {
      cropIntroduction:
        'Custard Apple (Sitaphal) is a remarkably drought-hardy, low-input semi-deciduous arid orchard fruit whose creamy fragrant segments thrive on marginal rocky lands unsuitable for demanding fruit trees.',
      botanicalName: 'Annona squamosa L.',
      family: 'Annonaceae',
      origin: 'Tropical America and West Indies',
      economicImportance:
        'Lifeline fruit for dryland smallholders across Maharashtra, Telangana, Gujarat, and Rajasthan, powering fresh seasonal sales plus thriving frozen sitaphal pulp (rabri/ice-cream) processing units.',
      climateRequirements:
        'Thrives in semi-arid climates (20–40 °C) with dry warm summers and 500–800 mm monsoon rains. Mild high humidity during June–July flowering markedly improves natural pollination and reduces stone/mummified fruits.',
      soilRequirements:
        'Adaptable from shallow stony murum and sandy red loams to light alluvial soils (pH 6.0–8.0) as long as drainage is unobstructed.',
      improvedVarietiesAndHybrids:
        'Balanagar (national standard), NMK-1 Golden (Maharashtra large-fruited fewer-seed commercial hit), Arka Sahan (IIHR interspecific hybrid with buttery few-seeded pulp; needs hand pollination or Balanagar proximity), Mammoth, Red Sitaphal, Washington.',
      landPreparation:
        'Dig 60 × 60 × 60 cm pits before summer at 5 × 5 m spacing; refill with topsoil + 20 kg compost + 500 g SSP + neem cake.',
      propagationMethod:
        'Softwood or veneer grafting onto 1-year-old local Sitaphal seedling rootstocks (clonal grafting outperforms variable seedlings cleanly).',
      seedRateOrPlantingMaterial:
        '400 grafted saplings/ha at 5 × 5 m spacing (or 277 at 6 × 6 m).',
      sowingOrPlantingSeason: 'June–August with onset of monsoon rains.',
      spacing: '5 × 5 m (standard dryland orchard); 6 × 6 m on deep fertile plains.',
      manuresAndFertilizers:
        'Mature bearing bush (≥5 yrs): 20–25 kg FYM + ~250 g N, 125 g P2O5, and 125–250 g K2O/tree/year split in June and August; avoid excess nitrogen late in monsoon.',
      irrigationManagement:
        'Survives purely rainfed in 600+ mm belts, yet 2–3 protective drip/micro-sprinkler irrigations during dry spells in May–June flowering and August–September fruit swelling double Grade-A fruit share.',
      interculturalOperations:
        'Light pruning of dry/crowded shoots during late winter dormancy (Feb–Mar) stimulates uniform new fruiting flushes; thin excess misshapen twin fruits early.',
      weedManagement:
        'Intercrop short kharif pulses (moong, urad, cowpea) in early 3 years; mulch basins post-monsoon to preserve soil moisture.',
      majorPestsAndDiseases:
        'Pests: Mealybug (Maconellicoccus hirsutus / Planococcus — major threat turning crevices black), fruit borer, scale. Diseases: Anthracnose black fruit rot, leaf spot, Diplodia dieback. Release Cryptolaemus montrouzieri predator beetles and keep basins clean.',
      harvestingAndMaturity:
        'Harvest mature hard fruits when creamy-yellow/white skin becomes clearly visible between widened areole carpels (before fruits split on tree!).',
      expectedYield:
        '10–16 tonnes/ha in well-managed grafted orchards (60–100+ fruits/mature bush).',
      postHarvestManagement:
        'Dip/wipe mealybug dust gently, cure in single cushioned layers inside ventilated crates for 2–4 days until fruits yield gently to palm touch; scoop fresh pulp for blast freezing (-18 °C).',
      storage:
        'Ambient shelf life after harvest is short (3–5 days); mature-hard fruits hold 7–9 days at 15–17 °C (temps <12 °C blacken skin chilling injury).',
      usesAndNutritionalImportance:
        'Fresh table scooping fruit, commercial sitaphal ice cream, basundi, rabri, and smoothies; rich in Vitamin C, Vitamin B6, potassium, magnesium, and natural energy.'
    }
  },
  {
    id: 'jackfruit',
    commonName: 'Jackfruit',
    localNames: 'Kathal (Hindi) / Phanas (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-jackfruit',
    imageKey: 'fruits_orchard',
    climateSummary: 'Warm humid coastal & tropical monsoon (20–36 °C)',
    seasonSummary: 'Planting: Jun–Aug · Harvest: Feb–Jun',
    maharashtraNotes:
      'Ratnagiri and Sindhudurg (Konkan) excel in both Kappa (crispy sweet firm bulb) and Barke (soft sweet) types; Dr. BSKKV Dapoli released Konkan Prolific for coastal homesteader and value-added chips/pulp enterprises.',
    sources: [
      'ICAR–IIHR Bengaluru (CHESH/Hirehalli) — Siddu & Shankara Jackfruit Production Guide',
      'Dr. BSKKV Dapoli — Konkan Prolific & Tender Jackfruit Cultivation Advisory'
    ],
    sections: {
      cropIntroduction:
        'Jackfruit is the world’s largest tree-borne fruit crop (cauliflorous syncarp), offering dual market versatility as immature green savory "plant-based vegetable meat" and sweet aromatic golden ripe bulbs.',
      botanicalName: 'Artocarpus heterophyllus Lam.',
      family: 'Moraceae',
      origin: 'Western Ghats Rainforests of Southwestern India',
      economicImportance:
        'Zero-waste multipurpose tree empowering Konkan, Kerala, Karnataka, Assam, and East Indian homesteads via tender vegetable canning, vacuum-fried jackfruit chips, ripe bulb puree, seed flour, and prized yellow timber.',
      climateRequirements:
        'Humid frost-free tropical/subtropical climate (20–36 °C, >1,200 mm rain); intolerant of severe frost, drought heatwaves, and cold drying winds.',
      soilRequirements:
        'Deep, rich alluvial, sandy loam, or Konkan lateritic soils (≥1.5 m depth, pH 5.5–7.5) with good drainage; root stagnation causes rapid tree decline.',
      improvedVarietiesAndHybrids:
        'Siddu & Shankara (coppery-red high-TSS sweet — IIHR), Konkan Prolific (BSKKV Dapoli), Swarna Halasu, Palur-1, Muttom Varikka, Singapore/Ceylon Jack, Rudrakshi, Vietnam Super Early (precocious dwarf).',
      landPreparation:
        'Dig 1 × 1 × 1 m summer pits at 8–10 m spacing (5 × 5 m for precocious Vietnam Super Early); fill with topsoil + 40 kg FYM + 1 kg SSP + neem cake.',
      propagationMethod:
        'Approach grafting (inarching) or epicotyl/softwood grafting strictly recommended over seedlings (seedling trees vary unpredictably in bulb crispness and take 8–10 years to fruit).',
      seedRateOrPlantingMaterial:
        '100–156 grafted saplings/ha (standard 8 × 8 m to 10 × 10 m); 400 plants/ha for precocious dwarf clones (5 × 5 m).',
      sowingOrPlantingSeason: 'June–August (monsoon rains) protecting young grafts from intense first-summer afternoon sun.',
      spacing: '8 × 8 m or 10 × 10 m (standard trees); 5 × 5 m (precocious early-bearing types).',
      manuresAndFertilizers:
        'Bearing tree (≥8 yrs): 50 kg FYM + ~750 g N, 400 g P2O5, and 500 g K2O/tree/year split before and after monsoon (adjust to local Konkan/state soil status).',
      irrigationManagement:
        'Rainfed in coastal Western Ghats and Northeast; protective fortnightly basin/drip irrigation March–May maximizes ripe bulb juiciness and stops young fruit drop.',
      interculturalOperations:
        'Protect main trunk and thick horizontal scaffolds where heavy syncarps hang; thin excess small malformed fruits per spike and shade-bag exposed tender fruits against sunscald.',
      weedManagement:
        'Keep basins mulched cleanly; intercrop black pepper vines trained up sturdy trunks or ginger/turmeric/pineapple beneath semi-shaded canopies.',
      majorPestsAndDiseases:
        'Pests: Shoot and fruit borer (Diaphania caesalis), spittlebugs, mealybugs, bark-eating caterpillar. Diseases: Rhizopus soft fruit rot (on young flowering spikes in humid rain), pink disease, die-back. Bag tender fruits early and remove rotted spikes immediately.',
      harvestingAndMaturity:
        'Cut tender green vegetable fruits at 60–90 days when crisp white flesh develops; harvest ripe table jackfruits when spines widen flatly, stalk leaves yellow, and tapping sounds hollow/dull.',
      expectedYield:
        '25–40 tonnes/ha (30–80 massive fruits weighing 6–18 kg each per mature tree annually).',
      postHarvestManagement:
        'Handle carefully avoiding spine crush; extract golden bulbs cleanly using lightly oiled blades for chilled retail punnets, vacuum-frying, or dehydrating.',
      storage:
        'Whole ripe jackfruits keep 4–7 days at ambient shade or 2–3 weeks at 11–13 °C and 85–90% RH; minimally processed chilled bulbs store 5–7 days at 4 °C.',
      usesAndNutritionalImportance:
        'Tender green kathal curries & plant-based meat alternatives, sweet dessert bulbs, crispy jackfruit chips, boiled/roasted protein-rich seeds, and flour; rich in potassium, Vitamin A, Vitamin C, dietary fiber, and carotenoids.'
    }
  },
  {
    id: 'lemon',
    commonName: 'Lemon (Acid Lime & True Lemon)',
    localNames: 'Nimbu / Kagzi Nimbu (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-acid-lime',
    imageKey: 'citrus_berries',
    climateSummary: 'Warm semi-arid to humid frost-free tropics (15–38 °C)',
    seasonSummary: 'Planting: Jun–Aug · Year-round three flushes (peak Summer)',
    maharashtraNotes:
      'Ahilyanagar (Ahmednagar), Solapur, Akola, and Wardha produce commercial Kagzi lime & Sai Sharbati / PDKV Bahar selections under MPKV Rahuri & Dr. PDKV Akola bacterial-canker IPM schedules.',
    sources: [
      'ICAR–CCRI Nagpur & MPKV Rahuri — Kagzi Acid Lime (Sai Sharbati / Phule Sharbati) & Lemon Manual',
      'Dr. PDKV Akola — PKV Bahar Citrus Cultivation Guide'
    ],
    sections: {
      cropIntroduction:
        'Lemon & Kagzi Acid Lime form India’s indispensable culinary acidic citrus category—encompassing thin-skinned Kagzi Lime (Citrus aurantiifolia, India’s dominant commercial nimbu) alongside true oval Lemon (Citrus limon) grown in foothill & sub-temperate belts.',
      botanicalName: 'Citrus aurantiifolia (Christm.) Swingle (Kagzi/Acid Lime) & Citrus limon (L.) Burm. f. (True Lemon)',
      family: 'Rutaceae',
      origin: 'Indo-Malayan Region (Acid Lime) / Foothills of Northeastern India (True Lemon)',
      economicImportance:
        'Essential year-round kitchen staple fetching peak summer orchard prices during heatwaves, alongside pickle, nimbu-pani concentrate, citric acid, and cold-pressed peel oil industries.',
      climateRequirements:
        'Thrives in frost-free dry tropical and subtropical climates (15–38 °C); warm dry summers favor clear smooth fruit skin, whereas prolonged monsoon wet foliage triggers citrus bacterial canker.',
      soilRequirements:
        'Well-drained loamy to light/medium black soils (minimum 1 m deep, pH 6.0–7.5) free from high subsoil lime crusts and standing water.',
      improvedVarietiesAndHybrids:
        'Acid / Kagzi Limes: Sai Sharbati, Phule Sharbati (MPKV), Vikram, Pramalini, PKV Bahar (PDKV), Balaji, NRCC-7/8; True / Seedless Lemons: Assam Lemon (Kazi Nemu), Pant Lemon-1, Eureka, Nepali Oblong, Gandharaj.',
      landPreparation:
        'Deep summer ploughing and 60 × 60 × 60 cm pits at 5 × 5 m or 6 × 6 m spacing filled with topsoil + 25 kg FYM + 500 g SSP + Trichoderma-fortified neem cake.',
      propagationMethod:
        'Air layering (preferred for Pant Lemon / Assam Lemon) or budding onto Rangpur lime / Jambheri rootstocks (nucellar seed/budded plants maintain vigor and tolerance to tristeza/root rot in Kagzi lime).',
      seedRateOrPlantingMaterial:
        '277 plants/ha (6 × 6 m) to 400 plants/ha (5 × 5 m).',
      sowingOrPlantingSeason: 'June–August (monsoon rains) or February–March under drip irrigation.',
      spacing: '5 × 5 m or 6 × 6 m (6 × 4 m in pruned HDP lemon rows).',
      manuresAndFertilizers:
        'Bearing tree (≥6 yrs): 30–40 kg FYM + ~600 g N, 200 g P2O5, 200–300 g K2O/tree/year split before Ambia, Mrig, and Hasta flushes; correct Zinc & Magnesium deficiencies via foliar sprays per CCRI schedule.',
      irrigationManagement:
        'Drip irrigation regulated cleanly to target peak summer harvests (forcing Hasta bahar bloom in Oct–Nov for March–May golden limes brings highest mandi margins).',
      interculturalOperations:
        'Skirt branches 40 cm above ground to curb soil-borne Phytophthora splash, apply Bordeaux paste on lower trunk, and prune canker-infected twigs before monsoon onset.',
      weedManagement:
        'Clean basin weeding with organic straw mulch; short legume intercrops during years 1–3.',
      majorPestsAndDiseases:
        'Pests: Citrus leaf miner (Phyllocnistis citrella — wounds open doorway to canker!), citrus psylla, blackfly, bark-eating caterpillar. Diseases: Citrus bacterial canker (Xanthomonas citri — major yield/grade threat), Phytophthora gummosis, twig blight, Tristeza. Control leaf miner strictly on new flushes per SAU IPM.',
      harvestingAndMaturity:
        'Pick bright greenish-yellow juicy fruits selectively in dry weather once juice exceeds 45–50% and skin turns smooth glossy light yellow.',
      expectedYield:
        '20–30 tonnes/ha (1,500–2,500+ fruits/mature tree/year across 3 harvests).',
      postHarvestManagement:
        'Handle carefully without finger-nail scratches, sort out canker-spotted fruits, wash cleanly, shade-dry, and pack in ventilated crates/mesh sacks.',
      storage:
        'Kagzi limes hold 4–6 weeks at 9–10 °C and 85–90% RH (temps <7 °C cause skin pitting; waxing doubles shelf life).',
      usesAndNutritionalImportance:
        'Daily culinary seasoning, refreshing nimbu-pani, traditional Indian pickles, marmalades, and pharmaceutical citric extracts; rich in Vitamin C, citric acid, limonoids, and flavonoids.'
    }
  },
  {
    id: 'amla',
    commonName: 'Amla (Indian Gooseberry)',
    localNames: 'Amla (Hindi) / Awala (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-amla',
    imageKey: 'fruits_orchard',
    climateSummary: 'Semi-arid dry subtropics & tropics (10–46 °C)',
    seasonSummary: 'Planting: Jul–Aug · Harvest: Nov–Feb',
    maharashtraNotes:
      'Solapur, Osmanabad, Akola, Buldhana, and Pune dryland pockets grow NA-7 (Neelam) & Chakaiya under MPKV Rahuri and Dr. PDKV Akola watershed-orchard programs for chyawanprash, candy, and murabba.',
    sources: [
      'ICAR–CISH Lucknow & NDUAT Ayodhya — Aonla (NA-7 / Kanchan) Cultivation Bulletin',
      'ICAR–Central Institute for Arid Horticulture (CIAH), Bikaner — Arid Aonla Advisory'
    ],
    sections: {
      cropIntroduction:
        'Amla (Aonla / Indian Gooseberry) is an exceptionally hardy dryland deciduous orchard tree prized across Ayurveda and modern nutraceuticals for unmatched heat-stable Vitamin C and polyphenol content.',
      botanicalName: 'Phyllanthus emblica L. (Syn. Emblica officinalis Gaertn.)',
      family: 'Phyllanthaceae (formerly Euphorbiaceae)',
      origin: 'Tropical Southeastern Asia and Indian Subcontinent',
      economicImportance:
        'Anchors dryland agroforestry and marginal-soil horticulture in Uttar Pradesh (Pratapgarh), Rajasthan, Gujarat, and Maharashtra, feeding huge chyawanprash, triphala, hair-oil, candy, and juice factories.',
      climateRequirements:
        'Withstands scorching 46 °C dry summers and salt-affected tracts cleanly; mild cool dry winters ripen fruits evenly, while frost hurts tender 1-year-old saplings.',
      soilRequirements:
        'Deep sandy loam to gravelly alkaline-sodic soils (tolerates pH up to 8.5–9.0 where few commercial fruits survive) provided drainage is intact.',
      improvedVarietiesAndHybrids:
        'NA-7 (Neelam — prolific precocious commercial leader), Kanchan (NA-4, fibrous/processing), Krishna (NA-5, large table/murabba), Chakaiya (regular bearer), Francis (Hathijhool), Anand-1/2.',
      landPreparation:
        'Dig 1 × 1 × 1 m summer pits at 8 × 8 m spacing; mix excavated earth with 30–40 kg FYM + 1 kg SSP + gypsum (only if sodic) + neem cake.',
      propagationMethod:
        'Patch budding or softwood grafting in June–September onto local seedling Deshi Amla rootstocks (interplant 10% pollinizer cultivars like Chakaiya or Kanchan around NA-7 blocks to stop self-incompatibility drop).',
      seedRateOrPlantingMaterial: '156 budded clonal saplings/ha (including 10% compatible pollinizers).',
      sowingOrPlantingSeason: 'July–August (monsoon rains) or February–March with basin watering.',
      spacing: '8 × 8 m (standard orchard spacing; 6 × 6 m under pruned dryland systems).',
      manuresAndFertilizers:
        'Bearing tree (≥10 yrs): 40–50 kg FYM + ~1.0 kg N, 0.5 kg P2O5, and 1.0 kg K2O/tree/year split in July and October; spray Zinc & Boron in Sept to reduce internal necrosis.',
      irrigationManagement:
        'Zero water needed during April–June summer dormancy (tiny zygotes remain dormant); critical protective irrigations during Aug–Oct fruit enlargement boost weight and stop fruit drop.',
      interculturalOperations:
        'Train young tree to modified central leader with wide-angled scaffolds (brittle branches split easily under heavy fruit loads without wide crotch angles!), prune dead shoots after harvest.',
      weedManagement:
        'Basin weeding + dryland intercrops (sesame, cowpea, green gram, cluster bean) in kharif alleys.',
      majorPestsAndDiseases:
        'Pests: Bark-eating caterpillar (Indarbela tetraonis), shoot gall maker (Betousa stylophora), aphids, mealybug. Diseases: Aonla rust (Ravenelia emblicae), internal fruit necrosis (Boron deficiency), blue mold in transit. Manage per CISH Lucknow IPM.',
      harvestingAndMaturity:
        'Harvest November–February when pale green skin shifts to translucent creamy-yellow with faint crimson blush and hard seed coat turns brown; clip branches gently rather than shaking limbs.',
      expectedYield:
        '15–22 tonnes/ha in bearing orchards (100–200 kg/mature NA-7 tree annually).',
      postHarvestManagement:
        'Shade-sort immediately removing scarred or rusted fruits, grade by size, and dispatch cleanly in gunny-lined bamboo baskets or ventilated CFB cartons.',
      storage:
        'Hard berries store 10–14 days at ambient winter room temp or 4–6 weeks in cold rooms at 8–10 °C; brined or sun-dried shreds hold >1 year.',
      usesAndNutritionalImportance:
        'Chyawanprash, triphala, amla murabba, sweet-spiced candy, juice shots, hair oils, and pickles; one of the richest natural sources of stabilized Vitamin C (400–600 mg/100 g), gallic acid, and ellagitannins.'
    }
  },
  {
    id: 'ber',
    commonName: 'Ber (Indian Jujube)',
    localNames: 'Ber (Hindi) / Bor (Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-ber',
    imageKey: 'fruits_orchard',
    climateSummary: 'Hot arid & semi-arid drylands (15–46 °C)',
    seasonSummary: 'Pruned strictly: May · Budding: Jun–Jul · Harvest: Dec–Mar',
    maharashtraNotes:
      'Solapur, Ahmednagar, Beed, Jalna, and Vidarbha drylands grow Mehrun, Umran, and Gola (plus Thai Apple Ber) under MPKV Rahuri & CIAH arid pruning-in-May and fruit-fly IPM packages.',
    sources: [
      'ICAR–Central Institute for Arid Horticulture (CIAH), Bikaner — Arid Ber Cultivation Manual',
      'MPKV Rahuri — Dryland Umran / Mehrun Ber Package of Practices'
    ],
    sections: {
      cropIntroduction:
        'Ber ("Poor Man’s Apple / King of Arid Fruits") is an ultra-resilient xerophytic deciduous tree surviving 46 °C summers via natural leaf-drop dormancy before fruiting abundantly during winter.',
      botanicalName: 'Ziziphus mauritiana Lam.',
      family: 'Rhamnaceae',
      origin: 'Indian Subcontinent and Indo-Malayan Drylands',
      economicImportance:
        'Provides reliable cash income on marginal low-rainfall (<450 mm) wasteland farms across Rajasthan, Haryana, Gujarat, Maharashtra, and Andhra Pradesh with low water input.',
      climateRequirements:
        'Thrives in hot arid/semi-arid climates (250–650 mm annual rain, up to 46 °C); sheds leaves naturally in May drought and fruits during bright dry Dec–March winters.',
      soilRequirements:
        'Grows across deep sandy desert soils, gravelly red murum, and even moderately saline-sodic soils (pH 6.0–8.8); avoids prolonged monsoon waterlogging.',
      improvedVarietiesAndHybrids:
        'Gola (early crisp round), Seb, Umran (large late golden sweet), Mehrun (Maharashtra prized), Kaithli, Banarasi Karaka, Thar Sevika, Thar Bhubhraj, Thai Green Apple Ber (Ball Sundari).',
      landPreparation:
        'Dig 60 × 60 × 60 cm summer pits at 6 × 6 m or 8 × 8 m spacing; mix soil with 25 kg FYM + 500 g SSP + neem cake.',
      propagationMethod:
        'Raise deep-taproot wild Ziziphus rotundifolia (Jharberi/Bordi) rootstocks in situ or polybags and shield/T-bud improved scions during June–July.',
      seedRateOrPlantingMaterial: '156–277 budded saplings/ha (6 × 6 m to 8 × 8 m).',
      sowingOrPlantingSeason: 'July–August (monsoon transplanting) or in-situ budding of established field rootstocks.',
      spacing: '6 × 6 m (Apple Ber / medium soils) or 8 × 8 m (vigorous Umran).',
      manuresAndFertilizers:
        'Bearing tree (≥5 yrs): 30–50 kg FYM + ~500 g N, 250 g P2O5, and 250–500 g K2O/tree/year split at onset of monsoon (July) and post-fruit-set (October).',
      irrigationManagement:
        'Keep completely dry during May summer rest; 3–4 protective basin/drip irrigations during Oct–Dec fruit sizing prevent mealy shriveling and boost fruit weight.',
      interculturalOperations:
        'CRITICAL ANNUAL MAY PRUNING: Head back 50–75% of previous season’s shoots in mid-May (4–6 buds above base), because ber bears fruits strictly on new current-season vigorous shoots.',
      weedManagement:
        'Shallow basin cultivation + dryland monsoon intercrops (green gram, moth bean, cluster bean).',
      majorPestsAndDiseases:
        'Pests: Ber fruit fly (Carpomyia vesuviana — #1 pest), stone weevil, bark-eating caterpillar, grey hairy caterpillar. Diseases: Powdery mildew (Oidium erysiphoides f. sp. ziziphi — causes russet crack & drop), Alternaria leaf spot. Follow CIAH May soil raking + KVK spray schedule.',
      harvestingAndMaturity:
        'Hand-pick selectively in 4–5 passes when skin turns glossy greenish-gold ("apple-color" crisp stage—never wait until dull wrinkled brown mealy over-ripeness).',
      expectedYield:
        '15–24 tonnes/ha in well-pruned irrigated orchards (60–120 kg/mature tree).',
      postHarvestManagement:
        'Grade out fruit-fly punctured fruits, cool under shade, and pack cleanly in ventilated plastic crates or bamboo/CFB cartons.',
      storage:
        'Crisp Umran/Gola berries keep 7–10 days at ambient winter temp or 3–4 weeks at 8–10 °C and 85% RH; dried desert ber chhuhara holds >6 months.',
      usesAndNutritionalImportance:
        'Fresh crisp snack fruit, traditional ber murabba & dried candy (chhuhara), chutney, and thorny hedge/silvipastoral goat leaf fodder; rich in Vitamin C, calcium, iron, and dietary fiber.'
    }
  },
  {
    id: 'litchi',
    commonName: 'Litchi',
    localNames: 'Litchi (Hindi & Marathi)',
    primaryCategory: 'Fruit Crops',
    linkedCropId: 'crop-litchi',
    imageKey: 'citrus_berries',
    climateSummary: 'Moist frost-free subtropics (cool dry winter + humid hot summer)',
    seasonSummary: 'Planting: Jul–Aug · Harvest: May–Jun',
    maharashtraNotes:
      'Litchi prefers humid subtropical river belts (Bihar Muzaffarpur Shahi, Uttarakhand, West Bengal, Assam); limited cool-humid Konkan/Western Ghats foothill micro-pockets only succeed on mycorrhizal-inoculated acid loams (not mainstream Deccan plains).',
    sources: [
      'ICAR–National Research Centre on Litchi (NRCL), Muzaffarpur — Shahi & China Litchi Production Manual',
      'NHB Litchi Technical Advisory'
    ],
    sections: {
      cropIntroduction:
        'Litchi ("Queen of Subtropical Fruits") is a long-lived evergreen Sapindaceae orchard tree celebrated for translucent snow-white rose-scented arils encased in ruby-red tubercled pericarp.',
      botanicalName: 'Litchi chinensis Sonn.',
      family: 'Sapindaceae',
      origin: 'Southern China (Guangdong and Fujian provinces)',
      economicImportance:
        'High-value seasonal cash crop concentrated in Bihar (Muzaffarpur GI Shahi Litchi), West Bengal, Uttarakhand, Jharkhand, and Assam, commanding urgent air/reefer urban fresh markets.',
      climateRequirements:
        'Strict climate specificity: cool dry frost-free winters (8–14 °C) for floral differentiation followed by warm humid early summers (25–35 °C) without scorching loo winds (hot dry winds split ripening fruits).',
      soilRequirements:
        'Deep, rich alluvial sandy loam or clay loam (pH 5.5–7.0) enriched with native vesicular-arbuscular mycorrhiza (collect topsoil from beneath healthy old litchi trees when starting new orchards!).',
      improvedVarietiesAndHybrids:
        'Shahi (GI Muzaffarpur early aromatic), China (late, crack-tolerant), Rose Scented (Uttarakhand), Dehradun, Bombai (West Bengal), Swarna Roopa, Gandaki Sampada, Gandaki Lalima (NRCL).',
      landPreparation:
        'Dig 1 × 1 × 1 m summer pits at 8–10 m spacing; fill with topsoil + 40 kg compost + 1–2 kg soil from a thriving old litchi orchard (for essential mycorrhiza) + 1 kg SSP.',
      propagationMethod:
        'Air layering (gootee) exclusively in June–August onto vigorous terminal twigs wrapped in damp sphagnum moss and polythene.',
      seedRateOrPlantingMaterial:
        '100 air-layered saplings/ha (10 × 10 m) or 156 saplings/ha (8 × 8 m); 277–400 trees/ha in canopy-managed double-hedge HDP.',
      sowingOrPlantingSeason: 'July–August (monsoon rains) with bamboo wind-protection cages for young layers.',
      spacing: '8 × 8 m to 10 × 10 m (standard); 6 × 4 m in pruned hedgerows.',
      manuresAndFertilizers:
        'Mature bearing tree (≥10 yrs): 50–60 kg FYM + ~800 g N, 400 g P2O5, and 600–800 g K2O/tree/year split after harvest (June) and before panicle flush (Feb) per NRCL Muzaffarpur guidelines.',
      irrigationManagement:
        'Maintain continuous gentle moisture from fruit set (March) to harvest (May–June) via micro-sprinklers/drip—dry soil stress followed by heatwave rain guarantees severe fruit cracking.',
      interculturalOperations:
        'Harvest fruit clusters along with 10–15 cm leafy twig (this acts as natural summer pruning spurring next year’s fruiting flush!), shade young saplings, and net orchards against bats and birds.',
      weedManagement:
        'Shallow basin weeding + heavy straw mulching; shade-loving ginger/turmeric/pineapple intercrops in early 5 years.',
      majorPestsAndDiseases:
        'Pests: Litchi fruit/shoot borer (Conopomorpha sinensis), litchi erinose mite (Aceria litchii — velvety brown leaf curl), bark-eating caterpillar. Diseases: Fruit cracking/sunburn (abiotic), anthracnose/Pericarp browning. Apply NRCL-recommended post-harvest pruning & neem/IPM.',
      harvestingAndMaturity:
        'Harvest entire panicles early morning when tubercles flatten smoothly and pericarp turns bright crimson-red (~55–65 days after fruit set).',
      expectedYield:
        '10–16 tonnes/ha in full-bearing healthy orchards (80–150 kg clusters/tree/year).',
      postHarvestManagement:
        'Because harvested litchi browns rapidly at room temperature, hydro-cool instantly to 2–4 °C, trim clusters leaving moist leafy twigs inside perforated poly-lined CFB crates, or treat per NRCL export anti-browning SOP.',
      storage:
        'Fresh untreated litchi lasts 2–3 days at room temp; hydro-cooled in perforated MAP liners holds 2–3 weeks at 2–4 °C and 90–95% RH.',
      usesAndNutritionalImportance:
        'Fresh peeled arils, canned litchis in light syrup, refreshing squash/nectar, and dehydrated litchi nuts; rich in Vitamin C, potassium, copper, and antioxidant oligomeric proanthocyanidins.'
    }
  }
];
