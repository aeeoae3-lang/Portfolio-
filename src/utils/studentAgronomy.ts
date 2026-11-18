import type { Crop } from '../types/index.ts';
import { resolveCropCategory } from './cropCategories.ts';
import { resolveCanonicalBotanicalFamily } from './cropFilters.ts';

export interface StudentAgronomyRow {
  srNo: number;
  id: string;
  crop: Crop;
  cropName: string;
  botanicalName: string;
  botanicalFamily: string;
  cropCategory: string;
  cropSeason: string;
  seedRate: string;
  spacing: string;
  sowingTime: string;
  fertilizerRecommendation: string;
  irrigation: string;
  harvesting: string;
}

export interface BotanicalFamilyOption {
  family: string;
  count: number;
}

interface AgronomySpec {
  seedRate: string;
  spacing: string;
  sowingTime: string;
  fertilizerRecommendation: string;
  irrigation: string;
  harvesting: string;
}

const CROP_AGRONOMY_SPECS: Record<string, AgronomySpec> = {
  'crop-1': {
    seedRate: '100–125 kg/ha (timely); 125–150 kg/ha (late)',
    spacing: '20–22.5 × 5 cm (row × plant)',
    sowingTime: 'November (Rabi)',
    fertilizerRecommendation: '120:60:40 kg NPK/ha + 25 kg ZnSO4/ha',
    irrigation: '4–6 irrigations (CRI at 21 DAS, tillering, flowering, milking)',
    harvesting: 'Combine/sickle harvest at hard dough stage (~14% grain moisture)'
  },
  'crop-2': {
    seedRate: '20–25 kg/ha (transplanted); 60–80 kg/ha (DSR)',
    spacing: '20 × 15 cm (transplanted)',
    sowingTime: 'June – July (Kharif); Nov – Dec (Rabi)',
    fertilizerRecommendation: '100–120:60:40 kg NPK/ha (N in 3 splits)',
    irrigation: 'Maintain 2–5 cm standing water till grain filling; drain 10 days pre-harvest',
    harvesting: 'Harvest when 80% panicles turn straw-yellow (~20% grain moisture)'
  },
  'crop-3': {
    seedRate: '18–20 kg/ha (hybrids/composites)',
    spacing: '60 × 20 cm (row × plant)',
    sowingTime: 'June – July (Kharif); Oct – Nov (Rabi)',
    fertilizerRecommendation: '120:60:40 kg NPK/ha + 10–12 t FYM/ha',
    irrigation: '5–6 irrigations; critical at knee-high, tasseling & silking',
    harvesting: 'Pick cobs when husk dries pale brown and black layer forms on kernels'
  },
  'crop-barley': {
    seedRate: '75–100 kg/ha (irrigated); 100 kg/ha (rainfed)',
    spacing: '22.5 × 5 cm (row × plant)',
    sowingTime: 'Mid-October – Mid-November',
    fertilizerRecommendation: '60:30:20 kg NPK/ha (40:20:0 rainfed)',
    irrigation: '2–3 irrigations at active tillering (30–35 DAS) & flag leaf/milk stage',
    harvesting: 'Cut when straw turns golden and grain moisture drops below 15%'
  },
  'crop-4': {
    seedRate: '60–80 kg/ha (Desi); 80–100 kg/ha (Kabuli)',
    spacing: '30 × 10 cm (row × plant)',
    sowingTime: 'Mid-October – Mid-November',
    fertilizerRecommendation: '20:40:20 kg NPK/ha + Rhizobium culture',
    irrigation: '1–2 light irrigations at pre-flowering (45 DAS) & pod development',
    harvesting: 'Harvest when leaves turn reddish-brown and pods rattle'
  },
  'crop-lentil': {
    seedRate: '30–40 kg/ha (small seeded); 45–50 kg/ha (bold)',
    spacing: '22.5–25 × 5 cm (row × plant)',
    sowingTime: 'Mid-October – Mid-November',
    fertilizerRecommendation: '20:40:20 kg NPK/ha + 20 kg S/ha',
    irrigation: '1–2 light irrigations at 45 DAS (branching) & pod filling',
    harvesting: 'Harvest when 70–80% pods turn golden-brown before shattering'
  },
  'crop-pigeonpea': {
    seedRate: '12–15 kg/ha (sole crop)',
    spacing: '60–75 × 20–25 cm',
    sowingTime: 'June – July (onset of monsoon)',
    fertilizerRecommendation: '20–25:50:20 kg NPK/ha + Rhizobium + PSB',
    irrigation: 'Primarily rainfed; 1–2 protective irrigations at branching & pod fill',
    harvesting: 'Cut plants when 75–80% pods turn brown and dry'
  },
  'crop-mustard': {
    seedRate: '4–5 kg/ha',
    spacing: '30–45 × 10–15 cm',
    sowingTime: 'Late September – October',
    fertilizerRecommendation: '80:40:40 kg NPK/ha + 40 kg S/ha',
    irrigation: '2–3 irrigations at pre-flowering (30 DAS) & siliqua formation (60 DAS)',
    harvesting: 'Cut when 75–80% siliquae turn yellow-brown; cure and thresh'
  },
  'crop-soybean': {
    seedRate: '65–75 kg/ha',
    spacing: '45 × 5–7 cm',
    sowingTime: 'Mid-June – Mid-July',
    fertilizerRecommendation: '20:60:40 kg NPK/ha + 20 kg S/ha + Bradyrhizobium',
    irrigation: 'Rainfed; critical irrigation during flowering & pod filling if dry spell',
    harvesting: 'Harvest when leaves drop and 95% pods turn brown-yellow (~14% moisture)'
  },
  'crop-groundnut': {
    seedRate: '100–120 kg kernels/ha (bunch); 80–100 kg/ha (spreading)',
    spacing: '30 × 10 cm (bunch); 45 × 15 cm (spreading)',
    sowingTime: 'June – July (Kharif); Jan – Feb (Summer)',
    fertilizerRecommendation: '20:40:40 kg NPK/ha + 400–500 kg Gypsum/ha at pegging',
    irrigation: 'Critical at flowering, peg penetration & pod development',
    harvesting: 'Uproot when lower leaves yellow and inner shell turns dark veined'
  },
  'crop-castor': {
    seedRate: '5–6 kg/ha (hybrids); 10–12 kg/ha (varieties)',
    spacing: '90 × 60 cm (irrigated); 90 × 45 cm (rainfed)',
    sowingTime: 'June – July (Kharif)',
    fertilizerRecommendation: '60:40:20 kg NPK/ha (rainfed); 80:40:20 (irrigated)',
    irrigation: '3–5 irrigations during primary & secondary spike formation',
    harvesting: 'Pick racemes sequentially when capsules turn yellowish-brown and dry'
  },
  'crop-linseed': {
    seedRate: '25–30 kg/ha (line sowing); 35–40 kg/ha (utera)',
    spacing: '25–30 × 5 cm',
    sowingTime: 'October – Mid-November',
    fertilizerRecommendation: '60:30:20 kg NPK/ha (irrigated); 30:15:0 (rainfed)',
    irrigation: '2 light irrigations at 35 DAS (tillering) & 65 DAS (capsule fill)',
    harvesting: 'Harvest when capsules turn brown and seeds rattle cleanly'
  },
  'crop-cotton': {
    seedRate: '1.5–2.5 kg/ha (Bt hybrids); 12–15 kg/ha (varieties)',
    spacing: '90–120 × 45–60 cm (hybrids); 60 × 30 cm (varieties)',
    sowingTime: 'May – June (irrigated/monsoon onset)',
    fertilizerRecommendation: '120:60:60 kg NPK/ha (hybrids); split N at squaring & flowering',
    irrigation: '6–8 irrigations; critical at square formation, flowering & boll setting',
    harvesting: 'Pick fully burst dry bolls in 3–4 pickings free of trash and dew'
  },
  'crop-jute': {
    seedRate: '6–8 kg/ha (Capsularis); 4–5 kg/ha (Olitorius)',
    spacing: '25–30 × 5–7 cm',
    sowingTime: 'March – May (pre-monsoon)',
    fertilizerRecommendation: '60:30:30 kg NPK/ha + 5 t FYM/ha',
    irrigation: '1–2 pre-monsoon irrigations at germination & 35 DAS before rains',
    harvesting: 'Cut stems at small pod stage (110–130 DAS) and ret in slow water 12–18 days'
  },
  'crop-hemp': {
    seedRate: '30–40 kg/ha (fibre crop); 15–20 kg/ha (seed crop)',
    spacing: '20–30 × 5 cm (fibre); 45 × 15 cm (seed)',
    sowingTime: 'March – July',
    fertilizerRecommendation: '80:40:40 kg NPK/ha',
    irrigation: '3–4 light irrigations; avoid waterlogging at seedling stage',
    harvesting: 'Cut fibre stalks at early male flowering; seed crop when 70% seeds mature'
  },
  'crop-opiumpoppy': {
    seedRate: '4–5 kg/ha (treated seed)',
    spacing: '30 × 10 cm',
    sowingTime: 'November (1st–3rd week)',
    fertilizerRecommendation: '100:50:40 kg NPK/ha + 15 t FYM/ha',
    irrigation: '6–8 light irrigations at 12–15 day intervals avoiding excess before lancing',
    harvesting: 'Lance mature capsules for latex; harvest dry capsules 20–25 days later for seed'
  },
  'crop-isabgol': {
    seedRate: '4–5 kg/ha',
    spacing: '30 cm row spacing (or broadcast in beds)',
    sowingTime: 'Mid-November – Mid-December',
    fertilizerRecommendation: '30:20:0 kg NPK/ha (half N basal, half at 30 DAS)',
    irrigation: '3–4 light irrigations (at sowing, 30 DAS, 60 DAS); stop at dough stage',
    harvesting: 'Cut plants when spikes turn reddish-brown and lower leaves yellow'
  },
  'crop-berseem': {
    seedRate: '25–30 kg/ha (diploids); 30–35 kg/ha (tetraploids)',
    spacing: 'Broadcast / 20 cm shallow rows',
    sowingTime: 'Late September – October',
    fertilizerRecommendation: '20:60:30 kg NPK/ha + Rhizobium trifolii',
    irrigation: 'Immediate puddling/light irrigation; repeat every 12–15 days after each cut',
    harvesting: 'First cut at 50–55 DAS, subsequent 4–5 cuts every 25–30 days'
  },
  'crop-alfalfa': {
    seedRate: '20–25 kg/ha',
    spacing: '25–30 cm row spacing',
    sowingTime: 'Mid-October – November',
    fertilizerRecommendation: '25:80:40 kg NPK/ha + Rhizobium meliloti',
    irrigation: 'Every 15–20 days in winter and 10–12 days in summer',
    harvesting: 'First cut at 55–65 DAS (10% bloom), then every 28–35 days'
  },
  'crop-sugarcane': {
    seedRate: '35,000–40,000 three-budded setts/ha (~7–8 t/ha)',
    spacing: '75–90 cm row spacing (120 cm paired row)',
    sowingTime: 'Feb – March (Spring); Oct – Nov (Autumn)',
    fertilizerRecommendation: '250:80:80 kg NPK/ha + 20 t FYM/ha',
    irrigation: '15–20 irrigations (critical during formative & grand growth phases)',
    harvesting: 'Cut stalks at ground level when Brix reaches 18–20° and juice purity >85%'
  },
  'crop-sugarbeet': {
    seedRate: '4–5 kg/ha (multigerm); 2–2.5 kg/ha (monogerm)',
    spacing: '50 × 20 cm on ridges',
    sowingTime: 'October – Mid-November',
    fertilizerRecommendation: '120:60:60 kg NPK/ha + 15 kg Borax/ha',
    irrigation: '8–10 light ridge irrigations; stop 2–3 weeks prior to harvest',
    harvesting: 'Lift roots when lower leaves senesce and root sucrose reaches 16–18%'
  },
  'crop-spinach': {
    seedRate: '25–30 kg/ha (winter); 35–40 kg/ha (summer)',
    spacing: '20 × 5–10 cm',
    sowingTime: 'September – November (main); Feb – March',
    fertilizerRecommendation: '60:40:40 kg NPK/ha + 20 t FYM/ha',
    irrigation: 'Light irrigations every 7–10 days for succulent leaf growth',
    harvesting: 'First leaf cut at 30–35 DAS; repeat 4–5 cuttings every 15–20 days'
  },
  'crop-potato': {
    seedRate: '2.5–3.0 t/ha seed tubers (25–50 g each)',
    spacing: '60 × 20 cm on ridges',
    sowingTime: 'October – Mid-November (North plains); Jan – Feb (hills)',
    fertilizerRecommendation: '150:80:100 kg NPK/ha + 20 t FYM/ha',
    irrigation: 'Light frequent irrigations every 7–10 days; stop 10 days pre-dehaulming',
    harvesting: 'Dehaulm 10–15 days early; dig tubers once skin sets firmly'
  },
  'crop-sweet-potato': {
    seedRate: '60,000–75,000 terminal vine cuttings/ha (25–30 cm long)',
    spacing: '60 × 20–30 cm on ridges',
    sowingTime: 'June – July (Kharif); Oct – Nov (Rabi)',
    fertilizerRecommendation: '50:50:75 kg NPK/ha + 10 t FYM/ha',
    irrigation: '4–6 irrigations during root initiation & bulking; withhold 2 weeks pre-harvest',
    harvesting: 'Dig storage roots at 105–125 DAP when leaves yellow and cut latex dries clear'
  },
  'crop-5': {
    seedRate: '300–400 g/ha (OP varieties); 125–150 g/ha (hybrids)',
    spacing: '60 × 45 cm (determinate); 75 × 60 cm (indeterminate)',
    sowingTime: 'Jun–Jul (Kharif); Oct–Nov (Rabi); Jan–Feb (Summer)',
    fertilizerRecommendation: '120:80:80 kg NPK/ha + 20 t FYM/ha',
    irrigation: 'Drip/furrow every 6–8 days; maintain uniform moisture to prevent blossom end rot',
    harvesting: 'Pick fruits at breaker/pink stage for distant transport or red-ripe for local markets'
  },
  'crop-brinjal': {
    seedRate: '350–400 g/ha (OP); 200–250 g/ha (hybrids)',
    spacing: '60 × 45–60 cm (up to 75 × 60 cm for spreading hybrids)',
    sowingTime: 'Jun–Jul (Kharif); Oct–Nov (Rabi); Feb (Summer)',
    fertilizerRecommendation: '100–120:60:60 kg NPK/ha + 20 t FYM/ha',
    irrigation: 'Irrigate every 6–7 days in summer and 10–12 days in winter',
    harvesting: 'Harvest glossy tender fruits before seeds harden; repeat weekly pickings'
  },
  'crop-cucumber': {
    seedRate: '2.5–3.5 kg/ha',
    spacing: '150–200 × 60 cm (pit/bed); 120 × 45 cm (trellis)',
    sowingTime: 'Feb – March (Zaid); June – July (Kharif)',
    fertilizerRecommendation: '80:50:50 kg NPK/ha + 15–20 t FYM/ha',
    irrigation: 'Light frequent irrigations every 4–5 days during flowering & fruiting',
    harvesting: 'Pick tender crisp green fruits 50–65 DAS every 2–3 days before yellowing'
  },
  'crop-onion': {
    seedRate: '8–10 kg/ha (nursery transplanting)',
    spacing: '15 × 10 cm on flat/raised beds',
    sowingTime: 'Nov – Dec transplant (Rabi); Jul – Aug (Kharif)',
    fertilizerRecommendation: '100:50:50 kg NPK/ha + 30 kg S/ha + 20 t FYM/ha',
    irrigation: '8–12 light irrigations; stop 15 days before harvest after neck fall',
    harvesting: 'Lift bulbs when 50–70% tops fall over; field-cure 4–5 days and shade-cure'
  },
  'crop-cauliflower': {
    seedRate: '400–500 g/ha (early); 300–350 g/ha (late)',
    spacing: '45–60 × 45 cm',
    sowingTime: 'Jun–Jul (Early); Aug–Sep (Mid); Oct–Nov (Late)',
    fertilizerRecommendation: '120:60:60 kg NPK/ha + 10 kg Borax/ha + 20 t FYM/ha',
    irrigation: 'Weekly light irrigations; critical during curd initiation & enlargement',
    harvesting: 'Cut compact snowy-white curds cleanly with 2–3 jacket leaves attached'
  },
  'crop-mango': {
    seedRate: '100 grafted saplings/ha (standard); 400/ha (high density)',
    spacing: '10 × 10 m (traditional); 5 × 5 m (Amrapali / HDP)',
    sowingTime: 'July – August (monsoon planting)',
    fertilizerRecommendation: '100 kg FYM + 1000:500:1000 g NPK/tree/year (full bearing)',
    irrigation: 'Irrigate every 10–15 days from fruit set to maturity; withhold pre-bloom',
    harvesting: 'Hand-pick mature fruits with 1 cm stalk at tapka stage (specific gravity 1.01–1.02)'
  },
  'crop-apple': {
    seedRate: '250–300 grafted saplings/ha (standard); 1,100–1,600/ha (clonal HDP)',
    spacing: '6 × 6 m (seedling); 3 × 2 m (M.9/MM.106 HDP)',
    sowingTime: 'December – February (dormant winter planting)',
    fertilizerRecommendation: '50–75 kg FYM + 700:350:700 g NPK/bearing tree/year',
    irrigation: 'Drip/basin irrigation at pink bud, petal fall & fruit enlargement in dry spells',
    harvesting: 'Hand-twist mature fruits when ground colour shifts green to cream-yellow'
  },
  'crop-banana': {
    seedRate: '3,000–3,300 tissue-culture plantlets/ha',
    spacing: '1.8 × 1.8 m or 1.5 × 1.5 m',
    sowingTime: 'June – August (Kharif) or February – March',
    fertilizerRecommendation: '200:60:300 g NPK/plant/cycle (drip fertigation in splits)',
    irrigation: 'Daily/alternate-day drip irrigation (~1800–2200 mm total)',
    harvesting: 'Cut bunches when angular ridges round off (~75–80% maturity, 11–13 months)'
  },
  'crop-watermelon': {
    seedRate: '3.0–3.5 kg/ha',
    spacing: '200–250 × 60–90 cm (basin/channel)',
    sowingTime: 'January – March (Zaid); Nov – Dec in mild South',
    fertilizerRecommendation: '80:50:50 kg NPK/ha + 15 t FYM/ha',
    irrigation: 'Every 5–7 days till fruiting; reduce during ripening to boost sweetness (TSS)',
    harvesting: 'Harvest when tendril near stalk dries, ground spot turns creamy yellow & dull thud sounds'
  },
  'crop-marigold': {
    seedRate: '1.0–1.5 kg/ha (nursery transplanting)',
    spacing: '45 × 30 cm or 40 × 40 cm',
    sowingTime: 'Jun–Jul (Rainy); Sep–Oct (Winter); Jan–Feb (Summer)',
    fertilizerRecommendation: '100:60:60 kg NPK/ha + 15–20 t FYM/ha',
    irrigation: 'Irrigate every 6–8 days in summer and 10–12 days in winter',
    harvesting: 'Pluck fully opened firm blossoms in cool morning/evening every 3–4 days'
  },
  'crop-rose': {
    seedRate: '4,000–5,000 rooted cuttings / budded plants/ha',
    spacing: '1.5 × 1.5 m or 1.2 × 1.2 m',
    sowingTime: 'July – August or October – November',
    fertilizerRecommendation: '15 t FYM/ha + 120:80:80 kg NPK/ha after October pruning',
    irrigation: 'Every 7–10 days during active flush & bud development',
    harvesting: 'Hand-pick freshly opened aromatic blooms before sunrise (Feb – April peak)'
  },
  'crop-tulsi': {
    seedRate: '300–400 g/ha (nursery) or ~55,000 rooted cuttings/ha',
    spacing: '45 × 30 cm or 40 × 40 cm',
    sowingTime: 'June – July (Kharif) or February – March',
    fertilizerRecommendation: '10–15 t FYM/ha + 60:40:40 kg NPK/ha',
    irrigation: 'Light irrigation every 7–10 days in dry months; avoid standing water',
    harvesting: 'Cut aerial herb 15 cm above ground at full bloom (~90–100 DAP); shade-dry'
  },
  'crop-aloevera': {
    seedRate: '10,000–12,000 root suckers/ha (3–4 month old)',
    spacing: '60 × 60 cm or 90 × 60 cm',
    sowingTime: 'July – August (Monsoon) or Feb – March',
    fertilizerRecommendation: '10 t FYM/ha + 50:25:25 kg NPK/ha/year',
    irrigation: '3–4 light irrigations in dry summer; rainfed during monsoon',
    harvesting: 'Cut outer mature thick leaves cleanly from base starting 8–10 months after planting'
  },
  'crop-ashwagandha': {
    seedRate: '10–12 kg/ha (broadcast); 5–6 kg/ha (line sowing)',
    spacing: '30 × 10 cm (thinning at 30 DAS)',
    sowingTime: 'August – Mid-September (late Kharif)',
    fertilizerRecommendation: '10 t FYM/ha + 20:40:20 kg NPK/ha (low-input crop)',
    irrigation: 'Primarily rainfed; 1 protective irrigation if prolonged winter drought',
    harvesting: 'Uproot whole plants at 150–180 DAS when berries turn red and leaves dry'
  },
  'crop-neem': {
    seedRate: '250–400 nursery saplings/ha',
    spacing: '5 × 5 m to 8 × 8 m',
    sowingTime: 'July – August (onset of monsoon)',
    fertilizerRecommendation: '20 kg compost + 100:50:50 g NPK/pit at planting',
    irrigation: 'Water young saplings every 15 days in Year 1–2; rainfed thereafter',
    harvesting: 'Collect yellowish-green ripe drupes June – August; depulp & shade-dry kernels'
  },
  'crop-turmeric': {
    seedRate: '2,000–2,500 kg mother/finger seed rhizomes/ha',
    spacing: '30 × 20 cm or 45 × 15 cm on raised beds',
    sowingTime: 'April – June (pre-monsoon / early Kharif)',
    fertilizerRecommendation: '25 t FYM/ha + 120:60:120 kg NPK/ha + green leaf mulch',
    irrigation: '15–20 irrigations during dry spells; ensure drainage in monsoon',
    harvesting: 'Dig rhizomes at 8–9 months when leaves dry yellow; boil, sun-dry 10–15 days & polish'
  },
  'crop-ginger': {
    seedRate: '1,500–2,000 kg healthy seed rhizomes/ha (25–30 g bits)',
    spacing: '25 × 20 cm or 30 × 20 cm on raised beds',
    sowingTime: 'April – May (pre-monsoon)',
    fertilizerRecommendation: '25–30 t FYM/ha + 75:50:50 kg NPK/ha + 2 mulching cycles',
    irrigation: 'Every 7–10 days during dry periods; zero water stagnation',
    harvesting: 'Harvest green ginger at 6 months; dry/cured ginger at 8 months when tops dry'
  },
  'crop-giloy': {
    seedRate: '2,500–3,000 mature stem cuttings/ha (2–3 nodes)',
    spacing: '2 × 2 m (trained on Neem/Moringa or stakes)',
    sowingTime: 'June – August (monsoon)',
    fertilizerRecommendation: '10 kg FYM/pit + organic neem cake at planting',
    irrigation: 'Weekly watering during first dry summer; rainfed once established',
    harvesting: 'Cut pencil-to-finger thick mature stems 10–12 months after planting; chop & shade-dry'
  },
  'crop-amla': {
    seedRate: '150–200 budded/grafted plants/ha',
    spacing: '8 × 8 m (standard); 6 × 6 m (medium)',
    sowingTime: 'July – August (monsoon)',
    fertilizerRecommendation: '50 kg FYM + 1000:500:1000 g NPK/mature tree/year',
    irrigation: 'Basin irrigation during hot summer & fruit development (May–Sept); skip during dormancy',
    harvesting: 'Hand-pick glossy translucent pale-green fruits October – February'
  },
  'crop-shatavari': {
    seedRate: '10,000–12,000 nursery seedlings or crown splits/ha',
    spacing: '100 × 60 cm or 60 × 60 cm',
    sowingTime: 'June – July (monsoon planting)',
    fertilizerRecommendation: '15 t FYM/ha + 60:40:40 kg NPK/ha basal',
    irrigation: 'Light monthly irrigation in winter & fortnightly in summer',
    harvesting: 'Dig fascicled tuberous roots after 18–20 months; peel fresh roots & dry cleanly'
  },
  'crop-brahmi': {
    seedRate: '60,000–75,000 rooted stem cuttings/ha (8–10 cm)',
    spacing: '20 × 20 cm or 15 × 15 cm in wet beds',
    sowingTime: 'March – July (irrigated beds)',
    fertilizerRecommendation: '10 t FYM/ha + 80:40:40 kg NPK/ha (split after harvests)',
    irrigation: 'Maintain moist/shallow flooded wetland soil every 3–5 days',
    harvesting: 'First foliage harvest 90 DAP (5 cm above ground), repeat every 60 days'
  }
};

