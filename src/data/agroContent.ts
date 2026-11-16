export interface GlossaryTerm {
  id: string;
  term: string;
  discipline: 'Agronomy' | 'Soil Science' | 'Plant Pathology' | 'Entomology' | 'Botany';
  definition: string;
  example?: string;
}

export interface AgroArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  audience: 'Farmers' | 'Students' | 'All';
  summary: string;
  body: string;
  relatedCropId?: string;
}

export interface SeasonalCalendarEntry {
  season: 'Kharif (Monsoon)' | 'Rabi (Winter)' | 'Zaid (Summer)';
  window: string;
  rainfallNeed: string;
  crops: { name: string; cropId?: string; note: string }[];
  fieldChecklist: string[];
}

export const AGRICULTURAL_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'gl-awd',
    term: 'Alternate Wetting and Drying (AWD)',
    discipline: 'Agronomy',
    definition: 'A water-saving irrigation practice in lowland paddy where field water is allowed to subside up to 15 cm below the soil surface before re-flooding.',
    example: 'Reduces irrigation water use by 15–30% in Rice without reducing grain yield.'
  },
  {
    id: 'gl-cec',
    term: 'Cation Exchange Capacity (CEC)',
    discipline: 'Soil Science',
    definition: 'A measure of how many exchangeable positively charged nutrient ions (Ca²⁺, Mg²⁺, K⁺, NH₄⁺) a soil can hold on clay and humus surfaces.',
    example: 'Black Vertisol cotton soils and humus-rich loams have high CEC compared to coarse sands.'
  },
  {
    id: 'gl-hilum',
    term: 'Hilum',
    discipline: 'Botany',
    definition: 'The distinct scar left on a seed coat marking the point where the seed was formerly attached to the ovary wall via the funiculus.',
    example: 'Soybean (Glycine max) exhibits a characteristic linear-oval dark or buff hilum scar.'
  },
  {
    id: 'gl-rhizobium',
    term: 'Rhizobium Symbiosis',
    discipline: 'Agronomy',
    definition: 'Mutually beneficial nitrogen-fixing association between soil bacteria (Rhizobium / Bradyrhizobium) and leguminous root nodules.',
    example: 'Bradyrhizobium japonicum seed inoculation fixes atmospheric nitrogen in Soybean and Pulses.'
  },
  {
    id: 'gl-etl',
    term: 'Economic Threshold Level (ETL)',
    discipline: 'Entomology',
    definition: 'The pest population density at which control measures should be applied to prevent an increasing pest population from reaching the economic injury level.',
    example: 'Applying neem-based or targeted IPM spray only when aphid colonies exceed 10–15 per shoot.'
  },
  {
    id: 'gl-ipm',
    term: 'Integrated Pest Management (IPM)',
    discipline: 'Entomology',
    definition: 'An ecosystem-based strategy combining resistant cultivars, cultural crop rotation, biological predators, pheromone traps, and need-based selective pesticides.',
    example: 'Installing pheromone traps at 5/ha alongside Trichogramma releases against stem borers.'
  },
  {
    id: 'gl-rust',
    term: 'Urediniospore Pustule',
    discipline: 'Plant Pathology',
    definition: 'A raised, powdery spore-bearing lesion breaking through leaf epidermis, characteristic of cereal and pulse rust fungi (Puccinia spp.).',
    example: 'Orange-brown pustules arranged linearly along wheat leaf blades in stripe or leaf rust.'
  },
  {
    id: 'gl-caryopsis',
    term: 'Caryopsis',
    discipline: 'Botany',
    definition: 'A simple dry one-seeded indehiscent fruit typical of Poaceae cereals in which the pericarp is tightly fused with the seed coat.',
    example: 'Wheat, Rice, Maize, Sorghum, and Pearl Millet grains are botanical caryopses.'
  },
  {
    id: 'gl-tillering',
    term: 'Tillering',
    discipline: 'Agronomy',
    definition: 'The production of secondary vegetative shoots (tillers) from the basal crown nodes of grass and cereal plants.',
    example: 'Crown Root Initiation (CRI) irrigation at 21 days after sowing boosts productive wheat tillers.'
  },
  {
    id: 'gl-soil-ph',
    term: 'Soil Reaction (pH)',
    discipline: 'Soil Science',
    definition: 'The logarithmic scale measuring hydrogen ion activity in soil solution; regulates micronutrient availability and microbial activity.',
    example: 'Most field crops thrive at pH 6.0–7.5; lime ameliorates acidic soils while gypsum reclaims sodic soils.'
  },
  {
    id: 'gl-photoperiod',
    term: 'Photoperiodism',
    discipline: 'Botany',
    definition: 'Physiological response of crops to the relative duration of light and darkness, governing flowering induction.',
    example: 'Soybean is primarily a short-day crop, making sowing date critical for pod fill.'
  },
  {
    id: 'gl-bordeaux',
    term: 'Cultural Control & Sanitation',
    discipline: 'Plant Pathology',
    definition: 'Field hygiene practices—deep summer ploughing, destruction of infected crop stubbles, and certified disease-free seed—to break pathogen carry-over.',
    example: 'Removing volunteer cereal plants reduces green-bridge survival of rust and viral vectors.'
  }
];

