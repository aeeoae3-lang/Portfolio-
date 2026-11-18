export interface AgricultureStudyNote {
  id: string;
  subject: 'Agronomy' | 'Soil Science' | 'Plant Pathology' | 'Genetics & Breeding' | 'Entomology' | 'Agricultural Economics';
  title: string;
  level: string;
  keyPoints: string[];
  examFormulaOrTakeaway: string;
}

export interface PracticalTemplate {
  id: string;
  code: string;
  title: string;
  subject: string;
  aim: string;
  apparatusOrMethod: string;
  formulaOrObservationGuide: string;
}

export interface QuizQuestion {
  id: string;
  topic: 'Agronomy' | 'Soil Science' | 'Plant Protection' | 'Seed & Breeding';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ResearchPaperBrief {
  id: string;
  title: string;
  authorsAndInstitution: string;
  journalOrBody: string;
  publishedYear: string;
  doiOrUrl: string;
  summary: string;
  fieldImplication: string;
}

export interface ScientificTerm {
  term: string;
  discipline: string;
  definition: string;
}

export interface AgriInternshipProgram {
  id: string;
  title: string;
  organization: string;
  targetStudents: string;
  focusAreas: string;
  officialUrl: string;
  verificationNote: string;
}

export interface CropIdentificationKey {
  id: string;
  groupName: string;
  cotyledonOrVenation: string;
  diagnosticMorphology: string;
  keyExamples: string;
}

export const AGRICULTURE_STUDY_NOTES: readonly AgricultureStudyNote[] = [
  {
    id: 'note-c3-c4-crops',
    subject: 'Agronomy',
    title: 'C3, C4 & CAM Photosynthetic Pathways in Field Crops',
    level: 'B.Sc. (Hons.) Agriculture · Sem I',
    keyPoints: [
      'C3 crops (Rice, Wheat, Soybean, Chickpea, Cotton): First stable product is 3-PGA (3-carbon); RuBisCO photorespiration increases under high heat.',
      'C4 crops (Maize, Sorghum, Pearl Millet, Sugarcane): Kranz leaf anatomy suppresses photorespiration; high water-use efficiency and light saturation.',
      'CAM crops (Pineapple, Sisal, Opuntia): Stomata open at night to conserve water in arid environments.'
    ],
    examFormulaOrTakeaway: 'Key ICAR JRF Fact: Rice, Wheat, Barley, and Pulses are C3; Sugarcane, Maize, Sorghum, Bajra, and Amaranthus are C4.'
  },
  {
    id: 'note-law-of-minimum',
    subject: 'Soil Science',
    title: 'Liebig Law of the Minimum & Nutrient Mobility in Plants',
    level: 'Soil Fertility · Sem III',
    keyPoints: [
      'Yield is governed by the nutrient present in the smallest relative amount compared to crop demand.',
      'Mobile nutrients inside the plant (N, P, K, Mg, Mo): Deficiency symptoms appear FIRST on older lower leaves.',
      'Immobile nutrients inside the plant (Ca, B): Deficiency symptoms appear FIRST on apical meristems / young buds.',
      'Moderately mobile (Fe, Mn, Zn, Cu, S): Symptoms appear primarily on young expanding leaves.'
    ],
    examFormulaOrTakeaway: 'Quick Diagnostic Rule: Older leaf chlorosis -> check N, K, or Mg; terminal bud dieback -> check Ca or B; young interveinal chlorosis -> check Fe or Zn.'
  },
  {
    id: 'note-kochs-postulates',
    subject: 'Plant Pathology',
    title: 'Disease Triangle & Integrated Disease Management (IDM)',
    level: 'Fundamentals of Plant Pathology · Sem II',
    keyPoints: [
      'Plant disease requires three simultaneous factors: Susceptible Host, Virulent Pathogen, and Favorable Environment.',
      'Fungicides are grouped by FRAC mode of action; rotating systemic (e.g., Triazoles) with contact multisite protectants (e.g., Mancozeb) delays resistance.',
      'Trichoderma viride / T. harzianum seed treatment is a cornerstone biological shield against soil-borne Fusarium and Rhizoctonia.'
    ],
    examFormulaOrTakeaway: 'Breaking any leg of the Disease Triangle (host resistance, seed sanitation, microclimate drainage) halts epidemic spread.'
  },
  {
    id: 'note-seed-classes',
    subject: 'Genetics & Breeding',
    title: 'Indian Seed Multiplication Chain & Official Tag Colours',
    level: 'Seed Technology · Sem IV',
    keyPoints: [
      'Nucleus Seed: Produced directly by the originating plant breeder (100% genetic purity, no formal tag).',
      'Breeder Seed: Golden Yellow tag (12 x 6 cm); progeny of Nucleus seed under breeder supervision.',
      'Foundation Seed: White tag; progeny of Breeder seed certified by State Seed Certification Agency.',
      'Certified Seed: Azure Blue tag; commercial seed distributed to farmers (genetic purity typically >=98-99%).'
    ],
    examFormulaOrTakeaway: 'Remember Tag Sequence: Breeder (Golden Yellow) -> Foundation (White) -> Certified (Azure Blue) -> Truthfully Labelled (Opal Green).'
  },
  {
    id: 'note-etl-ipm',
    subject: 'Entomology',
    title: 'Economic Threshold Level (ETL) vs Economic Injury Level (EIL)',
    level: 'Insect Ecology & IPM · Sem III',
    keyPoints: [
      'EIL (Economic Injury Level): Lowest pest density that causes economic damage equal to the cost of control.',
      'ETL (Economic Threshold Level): Pest density at which control measures MUST be initiated to prevent reaching EIL.',
      'ETL is always lower than EIL to allow lead time for biological or chemical intervention to act.'
    ],
    examFormulaOrTakeaway: 'EIL Formula (Pedigo): EIL = C / (V x I x D x K) where C = management cost, V = market value per unit produce, K = proportion control.'
  },
  {
    id: 'note-cost-concepts',
    subject: 'Agricultural Economics',
    title: 'CACP Cost Concepts (Cost A1, A2, A2+FL, B2, C2)',
    level: 'Farm Management & Production Economics',
    keyPoints: [
      'Cost A1: All paid-out expenses (hired labor, seed, fertilizer, irrigation, depreciation, land revenue).',
      'Cost A2: Cost A1 + rent paid for leased-in land.',
      'Cost A2+FL: Cost A2 + imputed value of family labor (benchmark for MSP 1.5x policy floor).',
      'Cost C2: Comprehensive cost including Cost A2+FL + imputed rental value of owned land + interest on fixed capital.'
    ],
    examFormulaOrTakeaway: 'Benefit-Cost Ratio (BCR) = Gross Return / Total Cost; an enterprise is economically viable when BCR > 1.0.'
  }
];

export const PRACTICAL_TEMPLATES: readonly PracticalTemplate[] = [
  {
    id: 'prac-seed-germination',
    code: 'SST-101',
    title: 'Seed Germination Percentage & Vigour Index (Paper Towel Roll Method)',
    subject: 'Seed Science & Technology',
    aim: 'Determine standard germination (%) and seedling vigour index I of a cereal or pulse seed lot.',
    apparatusOrMethod: '400 pure seeds (4 replicates of 100 seeds), moistened germination paper towels, incubator at 25 ± 1°C for 7-8 days.',
    formulaOrObservationGuide: 'Germination % = (Normal Seedlings / Total Seeds Tested) x 100. Vigour Index I = Germination % x Mean Seedling Length (cm).'
  },
  {
    id: 'prac-soil-ph-ec',
    code: 'SOIL-202',
    title: 'Determination of Soil pH and Electrical Conductivity (1:2 Soil-Water Suspension)',
    subject: 'Soil Chemistry & Fertility',
    aim: 'Measure soil reaction (pH) and soluble salt concentration (EC in dS/m) to classify soil suitability.',
    apparatusOrMethod: '20 g air-dried 2 mm sieved soil + 40 mL distilled water; shake for 30 min, equilibrate, measure with calibrated glass-electrode pH meter & EC bridge.',
    formulaOrObservationGuide: 'Record temperature compensation; pH 6.5-7.5 neutral, EC < 1.0 dS/m non-saline, > 4.0 dS/m saline.'
  },
  {
    id: 'prac-fertilizer-dose',
    code: 'AGRO-204',
    title: 'Calculation of Straight Fertilizer Quantities from Recommended Dose of Nutrients (RDN)',
    subject: 'Agronomy',
    aim: 'Convert an N:P2O5:K2O recommendation (kg/ha) into Urea (46% N), SSP (16% P2O5) or DAP (18-46-0), and MOP (60% K2O).',
    apparatusOrMethod: 'Account for N supplied by DAP first (18 kg N per 100 kg DAP), then balance remaining N using Urea.',
    formulaOrObservationGuide: 'Fertilizer Qty (kg/ha) = (Target Nutrient kg/ha x 100) / % Nutrient Content in Fertilizer.'
  },
  {
    id: 'prac-pest-scouting',
    code: 'ENTO-301',
    title: 'Field Pest Scouting, Sweeping Net Sampling & ETL Assessment',
    subject: 'Agricultural Entomology',
    aim: 'Quantify pest density vs natural enemy counts per plot to decide whether IPM spraying is justified.',
    apparatusOrMethod: 'Inspect 20 random plants along an X/W transect per acre; count aphids/leaf, larvae/plant, and coccinellid predators.',
    formulaOrObservationGuide: 'Mean pest incidence vs ICAR/SAU ETL chart; withhold broad-spectrum sprays if predator-to-prey ratio is high.'
  }
];

export const AGRONOMY_QUIZ_BANK: readonly QuizQuestion[] = [
  {
    id: 'q1',
    topic: 'Agronomy',
    question: 'Which stage of wheat is considered the MOST critical stage for irrigation (missing it causes maximum yield loss)?',
    options: ['Tillering (40-45 DAS)', 'Crown Root Initiation (CRI, 20-25 DAS)', 'Flowering', 'Dough stage'],
    correctIndex: 1,
    explanation: 'Crown Root Initiation (CRI) at 20-25 days after sowing governs tiller establishment and primary root crown development.'
  },
  {
    id: 'q2',
    topic: 'Seed & Breeding',
    question: 'What colour certification tag is affixed to Foundation Seed bags in India?',
    options: ['Azure Blue', 'Golden Yellow', 'White', 'Opal Green'],
    correctIndex: 2,
    explanation: 'Foundation Seed carries a White tag, Breeder Seed has Golden Yellow, and Certified Seed carries Azure Blue.'
  },
  {
    id: 'q3',
    topic: 'Soil Science',
    question: 'An Indian soil sample shows Available Nitrogen = 210 kg/ha. How is it rated under Soil Health Card standards?',
    options: ['High (>560 kg/ha)', 'Medium (280-560 kg/ha)', 'Low (<280 kg/ha)', 'Toxic'],
    correctIndex: 2,
    explanation: 'Standard ICAR/SHC thresholds classify Available Nitrogen below 280 kg/ha as Low.'
  },
  {
    id: 'q4',
    topic: 'Soil Science',
    question: 'Which soil amendment is most widely recommended to reclaim strongly sodic/alkaline soils (pH > 8.5, high ESP)?',
    options: ['Agricultural Lime (CaCO3)', 'Gypsum (CaSO4·2H2O)', 'Muriate of Potash (KCl)', 'Rock Phosphate'],
    correctIndex: 1,
    explanation: 'Gypsum supplies soluble calcium ions that exchange with sodium on clay colloids so sodium can be leached out.'
  },
  {
    id: 'q5',
    topic: 'Plant Protection',
    question: 'What is the causal organism of Late Blight of Potato and Tomato?',
    options: ['Alternaria solani', 'Phytophthora infestans', 'Xanthomonas citri', 'Fusarium oxysporum'],
    correctIndex: 1,
    explanation: 'Phytophthora infestans (an Oomycete) causes Late Blight, whereas Alternaria solani causes Early Blight.'
  },
  {
    id: 'q6',
    topic: 'Agronomy',
    question: 'Which of the following crop pairs represents a legume nitrogen-fixer rotating into a cereal crop?',
    options: ['Rice -> Wheat', 'Maize -> Sorghum', 'Soybean -> Wheat', 'Cotton -> Okra'],
    correctIndex: 2,
    explanation: 'Soybean (Fabaceae) fixes atmospheric nitrogen via Bradyrhizobium japonicum symbiosis, benefiting subsequent Rabi wheat (Poaceae).'
  },
  {
    id: 'q7',
    topic: 'Soil Science',
    question: 'Interveinal chlorosis appearing first on YOUNG leaves of calcareous soils typically indicates deficiency of:',
    options: ['Nitrogen', 'Potassium', 'Iron or Zinc', 'Phosphorus'],
    correctIndex: 2,
    explanation: 'Iron (Fe) and Zinc (Zn) are poorly mobile inside the plant and become precipitated in high-pH calcareous soils, showing symptoms on young foliage first.'
  },
  {
    id: 'q8',
    topic: 'Plant Protection',
    question: 'Bio-agent commonly used as seed treatment against soil-borne wilt and root rot fungi is:',
    options: ['Spodoptera litura', 'Trichoderma viride', 'Bemisia tabaci', 'Meloidogyne incognita'],
    correctIndex: 1,
    explanation: 'Trichoderma viride / T. harzianum colonizes the rhizosphere and parasitizes soil-borne fungal pathogens.'
  },
  {
    id: 'q9',
    topic: 'Seed & Breeding',
    question: 'Paddy (Oryza sativa) and Wheat (Triticum aestivum) belong to which botanical family?',
    options: ['Fabaceae', 'Poaceae (Gramineae)', 'Solanaceae', 'Malvaceae'],
    correctIndex: 1,
    explanation: 'Both Rice and Wheat are cereal grasses in the family Poaceae.'
  },
  {
    id: 'q10',
    topic: 'Agronomy',
    question: 'Alternate Wetting and Drying (AWD) irrigation in flooded rice primarily helps reduce:',
    options: ['Grain protein content', 'Irrigation water usage and methane emissions', 'Photosynthesis rate', 'Seed germination percentage'],
    correctIndex: 1,
    explanation: 'AWD cuts irrigation water use by 15-30% and reduces anaerobic methane generation without hurting grain yields.'
  }
];

export const VERIFIED_RESEARCH_PAPERS: readonly ResearchPaperBrief[] = [
  {
    id: 'res-awd-rice',
    title: 'Alternate Wetting and Drying (AWD) for Water-Saving and Methane Mitigation in Irrigated Rice Systems',
    authorsAndInstitution: 'IRRI & ICAR-IIRR Multi-Location Trials',
    journalOrBody: 'Field Crops Research / IRRI Technical Compendium',
    publishedYear: '2024 Review',
    doiOrUrl: 'https://www.irri.org/research',
    summary: 'Demonstrates that permitting field water level to recede 15 cm below soil surface before re-irrigating saves 15-30% irrigation water and lowers CH4 emissions by 30-50%.',
    fieldImplication: 'Ideal for canal and borewell paddy belts when combined with a simple perforated PVC field water tube.'
  },
  {
    id: 'res-zero-till-wheat',
    title: 'Zero-Tillage Wheat after Kharif Rice: Soil Organic Carbon Sequestration and Terminal Heat Escape',
    authorsAndInstitution: 'Borlaug Institute for South Asia (BISA) & ICAR-IIWBR',
    journalOrBody: 'Agronomy for Sustainable Development / ICAR Bulletin',
    publishedYear: '2024',
    doiOrUrl: 'https://iiwbr.icar.gov.in/',
    summary: 'Direct drilling of wheat into standing paddy stubbles using Happy Seeder advances sowing by 10-15 days, avoiding terminal heat stress in March and curbing residue burning.',
    fieldImplication: 'Boosts wheat grain filling while retaining surface mulch moisture.'
  },
  {
    id: 'res-nano-urea-split',
    title: 'Precision Nitrogen Split Management & Leaf Colour Chart (LCC) Calibration in Cereal Crops',
    authorsAndInstitution: 'ICAR-Indian Agricultural Research Institute (IARI)',
    journalOrBody: 'Indian Journal of Agronomy',
    publishedYear: '2024',
    doiOrUrl: 'https://www.iari.res.in/',
    summary: 'Applying split N top-dressing only when Leaf Colour Chart readings drop below critical shade thresholds improves Nitrogen Use Efficiency (NUE) by 12-18% and limits lodging.',
    fieldImplication: 'Reduces excess urea runoff and lowering sucking pest incidence caused by overly succulent foliage.'
  },
  {
    id: 'res-ipm-cotton',
    title: 'Pheromone Trapping and Trichogramma Augmentative Releases in Bollworm Integrated Pest Management',
    authorsAndInstitution: 'ICAR-Central Institute for Cotton Research (CICR), Nagpur',
    journalOrBody: 'CICR Advisory Monograph',
    publishedYear: '2024',
    doiOrUrl: 'https://cicr.org.in/',
    summary: 'Installing pink bollworm pheromone traps at 4-5/ha from squaring stage enables threshold-based sprays and reduces early-season broad-spectrum insecticide disruption.',
    fieldImplication: 'Protects beneficial ladybird beetles and Chrysoperla predators early in crop growth.'
  }
];

export const SCIENTIFIC_TERMS_EXTENDED: readonly ScientificTerm[] = [
  { term: 'Allelopathy', discipline: 'Agronomy / Ecology', definition: 'Release of biochemicals by one plant or crop residue that inhibits or promotes germination/growth of neighboring weeds or crops.' },
  { term: 'Cation Exchange Capacity (CEC)', discipline: 'Soil Science', definition: 'Total capacity of a soil clay/humus complex to hold and exchange positively charged nutrient ions (Ca2+, Mg2+, K+, NH4+) measured in cmol(+)/kg.' },
  { term: 'Heterosis (Hybrid Vigour)', discipline: 'Genetics & Breeding', definition: 'Superiority of an F1 hybrid over the better parent or mid-parent value in yield, stress tolerance, or biomass.' },
  { term: 'Rhizobium Symbiosis', discipline: 'Soil Microbiology', definition: 'Mutualistic association between legume roots (Fabaceae) and Rhizobium/Bradyrhizobium bacteria converting atmospheric N2 into plant-usable ammonia.' },
  { term: 'Electrical Conductivity (EC)', discipline: 'Soil Science', definition: 'Measure of soluble salt concentration in soil-water extract (dS/m); high EC induces osmotic stress.' },
  { term: 'Phytotoxicity', discipline: 'Plant Protection', definition: 'Toxic injury to crop plants (scorching, stunting, chlorosis) caused by incorrect chemical concentration, incompatibly mixed sprays, or heat.' },
  { term: 'GDD (Growing Degree Days)', discipline: 'Agrometeorology', definition: 'Accumulated thermal units above a crop base temperature used to forecast flowering and physiological maturity.' },
  { term: 'Leaf Area Index (LAI)', discipline: 'Crop Physiology', definition: 'Total one-sided green leaf area per unit ground surface area; drives solar radiation interception and canopy photosynthesis.' }
];

export const VERIFIED_INTERNSHIP_PROGRAMS: readonly AgriInternshipProgram[] = [
  {
    id: 'int-icar',
    title: 'ICAR Summer Research & Institute Training Attachments',
    organization: 'Indian Council of Agricultural Research (ICAR Institutes)',
    targetStudents: 'B.Sc. (Agri), M.Sc. (Agri), B.Tech (Agri Engg)',
    focusAreas: 'Crop breeding, soil testing labs, plant pathology diagnostics, precision agronomy at ICAR centers (IARI, IIRR, CICR, IIWBR).',
    officialUrl: 'https://icar.org.in/',
    verificationNote: 'Check individual ICAR institute training portals for current academic session intake circulars.'
  },
  {
    id: 'int-rawe',
    title: 'RAWE & Agro-Industrial Attachment (AIA)',
    organization: 'State Agricultural Universities (SAUs) & KVKs',
    targetStudents: 'Final Year B.Sc. (Hons.) Agriculture Students',
    focusAreas: 'Village adoption, Krishi Vigyan Kendra (KVK) field demonstrations, Soil Health Card clinics, and agri-input enterprise immersion.',
    officialUrl: 'https://education.icar.gov.in/',
    verificationNote: 'Administered through accredited State Agricultural Universities under ICAR Fifth/Sixth Deans Committee curriculum.'
  },
  {
    id: 'int-manage',
    title: 'MANAGE Agri-Business & Extension Internships (AC&ABC)',
    organization: 'National Institute of Agricultural Extension Management (MANAGE)',
    targetStudents: 'Agri-graduates & Agri-entrepreneurs',
    focusAreas: 'Agri-Clinics & Agri-Business Centres, FPO market linkage, e-NAM extension, and rural advisory startups.',
    officialUrl: 'https://www.manage.gov.in/',
    verificationNote: 'Verify current batch notifications on manage.gov.in before applying.'
  },
  {
    id: 'int-nabard',
    title: 'NABARD Student Internship Scheme (SIS)',
    organization: 'National Bank for Agriculture and Rural Development',
    targetStudents: 'Postgraduate Agriculture & Rural Development Students',
    focusAreas: 'Watershed development, FPO financing studies, climate-resilient farm livelihoods, and rural credit impact evaluation.',
    officialUrl: 'https://www.nabard.org/',
    verificationNote: 'Annual application windows open through the official NABARD careers/internship portal.'
  }
];

export const CROP_ID_KEYS: readonly CropIdentificationKey[] = [
  {
    id: 'key-cereals',
    groupName: 'Cereals (Poaceae / Grass Family)',
    cotyledonOrVenation: 'Monocot · Parallel leaf venation · Fibrous root system',
    diagnosticMorphology: 'Hollow or pithy jointed culms (nodes/internodes), sheathing leaf base with auricles/ligule; inflorescence is a panicle (Rice, Sorghum) or spike (Wheat, Barley).',
    keyExamples: 'Wheat (hairy auricles), Rice (prominent cleft ligule), Maize (terminal tassel + axillary ear), Sorghum (solid juicy/pithy stem).'
  },
  {
    id: 'key-pulses',
    groupName: 'Pulses & Oilseed Legumes (Fabaceae)',
    cotyledonOrVenation: 'Dicot · Reticulate venation · Taproot with pink N-fixing nodules',
    diagnosticMorphology: 'Compound pinnate or trifoliolate leaves (e.g., Soybean, Moong, Urad); papilionaceous butterfly-like corolla (standard, wings, keel); fruit is a legume pod.',
    keyExamples: 'Chickpea (glandular hairy serrated leaflets), Pigeon Pea (woody shrub trifoliolate), Soybean (pubescent ovate-lanceolate leaflets), Groundnut (tetrafoliolate, pegs enter soil).'
  },
  {
    id: 'key-oilseeds-brassica',
    groupName: 'Cruciferous Oilseeds (Brassicaceae)',
    cotyledonOrVenation: 'Dicot · Reticulate venation · Taproot',
    diagnosticMorphology: 'Lyrate basal leaves, pungent glucosinolate aroma when crushed, 4-petaled cruciform yellow flowers, fruit is a siliqua with false septum (replum).',
    keyExamples: 'Indian Mustard (Brassica juncea), Yellow Sarson, Toria.'
  },
  {
    id: 'key-fibre-malvaceae',
    groupName: 'Fibre & Malvaceae Crops',
    cotyledonOrVenation: 'Dicot · Palmately lobed leaves · Deep taproot',
    diagnosticMorphology: 'Mucilaginous sap, epicalyx bracteoles beneath 5-petaled flower, numerous stamens fused into a monadelphous staminal column around the style.',
    keyExamples: 'Cotton (Gossypium spp. — boll capsule with lint & fuzz), Okra (5-angled elongated capsule), Kenaf/Mesta.'
  }
];
