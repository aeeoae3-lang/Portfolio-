export type AppLanguage = 'en' | 'hi' | 'mr';

export interface LanguageOption {
  code: AppLanguage;
  label: string;
  nativeLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी' }
];

export const LANGUAGE_STORAGE_KEY = 'agrovya_language_v1';

export function normalizeLanguage(value: unknown): AppLanguage {
  if (value === 'hi' || value === 'mr' || value === 'en') {
    return value;
  }
  return 'en';
}

export function loadSavedLanguage(): AppLanguage {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'en';
    return normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  } catch {
    return 'en';
  }
}

export function saveLanguagePreference(lang: AppLanguage): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lang);
    }
  } catch {
    // ignore storage failures
  }
}

export interface UiTranslations {
  nav: {
    home: string;
    cropLibrary: string;
    knowledge: string;
    farmerCorner: string;
    studentCorner: string;
    about: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    searchPlaceholder: string;
    searchCta: string;
    quickLabel: string;
    browseCropsBtn: string;
  };
  explore: {
    heading: string;
    subheading: string;
    cards: {
      cropLibrary: { title: string; desc: string };
      farmingGuide: { title: string; desc: string };
      pestDisease: { title: string; desc: string };
      weather: { title: string; desc: string };
      studentCorner: { title: string; desc: string };
      farmerCorner: { title: string; desc: string };
      glossary: { title: string; desc: string };
      articles: { title: string; desc: string };
    };
  };
  discover: {
    heading: string;
    viewAllCrops: string;
    featuredLabel: string;
    viewDetails: string;
  };
  trust: {
    trustedKnowledgeTitle: string;
    trustedKnowledgeDesc: string;
    farmersStudentsTitle: string;
    farmersStudentsDesc: string;
    greenerFutureTitle: string;
    greenerFutureDesc: string;
  };
  footer: {
    tagline: string;
    subtagline: string;
    quickNavTitle: string;
    contactTitle: string;
    sheetSyncBtn: string;
  };
  agrovyaAi: {
    kicker: string;
    heading: string;
    subheading: string;
    assistantCard: {
      title: string;
      desc: string;
      cta: string;
      highlights: string[];
    };
    doctorCard: {
      title: string;
      desc: string;
      cta: string;
      highlights: string[];
    };
  };
}