const NAME_ALIAS_MAP: Record<string, string> = {
  wheat: 'crop-1',
  rice: 'crop-2',
  maize: 'crop-3',
  barley: 'crop-barley',
  chickpea: 'crop-4',
  'red lentil': 'crop-lentil',
  'pigeon pea': 'crop-pigeonpea',
  'indian mustard': 'crop-mustard',
  soybean: 'crop-soybean',
  groundnut: 'crop-groundnut',
  castor: 'crop-castor',
  linseed: 'crop-linseed',
  cotton: 'crop-cotton',
  'white jute': 'crop-jute',
  'industrial hemp': 'crop-hemp',
  'opium poppy': 'crop-opiumpoppy',
  isabgol: 'crop-isabgol',
  berseem: 'crop-berseem',
  alfalfa: 'crop-alfalfa',
  sugarcane: 'crop-sugarcane',
  'sugar beet': 'crop-sugarbeet',
  spinach: 'crop-spinach',
  potato: 'crop-potato',
  'sweet potato': 'crop-sweet-potato',
  tomato: 'crop-5',
  'brinjal / eggplant': 'crop-brinjal',
  cucumber: 'crop-cucumber',
  onion: 'crop-onion',
  cauliflower: 'crop-cauliflower',
  mango: 'crop-mango',
  apple: 'crop-apple',
  banana: 'crop-banana',
  watermelon: 'crop-watermelon',
  'african marigold': 'crop-marigold',
  'damask rose': 'crop-rose',
  tulsi: 'crop-tulsi',
  'aloe vera': 'crop-aloevera',
  ashwagandha: 'crop-ashwagandha',
  neem: 'crop-neem',
  turmeric: 'crop-turmeric',
  ginger: 'crop-ginger',
  giloy: 'crop-giloy',
  amla: 'crop-amla',
  shatavari: 'crop-shatavari',
  brahmi: 'crop-brahmi'
};

