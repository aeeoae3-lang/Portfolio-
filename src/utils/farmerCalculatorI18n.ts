import { AppLanguage } from './i18n';

export type CalculatorCategoryId =
  | 'seeds-sowing'
  | 'fertilizers-nutrients'
  | 'crop-protection'
  | 'irrigation-water';

export type CalculatorId =
  | 'seed-rate'
  | 'seed-requirement'
  | 'plant-population'
  | 'seed-germination'
  | 'seed-spacing'
  | 'npk-fertilizer'
  | 'fertilizer-quantity'
  | 'fertilizer-bag'
  | 'nutrient-requirement'
  | 'fertilizer-cost'
  | 'pesticide-dose'
  | 'spray-solution'
  | 'spray-tank'
  | 'chemical-quantity'
  | 'irrigation-water'
  | 'drip-irrigation'
  | 'water-pump'
  | 'irrigation-time'
  | 'rainwater-harvesting';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export interface CalculatorHubUiCopy {
  kicker: string;
  title: string;
  subtitle: string;
  backToFarmerCorner: string;
  searchPlaceholder: string;
  clearSearch: string;
  allCategoriesLabel: string;
  calculatorsCountSuffix: string;
  categoriesHeading: string;
  calculatorsHeading: string;
  activeCalculatorBadge: string;
  inputsHeading: string;
  examplesHeading: string;
  loadExampleLabel: string;
  calculateBtn: string;
  resetBtn: string;
  resultsHeading: string;
  primaryOutputLabel: string;
  formulaHeading: string;
  stepsHeading: string;
  advisoryHeading: string;
  emptyPromptTitle: string;
  emptyPromptDesc: string;
  noSearchMatchTitle: string;
  noSearchMatchDesc: string;
  showAllBtn: string;
  soilTestNote: string;
  labelSafetyNote: string;
  expertConsultNote: string;
  cropConfig: {
    heading: string;
    customManualOption: string;
    appliedBadge: string;
    referenceOnlyBadge: string;
    cropProtectionManualNotice: string;
    localWarning: string;
    refSeedRate: string;
    refSpacing: string;
    refNpk: string;
    refWater: string;
  };
  errors: {
    positiveRequired: string;
    nonNegativeRequired: string;
    percentRange: string;
    germinatedExceedsTotal: string;
    atLeastOneFertilizer: string;
    invalidInput: string;
  };
}

