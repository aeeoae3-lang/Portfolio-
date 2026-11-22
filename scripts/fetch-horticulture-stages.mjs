import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const UA = 'AgroVyaBotanicalAtlas/1.0 (https://agrovya.org; educational-horticulture)';
const OUT_DIR = path.resolve('public/assets/horticulture');
fs.mkdirSync(OUT_DIR, { recursive: true });

const seenSha = new Set();
const seenTitles = new Set();

function sha256(buf) {
  return crypto.createHash('sha256').update(buf).digest('hex');
}

// Seed SHA hashes of existing images in public/assets to avoid duplicating other modules,
// except skip public/assets/horticulture itself on re-runs (handled per-file below).
function seedExistingHashes(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path.resolve(full) === OUT_DIR) continue;
      seedExistingHashes(full);
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      seenSha.add(sha256(fs.readFileSync(full)));
    }
  }
}
seedExistingHashes(path.resolve('public/assets'));

// Custom per-crop search cues so every single one of the 56 Fruits & Vegetables gets exact botanical matches
const CROPS = [
  // 20 Fruits
  { id: 'mango', name: 'Mango', sci: 'Mangifera indica', seedQ: ['Mangifera indica seed', 'mango stone seed', 'mango kernel seed'], flowerQ: ['Mangifera indica flower', 'Mangifera indica inflorescence', 'mango panicle blossom'], matureQ: ['Mangifera indica fruits tree', 'mango hanging tree', 'ripe mangoes on tree'] },
  { id: 'banana', name: 'Banana', sci: 'Musa paradisiaca', seedQ: ['Musa acuminata seeds', 'Musa balbisiana seeds', 'banana sucker shoot planting'], flowerQ: ['Musa acuminata flower', 'banana inflorescence bell', 'Musa paradisiaca blossom'], matureQ: ['Musa acuminata bunch tree', 'banana bunch plant', 'bananas growing on tree'] },
  { id: 'orange', name: 'Mandarin Orange', sci: 'Citrus reticulata', seedQ: ['Citrus reticulata seeds', 'mandarin orange seeds', 'citrus seeds'], flowerQ: ['Citrus reticulata flower', 'mandarin blossom citrus', 'Citrus flower white'], matureQ: ['Citrus reticulata tree fruit', 'mandarin oranges on tree', 'tangerine tree ripe'] },
  { id: 'sweet-lime', name: 'Sweet Lime Mosambi', sci: 'Citrus sinensis', seedQ: ['Citrus sinensis seeds', 'sweet orange citrus seeds', 'mosambi seeds'], flowerQ: ['Citrus sinensis flower', 'orange blossom citrus', 'Citrus sinensis bloom'], matureQ: ['Citrus sinensis fruit tree', 'sweet orange on tree', 'green mosambi oranges on tree'] },
  { id: 'grapes', name: 'Grapes', sci: 'Vitis vinifera', seedQ: ['Vitis vinifera seeds', 'grape seeds', 'grapevine hardwood cuttings'], flowerQ: ['Vitis vinifera flower', 'grapevine inflorescence bloom', 'grape flower cluster'], matureQ: ['Vitis vinifera grapes vine', 'ripe grape cluster on vine', 'vineyard grape bunch'] },
  { id: 'pomegranate', name: 'Pomegranate', sci: 'Punica granatum', seedQ: ['Punica granatum seeds', 'pomegranate seeds dried', 'pomegranate seed'], flowerQ: ['Punica granatum flower', 'pomegranate blossom red', 'Punica granatum bloom'], matureQ: ['Punica granatum fruit tree', 'pomegranate growing on tree', 'ripe pomegranate on branch'] },
  { id: 'guava', name: 'Guava', sci: 'Psidium guajava', seedQ: ['Psidium guajava seeds', 'guava seeds', 'Psidium seeds'], flowerQ: ['Psidium guajava flower', 'guava blossom white', 'Psidium guajava bloom'], matureQ: ['Psidium guajava fruit tree', 'guava hanging on tree', 'ripe guava branch'] },
  { id: 'papaya', name: 'Papaya', sci: 'Carica papaya', seedQ: ['Carica papaya seeds', 'papaya black seeds', 'Carica papaya seed'], flowerQ: ['Carica papaya flower', 'papaya blossom tree', 'Carica papaya female flower'], matureQ: ['Carica papaya fruit tree', 'papaya fruits on trunk', 'ripe papaya on tree'] },
  { id: 'apple', name: 'Apple', sci: 'Malus domestica', seedQ: ['Malus domestica seeds', 'apple pips seeds', 'apple seed'], flowerQ: ['Malus domestica flower', 'apple blossom orchard', 'Malus domestica bloom'], matureQ: ['Malus domestica apples tree', 'ripe apples on branch', 'apple orchard harvest tree'] },
  { id: 'sapota', name: 'Sapota Chikoo', sci: 'Manilkara zapota', seedQ: ['Manilkara zapota seeds', 'sapodilla black seeds', 'sapota seed'], flowerQ: ['Manilkara zapota flower', 'sapodilla blossom', 'Manilkara zapota bloom'], matureQ: ['Manilkara zapota fruit tree', 'sapodilla fruits on tree', 'chikoo fruit branch'] },
  { id: 'pineapple', name: 'Pineapple', sci: 'Ananas comosus', seedQ: ['Ananas comosus crown slip planting', 'pineapple sucker slip', 'Ananas comosus seeds'], flowerQ: ['Ananas comosus flower', 'pineapple inflorescence flowering', 'Ananas comosus bloom'], matureQ: ['Ananas comosus fruit plant', 'ripe pineapple growing plant', 'pineapple plantation crop'] },
  { id: 'watermelon', name: 'Watermelon', sci: 'Citrullus lanatus', seedQ: ['Citrullus lanatus seeds', 'watermelon black seeds', 'watermelon seed'], flowerQ: ['Citrullus lanatus flower', 'watermelon yellow flower vine', 'Citrullus flower'], matureQ: ['Citrullus lanatus fruit vine', 'watermelon growing field', 'ripe watermelon on vine'] },
  { id: 'muskmelon', name: 'Muskmelon', sci: 'Cucumis melo', seedQ: ['Cucumis melo seeds', 'cantaloupe muskmelon seeds', 'Cucumis melo seed'], flowerQ: ['Cucumis melo flower', 'cantaloupe yellow blossom', 'muskmelon flowering vine'], matureQ: ['Cucumis melo fruit vine', 'muskmelon growing vine', 'cantaloupe fruit plant'] },
  { id: 'strawberry', name: 'Strawberry', sci: 'Fragaria ananassa', seedQ: ['Fragaria seeds', 'strawberry seeds', 'strawberry runner plantlet'], flowerQ: ['Fragaria ananassa flower', 'strawberry white flower', 'Fragaria blossom'], matureQ: ['Fragaria ananassa ripe fruit plant', 'strawberries growing on plant', 'strawberry patch ripe'] },
  { id: 'custard-apple', name: 'Custard Apple Sitaphal', sci: 'Annona squamosa', seedQ: ['Annona squamosa seeds', 'sugar apple black seeds', 'custard apple seeds'], flowerQ: ['Annona squamosa flower', 'sugar apple green flower', 'Annona flower'], matureQ: ['Annona squamosa fruit tree', 'sugar apple growing on tree', 'custard apple branch'] },
  { id: 'jackfruit', name: 'Jackfruit', sci: 'Artocarpus heterophyllus', seedQ: ['Artocarpus heterophyllus seeds', 'jackfruit large seeds', 'jackfruit seed'], flowerQ: ['Artocarpus heterophyllus flower', 'jackfruit inflorescence spike', 'Artocarpus male female flower'], matureQ: ['Artocarpus heterophyllus fruit trunk', 'jackfruit hanging on tree', 'ripe jackfruit tree'] },
  { id: 'lemon', name: 'Lemon Acid Lime', sci: 'Citrus limon', seedQ: ['Citrus limon seeds', 'lemon seeds', 'citrus limon seed'], flowerQ: ['Citrus limon flower', 'lemon blossom white', 'Citrus aurantiifolia flower'], matureQ: ['Citrus limon fruit tree', 'lemons growing on tree', 'acid lime tree fruit'] },
  { id: 'amla', name: 'Amla Indian Gooseberry', sci: 'Phyllanthus emblica', seedQ: ['Phyllanthus emblica seeds', 'amla stone seed', 'emblica seed'], flowerQ: ['Phyllanthus emblica flower', 'amla small green flower', 'Phyllanthus flower'], matureQ: ['Phyllanthus emblica fruit branch', 'amla fruits on tree', 'indian gooseberry branch'] },
  { id: 'ber', name: 'Ber Indian Jujube', sci: 'Ziziphus mauritiana', seedQ: ['Ziziphus mauritiana seed', 'jujube stone seed', 'Ziziphus seed'], flowerQ: ['Ziziphus mauritiana flower', 'Ziziphus jujuba flower', 'ber blossom'], matureQ: ['Ziziphus mauritiana fruit tree', 'indian jujube fruits branch', 'ber fruits on tree'] },
  { id: 'litchi', name: 'Litchi Lychee', sci: 'Litchi chinensis', seedQ: ['Litchi chinensis seed', 'lychee brown seed', 'litchi stone'], flowerQ: ['Litchi chinensis flower', 'lychee panicle flower', 'Litchi blossom'], matureQ: ['Litchi chinensis fruit tree', 'lychee red cluster tree', 'litchi fruits on branch'] },

  // 35 Distinct Vegetables + Sweet Potato = 36
  { id: 'tomato', name: 'Tomato', sci: 'Solanum lycopersicum', seedQ: ['Solanum lycopersicum seeds', 'tomato seeds dried', 'tomato seed'], flowerQ: ['Solanum lycopersicum flower', 'tomato yellow flower', 'Solanum lycopersicum blossom'], matureQ: ['Solanum lycopersicum ripe fruit vine', 'ripe tomatoes on plant', 'tomatoes growing on vine'] },
  { id: 'brinjal', name: 'Brinjal Eggplant', sci: 'Solanum melongena', seedQ: ['Solanum melongena seeds', 'eggplant seeds', 'aubergine seed'], flowerQ: ['Solanum melongena flower', 'eggplant purple flower', 'aubergine blossom'], matureQ: ['Solanum melongena fruit plant', 'eggplant growing on plant', 'brinjal ripe on bush'] },
  { id: 'chilli', name: 'Chilli', sci: 'Capsicum annuum', seedQ: ['Capsicum annuum seeds', 'chili pepper seeds', 'pepper seeds macro'], flowerQ: ['Capsicum annuum flower', 'chili pepper white flower', 'Capsicum blossom'], matureQ: ['Capsicum annuum red chilli plant', 'chili peppers on plant', 'hot pepper crop plant'] },
  { id: 'capsicum', name: 'Capsicum Bell Pepper', sci: 'Capsicum annuum', seedQ: ['bell pepper seeds', 'Capsicum annuum grossum seeds', 'sweet pepper seeds'], flowerQ: ['bell pepper flower white', 'Capsicum flower pollen', 'sweet pepper blossom'], matureQ: ['bell pepper growing on plant', 'Capsicum grossum fruit plant', 'green red bell pepper plant'] },
  { id: 'potato', name: 'Potato', sci: 'Solanum tuberosum', seedQ: ['seed potato chitting sprouts', 'Solanum tuberosum seed tubers', 'sprouted potato planting'], flowerQ: ['Solanum tuberosum flower', 'potato white purple flower', 'potato plant blossom'], matureQ: ['Solanum tuberosum harvest tubers plant', 'potato plant crop harvest', 'potatoes harvested field'] },
  { id: 'cabbage', name: 'Cabbage', sci: 'Brassica oleracea', seedQ: ['Brassica oleracea capitata seeds', 'cabbage seeds', 'brassica seed'], flowerQ: ['Brassica oleracea flower', 'cabbage yellow flower', 'Brassica oleracea blossom'], matureQ: ['Brassica oleracea capitata field', 'mature cabbage head growing', 'green cabbage field crop'] },
  { id: 'cauliflower', name: 'Cauliflower', sci: 'Brassica oleracea', seedQ: ['cauliflower seeds', 'Brassica oleracea botrytis seeds', 'cauliflower seed'], flowerQ: ['Brassica oleracea botrytis flower', 'cauliflower bolting flower', 'brassica yellow inflorescence'], matureQ: ['Brassica oleracea botrytis curd', 'cauliflower growing in field', 'mature white cauliflower plant'] },
  { id: 'broccoli', name: 'Broccoli', sci: 'Brassica oleracea', seedQ: ['broccoli seeds', 'Brassica oleracea italica seeds', 'broccoli sprouting seed'], flowerQ: ['broccoli yellow flower', 'Brassica oleracea italica flower', 'broccoli blooming head'], matureQ: ['Brassica oleracea italica head plant', 'broccoli growing in garden', 'mature broccoli crop plant'] },
  { id: 'knol-khol', name: 'Knol Khol Kohlrabi', sci: 'Brassica oleracea', seedQ: ['kohlrabi seeds', 'Brassica oleracea gongylodes seeds', 'kohlrabi seed'], flowerQ: ['kohlrabi flower', 'Brassica oleracea gongylodes flower', 'kohlrabi flowering'], matureQ: ['Brassica oleracea gongylodes field', 'kohlrabi growing in garden', 'mature kohlrabi plant'] },
  { id: 'carrot', name: 'Carrot', sci: 'Daucus carota', seedQ: ['Daucus carota seeds', 'carrot seeds', 'Daucus seeds'], flowerQ: ['Daucus carota flower umbel', 'carrot white flower', 'Daucus carota inflorescence'], matureQ: ['Daucus carota harvest field', 'carrots growing soil', 'mature carrots harvest'] },
  { id: 'radish', name: 'Radish', sci: 'Raphanus sativus', seedQ: ['Raphanus sativus seeds', 'radish seeds', 'Raphanus seed'], flowerQ: ['Raphanus sativus flower', 'radish flower pink white', 'Raphanus sativus blossom'], matureQ: ['Raphanus sativus plant root', 'radish growing in soil', 'mature radish harvest'] },
  { id: 'beetroot', name: 'Beetroot', sci: 'Beta vulgaris', seedQ: ['Beta vulgaris seeds', 'beetroot multigerm seeds', 'beet seed'], flowerQ: ['Beta vulgaris flower', 'beetroot flowering spike', 'Beta vulgaris inflorescence'], matureQ: ['Beta vulgaris plant root', 'beetroot growing in soil', 'mature beetroot crop'] },
  { id: 'turnip', name: 'Turnip', sci: 'Brassica rapa', seedQ: ['Brassica rapa seeds', 'turnip seeds', 'Brassica rapa seed'], flowerQ: ['Brassica rapa flower', 'turnip yellow flower', 'Brassica rapa blossom'], matureQ: ['Brassica rapa rapa field', 'turnip growing soil', 'mature turnip harvest'] },
  { id: 'onion', name: 'Onion', sci: 'Allium cepa', seedQ: ['Allium cepa black seeds', 'onion seeds macro', 'onion seed'], flowerQ: ['Allium cepa flower umbel', 'onion blossom globe', 'Allium cepa inflorescence'], matureQ: ['Allium cepa bulbs harvest field', 'onions growing in field', 'mature red onions crop'] },
  { id: 'garlic', name: 'Garlic', sci: 'Allium sativum', seedQ: ['Allium sativum seed cloves', 'garlic cloves planting', 'garlic cloves'], flowerQ: ['Allium sativum flower', 'garlic scape umbel', 'Allium sativum inflorescence'], matureQ: ['Allium sativum bulbs harvest', 'garlic growing in field', 'mature garlic harvest'] },
  { id: 'spinach', name: 'Spinach Palak', sci: 'Spinacia oleracea', seedQ: ['Spinacia oleracea seeds', 'spinach seeds', 'Beta vulgaris bengalensis seed'], flowerQ: ['Spinacia oleracea flower', 'spinach bolting flower', 'Spinacia inflorescence'], matureQ: ['Spinacia oleracea plant leaves field', 'spinach growing garden crop', 'mature spinach crop'] },
  { id: 'fenugreek', name: 'Fenugreek Methi', sci: 'Trigonella foenum-graecum', seedQ: ['Trigonella foenum-graecum seeds', 'fenugreek golden seeds', 'methi seeds'], flowerQ: ['Trigonella foenum-graecum flower', 'fenugreek plant blossom', 'Trigonella flower'], matureQ: ['Trigonella foenum-graecum plant field', 'fenugreek crop green leaves', 'mature fenugreek pods'] },
  { id: 'amaranthus', name: 'Amaranthus Chaulai', sci: 'Amaranthus tricolor', seedQ: ['Amaranthus seeds', 'amaranth grain seeds', 'Amaranthus tricolor seed'], flowerQ: ['Amaranthus tricolor flower spike', 'amaranth inflorescence', 'Amaranthus flower'], matureQ: ['Amaranthus tricolor plant field', 'red amaranth vegetable crop', 'amaranth greens field'] },
  { id: 'coriander', name: 'Coriander', sci: 'Coriandrum sativum', seedQ: ['Coriandrum sativum seeds', 'coriander dried seeds macro', 'dhania seeds'], flowerQ: ['Coriandrum sativum flower umbel', 'coriander white blossoms', 'Coriandrum inflorescence'], matureQ: ['Coriandrum sativum herb garden', 'cilantro foliage crop', 'coriander green crop'] },
  { id: 'cucumber', name: 'Cucumber', sci: 'Cucumis sativus', seedQ: ['Cucumis sativus seeds', 'cucumber cream seeds', 'cucumber seed'], flowerQ: ['Cucumis sativus flower', 'cucumber yellow flower vine', 'Cucumis flower'], matureQ: ['Cucumis sativus fruit vine', 'cucumber growing on vine', 'ripe cucumber plant'] },
  { id: 'bottle-gourd', name: 'Bottle Gourd', sci: 'Lagenaria siceraria', seedQ: ['Lagenaria siceraria seeds', 'bottle gourd seeds', 'calabash seed'], flowerQ: ['Lagenaria siceraria white flower', 'bottle gourd blossom', 'Lagenaria flower'], matureQ: ['Lagenaria siceraria fruit vine', 'bottle gourd hanging trellis', 'calabash growing vine'] },
  { id: 'bitter-gourd', name: 'Bitter Gourd', sci: 'Momordica charantia', seedQ: ['Momordica charantia seeds', 'bitter melon seeds', 'Momordica seed'], flowerQ: ['Momordica charantia flower', 'bitter gourd yellow flower', 'Momordica blossom'], matureQ: ['Momordica charantia fruit vine', 'bitter gourd hanging on vine', 'karela growing plant'] },
  { id: 'ridge-gourd', name: 'Ridge Gourd', sci: 'Luffa acutangula', seedQ: ['Luffa acutangula seeds', 'luffa black seeds', 'ridge gourd seed'], flowerQ: ['Luffa acutangula flower', 'ridge gourd yellow blossom', 'Luffa acutangula bloom'], matureQ: ['Luffa acutangula fruit vine', 'ridge gourd hanging vine', 'luffa acutangula plant'] },
  { id: 'sponge-gourd', name: 'Sponge Gourd', sci: 'Luffa aegyptiaca', seedQ: ['Luffa aegyptiaca seeds', 'Luffa cylindrica seeds', 'sponge gourd seeds'], flowerQ: ['Luffa aegyptiaca flower', 'Luffa cylindrica yellow flower', 'sponge gourd blossom'], matureQ: ['Luffa aegyptiaca fruit vine', 'Luffa cylindrica hanging', 'sponge gourd vine'] },
  { id: 'pumpkin', name: 'Pumpkin', sci: 'Cucurbita moschata', seedQ: ['Cucurbita moschata seeds', 'pumpkin seeds', 'Cucurbita seed'], flowerQ: ['Cucurbita moschata flower', 'pumpkin yellow blossom', 'squash flower'], matureQ: ['Cucurbita moschata fruit vine', 'pumpkin growing in field', 'ripe pumpkin on vine'] },
  { id: 'ash-gourd', name: 'Ash Gourd Winter Melon', sci: 'Benincasa hispida', seedQ: ['Benincasa hispida seeds', 'winter melon seeds', 'wax gourd seed'], flowerQ: ['Benincasa hispida flower', 'winter melon yellow flower', 'Benincasa blossom'], matureQ: ['Benincasa hispida fruit vine', 'winter melon growing vine', 'ash gourd plant'] },
  { id: 'snake-gourd', name: 'Snake Gourd', sci: 'Trichosanthes cucumerina', seedQ: ['Trichosanthes cucumerina seeds', 'snake gourd seeds', 'Trichosanthes seed'], flowerQ: ['Trichosanthes cucumerina fringed flower', 'snake gourd white lacy flower', 'Trichosanthes flower'], matureQ: ['Trichosanthes cucumerina fruit hanging', 'snake gourd trellis vine', 'snake gourd plant'] },
  { id: 'pea', name: 'Garden Pea', sci: 'Pisum sativum', seedQ: ['Pisum sativum seeds', 'green pea dry seeds', 'pea seeds'], flowerQ: ['Pisum sativum flower', 'pea white blossom', 'Pisum flower'], matureQ: ['Pisum sativum pods plant', 'pea pods growing on vine', 'garden pea harvest'] },
  { id: 'french-bean', name: 'French Bean', sci: 'Phaseolus vulgaris', seedQ: ['Phaseolus vulgaris seeds', 'kidney bean seeds', 'french bean seed'], flowerQ: ['Phaseolus vulgaris flower', 'green bean blossom', 'Phaseolus flower'], matureQ: ['Phaseolus vulgaris pods plant', 'green beans growing on plant', 'french bean harvest'] },
  { id: 'cowpea', name: 'Cowpea Yardlong Bean', sci: 'Vigna unguiculata', seedQ: ['Vigna unguiculata seeds', 'black eyed pea seeds', 'cowpea seed'], flowerQ: ['Vigna unguiculata flower', 'cowpea purple white flower', 'yardlong bean blossom'], matureQ: ['Vigna unguiculata pods plant', 'yardlong bean pods hanging', 'cowpea crop field'] },
  { id: 'cluster-bean', name: 'Cluster Bean Guar', sci: 'Cyamopsis tetragonoloba', seedQ: ['Cyamopsis tetragonoloba seeds', 'guar seeds', 'cluster bean seed'], flowerQ: ['Cyamopsis tetragonoloba flower', 'guar pink flower', 'cluster bean blossom'], matureQ: ['Cyamopsis tetragonoloba pods plant', 'guar plant green pods', 'cluster bean crop'] },
  { id: 'okra', name: 'Okra Bhindi', sci: 'Abelmoschus esculentus', seedQ: ['Abelmoschus esculentus seeds', 'okra round seeds', 'bhindi seeds'], flowerQ: ['Abelmoschus esculentus flower', 'okra cream yellow hibiscus flower', 'okra blossom'], matureQ: ['Abelmoschus esculentus pods plant', 'okra pods growing on plant', 'bhindi crop field'] },
  { id: 'sweet-corn', name: 'Sweet Corn', sci: 'Zea mays', seedQ: ['Zea mays saccharata seeds', 'sweet corn kernels seed', 'wrinkled sweet corn seeds'], flowerQ: ['Zea mays tassel silk', 'corn flowering tassel', 'maize anthesis silk'], matureQ: ['Zea mays ears on stalk', 'sweet corn cob growing', 'mature corn field harvest'] },
  { id: 'drumstick', name: 'Drumstick Moringa', sci: 'Moringa oleifera', seedQ: ['Moringa oleifera winged seeds', 'moringa seeds', 'drumstick tree seed'], flowerQ: ['Moringa oleifera flowers', 'moringa white flower cluster', 'drumstick blossom'], matureQ: ['Moringa oleifera pods tree', 'drumstick pods hanging tree', 'moringa tree fruits'] },
  { id: 'lettuce', name: 'Lettuce', sci: 'Lactuca sativa', seedQ: ['Lactuca sativa seeds', 'lettuce achenes seeds', 'lettuce seed'], flowerQ: ['Lactuca sativa flower', 'lettuce yellow flower bolting', 'Lactuca inflorescence'], matureQ: ['Lactuca sativa head field', 'lettuce growing in soil', 'mature crisp lettuce crop'] },
  { id: 'sweet-potato', name: 'Sweet Potato', sci: 'Ipomoea batatas', seedQ: ['Ipomoea batatas slips', 'sweet potato sprouting slips', 'sweet potato vine cutting planting'], flowerQ: ['Ipomoea batatas flower', 'sweet potato purple morning glory flower', 'Ipomoea batatas blossom'], matureQ: ['Ipomoea batatas harvest roots', 'sweet potato crop field harvest', 'sweet potato roots plant'] }
];