const TRANSLATIONS: Record<AppLanguage, UiTranslations> = {
  en: {
    nav: {
      home: 'Home',
      cropLibrary: 'Crop Library',
      knowledge: 'Knowledge',
      farmerCorner: 'Farmer Corner',
      studentCorner: 'Student Corner',
      about: 'About Us'
    },
    hero: {
      kicker: 'Agricultural Knowledge & Crop Intelligence',
      headline: 'Grow Knowledge. Grow Agriculture.',
      subtitle: 'Your trusted platform for crops, farming and agricultural learning.',
      searchPlaceholder: 'Search crops, medicinal plants, pests, or farming guides...',
      searchCta: 'Search',
      quickLabel: 'Popular:',
      browseCropsBtn: 'Browse Crop Library'
    },
    explore: {
      heading: 'Explore Agrovya',
      subheading: 'Direct access to verified crop profiles, field protection guides, agro-weather forecasts, and study modules.',
      cards: {
        cropLibrary: {
          title: 'Crop Library',
          desc: '12 crop categories including Cereals, Pulses, Oilseeds, Spices & Medicinal Plants.'
        },
        farmingGuide: {
          title: 'Farming Guide',
          desc: 'Soil health, AWD irrigation, nutrient management, and crop rotation schedules.'
        },
        pestDisease: {
          title: 'Pest & Disease',
          desc: 'Early symptom diagnostics, biological controls, and fungal or bacterial remedies.'
        },
        weather: {
          title: 'Weather',
          desc: 'Live agricultural forecast, spray wind windows, and seasonal sowing advisories.'
        },
        studentCorner: {
          title: 'Student Corner',
          desc: 'Botanical taxonomy, seed morphology specs, and exam-ready agronomy study notes.'
        },
        farmerCorner: {
          title: 'Farmer Corner',
          desc: 'Kharif, Rabi & Zaid sowing calendars, seed rate guides, and yield planning.'
        },
        glossary: {
          title: 'Agricultural Glossary',
          desc: 'Clear definitions across Agronomy, Soil Science, Plant Pathology & Entomology.'
        },
        articles: {
          title: 'Latest Articles',
          desc: 'In-depth agronomy articles, climate-resilient practices, and field research briefs.'
        }
      }
    },
    discover: {
      heading: 'Discover Top Crops',
      viewAllCrops: 'Explore all crops',
      featuredLabel: 'Featured Crop Spotlight',
      viewDetails: 'View Details'
    },
    trust: {
      trustedKnowledgeTitle: 'Trusted Knowledge',
      trustedKnowledgeDesc: 'Verified botanical families, seed morphology, soil pH ranges, and field-tested pest controls.',
      farmersStudentsTitle: 'For Farmers & Students',
      farmersStudentsDesc: 'Built to serve practical farm decision-making alongside academic agricultural study.',
      greenerFutureTitle: 'Building a Greener Future',
      greenerFutureDesc: 'Promoting water-smart irrigation, natural nitrogen fixation, and sustainable soil health.'
    },
    footer: {
      tagline: 'Where Agriculture Meets Innovation.',
      subtagline: 'Grow Knowledge. Grow Agriculture.',
      quickNavTitle: 'Quick Navigation',
      contactTitle: 'Contact & Data Sync',
      sheetSyncBtn: 'Google Sheets Sync'
    },
    agrovyaAi: {
      kicker: 'Powered by Verified AgroVya Crop Intelligence',
      heading: 'AGROVYA AI',
      subheading: 'Ask agricultural questions in English, Hindi, or Marathi, or upload a crop photograph for AI-assisted symptom screening grounded in AgroVya records.',
      assistantCard: {
        title: 'Agrovya AI Assistant',
        desc: 'Interactive farming & agronomy chatbot for crop production, soil health, irrigation, fertilizers, pests, ag-tech, and student coursework with follow-up history.',
        cta: 'Open AI Assistant',
        highlights: [
          'English, हिंदी & मराठी support',
          'Grounded in verified AgroVya crop data',
          'Structured notes for farmers & students'
        ]
      },
      doctorCard: {
        title: 'AI Crop Doctor',
        desc: 'Upload or capture a crop photo to screen visible leaf, stem, or fruit symptoms for possible diseases, pests, or nutrient deficiencies with management advice.',
        cta: 'Launch Crop Doctor',
        highlights: [
          'Camera capture or photo upload',
          'Symptom & deficiency screening',
          'Actionable prevention & expert notice'
        ]
      }
    }
  },
  hi: {
    nav: {
      home: 'होम',
      cropLibrary: 'फसल पुस्तकालय',
      knowledge: 'ज्ञान केंद्र',
      farmerCorner: 'किसान कॉर्नर',
      studentCorner: 'छात्र कॉर्नर',
      about: 'हमारे बारे में'
    },
    hero: {
      kicker: 'कृषि ज्ञान और फसल विज्ञान मंच',
      headline: 'ज्ञान बढ़ाएं, कृषि को आगे बढ़ाएं।',
      subtitle: 'फसलों, आधुनिक खेती और कृषि अध्ययन के लिए आपका विश्वसनीय मंच।',
      searchPlaceholder: 'फसलें, औषधीय पौधे, कीट या खेती के सुझाव खोजें...',
      searchCta: 'खोजें',
      quickLabel: 'लोकप्रिय:',
      browseCropsBtn: 'फसल पुस्तकालय देखें'
    },
    explore: {
      heading: 'Agrovya का अन्वेषण करें',
      subheading: 'प्रमाणित फसल जानकारी, कीट नियंत्रण, कृषि मौसम और अध्ययन संसाधनों तक सीधी पहुंच।',
      cards: {
        cropLibrary: {
          title: 'फसल पुस्तकालय',
          desc: 'अनाज, दालें, तिलहन, मसाले और औषधीय पौधों सहित 12 प्रमुख श्रेणियां।'
        },
        farmingGuide: {
          title: 'खेती मार्गदर्शिका',
          desc: 'मिट्टी का स्वास्थ्य, सिंचाई प्रबंधन, पोषण और फसल चक्र की व्यावहारिक जानकारी।'
        },
        pestDisease: {
          title: 'कीट और रोग',
          desc: 'लक्षणों की पहचान, जैविक नियंत्रण और फफूंद व जीवाणु रोगों का उपचार।'
        },
        weather: {
          title: 'मौसम सलाह',
          desc: 'लाइव कृषि मौसम पूर्वानुमान, छिड़काव समय और मौसमी बुवाई मार्गदर्शन।'
        },
        studentCorner: {
          title: 'छात्र कॉर्नर',
          desc: 'वानस्पतिक वर्गीकरण, बीज आकारिकी और कृषि परीक्षा के लिए उपयोगी नोट्स।'
        },
        farmerCorner: {
          title: 'किसान कॉर्नर',
          desc: 'खरीफ, रबी और जायद बुवाई कैलेंडर, बीज दर और उपज नियोजन सहायता।'
        },
        glossary: {
          title: 'कृषि शब्दावली',
          desc: 'सस्य विज्ञान, मृदा विज्ञान, पादप रोग विज्ञान और कीट विज्ञान के प्रमुख शब्द।'
        },
        articles: {
          title: 'नवीनतम लेख',
          desc: 'जलवायु-अनुकूल खेती, टिकाऊ तकनीकों और क्षेत्रीय शोध पर विस्तृत लेख।'
        }
      }
    },
    discover: {
      heading: 'प्रमुख फसलों को जानें',
      viewAllCrops: 'सभी फसलें देखें',
      featuredLabel: 'विशेष फसल परिचय',
      viewDetails: 'विवरण देखें'
    },
    trust: {
      trustedKnowledgeTitle: 'विश्वसनीय ज्ञान',
      trustedKnowledgeDesc: 'प्रमाणित वानस्पतिक परिवार, बीज गुण, मिट्टी pH और वैज्ञानिक कीट प्रबंधन।',
      farmersStudentsTitle: 'किसानों और छात्रों के लिए',
      farmersStudentsDesc: 'खेत के व्यावहारिक निर्णयों और कृषि शिक्षा दोनों के लिए उपयोगी मंच।',
      greenerFutureTitle: 'हरित भविष्य का निर्माण',
      greenerFutureDesc: 'जल संरक्षण सिंचाई, प्राकृतिक उर्वरता और टिकाऊ मृदा स्वास्थ्य को बढ़ावा।'
    },
    footer: {
      tagline: 'जहां कृषि नवाचार से मिलती है।',
      subtagline: 'ज्ञान बढ़ाएं, कृषि को आगे बढ़ाएं।',
      quickNavTitle: 'त्वरित नेविगेशन',
      contactTitle: 'संपर्क और डेटा सिंक',
      sheetSyncBtn: 'Google Sheets सिंक'
    },
    agrovyaAi: {
      kicker: 'प्रमाणित AgroVya फसल डेटा पर आधारित',
      heading: 'AGROVYA AI',
      subheading: 'अंग्रेजी, हिंदी या मराठी में कृषि प्रश्न पूछें, या लक्षणों की प्रारंभिक जांच के लिए फसल की फोटो अपलोड करें।',
      assistantCard: {
        title: 'Agrovya AI Assistant',
        desc: 'फसल उत्पादन, मिट्टी स्वास्थ्य, सिंचाई, उर्वरक, कीट-रोग, आधुनिक कृषि तकनीक और कृषि अध्ययन के लिए संवादात्मक AI सहायक।',
        cta: 'AI Assistant खोलें',
        highlights: [
          'English, हिंदी और मराठी में उत्तर',
          'AgroVya फसल डेटाबेस से प्रमाणित संदर्भ',
          'किसानों व छात्रों के लिए व्यवस्थित मार्गदर्शन'
        ]
      },
      doctorCard: {
        title: 'AI Crop Doctor',
        desc: 'पत्ती, तने या फल की फोटो अपलोड या कैप्चर करें और संभावित रोगों, कीटों या पोषक तत्वों की कमी के लक्षण और नियंत्रण उपाय जानें।',
        cta: 'Crop Doctor शुरू करें',
        highlights: [
          'कैमरा कैप्चर या फोटो अपलोड सुविधा',
          'दृश्य लक्षण और पोषक तत्व जांच',
          'रोकथाम उपाय और विशेषज्ञ परामर्श चेतावनी'
        ]
      }
    }
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      cropLibrary: 'पीक ग्रंथालय',
      knowledge: 'ज्ञान केंद्र',
      farmerCorner: 'शेतकरी कॉर्नर',
      studentCorner: 'विद्यार्थी कॉर्नर',
      about: 'आमच्याबद्दल'
    },
    hero: {
      kicker: 'कृषी ज्ञान आणि पीक माहिती व्यासपीठ',
      headline: 'ज्ञान वाढवा. शेती समृद्ध करा.',
      subtitle: 'पिके, आधुनिक शेती आणि कृषी शिक्षणासाठी तुमचे विश्वासू व्यासपीठ.',
      searchPlaceholder: 'पिके, औषधी वनस्पती, कीड किंवा शेती मार्गदर्शक शोधा...',
      searchCta: 'शोधा',
      quickLabel: 'लोकप्रिय:',
      browseCropsBtn: 'पीक ग्रंथालय पहा'
    },
    explore: {
      heading: 'Agrovya एक्सप्लोर करा',
      subheading: 'प्रमाणित पीक माहिती, कीड व रोग नियंत्रण, हवामान अंदाज आणि अभ्यास साधनांपर्यंत थेट प्रवेश.',
      cards: {
        cropLibrary: {
          title: 'पीक ग्रंथालय',
          desc: 'तृणधान्ये, कडधान्ये, तेलबिया, मसाले आणि औषधी वनस्पतींसह १२ प्रमुख गट.'
        },
        farmingGuide: {
          title: 'शेती मार्गदर्शक',
          desc: 'मातीचे आरोग्य, पाणी व्यवस्थापन, खत मात्रा आणि पीक फेरपालट वेळापत्रक.'
        },
        pestDisease: {
          title: 'कीड व रोग',
          desc: 'लक्षणांची ओळख, जैविक उपाय आणि बुरशीजन्य व जिवाणूजन्य रोगांवर नियंत्रण.'
        },
        weather: {
          title: 'हवामान सल्ला',
          desc: 'थेट कृषी हवामान अंदाज, फवारणीची योग्य वेळ आणि हंगामी पेरणी मार्गदर्शन.'
        },
        studentCorner: {
          title: 'विद्यार्थी कॉर्नर',
          desc: 'वनस्पती वर्गीकरण, बियाण्यांची रचना आणि कृषी परीक्षांसाठी उपयुक्त अभ्यास टिपा.'
        },
        farmerCorner: {
          title: 'शेतकरी कॉर्नर',
          desc: 'खरीप, रब्बी आणि उन्हाळी हंगाम दिनदर्शिका, बियाणे दर व उत्पादन नियोजन.'
        },
        glossary: {
          title: 'कृषी शब्दकोश',
          desc: 'सस्यशास्त्र, मृदा विज्ञान, वनस्पती रोगशास्त्र आणि कीटकशास्त्रातील महत्त्वाच्या संज्ञा.'
        },
        articles: {
          title: 'ताजे लेख',
          desc: 'हवामान-सुसंगत शेती, शाश्वत पद्धती आणि क्षेत्रीय संशोधनावरील सविस्तर लेख.'
        }
      }
    },
    discover: {
      heading: 'प्रमुख पिकांची माहिती घ्या',
      viewAllCrops: 'सर्व पिके पहा',
      featuredLabel: 'विशेष पीक ओळख',
      viewDetails: 'तपशील पहा'
    },
    trust: {
      trustedKnowledgeTitle: 'विश्वासार्ह ज्ञान',
      trustedKnowledgeDesc: 'प्रमाणित वनस्पती कुटुंबे, बियाणे रचना, मातीचा सामू आणि शास्त्रोक्त कीड नियंत्रण.',
      farmersStudentsTitle: 'शेतकरी आणि विद्यार्थ्यांसाठी',
      farmersStudentsDesc: 'प्रत्यक्ष शेतीतील निर्णयांसाठी आणि कृषी विद्यापीठ अभ्यासक्रमासाठी उपयुक्त.',
      greenerFutureTitle: 'हरित भविष्याची निर्मिती',
      greenerFutureDesc: 'पाण्याची बचत करणारे सिंचन, नैसर्गिक नत्र स्थिरीकरण आणि मातीचे दीर्घकालीन आरोग्य.'
    },
    footer: {
      tagline: 'जिथे शेती आणि नवकल्पना एकत्र येतात.',
      subtagline: 'ज्ञान वाढवा. शेती समृद्ध करा.',
      quickNavTitle: 'त्वरित दुवे',
      contactTitle: 'संपर्क आणि डेटा सिंक',
      sheetSyncBtn: 'Google Sheets सिंक'
    },
    agrovyaAi: {
      kicker: 'प्रमाणित AgroVya पीक माहितीवर आधारित',
      heading: 'AGROVYA AI',
      subheading: 'इंग्रजी, हिंदी किंवा मराठीत शेतीविषयक प्रश्न विचारा, किंवा पिकाच्या लक्षणांची प्राथमिक तपासणी करण्यासाठी पिकाचा फोटो अपलोड करा.',
      assistantCard: {
        title: 'Agrovya AI Assistant',
        desc: 'पीक उत्पादन, मातीचे आरोग्य, सिंचन, खते, कीड-रोग, कृषी तंत्रज्ञान आणि विद्यार्थी अभ्यासक्रमासाठी संवादात्मक AI सहाय्यक.',
        cta: 'AI Assistant उघडा',
        highlights: [
          'English, हिंदी आणि मराठी समर्थन',
          'AgroVya पीक डेटाबेसचे अचूक संदर्भ',
          'शेतकरी व विद्यार्थ्यांसाठी मुद्देसूद उत्तरे'
        ]
      },
      doctorCard: {
        title: 'AI Crop Doctor',
        desc: 'पान, खोड किंवा फळाचा फोटो अपलोड करून संभाव्य रोग, कीड किंवा अन्नद्रव्यांची कमतरता आणि व्यवस्थापन उपाय तपासा.',
        cta: 'Crop Doctor सुरू करा',
        highlights: [
          'कॅमेरा किंवा फोटो अपलोड सुविधा',
          'लक्षणे व अन्नद्रव्य कमतरता तपासणी',
          'प्रतिबंधात्मक उपाय व तज्ज्ञ सल्ला सूचना'
        ]
      }
    }
  }
};

export function getTranslations(lang: AppLanguage): UiTranslations {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