export const CALCULATOR_HUB_UI: Record<AppLanguage, CalculatorHubUiCopy> = {
  en: {
    kicker: 'Precision Field Tools · Agrovya',
    title: 'Farmer Calculator Hub',
    subtitle:
      'Accurate, field-ready agricultural calculators across 4 core operations — Seeds & Sowing, Fertilizers & Nutrients, Crop Protection, and Irrigation & Water.',
    backToFarmerCorner: 'Farmer Corner',
    searchPlaceholder: 'Search 19 calculators (Seed Rate, NPK, Drip)...',
    clearSearch: 'Clear search',
    allCategoriesLabel: 'All 4 Categories',
    calculatorsCountSuffix: 'calculators',
    categoriesHeading: '4 Core Farm Categories',
    calculatorsHeading: 'Available Calculators',
    activeCalculatorBadge: 'Active Tool',
    inputsHeading: 'Enter Field Inputs',
    examplesHeading: 'Farmer Worked Examples',
    loadExampleLabel: 'Use Example',
    calculateBtn: 'Calculate',
    resetBtn: 'Reset',
    resultsHeading: 'Calculation Result',
    primaryOutputLabel: 'Calculated Output',
    formulaHeading: 'Agronomic Formula',
    stepsHeading: 'Step-by-Step Calculation',
    advisoryHeading: 'Agronomic & Safety Advisory',
    emptyPromptTitle: 'Ready to Calculate',
    emptyPromptDesc:
      'Enter your field measurements or load a worked farmer example, then click Calculate to inspect results, formula, and step-by-step math.',
    noSearchMatchTitle: 'No Matching Calculators',
    noSearchMatchDesc: 'Try searching for Seed, NPK, Bag, Pesticide, Spray Tank, Drip, Pump, or Rainwater.',
    showAllBtn: 'Show All Calculators',
    soilTestNote:
      'Soil Test Recommended: Actual nutrient doses depend on soil fertility status, crop variety, and organic manure applied. Verify nutrient targets with a recent Soil Health Card or local agriculture extension officer.',
    labelSafetyNote:
      'Product Label Compliance & Safety: Always use ONLY the dosage printed on the registered pesticide/chemical product label. Wear protective gear (gloves, mask, goggles), avoid spraying in high winds or midday heat, observe the Pre-Harvest Interval (PHI), and consult a qualified agronomist or KVK expert.',
    expertConsultNote:
      'Field Verification Note: Results use standard agronomic equations. Consult your local Krishi Vigyan Kendra (KVK) or agricultural specialist for crop-stage and soil-specific adjustments.',
    cropConfig: {
      heading: 'Configurable Crop-Specific Recommendation (Optional)',
      customManualOption: 'Custom Manual Entry (Edit Any Field)',
      appliedBadge: 'Verified baseline loaded from Agrovya Crop Library — editable below',
      referenceOnlyBadge: 'Crop agronomic specs shown below for manual planning',
      cropProtectionManualNotice:
        'Safety Guardrail: Crop Protection calculators NEVER invent or auto-fill pesticide dosages. Enter ONLY the dosage printed on your registered product label.',
      localWarning:
        'Verify with your soil test report, crop growth stage, local rainfall/soil texture, and registered product label before final field application.',
      refSeedRate: 'Seed Rate Spec',
      refSpacing: 'Spacing Spec',
      refNpk: 'NPK Spec',
      refWater: 'Water & Stage Spec'
    },
    errors: {
      positiveRequired: 'Please enter a valid number greater than 0 for:',
      nonNegativeRequired: 'Please enter 0 or a positive number for:',
      percentRange: 'Percentage value must be between 1 and 100 for:',
      germinatedExceedsTotal: 'Germinated seeds cannot be greater than total seeds tested.',
      atLeastOneFertilizer: 'Please enter quantity greater than 0 for at least one fertilizer.',
      invalidInput: 'Please review the highlighted input values and enter valid numbers.'
    }
  },
  hi: {
    kicker: 'सटीक कृषि गणना उपकरण · Agrovya',
    title: 'किसान कैलकुलेटर हब',
    subtitle:
      '4 मुख्य कृषि श्रेणियों — बीज एवं बुवाई, उर्वरक एवं पोषक तत्व, फसल सुरक्षा, और सिंचाई एवं जल प्रबंधन के लिए 19 वैज्ञानिक कैलकुलेटर।',
    backToFarmerCorner: 'किसान कॉर्नर',
    searchPlaceholder: '19 कैलकुलेटर खोजें (बीज दर, NPK, ड्रिप)...',
    clearSearch: 'खोज साफ़ करें',
    allCategoriesLabel: 'सभी 4 श्रेणियाँ',
    calculatorsCountSuffix: 'कैलकुलेटर',
    categoriesHeading: '4 मुख्य कृषि श्रेणियाँ',
    calculatorsHeading: 'उपलब्ध कैलकुलेटर',
    activeCalculatorBadge: 'सक्रिय उपकरण',
    inputsHeading: 'खेत का विवरण दर्ज करें',
    examplesHeading: 'किसान उदाहरण (तुरंत भरें)',
    loadExampleLabel: 'उदाहरण भरें',
    calculateBtn: 'गणना करें',
    resetBtn: 'रीसेट करें',
    resultsHeading: 'गणना परिणाम',
    primaryOutputLabel: 'मुख्य परिणाम',
    formulaHeading: 'कृषि सूत्र',
    stepsHeading: 'चरण-दर-चरण गणना',
    advisoryHeading: 'कृषि एवं सुरक्षा सलाह',
    emptyPromptTitle: 'गणना के लिए तैयार',
    emptyPromptDesc:
      'अपने खेत के मान दर्ज करें या किसान उदाहरण चुनें, फिर परिणाम, सूत्र और चरण-दर-चरण विवरण देखने के लिए "गणना करें" पर क्लिक करें।',
    noSearchMatchTitle: 'कोई कैलकुलेटर नहीं मिला',
    noSearchMatchDesc: 'बीज, NPK, खाद बोरी, कीटनाशक, स्प्रे टैंक, ड्रिप, पंप या वर्षा जल खोजकर देखें।',
    showAllBtn: 'सभी कैलकुलेटर दिखाएं',
    soilTestNote:
      'मृदा परीक्षण सलाह: वास्तविक उर्वरक मात्रा मिट्टी की उर्वरता, फसल की किस्म और गोबर/कम्पोस्ट खाद पर निर्भर करती है। अपनी Soil Health Card या कृषि विशेषज्ञ से पुष्टि अवश्य करें।',
    labelSafetyNote:
      'उत्पाद लेबल एवं सुरक्षा चेतावनी: केवल पंजीकृत कीटनाशक/रसायन के डिब्बे पर लिखी अधिकृत मात्रा का ही उपयोग करें। छिड़काव करते समय दस्ताने, मास्क और चश्मा पहनें, तेज हवा या तेज धूप में छिड़काव न करें, कटाई पूर्व प्रतीक्षा अवधि (PHI) का पालन करें और कृषि विशेषज्ञ/KVK से सलाह लें।',
    expertConsultNote:
      'क्षेत्रीय सत्यापन सूचना: ये परिणाम मानक कृषि विज्ञान सूत्रों पर आधारित हैं। फसल अवस्था और स्थानीय मिट्टी के अनुसार सलाह के लिए नजदीकी कृषि विज्ञान केंद्र (KVK) से संपर्क करें।',
    cropConfig: {
      heading: 'फसल-विशिष्ट अनुशंसा चुनें (वैकल्पिक व संपादन योग्य)',
      customManualOption: 'कस्टम मैनुअल प्रविष्टि (स्वयं मान दर्ज करें)',
      appliedBadge: 'Agrovya फसल डेटाबेस से प्रमाणित आधार मान भरा गया — आप नीचे बदल सकते हैं',
      referenceOnlyBadge: 'फसल के प्रमाणित कृषि संदर्भ नीचे दिए गए हैं',
      cropProtectionManualNotice:
        'सुरक्षा नियम: फसल सुरक्षा कैलकुलेटर कभी भी कीटनाशक की मात्रा स्वतः नहीं भरते। कृपया केवल पंजीकृत उत्पाद लेबल पर लिखी खुराक ही दर्ज करें।',
      localWarning:
        'अंतिम उपयोग से पहले मृदा परीक्षण (Soil Test), फसल की अवस्था, स्थानीय मौसम/मिट्टी और उत्पाद लेबल से मिलान अवश्य करें।',
      refSeedRate: 'बीज दर संदर्भ',
      refSpacing: 'दूरी संदर्भ',
      refNpk: 'NPK संदर्भ',
      refWater: 'सिंचाई व अवस्था संदर्भ'
    },
    errors: {
      positiveRequired: 'कृपया 0 से बड़ी मान्य संख्या दर्ज करें:',
      nonNegativeRequired: 'कृपया 0 या उससे बड़ी संख्या दर्ज करें:',
      percentRange: 'प्रतिशत मान 1 से 100 के बीच होना चाहिए:',
      germinatedExceedsTotal: 'अंकुरित बीजों की संख्या कुल परीक्षण किए गए बीजों से अधिक नहीं हो सकती।',
      atLeastOneFertilizer: 'कृपया कम से कम एक उर्वरक की मात्रा 0 से अधिक दर्ज करें।',
      invalidInput: 'कृपया दर्ज किए गए मानों की जांच करें और सही संख्या लिखें।'
    }
  },
  mr: {
    kicker: 'अचूक शेती गणना साधने · Agrovya',
    title: 'शेतकरी कॅल्क्युलेटर हब',
    subtitle:
      '4 मुख्य शेती विभागांसाठी — बियाणे व पेरणी, खते व अन्नद्रव्ये, पीक संरक्षण आणि सिंचन व पाणी व्यवस्थापन यासाठी 19 शास्त्रीय कॅल्क्युलेटर.',
    backToFarmerCorner: 'शेतकरी कॉर्नर',
    searchPlaceholder: '19 कॅल्क्युलेटर शोधा (बियाणे दर, NPK, ठिबक)...',
    clearSearch: 'शोध साफ करा',
    allCategoriesLabel: 'सर्व 4 विभाग',
    calculatorsCountSuffix: 'कॅल्क्युलेटर',
    categoriesHeading: '4 मुख्य शेती विभाग',
    calculatorsHeading: 'उपलब्ध कॅल्क्युलेटर',
    activeCalculatorBadge: 'सक्रिय साधन',
    inputsHeading: 'शेताची माहिती भरा',
    examplesHeading: 'शेतकरी उदाहरणे',
    loadExampleLabel: 'उदाहरण वापरा',
    calculateBtn: 'गणना करा',
    resetBtn: 'रीसेट करा',
    resultsHeading: 'गणना निकाल',
    primaryOutputLabel: 'मुख्य निकाल',
    formulaHeading: 'कृषी सूत्र',
    stepsHeading: 'टप्प्याटप्प्याने गणना',
    advisoryHeading: 'कृषी व सुरक्षितता सल्ला',
    emptyPromptTitle: 'गणनेसाठी तयार',
    emptyPromptDesc:
      'शेताची मापे भरा किंवा शेतकरी उदाहरण निवडा, नंतर अचूक निकाल, सूत्र आणि पायरी-दर-पायरी माहिती पाहण्यासाठी "गणना करा" दाबा.',
    noSearchMatchTitle: 'जुळणारे कॅल्क्युलेटर सापडले नाहीत',
    noSearchMatchDesc: 'बियाणे, NPK, गोणी, कीटकनाशक, स्प्रे टँक, ठिबक, पंप किंवा पावसाचे पाणी शोधून पहा.',
    showAllBtn: 'सर्व कॅल्क्युलेटर पहा',
    soilTestNote:
      'माती परीक्षण सल्ला: खतांची अचूक मात्रा जमिनीतील अन्नद्रव्ये, पीक वाण आणि सेंद्रिय खतावर अवलंबून असते. कृपया माती परीक्षण अहवाल किंवा कृषी तज्ज्ञांचा सल्ला घ्या.',
    labelSafetyNote:
      'लेबल पालन व सुरक्षितता सूचना: नेहमी नोंदणीकृत कीटकनाशक/औषधाच्या बाटलीवरील अधिकृत मात्रेनुसारच वापर करा. फवारणी करताना हातमोजे, मास्क आणि चष्मा वापरा, जोरदार वारा किंवा तीव्र उन्हात फवारणी टाळा, काढणीपूर्व कालावधी (PHI) पाळा आणि कृषी अधिकारी किंवा KVK तज्ज्ञांचा सल्ला घ्या.',
    expertConsultNote:
      'क्षेत्रीय पडताळणी सूचना: ही गणना प्रमाणित कृषी सूत्रांवर आधारित आहे. पिकाच्या अवस्थेनुसार आणि जमिनीनुसार मार्गदर्शनासाठी जवळच्या कृषी विज्ञान केंद्राशी (KVK) संपर्क साधा.',
    cropConfig: {
      heading: 'पीकनिहाय शिफारस निवडा (पर्यायी व बदलण्यायोग्य)',
      customManualOption: 'स्वतःची माहिती भरा (कस्टम नोंदी)',
      appliedBadge: 'Agrovya पीक डेटाबेसमधून प्रमाणित मूळ माप भरले — खाली बदलता येईल',
      referenceOnlyBadge: 'पिकाचा प्रमाणित कृषी संदर्भ खाली दिला आहे',
      cropProtectionManualNotice:
        'सुरक्षा नियम: पीक संरक्षण कॅल्क्युलेटर कधीही कीटकनाशक मात्रा स्वतः भरत नाहीत. फक्त नोंदणीकृत उत्पाद लेबलवरील प्रमाणच भरा.',
      localWarning:
        'शेतात वापरण्यापूर्वी माती परीक्षण अहवाल, पिकाची वाढ अवस्था, स्थानिक पाऊस/जमीन आणि उत्पाद लेबल नक्की तपासा.',
      refSeedRate: 'बियाणे दर संदर्भ',
      refSpacing: 'अंतर संदर्भ',
      refNpk: 'NPK संदर्भ',
      refWater: 'पाणी व अवस्था संदर्भ'
    },
    errors: {
      positiveRequired: 'कृपया 0 पेक्षा मोठी वैध संख्या भरा:',
      nonNegativeRequired: 'कृपया 0 किंवा धन संख्या भरा:',
      percentRange: 'टक्केवारी मूल्य 1 ते 100 दरम्यान असावे:',
      germinatedExceedsTotal: 'उगवलेल्या बियाण्यांची संख्या एकूण तपासलेल्या बियाण्यांपेक्षा जास्त असू शकत नाही.',
      atLeastOneFertilizer: 'कृपया किमान एका खताची मात्रा 0 पेक्षा जास्त भरा.',
      invalidInput: 'कृपया भरलेल्या संख्या तपासा आणि वैध मूल्ये प्रविष्ट करा.'
    }
  }
};