const BAD_WORDS = [
  'illustration', 'drawing', 'sketch', 'herbarium', 'specimen', 'starr',
  'koehler', 'kops', 'thome', 'lindman', 'flora_von', 'map', 'range',
  'distribution', 'chart', 'diagram', 'logo', 'icon', 'stamp', 'coat_of_arms',
  'flag', 'coin', 'chemical', 'structure', 'molecule', 'formula', 'chromosome',
  'microscope', 'cross_section', 'curry', 'soup', 'cooked', 'plate', 'dish',
  'recipe', 'menu', 'bottle', 'package', 'label', 'packaging', 'smoothie',
  'juice', 'jam', 'pickle', 'cake', 'pie', 'salad_dressing', 'museum',
  'archive', 'scanned', 'book', 'page_', 'botanical_illustration', 'watercolor',
  'lithograph', 'woodcut', 'engraving', 'herbal', 'portrait_of', 'painting',
  'catalogue', 'catalog', 'annual', 'shumway', 'steckler', 'childs', 'landreth',
  'bolgiano', 'beckert', 'lilly\'s', 'nurseries', 'nursery', 'wellcome', 'rp-t-',
  'guide', 'price_list', 'tested_seeds', 'inventory', 'bulletin', 'yearbook',
  'society', 'american_garden', 'birds_and_nature', 'supermarket', 'packet',
  'passiflora', 'composite', 'broccoflower', 'balsam_apple'
];