const CATEGORY_FALLBACKS: Record<string, AgronomySpec> = {
  Cereals: {
    seedRate: '80–100 kg/ha',
    spacing: '22.5 × 5–10 cm',
    sowingTime: 'Seasonal sowing (Kharif / Rabi)',
    fertilizerRecommendation: '100:50:40 kg NPK/ha',
    irrigation: '3–5 critical stage irrigations',
    harvesting: 'Harvest at physiological grain maturity'
  },
  Pulses: {
    seedRate: '20–60 kg/ha',
    spacing: '30 × 10 cm',
    sowingTime: 'June–July (Kharif) / Oct–Nov (Rabi)',
    fertilizerRecommendation: '20:40:20 kg NPK/ha + Rhizobium',
    irrigation: '1–2 protective irrigations at branching & pod fill',
    harvesting: 'Harvest when 80% pods turn brown and dry'
  },
  Oilseeds: {
    seedRate: '5–15 kg/ha',
    spacing: '45 × 15 cm',
    sowingTime: 'Seasonal sowing (Kharif / Rabi)',
    fertilizerRecommendation: '40–60:40:20 kg NPK/ha + 20 kg S/ha',
    irrigation: '2–3 irrigations at flowering & seed fill',
    harvesting: 'Harvest when pods/capsules dry and seeds mature'
  },
  'Fibre Crops': {
    seedRate: '5–15 kg/ha',
    spacing: '45–60 × 15–30 cm',
    sowingTime: 'March – July',
    fertilizerRecommendation: '80:40:40 kg NPK/ha',
    irrigation: '3–6 irrigations during vegetative & boll/fibre growth',
    harvesting: 'Harvest at peak fibre/boll maturity'
  },
  'Spices and Condiments': {
    seedRate: '10–20 kg/ha (or planting material)',
    spacing: '30 × 15 cm',
    sowingTime: 'October – November / Pre-monsoon',
    fertilizerRecommendation: '10–15 t FYM/ha + 60:40:30 kg NPK/ha',
    irrigation: 'Light regular irrigations avoiding waterlogging',
    harvesting: 'Harvest at seed/rhizome/pod maturity and cure/shade-dry'
  },
  'Drug Crops': {
    seedRate: '4–6 kg/ha',
    spacing: '30 × 10 cm',
    sowingTime: 'October – December (Rabi)',
    fertilizerRecommendation: '50:30:20 kg NPK/ha + FYM',
    irrigation: '3–6 light irrigations avoiding excess at maturity',
    harvesting: 'Harvest mature capsules/spikes and shade-dry cleanly'
  },
  'Fodder Crops': {
    seedRate: '20–30 kg/ha',
    spacing: '25–30 cm row spacing',
    sowingTime: 'October – November',
    fertilizerRecommendation: '20:60:30 kg NPK/ha',
    irrigation: 'Irrigate every 12–15 days after each cut',
    harvesting: 'Multi-cut harvest every 25–35 days'
  },
  'Sugar Crops': {
    seedRate: 'Standard setts / 4–5 kg seed/ha',
    spacing: '60–90 × 20 cm',
    sowingTime: 'Spring / Autumn',
    fertilizerRecommendation: '150:60:60 kg NPK/ha + FYM',
    irrigation: 'Regular irrigation during vegetative sugar accumulation',
    harvesting: 'Harvest at peak sucrose Brix maturity'
  },
  Vegetables: {
    seedRate: '300–500 g/ha (transplanted) or 3–10 kg/ha',
    spacing: '45–60 × 30–45 cm',
    sowingTime: 'Seasonal planting window',
    fertilizerRecommendation: '100:60:60 kg NPK/ha + 20 t FYM/ha',
    irrigation: 'Regular light drip/furrow irrigation every 5–8 days',
    harvesting: 'Pick tender produce at marketable maturity'
  },
  Fruits: {
    seedRate: 'Standard grafted saplings / tissue plantlets',
    spacing: '5 × 5 m to 8 × 8 m',
    sowingTime: 'July – August (Monsoon)',
    fertilizerRecommendation: 'FYM + balanced orchard NPK dose per tree',
    irrigation: 'Drip/basin irrigation at flowering & fruit enlargement',
    harvesting: 'Hand-pick fruits at horticultural maturity'
  },
  Flowers: {
    seedRate: '1–2 kg/ha or rooted cuttings',
    spacing: '45 × 30 cm to 1.2 × 1.2 m',
    sowingTime: 'Monsoon / Winter / Spring',
    fertilizerRecommendation: '100:60:60 kg NPK/ha + 15 t FYM/ha',
    irrigation: 'Light irrigations every 7–10 days',
    harvesting: 'Pick fresh blooms early morning'
  },
  'Medicinal Plants': {
    seedRate: 'Nursery seedlings / cuttings / rhizomes',
    spacing: '45 × 30 cm',
    sowingTime: 'June – August (Monsoon)',
    fertilizerRecommendation: '10–15 t FYM/ha + low-input NPK',
    irrigation: 'Light periodic watering; avoid waterlogging',
    harvesting: 'Harvest active medicinal parts and shade-dry'
  }
};