export const CATEGORY_COPY: Record<
  CalculatorCategoryId,
  {
    title: LocalizedText;
    shortDesc: LocalizedText;
  }
> = {
  'seeds-sowing': {
    title: {
      en: 'Seeds & Sowing',
      hi: 'बीज एवं बुवाई',
      mr: 'बियाणे व पेरणी'
    },
    shortDesc: {
      en: 'Seed rate adjustment, total seed need, germination %, plant stand & spacing.',
      hi: 'बीज दर, कुल बीज आवश्यकता, अंकुरण %, पौध संख्या व दूरी की गणना।',
      mr: 'बियाणे दर, एकूण बियाणे गरज, उगवण %, रोपांची संख्या व अंतराची गणना.'
    }
  },
  'fertilizers-nutrients': {
    title: {
      en: 'Fertilizers & Nutrients',
      hi: 'उर्वरक एवं पोषक तत्व',
      mr: 'खते व अन्नद्रव्ये'
    },
    shortDesc: {
      en: 'Urea/DAP/MOP nutrient conversion, bag counts, nutrient audit & input cost.',
      hi: 'यूरिया/DAP/MOP मात्रा, खाद की बोरियाँ, शुद्ध पोषक तत्व व खर्च गणना।',
      mr: 'युरिया/DAP/MOP प्रमाण, खत गोण्या, शुद्ध अन्नद्रव्ये व खर्चाची गणना.'
    }
  },
  'crop-protection': {
    title: {
      en: 'Crop Protection',
      hi: 'फसल सुरक्षा',
      mr: 'पीक संरक्षण'
    },
    shortDesc: {
      en: 'Label-dose chemical measurement, spray water volume & tank refill planning.',
      hi: 'लेबल अनुसार कीटनाशक मात्रा, छिड़काव पानी व स्प्रे टैंक गणना।',
      mr: 'लेबलनुसार औषध प्रमाण, फवारणी पाणी व स्प्रे टँक नियोजन.'
    }
  },
  'irrigation-water': {
    title: {
      en: 'Irrigation & Water',
      hi: 'सिंचाई एवं जल प्रबंधन',
      mr: 'सिंचन व पाणी व्यवस्थापन'
    },
    shortDesc: {
      en: 'Crop water volume, drip emitters, pump runtime, irrigation time & rainwater.',
      hi: 'सिंचाई जल मात्रा, ड्रिप सिंचाई, पंप समय, सिंचाई अवधि व वर्षा जल संचयन।',
      mr: 'सिंचन पाणी गरज, ठिबक सिंचन, पंप वेळ, सिंचन कालावधी व पावसाचे पाणी.'
    }
  }
};

export interface CalculatorMetaCopy {
  title: LocalizedText;
  shortDesc: LocalizedText;
  keywords: LocalizedText;
  formulaText: LocalizedText;
  exampleTitles: [LocalizedText, LocalizedText];
}