const VINTAGE_META_REGEX = /\b(biodiversity heritage library|internet archive|cat\d{5,}|identifier\s*:|title\s*:|wellcome|rijksmuseum|botanical illustration|herbal|18\d\d|19[0-7]\d)\b/i;

const STAGE_BOOST = {
  seed: ['seed', 'seeds', 'samen', 'graines', 'semilla', 'kernel', 'pip', 'pips', 'stone', 'clove', 'cloves', 'tuber', 'tubers', 'slips', 'chitting', 'cutting', 'achene', 'achenes', 'macro'],
  flower: ['flower', 'flowers', 'blossom', 'bloom', 'inflorescence', 'umbel', 'panicle', 'tassel', 'silk', 'floret', 'blüte', 'fleur', 'flor', 'flowering', 'anthesis'],
  mature: ['tree', 'vine', 'plant', 'field', 'crop', 'growing', 'hanging', 'branch', 'orchard', 'garden', 'harvest', 'ripe', 'pod', 'pods', 'curd', 'head', 'bunch', 'cluster', 'fruit', 'fruits', 'bulb', 'bulbs', 'root', 'roots']
};

const STAGE_PENALTY = {
  seed: ['flower', 'blossom', 'bloom', 'orchard', 'landscape', 'tree_in', 'market_stall', 'juice', 'seedling', 'seedlings', 'sprout', 'sprouts', 'inarch'],
  flower: ['seed', 'seeds', 'samen', 'harvested', 'crate', 'market', 'grocery', 'supermarket'],
  mature: ['seed_packet', 'seeds_of', 'samen', 'isolated_seed', 'dried_seeds', 'closeup_seed', 'macro_seed', 'blossom', 'blossoms']
};

