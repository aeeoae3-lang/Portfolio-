import type { Crop } from '../../types/index.ts';

export type SpiceExtraFields = Pick<
  Crop,
  | 'landPreparation'
  | 'sowingTime'
  | 'seedTreatment'
  | 'spacing'
  | 'weedManagement'
  | 'majorPests'
  | 'majorDiseases'
  | 'importantVarieties'
>;

export const SPICE_EXTRAS: Record<string, SpiceExtraFields> = {
  'crop-blackpepper': {
    landPreparation: 'Dig 50 × 50 × 50 cm planting pits on the north/northeast side of Erythrina or silver oak live standards; refill with topsoil + 10 kg compost',
    sowingTime: 'May – June (onset of southwest monsoon)',
    seedTreatment: 'Dip rooted runner cuttings 30 min in Trichoderma harzianum + Pseudomonas fluorescens bio-slurry against Phytophthora',
    spacing: '2.5 × 2.5 m or 3.0 × 3.0 m along support standards',
    weedManagement: 'Two annual slash weedings + basin mulching with green leaves and dry litter; avoid deep digging near surface feeder roots',
    majorPests: 'Pollu beetle (Lanka ramakrishnai), Top shoot borer (Cydia hemidoxa), Marginal gall thrips, Scale insects',
    majorDiseases: 'Quick wilt / Foot rot (Phytophthora capsici), Slow decline (Radopholus similis + Fusarium), Anthracnose (Pollu disease)',
    importantVarieties: 'Panniyur-1, Panniyur-5, Karimunda, Subhakara, Sreekara, Panchami, IISR Thevam'
  },
  'crop-cumin': {
    landPreparation: '2–3 ploughings and 2 cross-harrowings followed by planking to form fine, clod-free 2 × 4 m flat check beds',
    sowingTime: 'Mid-November to first week of December',
    seedTreatment: 'Treat seed with Carbendazim (2 g/kg) or Trichoderma viride (5 g/kg) to prevent Fusarium wilt and blight',
    spacing: '30 × 10 cm (line sowing) at 1–1.5 cm depth',
    weedManagement: 'Pre-emergence Pendimethalin (1.0 kg a.i./ha) within 2 DAS + one careful hand weeding at 30 DAS (very slow early growth)',
    majorPests: 'Cumin aphid (Myzus persicae / Aphis gossypii), Thrips, Leaf-eating caterpillar',
    majorDiseases: 'Cumin wilt (Fusarium oxysporum f. sp. cumini), Alternaria blight (Alternaria burnsii), Powdery mildew (Erysiphe polygoni)',
    importantVarieties: 'GC-4 (Gujarat Cumin-4 — wilt resistant), GC-3, RZ-19, RZ-209, RZ-223, AC-01-167'
  },
  'crop-spice-coriander': {
    landPreparation: '2 ploughings + 2 harrowings and levelling into smooth flat beds (2 × 3 m) to retain sowing moisture',
    sowingTime: 'Mid-October to mid-November (Rabi main seed crop); year-round staggered for fresh green cilantro',
    seedTreatment: 'Split whole fruits gently into mericarps, soak 12 hours, and treat with Thiram (2.5 g/kg) or Azospirillum',
    spacing: '30 × 10 cm (seed crop); 20 × 5 cm (leafy greens)',
    weedManagement: 'Pre-emergence Pendimethalin (0.75 kg a.i./ha) + 1 hand weeding at 30–35 DAS',
    majorPests: 'Aphids (Hyadaphis coriandri), Chalcid seed wasp (Systole albipennis), Whitefly, Mites',
    majorDiseases: 'Stem gall (Protomyces macrosporus), Powdery mildew (Erysiphe polygoni), Wilt (Fusarium oxysporum)',
    importantVarieties: 'Hisar Anand, Pant Haritima, RCr-41, RCr-436, CO-4, ACr-1 (Ajmer Coriander-1), Sadhana (CS-4)'
  },
  'crop-spice-fennel': {
    landPreparation: '1 deep ploughing + 2–3 cross-harrowings mixing 15 t FYM/ha cleanly into flat beds or shallow ridges',
    sowingTime: 'October (Rabi direct sowing); September nursery for November transplanting',
    seedTreatment: 'Treat seeds with Thiram or Carbendazim (2 g/kg) before direct sowing or nursery bed sowing',
    spacing: '45–60 × 20 cm (direct) or 60 × 30 cm (transplanted high-yielding Gujarat crop)',
    weedManagement: 'Pre-emergence Pendimethalin (1.0 kg a.i./ha) + 2 inter-row hoeings at 30 and 60 DAS',
    majorPests: 'Fennel aphid (Hyadaphis coriandri), Thrips, Armyworm caterpillar',
    majorDiseases: 'Ramularia blight (Ramularia foeniculi), Sugary disease (Gummosis at flowering), Powdery mildew, Root rot',
    importantVarieties: 'GF-2, GF-11, GF-12, RF-101, RF-125, RF-143, Pant Madhurika, AF-1 (Ajmer Fennel-1)'
  },
  'crop-spice-fenugreek': {
    landPreparation: '2 ploughings + 2 harrowings and planking into clean, well-levelled check beds',
    sowingTime: 'Mid-October to mid-November',
    seedTreatment: 'Treat seeds with Carbendazim (2 g/kg) followed by Rhizobium meliloti bacterial inoculation',
    spacing: '25–30 × 10 cm',
    weedManagement: 'Pre-emergence Pendimethalin (0.75 kg a.i./ha) + 1 manual weeding at 25–30 DAS',
    majorPests: 'Pea aphid (Acyrthosiphon pisum), Leaf miner, Pod borer (Helicoverpa)',
    majorDiseases: 'Powdery mildew (Erysiphe polygoni), Downy mildew (Peronospora trigonellae), Root rot (Rhizoctonia solani)',
    importantVarieties: 'Hisar Sonali, Pusa Early Bunching, RMt-1, RMt-305, CO-2, Kasuri Supreme (Kasuri Methi Trigonella corniculata), GM-2'
  },
  'crop-spice-dill': {
    landPreparation: '2 shallow ploughings and fine harrowing with planking to prepare a clod-free firm seedbed',
    sowingTime: 'October – November (subtropical Rabi); March – April (temperate Spring)',
    seedTreatment: 'Treat clean dried seeds with Thiram (2 g/kg) prior to shallow line sowing',
    spacing: '30–40 × 15 cm',
    weedManagement: 'Two hand weedings at 25 and 45 DAS; avoid spraying broadleaf herbicides after emergence',
    majorPests: 'Aphids (Cavariella aegopodii), Carrot/Umbel caterpillar (Papilio machaon)',
    majorDiseases: 'Powdery mildew (Erysiphe heraclei), Alternaria umbel blight',
    importantVarieties: 'Ajmer Dill-1 (AD-1), Ajmer Dill-2 (AD-2), European Bouquet & Mammoth Dill'
  },
  'crop-spice-ajwain': {
    landPreparation: '1 deep ploughing + 2 harrowings followed by fine planking in level beds (avoid clods for tiny seed emergence)',
    sowingTime: 'October – November (irrigated Rabi); August – September (rainfed Vertisols)',
    seedTreatment: 'Treat seeds with Carbendazim (2 g/kg) + Trichoderma viride; mix with fine sand for uniform distribution',
    spacing: '45 × 20 cm (line sowing at 1 cm depth)',
    weedManagement: 'Pre-emergence Pendimethalin (0.75 kg a.i./ha) + 1–2 hand weedings at 25 and 50 DAS',
    majorPests: 'Aphids (Hyadaphis coriandri), Thrips, Seed chalcid wasp',
    majorDiseases: 'Powdery mildew (Erysiphe polygoni), Root rot (Rhizoctonia solani), Blight',
    importantVarieties: 'AA-1 (Ajmer Ajwain-1), AA-2, AA-93, Lam Selection-1, Lam Selection-2, Pratap Ajwain-1'
  },
  'crop-spice-celery': {
    landPreparation: '2–3 ploughings + 2 harrowings mixing 15–20 t FYM/ha cleanly into flat moist check beds',
    sowingTime: 'Nursery sowing mid-September to October; field transplanting November – December',
    seedTreatment: 'Soak tiny seeds 12 hours and treat nursery beds with Trichoderma + Captan against damping-off',
    spacing: '45 × 25 cm',
    weedManagement: 'Pre-transplant Pendimethalin + 2 shallow hoeings at 30 and 60 DAT',
    majorPests: 'Celery fly / Leaf miner, Aphids, Tarnished plant bug',
    majorDiseases: 'Early blight (Cercospora apii), Late blight (Septoria apiicola), Sclerotinia stem rot',
    importantVarieties: 'EC-99249-1, RRL-85-1, Amritsar Local Spice Celery, PRL-85-1'
  },
  'crop-spice-anise': {
    landPreparation: '2 ploughings + 2 harrowings to prepare a fine, calcareous, stone-free flat seedbed',
    sowingTime: 'October – November (subtropics); April (temperate Spring)',
    seedTreatment: 'Treat seeds with Thiram (2.5 g/kg) to guard against seedling damping-off',
    spacing: '30 × 10–15 cm',
    weedManagement: 'Pre-emergence Pendimethalin or 2 early hand weedings at 25 and 45 DAS',
    majorPests: 'Aphids, Umbel bug (Lygus spp.)',
    majorDiseases: 'Alternaria blight, Powdery mildew, Cercospora leaf spot',
    importantVarieties: 'Ajmer Anise-1 (AAni-1), Turkish & Mediterranean Sweet Anise Selections'
  },
  'crop-spice-nigella': {
    landPreparation: '2 ploughings + 2 harrowings and planking to form smooth flat beds for quick uniform germination',
    sowingTime: 'Mid-October to mid-November',
    seedTreatment: 'Treat black angular seeds with Carbendazim (2 g/kg) or Trichoderma viride (4 g/kg)',
    spacing: '30 × 10 cm',
    weedManagement: 'Pre-emergence Pendimethalin (0.75 kg a.i./ha) + 1 hand weeding at 30 DAS',
    majorPests: 'Aphids, Cutworms, Capsule-boring caterpillars',
    majorDiseases: 'Root rot (Fusarium / Macrophomina), Powdery mildew, Alternaria blight',
    importantVarieties: 'AN-1 (Ajmer Nigella-1), AN-20, Rajendra Shyama, Pant Krishna, Azad Kalonji'
  },
  'crop-spice-caraway': {
    landPreparation: 'Deep tilling + 2 harrowings incorporating 15 t well-decomposed compost/ha into temperate hillside beds',
    sowingTime: 'March – April (temperate hills) or August – September (high Himalayan valleys)',
    seedTreatment: 'Cold stratify fresh seeds 2–3 weeks if needed and dress with Thiram (2 g/kg)',
    spacing: '30 × 20 cm',
    weedManagement: 'Two hand weedings during year 1 vegetative rosette establishment',
    majorPests: 'Caraway moth (Depressaria daucivorella), Aphids',
    majorDiseases: 'Sclerotinia rot, Alternaria umbel blight, Powdery mildew',
    importantVarieties: 'Niederdeutscher, Rekord, Bleiko, Kinnaur Wild Kala Jeera (Bunium persicum companion)'
  },
  'crop-spice-mustard': {
    landPreparation: '2 ploughings + 2 harrowings with planking to obtain a clean, moisture-conserving seedbed',
    sowingTime: 'October (Rabi main crop)',
    seedTreatment: 'Treat seeds with Metalaxyl (Apron 35 SD @ 6 g/kg) against white rust and downy mildew',
    spacing: '30–45 × 10–15 cm',
    weedManagement: 'Pre-emergence Pendimethalin (0.75 kg a.i./ha) + 1 inter-row hoeing at 25 DAS',
    majorPests: 'Mustard aphid (Lipaphis erysimi), Painted bug (Bagrada hilaris), Mustard sawfly (Athalia lugens)',
    majorDiseases: 'Alternaria blight, White rust (Albugo candida), Sclerotinia stem rot, Downy mildew',
    importantVarieties: 'Pusa Bold, RH-749, Varuna (T-59), Black Mustard (Brassica nigra Banarsi Rai selections), NRCHB-101'
  },
  'crop-spice-sesame': {
    landPreparation: '1 deep ploughing + 2 harrowings to prepare a very fine, weed-free, well-drained seedbed',
    sowingTime: 'June – July (Kharif monsoon); February – March (Zaid summer)',
    seedTreatment: 'Treat seeds with Carbendazim (2 g/kg) or Trichoderma viride (5 g/kg) against Phytophthora & wilt',
    spacing: '30 × 15 cm',
    weedManagement: 'Pre-emergence Alachlor or Pendimethalin + 1 hoeing/hand weeding at 20–25 DAS',
    majorPests: 'Leaf webber and capsule borer (Antigastra catalaunalis), Gall fly (Asphondylia sesami), Leafhopper (phyllody vector)',
    majorDiseases: 'Phyllody (Phytoplasma), Phytophthora blight, Charcoal rot (Macrophomina phaseolina), Cercospora leaf spot',
    importantVarieties: 'GT-2, GT-10 (Black Sesame), TKG-22, RT-127, Prachi, TMV-7, Swetha Til'
  },
  'crop-spice-poppy': {
    landPreparation: '3–4 fine cross-harrowings and planking to eliminate every clod; build small uniform 2 × 2 m check basins',
    sowingTime: 'First fortnight of November (strictly under government license)',
    seedTreatment: 'Treat seeds with Metalaxyl + Mancozeb (3 g/kg) against seedling damping-off and downy mildew',
    spacing: '30 × 10 cm (thinning done 20–25 DAS)',
    weedManagement: 'Two hand weedings at 20 and 40 DAS (concurrent with thinning)',
    majorPests: 'Cutworm (Agrotis ipsilon), Poppy aphid, Capsule borer (Helicoverpa armigera)',
    majorDiseases: 'Downy mildew (Peronospora arborescens), Powdery mildew, Collar rot',
    importantVarieties: 'Chetak Aphim (IC-42), Jawahar Aphim-16, Trishna, Sujata (Culinary non-narcotic white Khus Khus)'
  },
  'crop-spice-ginger': {
    landPreparation: '3–4 deep ploughings incorporating 25–30 t FYM/ha, forming 15 cm high raised beds (1 m wide) with drainage channels',
    sowingTime: 'April – May (pre-monsoon showers)',
    seedTreatment: 'Dip rhizome bits 30 min in Metalaxyl-Mancozeb (2 g/L) + Streptocycline (200 ppm) and dry in shade',
    spacing: '25 × 25 cm or 30 × 20 cm on raised beds',
    weedManagement: 'Thick green-leaf mulch at planting, 45 DAP, and 90 DAP + 2 hand weedings before earthing-up',
    majorPests: 'Shoot borer (Conogethes punctiferalis), Rhizome fly (Mimegralla coeruleifrons), Root-knot nematode',
    majorDiseases: 'Soft rot (Pythium aphanidermatum), Bacterial wilt (Ralstonia solanacearum), Phyllosticta leaf spot',
    importantVarieties: 'Maran, Nadia, Varada, Mahima, Rejatha, Rio-de-Janeiro, Himachal, Suprabha'
  },
  'crop-spice-turmeric': {
    landPreparation: '3–4 deep ploughings + raised beds (1.0 m wide, 15 cm high) or 45–60 cm spaced ridges with 25 t FYM/ha',
    sowingTime: 'May – June (onset of monsoon)',
    seedTreatment: 'Dip seed rhizomes 30 min in Mancozeb (3 g/L) + Quinalphos (2 ml/L) and shade-dry before planting',
    spacing: '30 × 20 cm (raised beds) or 45 × 20 cm (ridges)',
    weedManagement: '2–3 hand weedings before earthing-up + 12–15 t/ha organic leaf mulching',
    majorPests: 'Shoot borer (Conogethes punctiferalis), Rhizome scale (Aspidiella hartii), Lacewing bug, Thrips',
    majorDiseases: 'Rhizome rot (Pythium spp.), Leaf blotch (Taphrina maculans), Leaf spot (Colletotrichum capsici)',
    importantVarieties: 'Salem, Erode, Alleppey Supreme, IISR Prathibha, Suvarna, Suguna, Rajendra Sonia, Roma'
  },
  'crop-spice-black-turmeric': {
    landPreparation: '2–3 deep ploughings in partial-shade upland beds mixing 20 t FYM/ha, forming raised 15 cm beds',
    sowingTime: 'May – June (pre-monsoon to monsoon onset)',
    seedTreatment: 'Dip mother/finger rhizomes 20 min in Trichoderma + Carbendazim (1.5 g/L) slurry before planting',
    spacing: '30 × 30 cm on raised beds',
    weedManagement: 'Heavy forest/paddy leaf mulch at planting + 2 careful hand weedings',
    majorPests: 'Rhizome scale, Shoot borer (relatively pest-resistant in wild stands)',
    majorDiseases: 'Rhizome soft rot in poorly drained clay, Leaf spot',
    importantVarieties: 'Kali Haldi Regional Provenances (Madhya Pradesh, Chhattisgarh, and Northeast India Landraces)'
  },
  'crop-spice-mango-ginger': {
    landPreparation: '2–3 deep ploughings mixing 20–25 t/ha compost and forming raised beds (1 m wide) with drainage furrows',
    sowingTime: 'May – June (pre-monsoon onset)',
    seedTreatment: 'Dip crisp seed rhizomes 30 min in Mancozeb (3 g/L) and dry in shade prior to planting',
    spacing: '30 × 20 cm',
    weedManagement: 'Organic leaf mulching (12 t/ha) at planting and 45 DAP + 2 hand weedings',
    majorPests: 'Shoot borer, Rhizome scale (noticeably more tolerant to Pythium soft rot than culinary ginger)',
    majorDiseases: 'Leaf spot (Colletotrichum), Mild rhizome rot in stagnant water',
    importantVarieties: 'Amba, Amada Regional Landraces (Odisha, West Bengal, and South Indian Cultivars)'
  },
  'crop-spice-galangal': {
    landPreparation: 'Dig 30 cm deep friable forest-loam beds/pits mixing 20 t FYM/ha under partial orchard or agroforestry shade',
    sowingTime: 'May – June (onset of monsoon rains)',
    seedTreatment: 'Dip fresh divided rhizome clumps (with 2–3 buds) in Carbendazim (1.5 g/L) solution for 15 min',
    spacing: '45 × 45 cm (vigorous woody rhizome clump crop)',
    weedManagement: 'Thick green leaf mulching around clumps + 2 manual weedings during year 1',
    majorPests: 'Shoot borer, Rhizome fly (minimal pest incidence)',
    majorDiseases: 'Leaf blight, Basal rhizome rot under stagnant waterlogging',
    importantVarieties: 'Thai Greater Galangal Clones, Kulanjan (Indian Kerala/Assam Selections)'
  },
  'crop-spice-garlic': {
    landPreparation: '3 ploughings + 2 harrowings incorporating 25 t FYM/ha and forming smooth 1.5 × 3 m flat irrigation beds',
    sowingTime: 'October – November (subtropical plains); August – September (Deccan plateau)',
    seedTreatment: 'Grade healthy outer cloves (8–10 mm) and dip in Carbendazim (2 g/L) + Imidacloprid before dibbling',
    spacing: '15 × 7.5–10 cm (cloves pressed vertically upright with pointed tip just below soil surface)',
    weedManagement: 'Pre-emergence Pendimethalin (1.0 kg a.i./ha) or Oxyfluorfen within 3 DAP + 1 hand weeding at 40 DAP',
    majorPests: 'Onion/Garlic thrips (Thrips tabaci), Stem & bulb nematode, Mites',
    majorDiseases: 'Purple blotch (Alternaria porri), Stemphylium blight, White rot (Sclerotium cepivorum), Iris Yellow Spot Virus',
    importantVarieties: 'Yamuna Safed (G-1), Yamuna Safed-3 (G-282 — bold export), Yamuna Safed-4 (G-323), Agrifound White (G-41), Bhima Omkar, Bhima Purple'
  },
  'crop-spice-onion': {
    landPreparation: '2–3 ploughings mixing 20 t FYM/ha into Broad Bed Furrows (BBF) or clean 1.5 × 3 m flat beds',
    sowingTime: 'Nursery Oct – Nov (Rabi), May – June (Kharif); transplant 45–55 day seedlings',
    seedTreatment: 'Treat seed with Thiram (2.5 g/kg) + Trichoderma nursery bed drench',
    spacing: '15 × 10 cm',
    weedManagement: 'Pre-transplant Oxyfluorfen (0.15 kg a.i./ha) + 1–2 shallow hand weedings',
    majorPests: 'Onion thrips (Thrips tabaci), Maggot',
    majorDiseases: 'Purple blotch (Alternaria porri), Stemphylium blight, Basal rot (Fusarium)',
    importantVarieties: 'Bhima Shakti, Bhima Kiran, N-53, Agrifound Light Red, Pusa Red, Gavran (Dehydration White: Phule Safed, Bhima Shubhra)'
  },
  'crop-spice-white-pepper': {
    landPreparation: 'Plant high-berry Panniyur-1/Karimunda pepper vines beside Erythrina live standards in 50 × 50 × 50 cm humus-filled pits',
    sowingTime: 'May – June (monsoon) for vine planting; harvest fully red ripe berries Jan – March for white pepper retting',
    seedTreatment: 'Treat rooted runner cuttings with Trichoderma harzianum bio-slurry; ferment harvested ripe red berries in clean running water 7–10 days for pearly skinless white pepper',
    spacing: '2.5 × 2.5 m or 3.0 × 3.0 m',
    weedManagement: 'Annual ring weeding + organic leaf mulching around vine basins',
    majorPests: 'Pollu beetle, Top shoot borer, Scale insects',
    majorDiseases: 'Phytophthora foot rot (Quick wilt), Slow decline nematode-fungus complex',
    importantVarieties: 'Panniyur-1 (bold berries ideal for decorticated white pepper), Karimunda, Subhakara, IISR Girimunda'
  },
  'crop-spice-long-pepper': {
    landPreparation: '2 ploughings in humid partial-shade beds incorporating 20 t/ha forest compost; form 15 cm raised beds',
    sowingTime: 'May – June (onset of monsoon) using 3–5 node rooted vine cuttings',
    seedTreatment: 'Dip fresh vine cutting nodes in Carbendazim (1 g/L) + Trichoderma slurry prior to nursery rooting',
    spacing: '60 × 60 cm (trailing under partial coconut/arecanut orchard shade)',
    weedManagement: 'Two hand weedings per season + heavy dry-leaf mulching',
    majorPests: 'Tea mosquito bug (Helopeltis), Mealybugs, Spike thrips',
    majorDiseases: 'Leaf & vine rot (Colletotrichum gloeosporioides), Cercospora leaf spot',
    importantVarieties: 'Viswam (KAU High-Yielding), Assam/West Bengal Wild Piper longum Clones'
  },
  'crop-spice-chilli': {
    landPreparation: '3 ploughings + 2 harrowings incorporating 20–25 t FYM/ha; build ridges/drip beds spaced 60–75 cm apart with plastic mulch',
    sowingTime: 'Nursery sowing May – June (Kharif) and Sept – Oct (Rabi/Summer); transplant 35–40 day seedlings',
    seedTreatment: 'Treat seed with Imidacloprid (5 g/kg) + Carbendazim (2 g/kg) against nursery damping-off and early thrips/viral vectors',
    spacing: '60 × 45 cm or 75 × 45 cm',
    weedManagement: 'Pre-transplant Pendimethalin or silver-black plastic mulch on raised drip beds + 2 hand weedings',
    majorPests: 'Chilli thrips (Scirtothrips dorsalis), Yellow mite (Polyphagotarsonemus latus — "Murda" leaf curl), Fruit borer (Helicoverpa / Spodoptera), Whitefly',
    majorDiseases: 'Anthracnose / Die-back / Fruit rot (Colletotrichum capsici), Chilli Leaf Curl Virus (ChiLCV), Powdery mildew, Bacterial wilt',
    importantVarieties: 'Byadgi Kaddi & Dabbi, Guntur Sannam S-4 (S334), Teja (S-17), Kashmiri Chilli, Pusa Jwala, Arka Harita, Arka Meghana'
  },
  'crop-spice-birds-eye-chilli': {
    landPreparation: 'Dig clean 30 × 30 × 30 cm pits or raised hillside beds mixed with forest compost along jhum/orchard terraces',
    sowingTime: 'May – June (monsoon transplanting of 40-day nursery seedlings)',
    seedTreatment: 'Treat seeds with Trichoderma viride (4 g/kg) in solarized forest-loam nursery trays',
    spacing: '90 × 60 cm or 90 × 90 cm (perennial bush)',
    weedManagement: 'Slash weeding twice per season + leaf-litter basin mulch',
    majorPests: 'Thrips, Aphids, Fruit-piercing moths (exceptionally pungent capsaicin deters most chewing pests)',
    majorDiseases: 'Anthracnose fruit rot, Cercospora leaf spot, Leaf curl virus',
    importantVarieties: 'Mizo Chilli (Bird\'s Eye GI Mizoram), Kanthari Mulaku (Kerala White/Green), Naga/Assam Tabasco Ecotypes'
  },
  'crop-spice-capsicum': {
    landPreparation: 'Deep ploughing + 25–30 t FYM/ha; build 25 cm high raised drip beds with silver-black mulch inside polyhouses or cool open plots',
    sowingTime: 'Aug – Sept (open winter); Year-round in naturally ventilated polyhouses',
    seedTreatment: 'Treat F1 hybrid seeds with Trichoderma viride in sterile cocopeat protrays',
    spacing: '45 × 45 cm (staked 2–4 stem pruning inside polyhouse); 60 × 45 cm (open)',
    weedManagement: 'Plastic bed mulching + clean weed-free aisles',
    majorPests: 'Thrips (Scirtothrips dorsalis), Yellow mite, Whitefly, Aphids, Tobacco caterpillar',
    majorDiseases: 'Phytophthora blight/rot, Powdery mildew (Leveillula taurica), Cercospora leaf spot, Blossom-end rot (Ca deficiency)',
    importantVarieties: 'California Wonder, Arka Mohini, Arka Gaurav, Arka Basant, Indra (Green F1), Orobelle (Yellow F1), Bomby (Red F1)'
  },
  'crop-spice-paprika': {
    landPreparation: '2 ploughings + 2 harrowings incorporating 20 t FYM/ha, forming raised drip beds at 60–75 cm spacing',
    sowingTime: 'August – September (Rabi/dry cool ripening maximizes ASTA capsanthin red pigment)',
    seedTreatment: 'Treat seed with Carbendazim (2 g/kg) + Imidacloprid before raising 35-day nursery seedlings',
    spacing: '60 × 45 cm',
    weedManagement: 'Pre-transplant Pendimethalin or plastic mulch + 2 inter-row hoeings',
    majorPests: 'Thrips, Yellow mite, Whitefly, Pod borer (Spodoptera)',
    majorDiseases: 'Anthracnose fruit rot (Colletotrichum capsici), Powdery mildew, Leaf curl virus',
    importantVarieties: 'Kt-Pl-19, Arka Abir, Byadgi Paprika Selections, Kalocsai & Szegedi Sweet Hungarian Paprika Cultivars'
  },
  'crop-spice-small-cardamom': {
    landPreparation: 'Selective clearing of hill forest undergrowth preserving 50% filtered tree canopy shade; dig 60 × 60 × 45 cm pits on contours with topsoil + compost',
    sowingTime: 'June – July (southwest monsoon onset) using healthy 18-month sucker/nursery clones',
    seedTreatment: 'Drench nursery polybags and planting pits with Trichoderma harzianum + Pseudomonas fluorescens against rhizome rot',
    spacing: '2.0 × 2.0 m (Malabar/Vazhukka) or 3.0 × 3.0 m (vigorous Mysore types)',
    weedManagement: '2–3 annual hand slashings around clump basins + organic mulch conservation (zero clean-tillage on erosion slopes)',
    majorPests: 'Cardamom thrips (Sciothrips cardamomi — causes "cardamom itch" scabs), Shoot/capsule borer (Conogethes punctiferalis), Root grubs',
    majorDiseases: 'Katte / Mosaic viral disease (vector: Pentalonia caladii aphid), Azhukal capsule/clump rot (Phytophthora meadii), Rhizome rot',
    importantVarieties: 'IISR Avinash, IISR Vijetha, IISR Suvasini, Njallani Green Gold (PV-1/Vazhukka), Malabar, Mysore'
  },
  'crop-spice-large-cardamom': {
    landPreparation: 'Establish Himalayan Alder (Alnus nepalensis / Utis) shade trees on terraced cool moist mountain slopes (800–2,000 m); dig 30 × 30 × 30 cm pits',
    sowingTime: 'May – June (monsoon) using disease-free rhizome suckers or tissue-cultured plants',
    seedTreatment: 'Select strictly Chirke/Foorkey virus-free mother clumps; drench pits with Trichoderma bio-agent',
    spacing: '1.5 × 1.5 m (Ramsai/Sawney) or 1.2 × 1.2 m (Golsey)',
    weedManagement: 'Two annual hand weedings (March & August) + mulching old cut leafy shoots around clump bases',
    majorPests: 'Leaf caterpillar (Artona chorista), Stem borer (Glyphipterix), Aphids (viral vectors)',
    majorDiseases: 'Chirke viral streak, Foorkey bushy stunt virus, Colletotrichum blight',
    importantVarieties: 'Ramsai, Sawney, Golsey, Varlangey, Seremna, Bharlangey (Sikkim & Darjeeling GI)'
  },
  'crop-spice-vanilla': {
    landPreparation: 'Plant live Gliricidia/Erythrina shade support trees 6 months ahead; build humus-rich coconut-husk/compost trench beds around support bases',
    sowingTime: 'June – August (monsoon) using 80–100 cm healthy disease-free stem vine cuttings',
    seedTreatment: 'Dip basal stem cuttings in Pseudomonas/Trichoderma suspension and tie cleanly onto live standards keeping basal nodes above rot-prone wet soil',
    spacing: '2.0 × 1.5 m (along live standards under 50% shade net or tree canopy)',
    weedManagement: 'Continuous thick mulch feeding of decaying leaf litter, coir pith, and shredded wood (zero soil hoeing around aerial-terrestrial roots)',
    majorPests: 'Vine-eating beetles, Slugs/snails on tender shoots & beans (flowers require manual hand pollination 6–11 AM daily!)',
    majorDiseases: 'Stem & root rot (Fusarium oxysporum f. sp. vanillae), Phytophthora tip/bean rot, Cymbidium mosaic virus',
    importantVarieties: 'Bourbon (Vanilla planifolia standard clonal selection), IISR Clonal Vanilla Selections'
  },
  'crop-spice-allspice': {
    landPreparation: 'Dig 60 × 60 × 60 cm pits in humid hill/coastal gardens mixing topsoil with 25 kg compost at 6 × 6 m spacing',
    sowingTime: 'June – August (monsoon) planting grafted/vegetative high-bearing female selections alongside 10% male/staminate pollinator trees',
    seedTreatment: 'Sow fresh berries immediately (recalcitrant seed loses viability rapidly) or bud onto healthy rootstocks',
    spacing: '6.0 × 6.0 m',
    weedManagement: 'Basin weeding + dry leaf mulch around tree trunks',
    majorPests: 'Red-banded thrips, Scale insects, Aphids',
    majorDiseases: 'Pimenta rust (Puccinia psidii), Leaf spot, Die-back',
    importantVarieties: 'Jamaican & South Indian High-Eugenol Clonally Propagated Selections'
  },
  'crop-spice-sichuan-pepper': {
    landPreparation: 'Dig 45 × 45 × 45 cm contour pits on sunny temperate Himalayan slopes (1,200–2,200 m) enriched with oak leaf mould',
    sowingTime: 'February – March (spring) or July – August (monsoon) using stratified seeds or rooted cuttings',
    seedTreatment: 'Degrease oily dark seeds with wood ash, cold-stratify 60–90 days at 4°C before nursery sowing',
    spacing: '3.0 × 3.0 m or along terrace hedgerows',
    weedManagement: 'Basin weeding around young thorny shrubs + stone/leaf mulch',
    majorPests: 'Citrus swallowtail caterpillar (Papilio), Aphids, Bark borer',
    majorDiseases: 'Leaf rust (Coleosporium zanthoxyli), Powdery mildew',
    importantVarieties: 'Timur (Zanthoxylum armatum Himalayan Selection), Dahongpao Red Sichuan (Z. bungeanum)'
  },
  'crop-spice-cubeb-pepper': {
    landPreparation: 'Dig 50 × 50 × 50 cm humus-filled pits adjacent to rough-barked forest shade trees (Erythrina/Areca)',
    sowingTime: 'May – June (monsoon) using 3–4 node orthotropic rooted stem cuttings',
    seedTreatment: 'Dip rooted cuttings in Trichoderma bio-slurry prior to monsoon planting',
    spacing: '2.5 × 2.5 m under dense humid forest/spice-garden shade',
    weedManagement: 'Annual slash weeding and leaf-litter mulching in tree basins',
    majorPests: 'Berry-sucking bugs, Scale insects, Mealybugs',
    majorDiseases: 'Phytophthora foot rot, Leaf anthracnose',
    importantVarieties: 'Java Kemukus Clones (Male/Female dioecious paired plantings required for berry set)'
  },
  'crop-spice-cinnamon': {
    landPreparation: 'Deep plough/clear coastal lateritic uplands; dig 50 × 50 × 50 cm pits at 2 × 2 m or 3 × 3 m coppiced hedge spacing mixing compost',
    sowingTime: 'June – July (monsoon) using 1-year polybag seedlings or rooted air-layers; coppice stems 15 cm above ground at year 2 to stimulate straight peeling shoots',
    seedTreatment: 'Wash fresh purple berries immediately (short seed life) and sow into shaded nursery polybags',
    spacing: '2.0 × 2.0 m (coppiced bush harvest system)',
    weedManagement: 'Two annual slash weedings + dried cinnamon-leaf residue mulching',
    majorPests: 'Cinnamon butterfly (Chilasa clytia), Leaf miner (Conopomorpha civica), Psylla',
    majorDiseases: 'Leaf spot / Stripe canker (Phytophthora cinnamomi), Pink disease, Brown root rot',
    importantVarieties: 'IISR Navashree, IISR Nithyashree, Konkan Tej, YCD-1, PPI (C)-1, Alba (Sri Lanka fine quill grade)'
  },
  'crop-spice-cassia': {
    landPreparation: 'Dig 60 × 60 × 60 cm contour pits in subtropical humid hill slopes mixed with compost at 2.5 × 2.5 m spacing',
    sowingTime: 'June – August (monsoon) using nursery-grown seedlings or air-layers',
    seedTreatment: 'Sow fresh berries rapidly in shaded forest-loam nursery bags; drench with Trichoderma',
    spacing: '2.5 × 2.5 m (coppiced every 5–7 years for thick aromatic cassia bark slabs)',
    weedManagement: 'Slash weeding twice annually + organic litter mulching',
    majorPests: 'Leaf-eating caterpillars, Bark borers, Gall mites',
    majorDiseases: 'Stripe canker, Leaf blight (Colletotrichum)',
    importantVarieties: 'Chinese & Vietnamese High-Cinnamaldehyde Cassia Clones (Saigon & Kwangsi Ecotypes)'
  },
  'crop-spice-clove': {
    landPreparation: 'Dig 75 × 75 × 75 cm deep pits in humid red laterite hill slopes under partial banana/coconut nurse shade; fill with compost & topsoil',
    sowingTime: 'June – August (monsoon) using healthy 18–24 month nursery seedlings (keep young saplings shaded for 2 years!)',
    seedTreatment: 'Pick fresh purple "mother-of-clove" fruits and sow within 3 days after gentle peeling (zero storage life)',
    spacing: '6.0 × 6.0 m',
    weedManagement: 'Ring weeding + heavy leaf/coir-pith mulching to keep delicate roots cool and moist',
    majorPests: 'Stem borer (Sahyadrassus malabaricus), Scale insects, Mealybugs',
    majorDiseases: 'Seedling wilt/Leaf rot (Cylindrocladium), Sudden death (Valsa eugeniae), Sumatra disease',
    importantVarieties: 'Kanyakumari/Nagercoil Local, Zanzibar & Penang Bold Bud Clones, PPI Clove-1'
  },
  'crop-spice-saffron': {
    landPreparation: '3–4 deep ploughings (25–30 cm) in Pampore Karewa alluvial terraces incorporating 20 t well-rotted FYM/ha; build 15 cm raised 1.5 m wide drainage beds',
    sowingTime: 'August – early September (late summer planting of dormant graded mother corms)',
    seedTreatment: 'Grade bold corms (>8–10 g, >2.5 cm diameter); dip 15 min in Carbendazim (2 g/L) + Mancozeb to stop corm rot',
    spacing: '20 × 10 cm (planted 12–15 cm deep on raised beds; lifted and replanted every 4–5 years)',
    weedManagement: 'Critical shallow hand hoeing ("Zoon") in June & September before autumn bloom emergence',
    majorPests: 'Porcupine & field rodents (eat sweet corms), Bulb mites (Rhizoglyphus)',
    majorDiseases: 'Corm rot (Fusarium oxysporum / Rhizoctonia crocorum — #1 yield limiter), Bacterial rot',
    importantVarieties: 'Pampore Lachha / Mongra Kashmiri Saffron GI, Spanish La Mancha & Iranian Khorasan Ecotypes'
  },
  'crop-spice-star-anise': {
    landPreparation: 'Dig 60 × 60 × 60 cm pits in humid cool montane forest clearings (1,000–2,000 m, Arunachal Pradesh hills) mixing leaf mould',
    sowingTime: 'May – July (monsoon) using nursery seedlings or air-layered female-fertile clones under initial 50% shade',
    seedTreatment: 'Sow glossy brown fresh seeds within weeks of autumn dehiscence in shaded acid nursery beds',
    spacing: '5.0 × 5.0 m',
    weedManagement: 'Ring weeding and deep pine/broadleaf litter mulch around tree basins',
    majorPests: 'Scale insects, Leaf rollers, Fruit-feeding beetles',
    majorDiseases: 'Anthracnose leaf blight, Nursery damping-off, Root rot in alkaline soils',
    importantVarieties: 'Tawang / Arunachal Pradesh Provenances, Guangxi High-Anethole Star Anise'
  },
  'crop-spice-curry-leaf': {
    landPreparation: '2 ploughings + digging 30 × 30 × 30 cm pits at 1.2 × 1.2 m (commercial irrigated pruning hedge) filled with 10 kg compost',
    sowingTime: 'June – July (monsoon) using root-sucker clones or nursery seedlings of aromatic Senkaambu',
    seedTreatment: 'Depulp fresh shiny black berries and sow immediately in polybags; treat root suckers with bio-fungicide',
    spacing: '1.2 × 1.2 m (pruned at 15 cm for 4 dense leaf harvests/year) or 4 × 4 m (orchard trees)',
    weedManagement: 'Inter-row cultivator hoeing + FYM mulching after each branch pruning cycle',
    majorPests: 'Citrus butterfly (Papilio demoleus), Citrus psylla (Diaphorina citri), Tortoise beetle, Scales',
    majorDiseases: 'Leaf spot (Cercospora / Colletotrichum), Powdery mildew',
    importantVarieties: 'DWD-1 (Suwasini — fragrant high-oil), DWD-2 (Suhasini), Senkaambu (Red-petiole TN GI), Gamthi'
  },
  'crop-spice-bay-leaf': {
    landPreparation: 'Dig 50 × 50 × 50 cm pits on subtropical Himalayan foothills/slopes (900–2,000 m) mixing compost + forest topsoil',
    sowingTime: 'June – July (monsoon) using 1-year nursery seedlings raised from fresh dark berries',
    seedTreatment: 'Remove outer berry pulp promptly and sow moist fresh seeds into shaded polybags',
    spacing: '3.0 × 3.0 m or 4.0 × 4.0 m',
    weedManagement: 'Basin weeding + litter mulch for first 3 years until canopy shades undergrowth',
    majorPests: 'Leaf gall psyllid (Trioza cinnamomi), Leaf-mining moths, Scale insects',
    majorDiseases: 'Leaf spot, Pink disease, Die-back',
    importantVarieties: 'Meghalaya / Uttarakhand Tejpat Wild Provenances, High-Eugenol Aromatic Leaf Clones'
  },
  'crop-spice-mint': {
    landPreparation: 'Deep ploughing + 2 harrowings incorporating 15–20 t compost/ha and laser-levelling into uniform irrigated beds',
    sowingTime: 'January – February (dormant underground stolons) or July – August (green stem cuttings)',
    seedTreatment: 'Dip stolon suckers in Carbendazim (1 g/L) solution for 10 min before placing in shallow 4 cm furrows',
    spacing: '45 × 10 cm (commercial ridges/beds)',
    weedManagement: 'Pre-emergence Pendimethalin (1 kg a.i./ha) within 2 DAP + 1 hand weeding at 35 DAP',
    majorPests: 'Hairy caterpillar (Spilarctia obliqua), Cutworm, Leaf roller, Aphids',
    majorDiseases: 'Mint rust (Puccinia menthae), Stolon rot (Rhizoctonia solani), Powdery mildew',
    importantVarieties: 'MSS-5, Neerkalka, Supriya (Spearmint); Kosi, Saksham, Kushal, CIM-Kranti (Menthol Mint M. arvensis)'
  },
  'crop-spice-basil': {
    landPreparation: '2 ploughings + 2 harrowings mixing 12–15 t FYM/ha cleanly into flat beds or shallow ridges',
    sowingTime: 'February – March (spring) and June – July (Kharif monsoon); transplant 30-day seedlings',
    seedTreatment: 'Treat small mucilaginous black seeds gently with Trichoderma viride (4 g/kg) in dry sand (never pre-soak too long)',
    spacing: '45 × 30 cm',
    weedManagement: 'Two shallow hoeings at 20 and 40 DAT + pinching flower spikes early to double fragrant leaf yield',
    majorPests: 'Basil lace bug, Leaf roller, Whitefly, Japanese beetle / flea beetles',
    majorDiseases: 'Basil downy mildew (Peronospora belbahrii), Fusarium wilt, Cercospora leaf spot',
    importantVarieties: 'Genovese (Italian culinary), CIM-Saumya (methyl chavicol/linalool), Vikas Sudha, Vikarsudha, Sweet Thai Basil'
  },
  'crop-spice-holy-basil': {
    landPreparation: '2 ploughings + 2 harrowings with 10–15 t FYM/ha incorporated into flat beds with drainage channels',
    sowingTime: 'Nursery sowing March – May; transplanting June – July',
    seedTreatment: 'Treat seeds with Trichoderma viride (5 g/kg) mixed with fine sand before nursery sowing',
    spacing: '45 × 30 cm or 40 × 40 cm',
    weedManagement: 'Two hand weedings at 25 and 50 DAT',
    majorPests: 'Leaf roller (Syngamia abruptalis), Lace bug, Aphids',
    majorDiseases: 'Powdery mildew, Root rot (Rhizoctonia solani), Leaf blight',
    importantVarieties: 'CIM-Ayu, CIM-Angna, CIM-Jyoti, Rama Tulsi, Krishna Tulsi'
  },
  'crop-spice-oregano': {
    landPreparation: '2 ploughings + harrowing incorporating well-rotted compost + lime (if acidic) into raised dry-drainage beds',
    sowingTime: 'March – April (temperate hills) or October (plains); propagate via seed or root crown divisions/cuttings',
    seedTreatment: 'Surface sow tiny light-sensitive seeds onto sterile nursery trays (barely dust with fine vermiculite)',
    spacing: '30 × 30 cm or 45 × 30 cm',
    weedManagement: 'Plastic or gravel mulch between rows + manual weeding to maintain clean flavor harvest',
    majorPests: 'Spittlebugs, Aphids, Spider mites (carvacrol deters most insects)',
    majorDiseases: 'Root rot (Pythium/Rhizoctonia in damp heavy clay), Rust (Puccinia menthae)',
    importantVarieties: 'Greek Mountain Oregano (Origanum vulgare subsp. hirtum — highest thymol/carvacrol), Italian Oregano'
  },
  'crop-spice-thyme': {
    landPreparation: 'Plough stony/sandy upland soil cleanly; add lime to reach neutral-alkaline pH and build 15 cm raised gravel/sandy beds',
    sowingTime: 'March – April (hills) or September – October (plains) via nursery seedlings or semi-hardwood cuttings',
    seedTreatment: 'Surface sow tiny seeds in clean peat/sand nursery trays; treat stem cuttings with rooting hormone + bio-fungicide',
    spacing: '30 × 25 cm',
    weedManagement: 'Coarse gravel or pine-bark mulch keeps delicate woody thyme shoots dry and weed-free',
    majorPests: 'Spider mites, Thrips, Whiteflies (very hardy against field pests)',
    majorDiseases: 'Botrytis gray mold (in high humidity), Root/stem rot (Rhizoctonia solani)',
    importantVarieties: 'English Broadleaf Thyme, French Summer Thyme, Lemon Thyme (Thymus × citriodorus)'
  },
  'crop-spice-rosemary': {
    landPreparation: 'Deep dig sandy/rocky beds with generous grit and limestone drainage; zero compost excess needed',
    sowingTime: 'February – March or July – August using 10–15 cm semi-hardwood terminal cuttings',
    seedTreatment: 'Dip stripped cutting bases in IBA (500–1,000 ppm) rooting hormone and root under intermittent mist',
    spacing: '60 × 45 cm or 75 × 60 cm',
    weedManagement: 'Gravel or dry straw mulch around bush collars + infrequent hand weeding',
    majorPests: 'Rosemary beetle (Chrysolina americana), Spittlebugs, Spider mites',
    majorDiseases: 'Powdery mildew, Root rot (Phytophthora/Pythium in damp winter soils)',
    importantVarieties: 'Tuscan Blue, Arp (cold-hardy), CIM-Hariyali, Rex, Miss Jessopp\'s Upright'
  },
  'crop-spice-sage': {
    landPreparation: '2 ploughings on sunny porous loam slopes incorporating lime/grit and 10 t compost/ha onto raised beds',
    sowingTime: 'March – April (hills) or September – October (mild winters) via nursery plugs or softwood cuttings',
    seedTreatment: 'Treat seeds with Thiram (2 g/kg) or root heel cuttings cleanly in sterile sand-perlite',
    spacing: '60 × 45 cm',
    weedManagement: 'Straw or white gravel mulch + 2 manual weedings during year 1',
    majorPests: 'Slugs, Aphids, Four-lined plant bug, Spider mites',
    majorDiseases: 'Powdery mildew, Verticillium wilt, Root rot in humid heat',
    importantVarieties: 'Berggarten (broad high-oil leaf), Extrakta (commercial culinary thujone balance), Tricolor & Purple Sage'
  },
  'crop-spice-parsley': {
    landPreparation: '2 ploughings + 2 harrowings incorporating 15 t well-rotted FYM/ha into fine, moisture-retentive beds',
    sowingTime: 'September – November (plains); March – May (temperate hills)',
    seedTreatment: 'Soak slow-germinating seeds 24 hours in warm water (rinse once) and dress with Trichoderma before sowing',
    spacing: '25 × 15 cm',
    weedManagement: 'Critical hand weeding during slow 3-week germination emergence + shallow hoeing',
    majorPests: 'Carrot rust fly, Black swallowtail caterpillar, Aphids',
    majorDiseases: 'Septoria leaf spot (Septoria petroselini), Alternaria leaf blight, Crown rot',
    importantVarieties: 'Italian Giant (Flat-leaf aromatic), Moss Curled (Triple-curled garnish), Hamburg Rooted'
  },
  'crop-spice-marjoram': {
    landPreparation: 'Prepare fine porous sandy-loam raised beds incorporating 10–12 t compost/ha for clean drainage',
    sowingTime: 'September – October (plains) or April (hills) via nursery seedlings or rooted runners',
    seedTreatment: 'Surface sow fine seed onto sterile germination trays; press gently without burying deeply',
    spacing: '30 × 20 cm',
    weedManagement: 'Careful hand weeding + straw mulching to avoid soil-splash onto tender stems',
    majorPests: 'Spider mites, Aphids, Thrips',
    majorDiseases: 'Damping-off, Alternaria leaf spot, Rust',
    importantVarieties: 'Sweet French Marjoram, Knotted Italian Sweet Selection'
  },
  'crop-spice-lemongrass': {
    landPreparation: '1 deep ploughing + 2 harrowings, forming ridges/furrows spaced 60 cm apart in well-drained uplands',
    sowingTime: 'June – July (monsoon) or February – March (irrigated) using split rooted clump slips (or nursery seed)',
    seedTreatment: 'Trim tops to 20 cm, strip dead outer sheaths, and dip rooted slips in Carbendazim (1 g/L) solution',
    spacing: '60 × 45 cm (or 45 × 45 cm)',
    weedManagement: 'Inter-row hoeing at 30 DAP and after first harvest; dense tillers suppress weeds thereafter',
    majorPests: 'Stem borer (Chilo spp.), Spittlebugs, Termites (notoriously pest-tolerant due to citral)',
    majorDiseases: 'Leaf blight / Red leaf spot (Colletotrichum graminicola), Smut (Tolyposporium)',
    importantVarieties: 'Pragati (LS-48), Praman (Clone 29), Krishna, CKP-25, Cauvery (Cymbopogon flexuosus East Indian high-citral)'
  },
  'crop-spice-asafoetida': {
    landPreparation: 'Dig deep 45 × 45 × 45 cm alpine desert pits on high-altitude cold arid Himalayan slopes (2,500–3,500 m, Lahaul-Spiti) mixed with sandy silt',
    sowingTime: 'October – November (autumn sowing for natural winter cold stratification and spring snowmelt germination)',
    seedTreatment: 'Stratify dormant alpine seeds outdoors under winter snow/4°C wet sand for 60–90 days prior to spring nursery emergence',
    spacing: '75 × 75 cm (deep 4–5 year perennial taproot storage crop)',
    weedManagement: 'Manual weeding and earthing soil cleanly around thick fleshy root crowns each autumn',
    majorPests: 'Root grubs, Rodents (marmots/voles feeding on taproots)',
    majorDiseases: 'Crown/Root soft rot if poorly drained snowmelt stands around root collar',
    importantVarieties: 'CSIR-IHBT Palampur/Lahaul-Spiti Imported Iranian/Afghan Ecotype Germplasm (Hadda / Irani / Pathani types)'
  },
  'crop-spice-nutmeg': {
    landPreparation: 'Dig 75 × 75 × 75 cm pits under 50% filtered coconut/arecanut shade in warm humid lowlands; fill with topsoil + 25 kg compost',
    sowingTime: 'June – August (monsoon) planting epicotyl-grafted or top-worked FEMALE clonal scions (to eliminate sterile 50% male seedling trees!)',
    seedTreatment: 'Sow fresh unshelled shiny seeds immediately inside shaded nursery beds for rootstocks; graft elite female shoots onto Myristica malabarica/fragrans stock',
    spacing: '8.0 × 8.0 m (include 10% male pollinizers cleanly distributed across blocks)',
    weedManagement: 'Ring weeding + thick coconut husk/leaf mulch conserving moisture around shallow roots',
    majorPests: 'Scale insects, Shot-hole borer, Fruit-boring beetles',
    majorDiseases: 'Fruit rot & leaf fall (Phytophthora spp.), Thread blight (Marasmius pulcherima), Shot-hole',
    importantVarieties: 'IISR Viswashree, IISR Keralashree, Konkan Sugandha, Konkan Swad, Konkan Srimanthi, Ceylon & Banda Clones'
  },
  'crop-spice-mace': {
    landPreparation: 'Identical humid shaded agroforestry tree setup to Nutmeg (75 × 75 × 75 cm pits under 50% filtered orchard shade)',
    sowingTime: 'June – August (monsoon) using grafted high-mace-yielding female clonal plants',
    seedTreatment: 'Select clonal grafts from mother trees producing bold scarlet-crimson heavy aril (mace) lace',
    spacing: '8.0 × 8.0 m (with 10% pollinizer males)',
    weedManagement: 'Basin weeding + heavy leaf/coir-pith organic mulch',
    majorPests: 'Scales, Mealybugs, Dried mace storage beetles (Lasioderma)',
    majorDiseases: 'Phytophthora fruit rot (causes premature split and rotting aril), Thread blight',
    importantVarieties: 'IISR Keralashree, Konkan Srimanthi (high aril recovery), IISR Viswashree'
  },
  'crop-spice-kokum': {
    landPreparation: 'Dig 60 × 60 × 60 cm pits in humid Western Ghats Konkan lateritic hills mixing 25 kg compost + rock phosphate',
    sowingTime: 'June – July (monsoon) planting softwood-grafted bisexual/female elite selections alongside 10% male pollinators',
    seedTreatment: 'Fresh seeds lose viability within 4 weeks; raise seedling rootstocks in polybags and softwood graft at 6 months',
    spacing: '6.0 × 6.0 m',
    weedManagement: 'Basin weeding + lateritic stone and dry grass mulching',
    majorPests: 'Leaf-eating caterpillars, Pink wax scale, Fruit-boring moths (notably low pest pressure)',
    majorDiseases: 'Leaf spot, Pink disease in heavy monsoon dampness',
    importantVarieties: 'Konkan Amruta, Konkan Hatis (bold fruit), Sindhudurg & Ratnagiri GI Selections'
  },
  'crop-spice-tamarind': {
    landPreparation: 'Dig 1 × 1 × 1 m summer pits on dry uplands or avenue borders at 8–10 m spacing; fill with topsoil + 30 kg FYM + SSP',
    sowingTime: 'July – August (monsoon) using softwood/veneer-grafted early-bearing clonal saplings',
    seedTreatment: 'Soak hard seeds 24 hrs in water (or scarify) for seedling rootstocks; graft elite pulp scions before field planting',
    spacing: '8.0 × 8.0 m or 10.0 × 10.0 m',
    weedManagement: 'Basin weeding in years 1–4 + pulse intercrops in dryland alleys',
    majorPests: 'Tamarind fruit borer (Aphomia gularis / Virachola isocrates), Tamarind bruchid beetle (Caryedon serratus), Mealybugs, Scales',
    majorDiseases: 'Powdery mildew, Leaf spot (Bartalinia robillardoides), Trunk wood rot',
    importantVarieties: 'PKM-1, Pratishthan, Urigam, Yogeshwari (Red pulp), DTS-1, DTS-2, Anant Rudhir'
  },
  'crop-spice-capers': {
    landPreparation: 'Clear rocky Mediterranean/arid calcareous stone walls or gravelly limestone slopes; dig small planting pockets',
    sowingTime: 'Spring (March – April) using cold-stratified seedlings or lignified hardwood cuttings',
    seedTreatment: 'Treat seeds with concentrated sulfuric acid (15 min) or gibberellic acid (GA3 500 ppm) + cold stratification to crack deep dormancy',
    spacing: '2.5 × 2.5 m on stony terraced slopes',
    weedManagement: 'Gravel/stone mulch around root crowns (zero irrigation water stagnation)',
    majorPests: 'Caper bug (Bagrada hilaris), Cabbage white caterpillar (Pieris brassicae)',
    majorDiseases: 'White rust (Albugo capparidis), Verticillium wilt in damp heavy clay',
    importantVarieties: 'Pantelleria GI (Spineless / C. spinosa var. inermis), Sicilian Nocellara Ecotypes'
  },
  'crop-spice-horseradish': {
    landPreparation: 'Deep plough/spade cool fertile loam (35 cm deep) incorporating 20 t compost/ha into raised loose rootbeds',
    sowingTime: 'Early Temperate Spring (March – April) using straight 25–30 cm thick side-root cuttings ("stecklings")',
    seedTreatment: 'Cut crown end flat and basal end slanted (to plant strictly right-side-up!); inspect cleanly against black root rot',
    spacing: '75 × 35 cm (laid at a 45° slant in 10 cm trenches)',
    weedManagement: '2 shallow hoeings + strip tiny side-roots mid-summer to force one clean thick commercial main root',
    majorPests: 'Flea beetles, Imported cabbageworm, Beet leafhopper (curly top vector)',
    majorDiseases: 'White rust (Albugo candida), Bacterial soft rot, Verticillium wilt, Turnip mosaic virus',
    importantVarieties: 'Bohemian (smooth white disease-resistant), Maliner Kren (pungent fast-growing), Big Top Western'
  },
  'crop-spice-wasabi': {
    landPreparation: 'Construct shaded terraced mountain stream-gravel beds (Sawa) fed continuously by cool oxygenated 10–14°C spring water (70% tree/shade-net cover)',
    sowingTime: 'Spring (March – April) or Autumn (September) using healthy clonal plantlets or tissue-cultured offsets',
    seedTreatment: 'Use certified Phoma-free tissue culture plugs cleanly washed free of peat into coarse crushed limestone gravel',
    spacing: '25 × 25 cm in flowing gravel channels',
    weedManagement: 'Clean hand removal of watercress/duckweed in gravel stream channels + trim yellowed outer petioles',
    majorPests: 'Aphids, Diamondback moth, Slugs, Aquatic snails',
    majorDiseases: 'Black leg / Phoma lingam (Phoma wasabiae — #1 rhizome rot), Soft rot (Pectobacterium), White rust',
    importantVarieties: 'Mazuma (premium intense aroma), Daruma (vigorous hardy highland strain), Midori'
  },
  'crop-spice-stone-flower': {
    landPreparation: 'Natural agroforestry bark/rock lichen stewardship crop (not tilled in soil): maintains undisturbed mossy moist tree trunks and basalt boulders in Western Ghats/Himalayan hills',
    sowingTime: 'Natural spore/soredia dispersal during July – September monsoon mists; selective sustainable hand-peeling in dry Oct – Jan',
    seedTreatment: 'Non-seed symbiotic lichen fungus + green alga (Trebouxia); leave at least 30–40% parent thallus margins intact on bark/stone for rapid regeneration',
    spacing: 'Natural colonization density along humid mountain tree bark and shaded stone ledges (800–2,200 m altitude)',
    weedManagement: 'Protect host old-growth forest canopy humidity and clean air quality (lichens die immediately in polluted air)',
    majorPests: 'Bark snails, Lichen-grazing springtails and mites (minimal)',
    majorDiseases: 'Sensitive strictly to air pollution (SO2 / heavy smoke) and canopy clear-felling',
    importantVarieties: 'Parmotrema perlatum (Dagad Phool / Kalpasi), Parmotrema tinctorum (Western Ghats & Uttarakhand Harvests)'
  },
  'crop-spice-malabar-tamarind': {
    landPreparation: 'Dig 60 × 60 × 60 cm pits in humid Western Ghats forest gardens mixing 25 kg compost at 6 × 6 m spacing',
    sowingTime: 'June – July (monsoon) using softwood-grafted or side-grafted female early-bearing Kodampuli plants',
    seedTreatment: 'Fresh seeds exhibit prolonged coat dormancy (seed coat nicking speeds sprouting); clone elite thick-rind trees via grafting',
    spacing: '6.0 × 6.0 m (intercropped under coconut/arecanut gardens)',
    weedManagement: 'Basin weeding + dry leaf mulch around tree collars',
    majorPests: 'Leaf-eating caterpillars, Scale insects (remarkably pest-hardy rainforest tree)',
    majorDiseases: 'Leaf spot in stagnant nursery shade, Seed rot',
    importantVarieties: 'KAU Kodampuli High-HCA Selections (Kerala & Kodagu Malabar Kudampuli Ecotypes)'
  },
  'crop-spice-amchur': {
    landPreparation: 'Grown in mango orchards or seedling avenues (dig 1 × 1 × 1 m summer pits filled with topsoil + 40 kg FYM + 1 kg SSP)',
    sowingTime: 'July – August (monsoon planting of grafted or seedling tart-fruiting mango varieties)',
    seedTreatment: 'Drench nursery pit soil with neem cake + Trichoderma before transplanting saplings',
    spacing: '10.0 × 10.0 m (traditional seedling Amchur avenues) or 5.0 × 5.0 m (grafted tart cultivars)',
    weedManagement: 'Basin weeding + dry grass mulch + short-season legume orchard intercrops',
    majorPests: 'Mango hopper (Amritodus atkinsoni), Fruit fly, Stone weevil, Mealybug',
    majorDiseases: 'Powdery mildew, Anthracnose, Mango malformation',
    importantVarieties: 'Totapuri (Bangalora — tart crisp drying), Desi Tart Pickle Seedling Selections, Ramkela'
  },
  'crop-spice-anardana': {
    landPreparation: 'Dig 60 × 60 × 60 cm pits on sunny gravelly Himalayan foothills (900–1,800 m) or dry plains at 4 × 3 m spacing',
    sowingTime: 'February – March or July – August using hardwood cuttings/air-layers of hardy sour wild-type Daru',
    seedTreatment: 'Dip hardwood cuttings in IBA (1,000 ppm) rooting hormone + Trichoderma bio-slurry',
    spacing: '4.0 × 3.0 m',
    weedManagement: 'Basin hoeing + stone/straw mulch on dry hill slopes',
    majorPests: 'Anar butterfly / Fruit borer (Deudorix isocrates), Bark-eating caterpillar, Aphids',
    majorDiseases: 'Cercospora fruit spot, Bacterial blight (far more resilient in wild Himalayan Daru than sweet Bhagwa)',
    importantVarieties: 'Himachal & Uttarakhand Wild Daru Sour Cultivars, Kandhari Sour, Solapur Lal (high acidity)'
  },
  'crop-spice-rose': {
    landPreparation: 'Deep summer ploughing + digging 45 × 45 × 45 cm pits refilled with topsoil + 15 kg compost/pit',
    sowingTime: 'July – August or October – November using rooted cuttings or Rosa indica budded plants',
    seedTreatment: 'Treat semi-hardwood cuttings with IBA (1,000 ppm) + Carbendazim (1 g/L)',
    spacing: '1.5 × 1.5 m',
    weedManagement: 'Inter-row hoeing + organic straw mulching around bush bases',
    majorPests: 'Rose thrips, Aphids, Chafer beetles, Red scale',
    majorDiseases: 'Die-back (Diplodia rosarum), Black spot (Diplocarpon rosae), Powdery mildew',
    importantVarieties: 'Noorjehan, Ranisahiba, Jwala, Himroz, Kashmiri/Pushkar Damask & Edward Fragrant Rose'
  },
  'crop-spice-chamomile': {
    landPreparation: '2 ploughings + 2 harrowings followed by fine planking into smooth level irrigation beds (no clods!)',
    sowingTime: 'Nursery sowing September – October; field transplanting November (Rabi winter)',
    seedTreatment: 'Mix minute light-sensitive seeds with fine dry sand; sprinkle evenly on moist raised nursery beds without burying deeply',
    spacing: '30 × 20 cm',
    weedManagement: 'Pre-emergence Pendimethalin or 2 early hand weedings at 25 and 45 DAT before dense feathery canopy forms',
    majorPests: 'Black bean aphid (Aphis fabae), Thrips',
    majorDiseases: 'Powdery mildew, Damping-off in waterlogged beds, Rust',
    importantVarieties: 'Vallary, CIM-Sammohak, Prashant (High-Chamazulene Blue Oil Selections), Bodegold'
  },
  'crop-spice-pandan': {
    landPreparation: 'Dig damp fertile garden beds or shallow bund trenches under 50% coconut/orchard shade mixing 20 t FYM/ha',
    sowingTime: 'May – August (monsoon) planting separated leafy basal suckers/offsets',
    seedTreatment: 'Trim bruised roots on fresh basal suckers and dip in Trichoderma bio-solution before planting',
    spacing: '60 × 60 cm (clumps spread cleanly into dense fragrant rosettes)',
    weedManagement: 'Manual weeding + heavy coconut-husk/coir-pith mulch retaining steady coastal humidity',
    majorPests: 'Mealybugs, Grasshoppers (exceedingly hardy aromatic foliage)',
    majorDiseases: 'Leaf blight under intense dry sunburn or stagnant water',
    importantVarieties: 'Southeast Asian Sweet Dwarf Culinary Clones (Pandanus amaryllifolius — propagated purely vegetatively; rarely flowers)'
  },
  'crop-spice-chives': {
    landPreparation: '2 ploughings + harrowing incorporating 15–20 t well-rotted FYM/ha into rich moist level beds',
    sowingTime: 'September – November (plains) or March – May (temperate hills) via seed or divided bulb clump splits',
    seedTreatment: 'Treat small black seeds with Thiram (2 g/kg) or propagate directly from healthy 5-bulblet clump divisions',
    spacing: '25 × 15 cm',
    weedManagement: 'Two hand weedings during establishment + straw mulch between dense clumps',
    majorPests: 'Onion thrips (Thrips tabaci), Aphids',
    majorDiseases: 'Downy mildew, Rust (Puccinia allii), White rot in waterlogged winter beds',
    importantVarieties: 'Common Onion Chives (Allium schoenoprasum), Garlic Chives (Allium tuberosum), Staro'
  },
  'crop-spice-gondhoraj-lime': {
    landPreparation: 'Dig 60 × 60 × 60 cm pits in humid alluvial/alluvial-loam Bengal homesteads/orchards mixed with 25 kg compost + 500 g SSP',
    sowingTime: 'June – August (monsoon) using authentic fragrant air-layered (gootee) or budded clones',
    seedTreatment: 'Spray nursery plants with Copper Oxychloride + Streptocycline against citrus canker before orchard planting',
    spacing: '4.5 × 4.5 m or 5.0 × 5.0 m',
    weedManagement: 'Clean basin ring weeding + organic paddy-straw mulching',
    majorPests: 'Citrus leaf miner (Phyllocnistis citrella), Citrus butterfly, Psylla, Scales',
    majorDiseases: 'Citrus canker (Xanthomonas citri), Phytophthora gummosis, Sooty mold',
    importantVarieties: 'Authentic Bengal Gondhoraj Lebu Clones (aromatic winged-petiole elongated green citrus, prized for zest & juice)'
  }
};