export const CALCULATOR_COPY: Record<CalculatorId, CalculatorMetaCopy> = {
  'seed-rate': {
    title: {
      en: 'Seed Rate Calculator',
      hi: 'बीज दर कैलकुलेटर',
      mr: 'बियाणे दर कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Adjust standard seed rate using actual germination %, seed purity %, and gap-filling allowance.',
      hi: 'वास्तविक अंकुरण %, शुद्धता % और अतिरिक्त सुरक्षा अंतर के अनुसार सही बीज दर निकालें।',
      mr: 'प्रत्यक्ष उगवण %, बियाणे शुद्धता % आणि अतिरिक्त तूट यानुसार अचूक बियाणे दर काढा.'
    },
    keywords: {
      en: 'seed rate germination purity pls sowing adjusted kg acre',
      hi: 'बीज दर अंकुरण शुद्धता बुवाई किलोग्राम एकड़',
      mr: 'बियाणे दर उगवण शुद्धता पेरणी किलो एकर'
    },
    formulaText: {
      en: 'PLS % = (Germination % × Purity %) / 100; Adjusted Seed Rate = Recommended Rate × (100 / PLS %) × (1 + Margin % / 100)',
      hi: 'PLS % = (अंकुरण % × शुद्धता %) / 100; समायोजित बीज दर = अनुशंसित दर × (100 / PLS %) × (1 + अतिरिक्त % / 100)',
      mr: 'PLS % = (उगवण % × शुद्धता %) / 100; समायोजित बियाणे दर = शिफारस दर × (100 / PLS %) × (1 + वाढीव % / 100)'
    },
    exampleTitles: [
      {
        en: 'Wheat (85% Germination)',
        hi: 'गेहूँ (85% अंकुरण)',
        mr: 'गहू (85% उगवण)'
      },
      {
        en: 'Soybean (75% Germination)',
        hi: 'सोयाबीन (75% अंकुरण)',
        mr: 'सोयाबीन (75% उगवण)'
      }
    ]
  },
  'seed-requirement': {
    title: {
      en: 'Seed Requirement Calculator',
      hi: 'कुल बीज आवश्यकता कैलकुलेटर',
      mr: 'एकूण बियाणे गरज कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Calculate exact total seed weight needed for your field area with optional resowing buffer.',
      hi: 'अपने खेत के क्षेत्रफल और बीज दर के आधार पर कुल आवश्यक बीज की मात्रा जानें।',
      mr: 'शेताच्या क्षेत्रफळानुसार आणि बियाणे दरानुसार एकूण लागणाऱ्या बियाण्यांचे वजन काढा.'
    },
    keywords: {
      en: 'total seed requirement field area quantity bags sowing',
      hi: 'कुल बीज आवश्यकता क्षेत्रफल मात्रा बोरी बुवाई',
      mr: 'एकूण बियाणे गरज क्षेत्रफळ प्रमाण गोणी पेरणी'
    },
    formulaText: {
      en: 'Total Seed (kg) = Area (ha) × Seed Rate (kg/ha) × (1 + Buffer % / 100)',
      hi: 'कुल बीज (किग्रा) = क्षेत्रफल (हेक्टेयर) × बीज दर (किग्रा/हे.) × (1 + बफर % / 100)',
      mr: 'एकूण बियाणे (किलो) = क्षेत्रफळ (हेक्टर) × बियाणे दर (किलो/हे.) × (1 + अतिरिक्त % / 100)'
    },
    exampleTitles: [
      {
        en: 'Soybean — 3.5 Acres',
        hi: 'सोयाबीन — 3.5 एकड़',
        mr: 'सोयाबीन — 3.5 एकर'
      },
      {
        en: 'Paddy — 2 Hectares',
        hi: 'धान — 2 हेक्टेयर',
        mr: 'भात — 2 हेक्टर'
      }
    ]
  },
  'plant-population': {
    title: {
      en: 'Plant Population Calculator',
      hi: 'पौध संख्या (प्लांट पॉपुलेशन) कैलकुलेटर',
      mr: 'रोपांची संख्या कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Estimate theoretical and surviving plant stand per field, per acre, and per hectare from crop geometry.',
      hi: 'कतार से कतार और पौधे से पौधे की दूरी से खेत में कुल पौधों की संख्या ज्ञात करें।',
      mr: 'दोन ओळीतील व दोन रोपांतील अंतरावरून शेतातील एकूण रोपांची संख्या मोजा.'
    },
    keywords: {
      en: 'plant population stand spacing row geometry density plants',
      hi: 'पौध संख्या दूरी कतार घनत्व पौधे',
      mr: 'रोपांची संख्या अंतर ओळ घनता झाडे'
    },
    formulaText: {
      en: 'Theoretical Stand = Area (m²) / (Row Spacing (m) × Plant Spacing (m)); Effective Stand = Theoretical × (Survival % / 100)',
      hi: 'सैद्धांतिक पौधे = क्षेत्रफल (मी²) / (कतार दूरी (मी) × पौध दूरी (मी)); प्रभावी पौधे = सैद्धांतिक × (जीवितता % / 100)',
      mr: 'एकूण रोपे = क्षेत्रफळ (चौ.मी.) / (ओळ अंतर (मी) × रोप अंतर (मी)); प्रभावी रोपे = एकूण रोपे × (टिकाव % / 100)'
    },
    exampleTitles: [
      {
        en: 'Cotton (90 × 45 cm)',
        hi: 'कपास (90 × 45 सेमी)',
        mr: 'कापूस (90 × 45 सेमी)'
      },
      {
        en: 'Maize (60 × 20 cm)',
        hi: 'मक्का (60 × 20 सेमी)',
        mr: 'मका (60 × 20 सेमी)'
      }
    ]
  },
  'seed-germination': {
    title: {
      en: 'Seed Germination Percentage Calculator',
      hi: 'बीज अंकुरण प्रतिशत कैलकुलेटर',
      mr: 'बियाणे उगवण टक्केवारी कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Compute germination percentage from your home rag-doll or sand test and compare against seed quality standards.',
      hi: 'बीज अंकुरण परीक्षण से अंकुरण प्रतिशत निकालें और बीज गुणवत्ता की जांच करें।',
      mr: 'घरगुती उगवण चाचणीवरून उगवण टक्केवारी काढा आणि बियाणे दर्जा तपासा.'
    },
    keywords: {
      en: 'seed germination percentage test viability sprouted quality',
      hi: 'बीज अंकुरण प्रतिशत जांच गुणवत्ता',
      mr: 'बियाणे उगवण टक्केवारी चाचणी गुणवत्ता'
    },
    formulaText: {
      en: 'Germination % = (Normal Germinated Seeds / Total Seeds Tested) × 100',
      hi: 'अंकुरण % = (सामान्य अंकुरित बीज / कुल परीक्षित बीज) × 100',
      mr: 'उगवण % = (निरोगी उगवलेले बियाणे / एकूण तपासलेले बियाणे) × 100'
    },
    exampleTitles: [
      {
        en: 'Chickpea (86 / 100 Sprouted)',
        hi: 'चना (100 में 86 अंकुरित)',
        mr: 'हरभरा (100 पैकी 86 उगवलेले)'
      },
      {
        en: 'Low-Vigor Lot (132 / 200)',
        hi: 'कमजोर बीज (200 में 132)',
        mr: 'कमी उगवण लॉट (200 पैकी 132)'
      }
    ]
  },
  'seed-spacing': {
    title: {
      en: 'Seed Spacing Calculator',
      hi: 'बीज दूरी (स्पेसिंग) कैलकुलेटर',
      mr: 'बियाणे अंतर कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Find exact plant-to-plant spacing and seeds per 10-meter row needed to achieve a target plant population.',
      hi: 'लक्षित पौध संख्या पाने के लिए पौधे से पौधे की दूरी और प्रति 10 मीटर कतार में बीज संख्या निकालें।',
      mr: 'इच्छित रोप संख्या मिळवण्यासाठी दोन बियांतील अंतर आणि प्रति 10 मीटर ओळीतील बियांची संख्या काढा.'
    },
    keywords: {
      en: 'seed spacing plant to plant row distance target population',
      hi: 'बीज दूरी पौधा अंतर कतार लक्षित संख्या',
      mr: 'बियाणे अंतर दोन झाडांतील अंतर ओळ पेरणी'
    },
    formulaText: {
      en: 'Area per Hill (m²) = 10,000 / Target Population per ha; Plant Spacing (cm) = (Area per Hill / Row Spacing (m)) × 100',
      hi: 'प्रति पौधा क्षेत्र (मी²) = 10,000 / लक्षित पौधे प्रति हे.; पौध दूरी (सेमी) = (प्रति पौधा क्षेत्र / कतार दूरी (मी)) × 100',
      mr: 'प्रति रोप क्षेत्र (चौ.मी.) = 10,000 / प्रति हेक्टर रोप संख्या; रोप अंतर (सेमी) = (प्रति रोप क्षेत्र / ओळ अंतर (मी)) × 100'
    },
    exampleTitles: [
      {
        en: 'Maize — 75,000 plants/ha',
        hi: 'मक्का — 75,000 पौधे/हे.',
        mr: 'मका — 75,000 रोपे/हे.'
      },
      {
        en: 'Okra — 30,000 plants/acre',
        hi: 'भिंडी — 30,000 पौधे/एकड़',
        mr: 'भेंडी — 30,000 रोपे/एकर'
      }
    ]
  },
  'npk-fertilizer': {
    title: {
      en: 'NPK Fertilizer Calculator',
      hi: 'NPK उर्वरक कैलकुलेटर',
      mr: 'NPK खत कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Convert N:P₂O₅:K₂O nutrient recommendations into exact Urea, DAP/SSP, and MOP quantities with N-credit accounting.',
      hi: 'N:P₂O₅:K₂O की अनुशंसित मात्रा को यूरिया, DAP/SSP और MOP की सटीक मात्रा में बदलें।',
      mr: 'शिफारस केलेली N:P₂O₅:K₂O मात्रा अचूक युरिया, DAP/SSP आणि MOP खतांमध्ये रूपांतरित करा.'
    },
    keywords: {
      en: 'npk urea dap ssp mop nitrogen phosphorus potash fertilizer',
      hi: 'NPK यूरिया डीएपी एसएसपी एमओपी नाइट्रोजन फास्फोरस पोटाश खाद',
      mr: 'NPK युरिया डीएपी एसएसपी एमओपी नत्र स्फुरद पालाश खत'
    },
    formulaText: {
      en: 'DAP = P₂O₅ / 0.46 (or SSP = P₂O₅ / 0.16); Remaining N = Total N − (DAP × 0.18); Urea = Remaining N / 0.46; MOP = K₂O / 0.60',
      hi: 'DAP = P₂O₅ / 0.46 (या SSP = P₂O₅ / 0.16); शेष N = कुल N − (DAP × 0.18); यूरिया = शेष N / 0.46; MOP = K₂O / 0.60',
      mr: 'DAP = P₂O₅ / 0.46 (किंवा SSP = P₂O₅ / 0.16); उर्वरित N = एकूण N − (DAP × 0.18); युरिया = उर्वरित N / 0.46; MOP = K₂O / 0.60'
    },
    exampleTitles: [
      {
        en: 'Paddy 100:50:50 kg/ha (DAP)',
        hi: 'धान 100:50:50 किग्रा/हे. (DAP)',
        mr: 'भात 100:50:50 किलो/हे. (DAP)'
      },
      {
        en: 'Soybean 12:24:12 kg/acre (SSP)',
        hi: 'सोयाबीन 12:24:12 किग्रा/एकड़ (SSP)',
        mr: 'सोयाबीन 12:24:12 किलो/एकर (SSP)'
      }
    ]
  },
  'fertilizer-quantity': {
    title: {
      en: 'Fertilizer Quantity Calculator',
      hi: 'उर्वरक मात्रा कैलकुलेटर',
      mr: 'खत प्रमाण कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Calculate exact commercial fertilizer weight needed for any nutrient requirement based on fertilizer nutrient %.',
      hi: 'किसी भी खाद के पोषक प्रतिशत (जैसे 46% यूरिया, 16% SSP) के आधार पर कुल खाद मात्रा निकालें।',
      mr: 'खतामधील अन्नद्रव्यांच्या टक्केवारीनुसार (उदा. 46% युरिया, 16% SSP) एकूण खताचे वजन काढा.'
    },
    keywords: {
      en: 'fertilizer quantity dose nutrient percentage grade urea ssp zinc',
      hi: 'उर्वरक मात्रा खुराक पोषक प्रतिशत यूरिया जिंक',
      mr: 'खत प्रमाण मात्रा अन्नद्रव्य टक्केवारी युरिया झिंक'
    },
    formulaText: {
      en: 'Fertilizer Quantity (kg) = (Area × Nutrient Dose × 100) / Fertilizer Nutrient Content (%)',
      hi: 'उर्वरक मात्रा (किग्रा) = (क्षेत्रफल × पोषक मात्रा × 100) / खाद में पोषक तत्व (%)',
      mr: 'खत प्रमाण (किलो) = (क्षेत्रफळ × अन्नद्रव्य मात्रा × 100) / खतातील अन्नद्रव्य (%)'
    },
    exampleTitles: [
      {
        en: 'Urea (46% N) for 2 Acres',
        hi: '2 एकड़ के लिए यूरिया (46% N)',
        mr: '2 एकरासाठी युरिया (46% N)'
      },
      {
        en: 'SSP (16% P₂O₅) for 1 Hectare',
        hi: '1 हेक्टेयर के लिए SSP (16%)',
        mr: '1 हेक्टरसाठी SSP (16%)'
      }
    ]
  },
  'fertilizer-bag': {
    title: {
      en: 'Fertilizer Bag Calculator',
      hi: 'उर्वरक बोरी (बैग) कैलकुलेटर',
      mr: 'खत गोणी (बॅग) कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Convert field fertilizer rate into exact 45 kg, 50 kg, 25 kg, or 10 kg bags to order cleanly.',
      hi: 'खेत की खाद आवश्यकता को 45 किग्रा, 50 किग्रा या 25 किग्रा की बोरियों की सटीक संख्या में बदलें।',
      mr: 'शेतासाठी लागणाऱ्या खताचे रूपांतर 45 किलो, 50 किलो किंवा 25 किलो गोण्यांच्या संख्येत करा.'
    },
    keywords: {
      en: 'fertilizer bags count 45kg 50kg urea dap purchase',
      hi: 'उर्वरक बोरी बैग 45 किग्रा 50 किग्रा संख्या',
      mr: 'खत गोणी बॅग 45 किलो 50 किलो संख्या'
    },
    formulaText: {
      en: 'Total Weight (kg) = Area × Dose; Exact Bags = Total Weight (kg) / Bag Weight (kg); Purchase Bags = ceil(Exact Bags)',
      hi: 'कुल वजन (किग्रा) = क्षेत्रफल × दर; कुल बोरियाँ = कुल वजन / एक बोरी का वजन',
      mr: 'एकूण वजन (किलो) = क्षेत्रफळ × दर; एकूण गोण्या = एकूण वजन / एका गोणीचे वजन'
    },
    exampleTitles: [
      {
        en: 'Urea 45 kg Bags — 5 Acres',
        hi: 'यूरिया 45 किग्रा बोरी — 5 एकड़',
        mr: 'युरिया 45 किलो गोणी — 5 एकर'
      },
      {
        en: 'DAP 50 kg Bags — 2 Hectares',
        hi: 'DAP 50 किग्रा बोरी — 2 हेक्टेयर',
        mr: 'DAP 50 किलो गोणी — 2 हेक्टर'
      }
    ]
  },
  'nutrient-requirement': {
    title: {
      en: 'Nutrient Requirement Calculator',
      hi: 'पोषक तत्व आपूर्ति कैलकुलेटर',
      mr: 'अन्नद्रव्य पुरवठा कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Check how many kg of pure N, P₂O₅, and K₂O your chosen fertilizer weight and NPK grade actually deliver to the crop.',
      hi: 'दी गई खाद की मात्रा और NPK ग्रेड से खेत को मिलने वाले शुद्ध N, P₂O₅ और K₂O पोषक तत्व जानें।',
      mr: 'वापरलेल्या खताचे वजन आणि NPK ग्रेडवरून पिकाला मिळणारे शुद्ध N, P₂O₅ आणि K₂O काढा.'
    },
    keywords: {
      en: 'nutrient requirement pure npk content supplied complex 12 32 16 19 19 19',
      hi: 'पोषक तत्व शुद्ध NPK मात्रा ग्रेड',
      mr: 'अन्नद्रव्य शुद्ध NPK प्रमाण ग्रेड'
    },
    formulaText: {
      en: 'Pure Nutrient (kg) = Fertilizer Weight (kg) × (Nutrient Grade % / 100); Rate/ha = Pure Nutrient / Area (ha)',
      hi: 'शुद्ध पोषक तत्व (किग्रा) = खाद वजन (किग्रा) × (ग्रेड % / 100)',
      mr: 'शुद्ध अन्नद्रव्य (किलो) = खत वजन (किलो) × (ग्रेड % / 100)'
    },
    exampleTitles: [
      {
        en: '100 kg NPK 12:32:16 on 1 Acre',
        hi: '1 एकड़ में 100 किग्रा NPK 12:32:16',
        mr: '1 एकरावर 100 किलो NPK 12:32:16'
      },
      {
        en: '150 kg 19:19:19 on 1 Hectare',
        hi: '1 हेक्टेयर में 150 किग्रा 19:19:19',
        mr: '1 हेक्टरवर 150 किलो 19:19:19'
      }
    ]
  },
  'fertilizer-cost': {
    title: {
      en: 'Fertilizer Cost Calculator',
      hi: 'उर्वरक लागत कैलकुलेटर',
      mr: 'खत खर्च कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Estimate total fertilizer expenditure, cost per acre, and cost per hectare across Urea, DAP, and MOP/Complex bags.',
      hi: 'यूरिया, DAP और MOP/कम्प्लेक्स बोरियों की कीमत से कुल खाद खर्च, प्रति एकड़ और प्रति हेक्टेयर लागत निकालें।',
      mr: 'युरिया, DAP आणि MOP/मिश्र खत गोण्यांच्या किमतीवरून एकूण खत खर्च व प्रति एकर खर्च काढा.'
    },
    keywords: {
      en: 'fertilizer cost price bag budget rupees acre hectare',
      hi: 'उर्वरक लागत कीमत बोरी खर्च रुपये एकड़',
      mr: 'खत खर्च किंमत गोणी बजेट रुपये एकर'
    },
    formulaText: {
      en: 'Total Cost = (Urea Bags × Price) + (DAP Bags × Price) + (MOP Bags × Price); Cost/Acre = Total Cost / Area (acres)',
      hi: 'कुल खर्च = (यूरिया × दर) + (DAP × दर) + (MOP × दर); प्रति एकड़ खर्च = कुल खर्च / क्षेत्रफल (एकड़)',
      mr: 'एकूण खर्च = (युरिया × दर) + (DAP × दर) + (MOP × दर); प्रति एकर खर्च = एकूण खर्च / क्षेत्रफळ (एकर)'
    },
    exampleTitles: [
      {
        en: '3-Acre Kharif Basal Dose',
        hi: '3 एकड़ खरीफ बेसल खाद खर्च',
        mr: '3 एकर खरीप बेसल खत खर्च'
      },
      {
        en: '1-Hectare Irrigated Wheat',
        hi: '1 हेक्टेयर सिंचित गेहूँ',
        mr: '1 हेक्टर बागायती गहू'
      }
    ]
  },
  'pesticide-dose': {
    title: {
      en: 'Pesticide Dose Calculator',
      hi: 'कीटनाशक मात्रा कैलकुलेटर',
      mr: 'कीटकनाशक मात्रा कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Calculate exact pesticide or fungicide product quantity and packs needed using the approved product label rate.',
      hi: 'उत्पाद लेबल पर लिखी अनुशंसित दर के अनुसार कुल कीटनाशक मात्रा और बोतलों की संख्या निकालें।',
      mr: 'अधिकृत उत्पाद लेबलवरील मात्रेनुसार एकूण कीटकनाशक प्रमाण व पॅकची संख्या काढा.'
    },
    keywords: {
      en: 'pesticide dose fungicide herbicide label ml acre pack',
      hi: 'कीटनाशक फफूंदनाशी मात्रा लेबल मिली एकड़',
      mr: 'कीटकनाशक बुरशीनाशक मात्रा लेबल मिली एकर'
    },
    formulaText: {
      en: 'Total Product = Field Area × Approved Label Dose per Unit Area; Packs = Total Product / Pack Size',
      hi: 'कुल उत्पाद = खेत का क्षेत्रफल × लेबल पर दी गई दर; पैक = कुल उत्पाद / पैक आकार',
      mr: 'एकूण औषध = शेताचे क्षेत्रफळ × लेबलवरील अधिकृत दर; पॅक = एकूण औषध / पॅक माप'
    },
    exampleTitles: [
      {
        en: '2.5 Acres @ 400 mL/acre Label Rate',
        hi: '2.5 एकड़ @ 400 मिली/एकड़ लेबल दर',
        mr: '2.5 एकर @ 400 मिली/एकर लेबल दर'
      },
      {
        en: '1.5 Hectares @ 1000 g/ha',
        hi: '1.5 हेक्टेयर @ 1000 ग्राम/हे.',
        mr: '1.5 हेक्टर @ 1000 ग्रॅम/हे.'
      }
    ]
  },
  'spray-solution': {
    title: {
      en: 'Spray Solution Calculator',
      hi: 'छिड़काव घोल (स्प्रे सॉल्यूशन) कैलकुलेटर',
      mr: 'फवारणी द्रावण कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Calculate total clean spray water volume needed for your crop stage and field area before mixing chemicals.',
      hi: 'रसायन मिलाने से पहले खेत के क्षेत्रफल और छिड़काव दर के अनुसार कुल पानी की आवश्यकता जानें।',
      mr: 'औषध मिसळण्यापूर्वी शेताचे क्षेत्रफळ आणि फवारणी दरानुसार एकूण लागणारे पाणी मोजा.'
    },
    keywords: {
      en: 'spray solution water volume liters acre foliar sprayer',
      hi: 'छिड़काव घोल पानी लीटर एकड़ स्प्रे',
      mr: 'फवारणी द्रावण पाणी लिटर एकर पंप'
    },
    formulaText: {
      en: 'Total Spray Water (L) = Area × Spray Volume Rate (L/unit) × (1 + Mixing Reserve % / 100)',
      hi: 'कुल छिड़काव जल (लीटर) = क्षेत्रफल × छिड़काव दर × (1 + अतिरिक्त % / 100)',
      mr: 'एकूण फवारणी पाणी (लिटर) = क्षेत्रफळ × फवारणी दर × (1 + राखीव % / 100)'
    },
    exampleTitles: [
      {
        en: '3 Acres @ 200 L/acre',
        hi: '3 एकड़ @ 200 लीटर/एकड़',
        mr: '3 एकर @ 200 लिटर/एकर'
      },
      {
        en: '1 Hectare @ 500 L/ha',
        hi: '1 हेक्टेयर @ 500 लीटर/हे.',
        mr: '1 हेक्टर @ 500 लिटर/हे.'
      }
    ]
  },
  'spray-tank': {
    title: {
      en: 'Spray Tank Calculator',
      hi: 'स्प्रे टैंक कैलकुलेटर',
      mr: 'स्प्रे टँक कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Find exact sprayer tank refills, dose per full tank, and exact chemical for a partial last tank.',
      hi: 'कुल स्प्रे टैंकों की संख्या, प्रति पूर्ण टैंक खुराक और अंतिम आधे/आंशिक टैंक की सटीक दवा मात्रा निकालें।',
      mr: 'एकूण पंप फेऱ्या, प्रति पूर्ण टाकी औषध मात्रा आणि शेवटच्या अपूर्ण टाकीसाठी अचूक प्रमाण काढा.'
    },
    keywords: {
      en: 'spray tank knapsack 15L 16L refills dose per tank sprayer',
      hi: 'स्प्रे टैंक पंप 15 लीटर 16 लीटर खुराक',
      mr: 'स्प्रे टँक पंप 15 लिटर 16 लिटर प्रमाण'
    },
    formulaText: {
      en: 'Tank Count = Total Water (L) / Tank Capacity (L); Dose per Tank = Tank Capacity (L) × Label Concentration (mL or g / L)',
      hi: 'टैंक संख्या = कुल पानी (लीटर) / टैंक क्षमता (लीटर); प्रति टैंक खुराक = टैंक क्षमता × लेबल सांद्रता',
      mr: 'टाक्यांची संख्या = एकूण पाणी (लिटर) / टाकी क्षमता (लिटर); प्रति टाकी मात्रा = टाकी क्षमता × लेबल प्रमाण'
    },
    exampleTitles: [
      {
        en: '200 L Water / 16 L Knapsack',
        hi: '200 लीटर पानी / 16 लीटर पंप',
        mr: '200 लिटर पाणी / 16 लिटर पंप'
      },
      {
        en: '450 L Water / 15 L Sprayer',
        hi: '450 लीटर पानी / 15 लीटर पंप',
        mr: '450 लिटर पाणी / 15 लिटर पंप'
      }
    ]
  },
  'chemical-quantity': {
    title: {
      en: 'Chemical Quantity Calculator',
      hi: 'रसायन मात्रा कैलकुलेटर',
      mr: 'रासायनिक औषध प्रमाण कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Convert label instructions in mL/L, g/L, percentage (%), or ppm into exact chemical measurement for any water volume.',
      hi: 'mL/L, g/L, प्रतिशत (%) या ppm में दिए गए लेबल निर्देश को किसी भी पानी की मात्रा के लिए सटीक माप में बदलें।',
      mr: 'mL/L, g/L, टक्केवारी (%) किंवा ppm मधील लेबल सूचनांचे अचूक औषध मापात रूपांतर करा.'
    },
    keywords: {
      en: 'chemical quantity concentration percent solution ppm ml per liter',
      hi: 'रसायन मात्रा सांद्रता प्रतिशत ppm मिली प्रति लीटर',
      mr: 'रासायनिक प्रमाण टक्केवारी द्रावण ppm मिली प्रति लिटर'
    },
    formulaText: {
      en: 'Dose (mL or g/L): Water × Dose; % Solution: Water × (% × 10); PPM: (Water × ppm) / 1000',
      hi: 'mL/L: पानी × दर; % घोल: पानी × (% × 10); PPM: (पानी × ppm) / 1000',
      mr: 'mL/L: पाणी × प्रमाण; % द्रावण: पाणी × (% × 10); PPM: (पाणी × ppm) / 1000'
    },
    exampleTitles: [
      {
        en: '0.25% Solution in 150 L Water',
        hi: '150 लीटर पानी में 0.25% घोल',
        mr: '150 लिटर पाण्यात 0.25% द्रावण'
      },
      {
        en: '500 ppm in 100 L Tank',
        hi: '100 लीटर टैंक में 500 ppm',
        mr: '100 लिटर टाकीत 500 ppm'
      }
    ]
  },
  'irrigation-water': {
    title: {
      en: 'Irrigation Water Requirement Calculator',
      hi: 'सिंचाई जल आवश्यकता कैलकुलेटर',
      mr: 'सिंचन पाणी गरज कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Calculate net and gross irrigation water volume in Liters and Cubic Meters accounting for application efficiency.',
      hi: 'खेत के क्षेत्रफल, सिंचाई गहराई (mm) और दक्षता % के आधार पर शुद्ध और कुल पानी की मात्रा (लीटर व घन मीटर) निकालें।',
      mr: 'शेताचे क्षेत्रफळ, पाण्याची खोली (mm) आणि कार्यक्षमता % यावरून निव्वळ व एकूण पाणी मोजा.'
    },
    keywords: {
      en: 'irrigation water requirement liters cubic meters depth efficiency flood sprinkler drip',
      hi: 'सिंचाई पानी आवश्यकता लीटर घन मीटर गहराई दक्षता',
      mr: 'सिंचन पाणी गरज लिटर घन मीटर खोली कार्यक्षमता'
    },
    formulaText: {
      en: 'Net Water (L) = Area (m²) × Depth (mm); Gross Water (L) = Net Water (L) / (Application Efficiency % / 100)',
      hi: 'शुद्ध जल (लीटर) = क्षेत्रफल (मी²) × गहराई (मिमी); कुल जल = शुद्ध जल / (दक्षता % / 100)',
      mr: 'निव्वळ पाणी (लिटर) = क्षेत्रफळ (चौ.मी.) × खोली (मिमी); एकूण पाणी = निव्वळ पाणी / (कार्यक्षमता % / 100)'
    },
    exampleTitles: [
      {
        en: '1 Acre, 50 mm (Sprinkler 75%)',
        hi: '1 एकड़, 50 मिमी (स्प्रिंकलर 75%)',
        mr: '1 एकर, 50 मिमी (तुषार 75%)'
      },
      {
        en: '1 Hectare, 60 mm (Surface 60%)',
        hi: '1 हेक्टेयर, 60 मिमी (सतही 60%)',
        mr: '1 हेक्टर, 60 मिमी (सपाट 60%)'
      }
    ]
  },
  'drip-irrigation': {
    title: {
      en: 'Drip Irrigation Calculator',
      hi: 'ड्रिप (टपक) सिंचाई कैलकुलेटर',
      mr: 'ठिबक सिंचन कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Compute total drippers, lateral pipe length, system discharge (L/hr), precipitation rate (mm/hr), and daily runtime.',
      hi: 'ड्रिपर की संख्या, लैटरल पाइप लंबाई, कुल प्रवाह दर (लीटर/घंटा), वर्षा दर (mm/hr) और दैनिक ड्रिप समय निकालें।',
      mr: 'तोटी संख्या, लॅटरल लांबी, एकूण विसर्ग (लिटर/तास), पाणी देण्याचा वेग (mm/hr) आणि दररोजचा कालावधी काढा.'
    },
    keywords: {
      en: 'drip irrigation emitter dripper lateral spacing lph runtime micro',
      hi: 'ड्रिप टपक सिंचाई ड्रिपर लैटरल दूरी समय',
      mr: 'ठिबक सिंचन ड्रिपर लॅटरल अंतर वेळ'
    },
    formulaText: {
      en: 'Emitters = Area (m²) / (S_lat × S_emit); System Flow = Emitters × q (L/hr); Rate (mm/hr) = q / (S_lat × S_emit); Runtime = Daily ET (mm) / Rate',
      hi: 'ड्रिपर = क्षेत्रफल / (कतार × ड्रिपर दूरी); कुल प्रवाह = ड्रिपर × दर; वर्षा दर (mm/hr) = q / (S_lat × S_emit)',
      mr: 'ड्रिपर्स = क्षेत्रफळ / (ओळ × ड्रिपर अंतर); प्रणाली प्रवाह = ड्रिपर्स × वेग; वेग (mm/hr) = q / (S_lat × S_emit)'
    },
    exampleTitles: [
      {
        en: '1 Acre Orchard / Vegetable (1.2 × 0.5 m)',
        hi: '1 एकड़ सब्जी/बागवानी (1.2 × 0.5 मी)',
        mr: '1 एकर भाजीपाला/बाग (1.2 × 0.5 मी)'
      },
      {
        en: 'Cotton 1 Hectare (1.5 × 0.4 m, 4 L/hr)',
        hi: 'कपास 1 हेक्टेयर (1.5 × 0.4 मी, 4 L/hr)',
        mr: 'कापूस 1 हेक्टर (1.5 × 0.4 मी, 4 L/hr)'
      }
    ]
  },
  'water-pump': {
    title: {
      en: 'Water Pump Runtime Calculator',
      hi: 'जल पंप चलने का समय कैलकुलेटर',
      mr: 'पाणी पंप चालण्याचा वेळ कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Determine hours and minutes required to pump a target water volume plus estimated motor power consumption (kWh).',
      hi: 'निर्धारित पानी पंप करने में लगने वाले घंटे-मिनट और मोटर की अनुमानित बिजली खपत (यूनिट/kWh) की गणना करें।',
      mr: 'आवश्यक पाणी उपसण्यासाठी पंप चालण्याचा कालावधी (तास-मिनिटे) आणि अंदाजे वीज वापर (युनिट/kWh) काढा.'
    },
    keywords: {
      en: 'water pump runtime hours flow rate discharge hp kwh electricity',
      hi: 'जल पंप समय घंटे प्रवाह एचपी बिजली यूनिट',
      mr: 'पाणी पंप वेळ तास वेग एचपी वीज युनिट'
    },
    formulaText: {
      en: 'Runtime (hr) = Water Volume (L) / Pump Discharge (L/hr); Estimated Energy (kWh) = Motor HP × 0.746 × Runtime (hr)',
      hi: 'पंप समय (घंटे) = जल मात्रा (लीटर) / पंप क्षमता (लीटर/घंटा); बिजली (kWh) = मोटर HP × 0.746 × समय',
      mr: 'पंप वेळ (तास) = पाणी प्रमाण (लिटर) / पंप वेग (लिटर/तास); वीज (kWh) = मोटर HP × 0.746 × वेळ'
    },
    exampleTitles: [
      {
        en: '200,000 L with 25,000 L/hr (5 HP)',
        hi: '2,00,000 लीटर — 25,000 L/hr (5 HP पंप)',
        mr: '2,00,000 लिटर — 25,000 L/hr (5 HP पंप)'
      },
      {
        en: '150 m³ Tank Fill (7.5 HP Borewell)',
        hi: '150 घन मीटर भराव (7.5 HP बोरवेल)',
        mr: '150 घन मीटर भरणे (7.5 HP बोअरवेल)'
      }
    ]
  },
  'irrigation-time': {
    title: {
      en: 'Irrigation Time Calculator',
      hi: 'सिंचाई समय कैलकुलेटर',
      mr: 'सिंचन कालावधी कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Calculate total hours needed to irrigate a plot to a desired depth based on supply stream flow rate and efficiency.',
      hi: 'पानी के प्रवाह (L/s या m³/hr), सिंचाई गहराई और दक्षता के आधार पर खेत सींचने में लगने वाला कुल समय जानें।',
      mr: 'पाण्याचा प्रवाह (L/s किंवा m³/hr), पाण्याची खोली आणि कार्यक्षमता यावरून सिंचनासाठी लागणारा वेळ काढा.'
    },
    keywords: {
      en: 'irrigation time duration flow rate depth plot acre hours',
      hi: 'सिंचाई समय अवधि प्रवाह गहराई एकड़ घंटे',
      mr: 'सिंचन वेळ कालावधी प्रवाह खोली एकर तास'
    },
    formulaText: {
      en: 'Gross Volume (L) = (Area (m²) × Depth (mm)) / (Efficiency % / 100); Irrigation Time (hr) = Gross Volume (L) / Flow Rate (L/hr)',
      hi: 'कुल पानी (लीटर) = (क्षेत्रफल × गहराई) / (दक्षता % / 100); सिंचाई समय = कुल पानी / प्रवाह दर',
      mr: 'एकूण पाणी (लिटर) = (क्षेत्रफळ × खोली) / (कार्यक्षमता % / 100); सिंचन वेळ = एकूण पाणी / प्रवाह वेग'
    },
    exampleTitles: [
      {
        en: '1 Acre, 40 mm Depth @ 10 L/s',
        hi: '1 एकड़, 40 मिमी @ 10 लीटर/सेकंड',
        mr: '1 एकर, 40 मिमी @ 10 लिटर/सेकंद'
      },
      {
        en: '2 Hectares, 50 mm @ 45 m³/hr',
        hi: '2 हेक्टेयर, 50 मिमी @ 45 m³/घंटा',
        mr: '2 हेक्टर, 50 मिमी @ 45 m³/तास'
      }
    ]
  },
  'rainwater-harvesting': {
    title: {
      en: 'Rainwater Harvesting Calculator',
      hi: 'वर्षा जल संचयन कैलकुलेटर',
      mr: 'पावसाचे पाणी संकलन कॅल्क्युलेटर'
    },
    shortDesc: {
      en: 'Estimate harvestable rainwater in Liters and Cubic Meters from farm roofs or lined catchment surfaces.',
      hi: 'खेत की छत, पॉलीहाउस या फार्म पॉन्ड कैचमेंट क्षेत्र और वर्षा (mm) से संचित होने वाला कुल वर्षा जल निकालें।',
      mr: 'शेततळे, गोठा छप्पर किंवा हरितगृहाच्या क्षेत्रफळावरून व पावसावरून साठणारे एकूण पावसाचे पाणी मोजा.'
    },
    keywords: {
      en: 'rainwater harvesting catchment roof rainfall runoff coefficient farm pond tank',
      hi: 'वर्षा जल संचयन छत बारिश फार्म पॉन्ड टैंक',
      mr: 'पावसाचे पाणी संकलन छप्पर शेततळे टाकी'
    },
    formulaText: {
      en: 'Harvested Rainwater (L) = Catchment Area (m²) × Rainfall (mm) × Surface Runoff Coefficient',
      hi: 'संचित जल (लीटर) = कैचमेंट क्षेत्रफल (मी²) × वर्षा (मिमी) × अपवाह गुणांक (Coefficient)',
      mr: 'साठवलेले पाणी (लिटर) = संकलन क्षेत्र (चौ.मी.) × पाऊस (मिमी) × अपवाह गुणांक'
    },
    exampleTitles: [
      {
        en: '200 m² Farm Shed (750 mm Rain)',
        hi: '200 मी² फार्म शेड (750 मिमी वर्षा)',
        mr: '200 चौ.मी. शेड छप्पर (750 मिमी पाऊस)'
      },
      {
        en: '1,000 m² Polyhouse (900 mm Rain)',
        hi: '1,000 मी² पॉलीहाउस (900 मिमी वर्षा)',
        mr: '1,000 चौ.मी. पॉलीहाऊस (900 मिमी पाऊस)'
      }
    ]
  }
};

export function getCalculatorHubUi(lang: AppLanguage): CalculatorHubUiCopy {
  return CALCULATOR_HUB_UI[lang] || CALCULATOR_HUB_UI.en;
}

export function pickText(text: LocalizedText, lang: AppLanguage): string {
  return text[lang] || text.en;
}