function isValidImageBytes(buf) {
  if (!buf || buf.length < 6000) return false;
  const isJpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const isPng = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  return isJpg || isPng;
}

async function fetchJson(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA } });
      if (res.status === 429 || res.status >= 500) {
        await new Promise((r) => setTimeout(r, 1200 * (i + 1)));
        continue;
      }
      if (!res.ok) return null;
      return await res.json();
    } catch {
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
  return null;
}

async function searchCommons(query, limit = 16) {
  const cleanQuery = `${query} -catalog -catalogue -annual -shumway -steckler -wellcome -illustration -herbarium`;
  const url =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    '&generator=search&gsrnamespace=6&gsrlimit=' + limit +
    '&gsrsearch=' + encodeURIComponent(cleanQuery) +
    '&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=960';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];
  return Object.values(data.query.pages).map((p) => ({
    title: p.title,
    info: p.imageinfo?.[0]
  })).filter((x) => x.info);
}

async function fetchWikipediaPageImages(term) {
  const url =
    'https://en.wikipedia.org/w/api.php?action=query&format=json&redirects=1' +
    '&titles=' + encodeURIComponent(term) +
    '&prop=images&imlimit=36';
  const data = await fetchJson(url);
  if (!data?.query?.pages) return [];
  const page = Object.values(data.query.pages)[0];
  const titles = (page?.images || [])
    .map((x) => x.title)
    .filter((t) => /\.(jpe?g|png)$/i.test(t));
  if (!titles.length) return [];
  const infoUrl =
    'https://commons.wikimedia.org/w/api.php?action=query&format=json' +
    '&titles=' + encodeURIComponent(titles.slice(0, 24).join('|')) +
    '&prop=imageinfo&iiprop=url|mime|size|extmetadata&iiurlwidth=960';
  const infoData = await fetchJson(infoUrl);
  if (!infoData?.query?.pages) return [];
  return Object.values(infoData.query.pages).map((p) => ({
    title: p.title,
    info: p.imageinfo?.[0]
  })).filter((x) => x.info);
}