export const SEASONAL_CALENDARS: SeasonalCalendarEntry[] = [
  {
    season: 'Kharif (Monsoon)',
    window: 'June – October',
    rainfallNeed: '600 – 1,200 mm (Monsoon dependent / supplemental)',
    crops: [
      { name: 'Soybean', cropId: 'crop-soybean', note: 'Sow after 75–100 mm cumulative monsoon rain; Bradyrhizobium seed treatment.' },
      { name: 'Rice (Paddy)', cropId: 'crop-2', note: 'Nursery sowing May–June; transplant 21–25 day seedlings; practice AWD.' },
      { name: 'Cotton', cropId: 'crop-cotton', note: 'Ridge & furrow spacing; monitor sucking pests at 30–45 DAS.' },
      { name: 'Turmeric & Ginger', cropId: 'crop-turmeric', note: 'Mulched raised beds prevent rhizome rot during heavy rains.' }
    ],
    fieldChecklist: [
      'Open drainage furrows across heavy black soils before peak July rain.',
      'Treat seeds with bio-fungicide (Trichoderma viride @ 4 g/kg) prior to sowing.',
      'Install 5 pheromone traps per hectare at vegetative stage for early borer alerts.'
    ]
  },
  {
    season: 'Rabi (Winter)',
    window: 'November – March',
    rainfallNeed: '250 – 450 mm (Residual soil moisture + scheduled irrigations)',
    crops: [
      { name: 'Wheat', cropId: 'crop-1', note: 'Critical Crown Root Initiation (CRI) irrigation at 20–25 DAS.' },
      { name: 'Chickpea (Gram)', cropId: 'crop-chickpea', note: 'Nipping apical buds at 30–35 DAS encourages branching and pod set.' },
      { name: 'Mustard', cropId: 'crop-mustard', note: 'Watch closely for aphid colonization during cloudy February mornings.' },
      { name: 'Cumin & Fennel', cropId: 'crop-cumin', note: 'Requires dry, cool winter weather without late frost during flowering.' }
    ],
    fieldChecklist: [
      'Irrigate at CRI, tillering, and milking stages in cereals without waterlogging.',
      'Scout lower leaves weekly for yellow rust pustules after winter dew events.',
      'Conserve residual monsoon moisture via light pre-sowing harrowing.'
    ]
  },
  {
    season: 'Zaid (Summer)',
    window: 'March – June',
    rainfallNeed: '350 – 550 mm (Frequent light irrigation / drip)',
    crops: [
      { name: 'Groundnut (Summer)', cropId: 'crop-groundnut', note: 'Gypsum application at flowering aids pegging and pod filling.' },
      { name: 'Fodder Maize & Sorghum', cropId: 'crop-maize', note: 'Harvest at milk-to-dough stage for peak silage quality.' },
      { name: 'Okra & Cucurbits', cropId: 'crop-okra', note: 'Use drip + mulching to cut daytime evapotranspiration loss.' },
      { name: 'Tulsi & Aloe Vera', cropId: 'crop-tulsi', note: 'Thrives under warm sunshine with periodic light drip cycles.' }
    ],
    fieldChecklist: [
      'Irrigate early morning or late evening to avoid midday evaporative stress.',
      'Apply organic straw mulch between rows to keep root-zone soil temperature cool.',
      'Monitor whitefly & mite populations closely during dry 38°C+ afternoons.'
    ]
  }
];