function getNormalizedBaseName(name?: string): string {
  return (name || '')
    .toLowerCase()
    .replace(/\s*\(.*?\)\s*/g, '')
    .trim();
}

function getSpecForCrop(crop: Crop): AgronomySpec {
  if (CROP_AGRONOMY_SPECS[crop.id]) {
    return CROP_AGRONOMY_SPECS[crop.id];
  }
  const baseName = getNormalizedBaseName(crop.commonName);
  const aliasId = NAME_ALIAS_MAP[baseName];
  if (aliasId && CROP_AGRONOMY_SPECS[aliasId]) {
    return CROP_AGRONOMY_SPECS[aliasId];
  }
  const category = resolveCropCategory(crop);
  return CATEGORY_FALLBACKS[category] || CATEGORY_FALLBACKS.Cereals;
}

/**
 * Extracts plant/row spacing cleanly from explicit `spacing` or from `sowingMethod`/`seedRate`.
 */
export function extractSpacingFromCrop(crop: Crop): string {
  if (crop.spacing && crop.spacing.trim()) {
    return crop.spacing.trim();
  }

  const combined = `${crop.sowingMethod || ''} ${crop.seedRate || ''}`;

  // Pattern 1: "30 × 10 cm", "2.5 × 2.5 m", "45–60 × 20 cm", "30 x 10 cm", "30–45 × 10–15 cm"
  const matrixMatch = combined.match(
    /(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*[×x]\s*\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:cm|m|ft)(?:\s*(?:to|or)\s*\d+(?:\.\d+)?\s*[×x]\s*\d+(?:\.\d+)?\s*(?:cm|m|ft))?)/i
  );
  if (matrixMatch) {
    return matrixMatch[1].replace(/\s+/g, ' ').trim();
  }

  // Pattern 2: "rows 35–40 cm apart" + optional "thin ... to 20 cm"
  const rowApart = combined.match(/(?:rows?|lines?)\s+(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:cm|m))\s*apart/i);
  const thinMatch = combined.match(/thin(?:ned|ning)?(?:\s+seedlings|\s+plants)?\s+(?:to|at)\s+(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:cm|m))/i);
  if (rowApart && thinMatch) {
    return `${rowApart[1].replace(/\s+/g, ' ')} × ${thinMatch[1].replace(/\s+/g, ' ')}`;
  }
  if (rowApart) {
    return `${rowApart[1].replace(/\s+/g, ' ')} row spacing`;
  }

  // Pattern 3: "30 cm row spacing" or "at 30 cm spacing"
  const singleSpacing = combined.match(/(\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?\s*(?:cm|m))\s+(?:row\s+)?spacing/i);
  if (singleSpacing) {
    const base = `${singleSpacing[1].replace(/\s+/g, ' ')} row spacing`;
    return thinMatch ? `${singleSpacing[1].replace(/\s+/g, ' ')} × ${thinMatch[1].replace(/\s+/g, ' ')}` : base;
  }

  return getSpecForCrop(crop).spacing;
}

