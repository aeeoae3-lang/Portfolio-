export {
  AGRICULTURAL_GLOSSARY,
  SEASONAL_CALENDARS,
  type AgroArticle,
  type GlossaryTerm,
  type SeasonalCalendarEntry
} from './agroMeta';
import type { AgroArticle } from './agroMeta';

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