function stripHtml(s) {
  return String(s || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function scoreCandidate(cand, crop, stage) {
  const info = cand.info;
  if (!info) return -9999;
  if (!['image/jpeg', 'image/png'].includes(info.mime)) return -9999;
  if ((info.width || 0) < 480 || (info.height || 0) < 320) return -9999;
  const ratio = info.width / Math.max(1, info.height);
  if (ratio > 2.8 || ratio < 0.4) return -9999;
  if (seenTitles.has(cand.title)) return -9999;

  const desc = stripHtml(info.extmetadata?.ImageDescription?.value || '');
  const cats = stripHtml(info.extmetadata?.Categories?.value || '');
  const credit = stripHtml(info.extmetadata?.Credit?.value || '');
  const lowerTitle = cand.title.toLowerCase();
  const combined = `${lowerTitle} ${desc.toLowerCase()} ${cats.toLowerCase()} ${credit.toLowerCase()}`;

  if (VINTAGE_META_REGEX.test(combined)) return -9999;
  for (const b of BAD_WORDS) {
    if (lowerTitle.includes(b) || cats.toLowerCase().includes(b)) return -9999;
  }

  let score = 0;
  const [genus, species] = crop.sci.toLowerCase().split(/\s+/);
  const nameWords = crop.name.toLowerCase().split(/\s+/).filter((w) => w.length >= 4);

  let taxonomyHit = false;
  if (genus && combined.includes(genus)) { score += 40; taxonomyHit = true; }
  if (species && combined.includes(species)) { score += 40; taxonomyHit = true; }
  for (const nw of nameWords) {
    if (combined.includes(nw)) { score += 22; taxonomyHit = true; }
  }
  if (!taxonomyHit) return -9999;

  let stageHit = false;
  for (const kw of STAGE_BOOST[stage]) {
    if (lowerTitle.includes(kw)) { score += 28; stageHit = true; }
    else if (desc.toLowerCase().includes(kw)) { score += 14; stageHit = true; }
  }
  if (stage === 'seed' && !stageHit) return -9999;
  if (stage === 'flower' && !stageHit) score -= 40;

  // For potato and sweet-potato seed stage, tubers/slips/chitting are true planting material
  if (stage === 'seed' && !['potato', 'sweet-potato', 'garlic', 'pineapple', 'banana', 'grapes'].includes(crop.id)) {
    if (lowerTitle.includes('seedling') || lowerTitle.includes('sprout')) return -9999;
  }
  if (stage === 'mature' && (lowerTitle.includes('blossom') || lowerTitle.includes('flowers_of'))) {
    return -9999;
  }

  for (const pen of STAGE_PENALTY[stage]) {
    if (lowerTitle.includes(pen)) score -= 28;
  }
  if (stage === 'seed' && (lowerTitle.includes('samen') || lowerTitle.includes('seeds') || combined.includes('seeds of') || cats.toLowerCase().includes('seeds'))) {
    score += 30;
  }
  if (lowerTitle.endsWith('.jpg') || lowerTitle.endsWith('.jpeg')) score += 6;
  return score;
}

async function resolveStage(crop, stage, destPath) {
  const queries = stage === 'seed' ? crop.seedQ : stage === 'flower' ? crop.flowerQ : crop.matureQ;
  const candidates = [];
  for (const q of queries) {
    candidates.push(...(await searchCommons(q, 16)));
  }
  if (stage !== 'seed') {
    candidates.push(...(await fetchWikipediaPageImages(crop.sci)));
  }

  const byTitle = new Map();
  for (const c of candidates) {
    if (!byTitle.has(c.title)) byTitle.set(c.title, c);
  }

  let ranked = [...byTitle.values()]
    .map((c) => ({ c, score: scoreCandidate(c, crop, stage) }))
    .filter((x) => x.score > -100)
    .sort((a, b) => b.score - a.score);

  if (!ranked.length || ranked[0].score < 45) {
    const fallbackQ = stage === 'seed'
      ? [`${crop.sci} samen`, `${crop.name} seeds`, `${crop.sci} seeds`]
      : stage === 'flower'
        ? [`${crop.sci} flower`, `${crop.name} blossom`, `${crop.sci} inflorescence`]
        : [`${crop.sci} fruit`, `${crop.name} tree`, `${crop.name} harvest`, `${crop.name} crop`];
    for (const q of fallbackQ) {
      for (const c of await searchCommons(q, 18)) {
        if (!byTitle.has(c.title)) byTitle.set(c.title, c);
      }
    }
    for (const c of await fetchWikipediaPageImages(crop.name.split(' ')[0])) {
      if (!byTitle.has(c.title)) byTitle.set(c.title, c);
    }
    ranked = [...byTitle.values()]
      .map((c) => ({ c, score: scoreCandidate(c, crop, stage) }))
      .filter((x) => x.score > -100)
      .sort((a, b) => b.score - a.score);
  }

  for (const { c, score } of ranked.slice(0, 10)) {
    const downloadUrl = c.info.thumburl || c.info.url;
    if (!downloadUrl) continue;
    try {
      const res = await fetch(downloadUrl, { headers: { 'User-Agent': UA } });
      if (!res.ok) continue;
      const buf = Buffer.from(await res.arrayBuffer());
      if (!isValidImageBytes(buf)) continue;
      const hash = sha256(buf);
      if (seenSha.has(hash)) continue;
      seenSha.add(hash);
      seenTitles.add(c.title);
      fs.writeFileSync(destPath, buf);
      return {
        ok: true,
        title: c.title,
        score,
        bytes: buf.length,
        desc: stripHtml(c.info.extmetadata?.ImageDescription?.value || '').slice(0, 140)
      };
    } catch {
      continue;
    }
  }
  return { ok: false };
}

const prevManifestMap = new Map();
if (fs.existsSync('scripts/horticulture-stage-manifest.json')) {
  try {
    const prev = JSON.parse(fs.readFileSync('scripts/horticulture-stage-manifest.json', 'utf8'));
    for (const item of prev.manifest || []) {
      prevManifestMap.set(`${item.id}_${item.stage}`, item);
    }
  } catch {
    // ignore malformed previous manifest
  }
}

const tasks = [];
const manifest = [];
for (const crop of CROPS) {
  for (const stage of ['seed', 'flower', 'mature']) {
    const rel = `/assets/horticulture/${crop.id}_${stage}.jpg`;
    const disk = path.join(OUT_DIR, `${crop.id}_${stage}.jpg`);
    if (fs.existsSync(disk) && fs.statSync(disk).size > 6000) {
      seenSha.add(sha256(fs.readFileSync(disk)));
      const prevEntry = prevManifestMap.get(`${crop.id}_${stage}`);
      if (prevEntry) {
        seenTitles.add(prevEntry.title);
        manifest.push(prevEntry);
      }
      continue;
    }
    tasks.push({ crop, stage, disk, rel });
  }
}

console.log(`Total tasks to fetch: ${tasks.length} (out of ${CROPS.length * 3} slots)`);

const failed = [];
const CONCURRENCY = 4;
let idx = 0;
let done = 0;

async function worker() {
  while (idx < tasks.length) {
    const cur = tasks[idx++];
    const res = await resolveStage(cur.crop, cur.stage, cur.disk);
    done++;
    if (res.ok) {
      manifest.push({ id: cur.crop.id, stage: cur.stage, rel: cur.rel, title: res.title, score: res.score, desc: res.desc });
      if (done % 10 === 0 || res.score < 45) {
        console.log(`[${done}/${tasks.length}] ${cur.rel} <- ${res.title} (score=${res.score})`);
      }
    } else {
      failed.push({ id: cur.crop.id, name: cur.crop.name, sci: cur.crop.sci, stage: cur.stage, rel: cur.rel });
      console.warn(`FAILED: ${cur.rel}`);
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()));
fs.writeFileSync('scripts/horticulture-stage-manifest.json', JSON.stringify({ manifest, failed }, null, 2));
console.log(`Finished! Total in manifest: ${manifest.length}, Failed: ${failed.length}`);