/**
 * Extracts sowing time cleanly from explicit `sowingTime` or `season`.
 */
export function extractSowingTimeFromCrop(crop: Crop): string {
  if (crop.sowingTime && crop.sowingTime.trim()) {
    return crop.sowingTime.trim();
  }

  const season = (crop.season || '').trim();
  if (season) {
    // Check if there is a known explicit crop spec with a crisp sowingTime and season lacks months
    const spec = CROP_AGRONOMY_SPECS[crop.id] || CROP_AGRONOMY_SPECS[NAME_ALIAS_MAP[getNormalizedBaseName(crop.commonName)] || ''];
    if (spec && !/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)/i.test(season)) {
      return spec.sowingTime;
    }

    // Extract parenthetical window if concise (e.g. "(October – March)") or return full season
    const paren = season.match(/\(([^)]+)\)/);
    if (paren && /\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec|monsoon|spring|winter|autumn|kharif|rabi|zaid)/i.test(paren[1])) {
      return paren[1].trim();
    }
    return season;
  }

  return getSpecForCrop(crop).sowingTime;
}

/**
 * Resolves a single Crop into a complete 13-column agronomic reference row bound to `crop.id`.
 */
export function resolveStudentCropRow(crop: Crop, srNo: number = 1): StudentAgronomyRow {
  const spec = getSpecForCrop(crop);
  const botanicalFamily = resolveCanonicalBotanicalFamily(crop);
  const cropCategory = resolveCropCategory(crop);

  const seedRate = (crop.seedRate || '').trim() || spec.seedRate;
  const spacing = extractSpacingFromCrop(crop);
  const sowingTime = extractSowingTimeFromCrop(crop);
  const fertilizerRecommendation = (crop.fertilizerRequirements || '').trim() || spec.fertilizerRecommendation;
  const irrigation = (crop.irrigation || '').trim() || (crop.waterRequirement || '').trim() || spec.irrigation;
  const harvesting = (crop.harvesting || '').trim() || spec.harvesting;

  return {
    srNo,
    id: crop.id,
    crop,
    cropName: (crop.commonName || '').trim() || 'Unnamed Crop',
    botanicalName: (crop.scientificName || '').trim() || '—',
    botanicalFamily,
    cropCategory,
    cropSeason: (crop.season || '').trim() || sowingTime,
    seedRate,
    spacing,
    sowingTime,
    fertilizerRecommendation,
    irrigation,
    harvesting
  };
}

