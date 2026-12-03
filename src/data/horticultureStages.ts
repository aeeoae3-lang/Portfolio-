import type { HorticultureStageSet } from '../types/index.ts';

function stageSet(
  id: string,
  seedName: string,
  seedCaption: string,
  floweringCaption: string,
  matureCaption: string,
  imageOverrides?: Partial<Record<'seed' | 'flowering' | 'mature', string>>
): HorticultureStageSet {
  return {
    seed: {
      imageUrl: imageOverrides?.seed || `/assets/horticulture/${id}_seed.jpg`,
      seedName,
      caption: seedCaption
    },
    flowering: {
      imageUrl: imageOverrides?.flowering || `/assets/horticulture/${id}_flower.jpg`,
      caption: floweringCaption
    },
    mature: {
      imageUrl: imageOverrides?.mature || `/assets/horticulture/${id}_mature.jpg`,
      caption: matureCaption
    }
  };
}

/**
 * Chronological 3-stage agricultural photo sets (Seed -> Flowering -> Mature Crop)
 * for every Fruit and Vegetable in Agrovya's Crop Library.
 * Every image path maps to a unique, crop-specific photograph in /public/assets/horticulture/.
 */
export const HORTICULTURE_STAGE_DATA: Record<string, HorticultureStageSet> = {
  // =========================================================================
  // 20 FRUIT CROPS
  // =========================================================================
  mango: stageSet(
    'mango',
    'Mango Stone / Endocarp Seed (Mangifera indica)',
    'Fibrous mango stone (endocarp) housing the rootstock kernel used for nursery sowing and epicotyl grafting.',
    'Terminal mango panicles bearing hundreds of tiny yellowish-pink cross-pollinated flowers.',
    'Mature golden-blushed mangoes hanging naturally from orchard canopy branches ready for harvest.'
  ),
  banana: stageSet(
    'banana',
    'Banana Seed / Corm Sucker Stock (Musa × paradisiaca)',
    'Seeded wild progenitor Musa seeds and rhizomatous sword-sucker stock representing planting lineage.',
    'Pendulous purplish-crimson banana inflorescence (bell) revealing creamy tubular flowers under lifting bracts.',
    'Full mature banana bunch with rounded green-to-yellow hands growing along the herbaceous pseudostem.'
  ),
  orange: stageSet(
    'orange',
    'Mandarin Citrus Seeds (Citrus reticulata)',
    'Creamy polyembryonic mandarin seeds extracted cleanly for disease-free citrus rootstock nursery raising.',
    'Fragrant five-petaled pure white mandarin citrus blossoms clustered along young orchard twigs.',
    'Ripe tangerine-orange mandarins hanging heavily among glossy evergreen orchard foliage.'
  ),
  'sweet-lime': stageSet(
    'sweet-lime',
    'Mosambi / Sweet Orange Seeds (Citrus sinensis)',
    'Plump creamy-white sweet citrus seeds used to raise uniform nucellar citrus rootstock.',
    'Delicate star-shaped white sweet-orange blossoms with golden pollen-rich stamens.',
    'Mature sweet lime (Mosambi) fruits maturing smoothly on irrigated evergreen orchard branches.'
  ),
  grapes: stageSet(
    'grapes',
    'Grape Seeds / Pip & Cane Cutting Stock (Vitis vinifera)',
    'Pear-shaped woody grape pips from Vitis vinifera berries alongside dormant propagation stock.',
    'Dense compound panicles of tiny green grapevine florets shedding floral caps at anthesis.',
    'Full-berried translucent grape clusters hanging cleanly beneath trellised vineyard canopies.'
  ),
  pomegranate: stageSet(
    'pomegranate',
    'Pomegranate Seeds (Punica granatum)',
    'Cleaned dry woody pomegranate seeds separated from aril pulp for nursery rootstock and breeding.',
    'Bright vermilion-red crinkled pomegranate blossoms emerging from waxy bell-shaped calyces.',
    'Glossy crimson pomegranates crowned with persistent calyces ripening directly on orchard branches.'
  ),
  guava: stageSet(
    'guava',
    'Guava Seeds (Psidium guajava)',
    'Small hard reniform guava seeds sown in nursery trays for hardy rootstock raising.',
    'Showy pure-white guava blossoms bristling with long delicate stamen filaments.',
    'Plump mature green-to-lemon guavas hanging naturally on pruned orchard shoots.'
  ),
  papaya: stageSet(
    'papaya',
    'Papaya Seeds (Carica papaya)',
    'Wrinkled dark-brown to black papaya seeds cleaned of sarcotesta for polybag nursery sowing.',
    'Creamy tubular-stellate papaya blossoms opening along the leaf axils of the herbaceous trunk.',
    'Heavy clusters of color-breaking mature papayas packed tightly beneath the palmate leaf crown.'
  ),
  apple: stageSet(
    'apple',
    'Apple Pips / Seeds (Malus domestica)',
    'Glossy teardrop chestnut-brown apple pips stratified cold prior to rootstock sowing.',
    'Pink-tinged white five-petaled apple blossoms clustering across dormant-broken fruiting spurs.',
    'Crisp blushed red apples hanging from heavily laden temperate orchard branches.'
  ),
  sapota: stageSet(
    'sapota',
    'Sapota / Chikoo Seeds (Manilkara zapota)',
    'Glossy jet-black flattened sapota seeds marked with a crisp white hilum margin.',
    'Small bell-shaped creamy-brown sapota flowers borne singly on slender pedicels in leaf axils.',
    'Russet-brown oval chikoo fruits maturing directly among dense leathery evergreen leaves.'
  ),
  pineapple: stageSet(
    'pineapple',
    'Pineapple Seeds & Planting Crown Slips (Ananas comosus)',
    'True brown Ananas seeds and cured planting crown/slip material used to establish fields.',
    'Vibrant violet-blue tubular pineapple florets emerging spirally across the young crimson inflorescence.',
    'Golden-eyed mature pineapple multiple fruit standing upright inside its spiky rosette.'
  ),
  watermelon: stageSet(
    'watermelon',
    'Watermelon Seeds (Citrullus lanatus)',
    'Flat oval black watermelon seeds dried cleanly for direct raised-bed dibbling or protray raising.',
    'Sunny yellow five-lobed monoecious watermelon flowers opening along trailing vine runners.',
    'Large striped dark-green watermelon resting naturally on field vines ready for harvest.'
  ),
  muskmelon: stageSet(
    'muskmelon',
    'Muskmelon / Cantaloupe Seeds (Cucumis melo)',
    'Smooth cream-white flattened oval muskmelon seeds ready for summer riverbed and drip beds.',
    'Bright yellow funnel-shaped muskmelon blossoms attracting bee pollinators on fuzzy vines.',
    'Netted golden-tan muskmelons ripening cleanly on trailing field vines at slip stage.'
  ),
  strawberry: stageSet(
    'strawberry',
    'Strawberry Achenes / Seeds (Fragaria × ananassa)',
    'Tiny golden-brown strawberry achenes (true seeds) alongside runner crowns used in cool propagation.',
    'Snow-white five-petaled strawberry flowers with golden yellow central receptacles.',
    'Bright scarlet ripe strawberries hanging directly from mulched crown trusses.'
  ),
  'custard-apple': stageSet(
    'custard-apple',
    'Custard Apple / Sitaphal Seeds (Annona squamosa)',
    'Smooth dark-brown to black oblong Sitaphal seeds extracted from creamy white carpels.',
    'Pendant pale greenish-yellow fleshy three-petaled Sitaphal blossoms on young shoots.',
    'Segmented dusty-green Sitaphal fruits showing creamy fissures directly on tree branches.'
  ),
  jackfruit: stageSet(
    'jackfruit',
    'Jackfruit Seeds (Artocarpus heterophyllus)',
    'Large plump oval brown jackfruit seeds enclosed in papery testas for rapid fresh nursery sowing.',
    'Oblong green cauliflorous male and female flower spikes emerging from the main woody trunk.',
    'Massive spiny yellowish-green jackfruits hanging directly from the trunk and scaffold limbs.'
  ),
  lemon: stageSet(
    'lemon',
    'Lemon / Acid Lime Seeds (Citrus limon / C. aurantiifolia)',
    'Pointed creamy-ivory polyembryonic citrus seeds used for raising nucellar lime & lemon stock.',
    'Purple-flushed white fragrant citrus blossoms opening synchronously across thorny branches.',
    'Bright yellow-green mature lemons and Kagzi limes hanging heavily on sunlit citrus twigs.'
  ),
  amla: stageSet(
    'amla',
    'Amla / Emblic Stone Seeds (Phyllanthus emblica)',
    'Triangular six-seeded woody amla endocarp stones and shiny trigonal seeds for rootstock nurseries.',
    'Tiny greenish-yellow monoecious amla flower clusters crowded along feathery deciduous branchlets.',
    'Glossy translucent lime-green ribbed amla fruits clustered tightly along slender branches.'
  ),
  ber: stageSet(
    'ber',
    'Ber / Indian Jujube Stone Seeds (Ziziphus mauritiana)',
    'Hard furrowed woody ber endocarp stones cracked carefully before rootstock nursery sowing.',
    'Small star-like greenish-yellow ber flowers borne in dense axillary cymes along pruned shoots.',
    'Crisp golden-amber to reddish ber drupes hanging abundantly on arching orchard twigs.'
  ),
  litchi: stageSet(
    'litchi',
    'Litchi Seeds (Litchi chinensis)',
    'Glossy mahogany-brown recalcitrant litchi seeds sown fresh immediately after harvest for rootstocks.',
    'Spreading terminal panicles covered with hundreds of apetalous yellowish-white litchi florets.',
    'Bright crimson-pink bumpy litchi fruit clusters ripening naturally amidst glossy orchard leaves.'
  ),

  // =========================================================================
  // 35 VEGETABLE CROPS + SWEET POTATO
  // =========================================================================
  tomato: stageSet(
    'tomato',
    'Tomato Seeds (Solanum lycopersicum)',
    'Pale straw-yellow flat hairy tomato seeds fermented and dried cleanly for protray nursery sowing.',
    'Bright yellow pendant tomato flowers with fused anther cones arranged in cymose trusses.',
    'Glossy scarlet-red ripe tomatoes hanging in dense clusters along trellised vines.'
  ),
  brinjal: stageSet(
    'brinjal',
    'Brinjal / Eggplant Seeds (Solanum melongena)',
    'Small flattened golden-tan kidney-shaped brinjal seeds for raised nursery bed sowing.',
    'Showy violet-purple star-shaped eggplant blossoms with bright yellow central anthers.',
    'Glossy deep-purple brinjal berries hanging directly on sturdy branching plants.'
  ),
  chilli: stageSet(
    'chilli',
    'Chilli Pepper Seeds (Capsicum annuum)',
    'Smooth cream-yellow discoid chilli seeds extracted from ripe pods for nursery protrays.',
    'Delicate white star-like pendant chilli flowers blooming along bifurcated stems.',
    'Vibrant crimson and green chillies maturing upward and downward on compact field bushes.',
    {
      seed: '/assets/spices/chilli_seed.jpg',
      flowering: '/assets/spices/chilli_flower.jpg',
      mature: '/assets/spices/chilli_mature.jpg'
    }
  ),
  capsicum: stageSet(
    'capsicum',
    'Bell Pepper / Capsicum Seeds (Capsicum annuum var. grossum)',
    'Broad pale ivory bell pepper seeds graded cleanly for greenhouse and open-field nurseries.',
    'Nodding waxy white bell pepper blossoms revealing bluish-purple anthers.',
    'Blocky glossy green and red bell peppers hanging directly from staked polyhouse plants.',
    {
      seed: '/assets/spices/capsicum_seed.jpg',
      flowering: '/assets/spices/capsicum_flower.jpg'
    }
  ),
  potato: stageSet(
    'potato',
    'Certified Potato Seed Tubers (Solanum tuberosum)',
    'Chitted eye-bearing certified potato seed tubers showing sturdy sprouts ready for ridge planting.',
    'Star-shaped white-to-lavender potato flowers crowning upright leafy ridges.',
    'Mature uniform potato tubers lifted directly beneath healthy potato plant ridges at harvest.'
  ),
  cabbage: stageSet(
    'cabbage',
    'Cabbage Seeds (Brassica oleracea var. capitata)',
    'Small spherical dark reddish-brown cabbage seeds sized uniformly for precision protray sowing.',
    'Tall branching racemes of bright four-petaled yellow Brassica flowers on seed-crop stalks.',
    'Dense compact waxy green cabbage heads nestled firmly inside broad outer wrapper leaves.'
  ),
  cauliflower: stageSet(
    'cauliflower',
    'Cauliflower Seeds (Brassica oleracea var. botrytis)',
    'Round dark chocolate-brown cauliflower seeds treated cleanly for nursery raising.',
    'Erect yellow cruciform cauliflower flower clusters produced on bolted seed-production stalks.',
    'Snowy-white compact cauliflower curds framed tightly by blue-green leaves in the field.'
  ),
  broccoli: stageSet(
    'broccoli',
    'Broccoli Seeds (Brassica oleracea var. italica)',
    'Tiny globular dark-brown sprouting broccoli seeds ready for cool-season nursery sowing.',
    'Bright four-petaled yellow Brassica blossoms opening across unharvested green broccoli florets.',
    'Tight emerald-green domed broccoli heads standing tall on vigorous field stems.'
  ),
  'knol-khol': stageSet(
    'knol-khol',
    'Knol-Khol / Kohlrabi Seeds (Brassica oleracea var. gongylodes)',
    'Round reddish-brown kohlrabi seeds used for early cool-season nursery bed sowing.',
    'Slender flowering stalks bearing bright yellow cross-shaped kohlrabi blossoms.',
    'Swollen apple-green fleshy kohlrabi stem bulbs growing cleanly atop soil ridges.'
  ),
  carrot: stageSet(
    'carrot',
    'Carrot Seeds / Mericarps (Daucus carota)',
    'Ridged greyish-brown oval carrot mericarps (de-bearded seeds) ready for fine furrow sowing.',
    'Lacy flat-topped white compound umbels of carrot flowers attracting beneficial pollinators.',
    'Crisp bright-orange carrots pulled fresh with feathery green tops in sandy loam soil.'
  ),
  radish: stageSet(
    'radish',
    'Radish / Mooli Seeds (Raphanus sativus)',
    'Plump reddish-tan globular radish seeds sown directly onto raised field ridges.',
    'Four-petaled pale lilac-pink to white radish flowers blooming along erect seed racemes.',
    'Crisp white and rosy radish taproots standing cleanly above ridged garden soil.'
  ),
  beetroot: stageSet(
    'beetroot',
    'Beetroot Multigerm Seed Balls (Beta vulgaris)',
    'Corky irregular tan-brown beetroot multigerm seed clusters soaked briefly before sowing.',
    'Slender greenish flower spikes bearing tiny apetalous beetroot florets along seed stems.',
    'Deep ruby-crimson rounded beetroots emerging cleanly at the soil crown with red-veined tops.'
  ),
  turnip: stageSet(
    'turnip',
    'Turnip Seeds (Brassica rapa subsp. rapa)',
    'Small round dark-brown turnip seeds for shallow line sowing in friable winter beds.',
    'Golden-yellow four-petaled turnip flowers clustered at the tips of bolting racemes.',
    'Purple-topped white globular turnips swelling cleanly above cool-season soil.'
  ),
  onion: stageSet(
    'onion',
    'Onion Black Seeds / Kalonji-like Seed (Allium cepa)',
    'Jet-black angular pyramidal onion seeds harvested fresh from dried umbel capsules.',
    'Spherical snowy-white globose onion umbels packed with hundreds of star-like florets.',
    'Cured coppery-red and golden onion bulbs maturing with falling necks in sunlit beds.',
    {
      seed: '/assets/spices/onion_seed.jpg',
      flowering: '/assets/spices/onion_flower.jpg',
      mature: '/assets/spices/onion_mature.jpg'
    }
  ),
  garlic: stageSet(
    'garlic',
    'Garlic Seed Cloves (Allium sativum)',
    'Selected bold disease-free outer garlic seed cloves separated carefully for ridge planting.',
    'Long-beaked papery spathes opening into pinkish-white umbel flowers and aerial bulbils.',
    'Plump cured white-and-purple garlic bulbs lifted directly from mature field rows.',
    {
      flowering: '/assets/spices/garlic_flower.jpg',
      mature: '/assets/spices/garlic_mature.jpg'
    }
  ),
  spinach: stageSet(
    'spinach',
    'Spinach / Palak Seeds (Spinacia oleracea / Beta vulgaris var. bengalensis)',
    'Smooth prickly or round tan spinach seeds graded for brisk leafy bed sowing.',
    'Inconspicuous greenish-yellow wind-pollinated flower spikes rising from bolting spinach.',
    'Lush rosettes of deep emerald-green tender spinach leaves thriving in winter beds.'
  ),
  fenugreek: stageSet(
    'fenugreek',
    'Fenugreek / Methi Seeds (Trigonella foenum-graecum)',
    'Distinctive rhomboid golden-amber fenugreek seeds grooved diagonally for dense green beds.',
    'Creamy-white pea-like papilionaceous fenugreek blossoms nestled in trifoliate leaf axils.',
    'Dense lush green Methi crop beds ready for fresh leafy cutting and pod development.',
    {
      seed: '/assets/spices/fenugreek_seed.jpg',
      mature: '/assets/spices/fenugreek_mature.jpg'
    }
  ),
  amaranthus: stageSet(
    'amaranthus',
    'Amaranthus / Chaulai Seeds (Amaranthus tricolor)',
    'Minute glossy lens-shaped black amaranthus seeds mixed with fine sand for uniform broadcast.',
    'Showy crimson-magenta dense terminal flower panicles packed with tiny amaranth florets.',
    'Vibrant ruby-red and emerald leafy Chaulai plants ready for multi-cut market harvest.'
  ),
  coriander: stageSet(
    'coriander',
    'Coriander Split Seeds / Dhania Mericarps (Coriandrum sativum)',
    'Globular tan ribbed coriander schizocarps rubbed gently into two halves for rapid sprouting.',
    'Delicate pinkish-white asymmetric coriander umbels blooming atop finely divided foliage.',
    'Fresh fragrant emerald coriander leaf rosettes and green fruit clusters growing in field beds.',
    {
      seed: '/assets/spices/coriander_seed.jpg',
      flowering: '/assets/spices/coriander_flower.jpg'
    }
  ),
  cucumber: stageSet(
    'cucumber',
    'Cucumber Seeds (Cucumis sativus)',
    'Smooth ivory-white flat pointed cucumber seeds ready for raised drip beds.',
    'Bright five-lobed sunny-yellow cucumber blossoms blooming along prickly trailing vines.',
    'Crisp dark-green cylindrical cucumbers hanging straight down from trellised vines.'
  ),
  'bottle-gourd': stageSet(
    'bottle-gourd',
    'Bottle Gourd / Lauki Seeds (Lagenaria siceraria)',
    'Flat woody tan rectangular bottle gourd seeds notched lightly before monsoon/summer sowing.',
    'Large snowy-white fragrant nocturnal bottle gourd flowers opening cleanly at dusk.',
    'Smooth pale-green bottle gourds hanging straight from overhead pandal trellises.'
  ),
  'bitter-gourd': stageSet(
    'bitter-gourd',
    'Bitter Gourd / Karela Seeds (Momordica charantia)',
    'Sculpted pale-tan notched bitter gourd seeds cleaned of red aril for uniform field sowing.',
    'Dainty five-petaled lemon-yellow bitter gourd flowers blooming on slender tendril vines.',
    'Deeply ridged emerald-green Karela fruits hanging cleanly from trellised field vines.'
  ),
  'ridge-gourd': stageSet(
    'ridge-gourd',
    'Ridge Gourd / Turai Seeds (Luffa acutangula)',
    'Flat black pebbled ridge gourd seeds soaked overnight for uniform vine establishment.',
    'Bright lemon-yellow ridge gourd blossoms opening in late afternoon along climbing vines.',
    'Ten-ribbed slender green Turai fruits hanging smoothly beneath overhead vine trellises.'
  ),
  'sponge-gourd': stageSet(
    'sponge-gourd',
    'Sponge Gourd / Gilki Seeds (Luffa aegyptiaca)',
    'Smooth flat winged black sponge gourd seeds extracted from dried fibrous skeletons.',
    'Large bright golden-yellow sponge gourd blossoms attracting carpenter bees in morning sun.',
    'Smooth cylindrical green Gilki fruits hanging directly from climbing trellis vines.'
  ),
  pumpkin: stageSet(
    'pumpkin',
    'Pumpkin Seeds (Cucurbita moschata)',
    'Plump creamy-white flat oval pumpkin seeds bordered by a raised smooth margin.',
    'Large showy golden-orange trumpet-shaped pumpkin flowers blooming among broad palmate leaves.',
    'Ribbed golden-buff mature pumpkins ripening naturally on sprawling field vines.'
  ),
  'ash-gourd': stageSet(
    'ash-gourd',
    'Ash Gourd / Petha Seeds (Benincasa hispida)',
    'Flat creamy-white margined ash gourd seeds prepared for warm-season trailing beds.',
    'Large golden-yellow shallow-cupped ash gourd blossoms along fuzzy climbing stems.',
    'Heavy waxy chalk-dusted ash gourd fruits resting directly on mature field vines.'
  ),
  'snake-gourd': stageSet(
    'snake-gourd',
    'Snake Gourd / Chichinda Seeds (Trichosanthes cucumerina)',
    'Thick corrugated brownish-grey snake gourd seeds soaked before pandal sowing.',
    'Exquisite snowy-white lacy fringed snake gourd flowers unfurling after sunset.',
    'Long slender striped snake gourds hanging straight below trellised vines.'
  ),
  pea: stageSet(
    'pea',
    'Garden Pea Seeds (Pisum sativum)',
    'Wrinkled pale-green and cream garden pea seeds inoculated with Rhizobium prior to sowing.',
    'Classic butterfly-shaped pure-white papilionaceous pea blossoms on leafy tendrils.',
    'Plump bright-green sweet pea pods hanging densely along cool-season garden vines.'
  ),
  'french-bean': stageSet(
    'french-bean',
    'French Bean / Rajma Seeds (Phaseolus vulgaris)',
    'Glossy kidney-shaped maroon, white, or mottled French bean seeds for direct row planting.',
    'Delicate white-to-lilac self-pollinating French bean blossoms clustered along stems.',
    'Crisp slender green snap bean pods hanging straight from bushy and pole plants.'
  ),
  cowpea: stageSet(
    'cowpea',
    'Vegetable Cowpea Seeds (Vigna unguiculata)',
    'Smooth kidney-shaped cream-to-reddish cowpea seeds with a distinct dark hilum ring.',
    'Showy lavender-purple and creamy-white cowpea blossoms carried atop long peduncles.',
    'Long slender tender green cowpea and yardlong pods hanging down from summer vines.'
  ),
  'cluster-bean': stageSet(
    'cluster-bean',
    'Cluster Bean / Guar Seeds (Cyamopsis tetragonoloba)',
    'Hard flattened greyish-tan guar seeds grown widely across dryland semi-arid belts.',
    'Tiny pinkish-lavender papilionaceous guar flowers clustered tightly in leaf axils.',
    'Dense upright bundles of smooth tender green Gawar pods growing along erect stems.'
  ),
  okra: stageSet(
    'okra',
    'Okra / Bhindi Seeds (Abelmoschus esculentus)',
    'Round dark olive-green to slate-grey okra seeds soaked gently before summer dibbling.',
    'Showy creamy-yellow Malvaceae okra blossoms accented by a deep maroon throat.',
    'Erect five-ridged glossy green Bhindi pods pointing upward along leafy stalks.'
  ),
  'sweet-corn': stageSet(
    'sweet-corn',
    'Sweet Corn Shrunken Kernels (Zea mays convar. saccharata)',
    'Translucent golden shrunken/wrinkled high-sugar sweet corn seed kernels treated for sowing.',
    'Pollen-shedding terminal male corn tassels above feathery golden-green ear silks.',
    'Plump milky-sweet golden corn ears encased cleanly inside green husks on field stalks.'
  ),
  drumstick: stageSet(
    'drumstick',
    'Drumstick / Moringa Winged Seeds (Moringa oleifera)',
    'Globose dark-brown three-winged moringa seeds extracted from mature dried pods.',
    'Fragrant panicles of creamy-white five-petaled asymmetrical moringa blossoms.',
    'Long ribbed tender green drumstick pods hanging gracefully down from moringa branches.'
  ),
  lettuce: stageSet(
    'lettuce',
    'Lettuce Achenes / Seeds (Lactuca sativa)',
    'Slender ribbed white or black lettuce achenes sown shallowly in cool nursery trays.',
    'Tall branching panicles of bright yellow dandelion-like lettuce florets at bolting.',
    'Crisp ruffled green butterhead and romaine lettuce heads growing tightly on cool beds.'
  ),
  'sweet-potato': stageSet(
    'sweet-potato',
    'Sweet Potato Vine Cuttings / Slips (Ipomoea batatas)',
    'Healthy apical sweet potato slips and sprouting planting tubers used for ridge establishment.',
    'Showy funnel-shaped lavender-purple morning-glory flowers along trailing sweet potato vines.',
    'Copper-red sweet potato storage roots harvested cleanly beneath lush trailing field foliage.'
  )
};