export const LATEST_AGRO_ARTICLES: AgroArticle[] = [
  {
    id: 'art-soybean-nodulation',
    title: 'Maximizing Soybean Protein & Yield Through Rhizobium Seed Inoculation',
    category: 'Oilseeds & Legume Agronomy',
    readTime: '4 min read',
    audience: 'All',
    summary: 'How treating Glycine max seeds with Bradyrhizobium japonicum and phosphorus solubilizers boosts atmospheric nitrogen fixation and oil-protein balance.',
    body: 'Soybean (Glycine max) synthesizes 40–42% seed protein—one of the highest concentrations among cultivated field crops—by partnering with Bradyrhizobium japonicum bacteria inside root nodules. Always coat seed gently in the shade just before sowing, avoid mixing fresh inoculant directly with concentrated chemical fungicides on the same hour, and ensure basal phosphorus and sulphur (20 kg S/ha) are placed in the root zone for active pink nodule formation.',
    relatedCropId: 'crop-soybean'
  },
  {
    id: 'art-awd-paddy',
    title: 'Alternate Wetting and Drying (AWD): Saving 25% Irrigation Water in Rice',
    category: 'Water & Irrigation Science',
    readTime: '5 min read',
    audience: 'Farmers',
    summary: 'Using a simple perforated field water tube allows paddy growers to cut methane emissions and pumping energy while maintaining full panicle grain weight.',
    body: 'Continuous flooding wastes water through seepage and percolation. With AWD, insert a 30 cm perforated PVC tube 15 cm deep into the puddled paddy soil. Allow standing water to subside naturally until the water table drops to 15 cm below the soil surface, then re-flood to a shallow 5 cm depth—except during active flowering week when shallow standing water protects spikelet fertility.',
    relatedCropId: 'crop-2'
  },
  {
    id: 'art-botanical-taxonomy',
    title: 'Exam Field Guide: Identifying Cereal Caryopsis vs. Legume & Oilseed Morphology',
    category: 'Student Study Brief',
    readTime: '6 min read',
    audience: 'Students',
    summary: 'Key botanical family markers—Poaceae vs. Fabaceae vs. Lamiaceae—and seed coat traits tested in agricultural university practicals.',
    body: 'In practical crop botany examinations, distinguish Poaceae cereals (Wheat, Rice, Sorghum) by hollow internodes, ligulate leaf sheaths, and single-seeded caryopsis grains. Contrast these with Fabaceae pulses and Soybean bearing papilionaceous flowers, trifoliate leaves, stipules, and dicotyledonous seeds with a distinct hilum scar; and Lamiaceae medicinal herbs like Tulsi recognized by square stems and opposite aromatic leaves.',
    relatedCropId: 'crop-1'
  },
  {
    id: 'art-medicinal-intercrop',
    title: 'Integrating High-Value Medicinal Plants & Spices for Resilient Farm Income',
    category: 'Crop Diversification',
    readTime: '5 min read',
    audience: 'Farmers',
    summary: 'Practical spacing and shade-tolerance insights for Ashwagandha, Tulsi, Turmeric, and Lemongrass alongside orchard and staple cropping systems.',
    body: 'Growing resilient medicinal plants such as Ashwagandha on light rainfed soils or intercropping shade-tolerant Turmeric and Ginger beneath young fruit orchards helps diversify farm cash flow. Maintain strict raised-bed drainage for rhizome crops and harvest leafy herbs like Tulsi and Brahmi just as early flower spikes emerge to capture peak essential oil concentration.'
  }
];