function cropRichnessScore(crop: Crop): number {
  let score = 0;
  if (crop.seedRate) score += 2;
  if (crop.spacing) score += 2;
  if (crop.sowingTime) score += 2;
  if (crop.sowingMethod) score += 2;
  if (crop.fertilizerRequirements) score += 2;
  if (crop.irrigation) score += 1;
  if (crop.harvesting) score += 2;
  if (crop.seedImageUrl) score += 1;
  if (crop.floweringImageUrl) score += 1;
  if (crop.matureImageUrl) score += 1;
  if (crop.featured) score += 1;
  return score;
}

function deduplicateStudentCrops(crops: Crop[]): Crop[] {
  const byId = new Map<string, Crop>();
  for (const crop of crops) {
    if (crop && crop.id && !byId.has(crop.id)) {
      byId.set(crop.id, crop);
    }
  }

  const byScopedIdentity = new Map<string, Crop>();
  for (const crop of byId.values()) {
    const baseName = getNormalizedBaseName(crop.commonName);
    const category = resolveCropCategory(crop).toLowerCase();
    const scopedKey = baseName ? `${category}::${baseName}` : crop.id;

    const existing = byScopedIdentity.get(scopedKey);
    if (!existing) {
      byScopedIdentity.set(scopedKey, crop);
    } else {
      const existingScore = cropRichnessScore(existing);
      const nextScore = cropRichnessScore(crop);
      if (nextScore > existingScore) {
        byScopedIdentity.set(scopedKey, crop);
      }
    }
  }

  return Array.from(byScopedIdentity.values());
}

/**
 * Collects actual canonical Botanical Family options present in the database,
 * deduplicated and sorted alphabetically with accurate crop counts.
 */
export function getStudentBotanicalFamilies(crops: Crop[]): BotanicalFamilyOption[] {
  const uniqueCrops = deduplicateStudentCrops(crops);

  const counts = new Map<string, number>();
  for (const crop of uniqueCrops) {
    const family = resolveCanonicalBotanicalFamily(crop);
    if (family && family !== 'Other') {
      counts.set(family, (counts.get(family) || 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .sort((a, b) => a[0].localeCompare(b[0], 'en', { sensitivity: 'base' }))
    .map(([family, count]) => ({ family, count }));
}

/**
 * Filters crops strictly by Botanical Family (the ONLY filter in Student Corner)
 * and search query (Crop Name + Botanical Name), then sorts alphabetically by Crop Name.
 */
export function filterAndSortStudentCrops(
  crops: Crop[],
  selectedFamily: string = 'All Families',
  searchQuery: string = '',
  sortDirection: 'asc' | 'desc' = 'asc'
): StudentAgronomyRow[] {
  const uniqueCrops = deduplicateStudentCrops(crops);

  const normalizedFamily = selectedFamily.trim().toLowerCase();
  const q = searchQuery.trim().toLowerCase();

  const filtered = uniqueCrops.filter(crop => {
    if (normalizedFamily && normalizedFamily !== 'all families' && normalizedFamily !== 'all') {
      const canonicalFamily = resolveCanonicalBotanicalFamily(crop).toLowerCase();
      if (canonicalFamily !== normalizedFamily) {
        return false;
      }
    }

    if (q) {
      const common = (crop.commonName || '').toLowerCase();
      const scientific = (crop.scientificName || '').toLowerCase();
      if (!common.includes(q) && !scientific.includes(q)) {
        return false;
      }
    }

    return true;
  });

  filtered.sort((a, b) => {
    const cmp = (a.commonName || '').localeCompare(b.commonName || '', 'en', {
      sensitivity: 'base'
    });
    if (cmp !== 0) return sortDirection === 'asc' ? cmp : -cmp;
    return a.id.localeCompare(b.id);
  });

  return filtered.map((crop, idx) => resolveStudentCropRow(crop, idx + 1));
}
