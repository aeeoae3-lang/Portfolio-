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
    dashboard: string;
    cropLibrary: string;
    knowledge: string;
    farmerCorner: string;
    studentCorner: string;
    smartFarming: string;
    soilHealth: string;
    marketplace: string;
    studentResearch: string;
    cropIntelligence: string;
    about: string;
  };
  auth: {
    signIn: string;
    signOut: string;
    farmerRole: string;
    studentRole: string;
    researcherRole: string;
    ownerRole: string;
    switchRoleLabel: string;
    verifiedLabel: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subtitle: string;
    searchPlaceholder: string;
    searchCta: string;
    quickLabel: string;
    browseCropsBtn: string;
    openDashboardBtn: string;
  };
  explore: {
    heading: string;
    subheading: string;
    cards: {
      dashboard: { title: string; desc: string };
      smartFarming: { title: string; desc: string };
      soilHealth: { title: string; desc: string };
      cropIntelligence: { title: string; desc: string };
      marketplace: { title: string; desc: string };
      studentResearch: { title: string; desc: string };
      cropLibrary: { title: string; desc: string };
      farmingGuide: { title: string; desc: string };
      pestDisease: { title: string; desc: string };
      weather: { title: string; desc: string };
      studentCorner: { title: string; desc: string };
      farmerCorner: { title: string; desc: string };
      glossary: { title: string; desc: string };
      articles: { title: string; desc: string };
    };
    calculatorBanner: {
      kicker: string;
      title: string;
      desc: string;
      cta: string;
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
    databaseSyncBtn: string;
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
  ecosystemHeaders: {
    dashboardTitle: string;
    dashboardSubtitle: string;
    smartFarmingTitle: string;
    smartFarmingSubtitle: string;
    soilHealthTitle: string;
    soilHealthSubtitle: string;
    marketplaceTitle: string;
    marketplaceSubtitle: string;
    studentResearchTitle: string;
    studentResearchSubtitle: string;
    cropIntelligenceTitle: string;
    cropIntelligenceSubtitle: string;
  };
}

const TRANSLATIONS: Record<AppLanguage, UiTranslations> = {
  en: {
    nav: {
      home: 'Home',
      dashboard: 'Dashboard',
      cropLibrary: 'Crop Library',
      knowledge: 'Knowledge',
      farmerCorner: 'Farmer Corner',
      studentCorner: 'Student Corner',
      smartFarming: 'Smart Farming',
      soilHealth: 'Soil Health',
      marketplace: 'Marketplace',
      studentResearch: 'Research Hub',
      cropIntelligence: 'Crop Intelligence',
      about: 'About Us'
    },
    auth: {
      signIn: 'Sign In',
      signOut: 'Sign Out',
      farmerRole: 'Farmer',
      studentRole: 'Student',
      researcherRole: 'Researcher',
      ownerRole: 'Owner',
      switchRoleLabel: 'Workspace View',
      verifiedLabel: 'Verified Session'
    },
    hero: {
      kicker: 'Complete Agricultural & Research Ecosystem',
      headline: 'Grow Knowledge. Grow Agriculture.',
      subtitle: 'Your trusted platform for crops, smart farming, soil health, mandi schemes, and agricultural research.',
      searchPlaceholder: 'Search crops, medicinal plants, pests, or farming guides...',
      searchCta: 'Search',
      quickLabel: 'Popular:',
      browseCropsBtn: 'Browse Crop Library',
      openDashboardBtn: 'Open My Dashboard'
    },
    explore: {
      heading: 'Explore Agrovya Ecosystem',
      subheading: 'Direct access to personalized role dashboards, smart farm records, soil health diagnostics, verified mandi/scheme desks, and AI crop intelligence.',
      cards: {
        dashboard: {
          title: 'Role Dashboard',
          desc: 'Personalized Farmer, Agriculture Student, and Researcher command workspaces.'
        },
        smartFarming: {
          title: 'Smart Farming Hub',
          desc: 'Digital farm diary, crop rotation checker, profit calculator, expense ledger & calendars.'
        },
        soilHealth: {
          title: 'Soil Health Hub',
          desc: 'Save plot soil test reports, evaluate pH/EC/NPK & explore Soil Health Card guides.'
        },
        cropIntelligence: {
          title: 'Crop Intelligence',
          desc: 'AI disease, pest & weed screening, growth stage advisor, and crop health checks.'
        },
        marketplace: {
          title: 'Agri Marketplace',
          desc: 'Verified official Govt schemes, CACP MSP benchmarks & APMC mandi price comparisons.'
        },
        studentResearch: {
          title: 'Student & Research Hub',
          desc: 'ICAR notes, practical record logs, agronomy quiz zone, research library & internships.'
        },
        cropLibrary: {
          title: 'Crop Library',
          desc: '12 crop categories including Fruits, Vegetables, Cereals, Pulses, Oilseeds & Medicinal Plants.'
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
      },
      calculatorBanner: {
        kicker: '4 Core Categories · 19 Field Calculators',
        title: 'Farmer Calculator Hub',
        desc: 'Calculate seed rates, NPK urea/DAP/MOP doses, spray tank mixtures, and drip or pump irrigation water in English, हिंदी & मराठी.',
        cta: 'Open Calculator Hub'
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
      farmersStudentsTitle: 'Farmers, Students & Researchers',
      farmersStudentsDesc: 'Built to serve practical farm record-keeping alongside university education and field research.',
      greenerFutureTitle: 'Building a Greener Future',
      greenerFutureDesc: 'Promoting water-smart irrigation, natural nitrogen fixation, and sustainable soil health.'
    },
    footer: {
      tagline: 'Where Agriculture Meets Innovation.',
      subtagline: 'Grow Knowledge. Grow Agriculture.',
      quickNavTitle: 'Quick Navigation',
      contactTitle: 'Contact & Platform',
      databaseSyncBtn: 'Firestore Database Sync'
    },
    agrovyaAi: {
      kicker: 'Powered by Verified AgroVya Crop Intelligence',
      heading: 'AGROVYA AI',
      subheading: 'Ask agricultural questions in English, Hindi, or Marathi, or run 6-mode AI Crop Intelligence grounded in AgroVya records.',
      assistantCard: {
        title: 'Agrovya AI Assistant',
        desc: 'Interactive farming, math, soil, pest & academic chatbot supporting farmers, students & researchers in English, हिंदी and मराठी.',
        cta: 'Open AI Assistant',
        highlights: [
          'English, हिंदी & मराठी support',
          'Step-by-step agricultural calculations',
          'Grounded in verified AgroVya crop data'
        ]
      },
      doctorCard: {
        title: 'Crop Intelligence & AI Doctor',
        desc: '6 specialized modes: Disease ID, Pest ID, Weed ID, Growth Stage, Crop Recommendation, and Crop Health checks with KVK safety notice.',
        cta: 'Open Crop Intelligence',
        highlights: [
          'Disease, Pest, Weed & Stage photo checks',
          'Soil/season Crop Recommendation mode',
          'Mandatory KVK & agronomist verification note'
        ]
      }
    },
    ecosystemHeaders: {
      dashboardTitle: 'Agrovya Personalized Dashboard',
      dashboardSubtitle: 'Tailored field metrics, quick calculators, weather briefs, study progress, and research library based on your workspace role.',
      smartFarmingTitle: 'Smart Farming Hub',
      smartFarmingSubtitle: 'Manage your digital farm diary, expenses, seasonal profit projections, botanical crop rotations, and seed varieties in one place.',
      soilHealthTitle: 'Soil Health Hub',
      soilHealthSubtitle: 'Analyze pH, EC, organic carbon, and NPK readings using ICAR Soil Health Card thresholds and save plot-wise test reports.',
      marketplaceTitle: 'Agricultural Marketplace & Schemes',
      marketplaceSubtitle: 'Verified Indian Government farmer schemes, CACP MSP reference benchmarks, official portals, and local APMC mandi rate tracking.',
      studentResearchTitle: 'Student & Research Hub',
      studentResearchSubtitle: 'ICAR-aligned lecture notes, practical lab records, interactive quizzes, peer-reviewed research briefs, and verified internships.',
      cropIntelligenceTitle: 'Crop Intelligence & AI Crop Doctor',
      cropIntelligenceSubtitle: 'Upload a field photograph or describe soil/crop conditions for preliminary AI-assisted identification and IPM guidance.'
    }
  },
  hi: {
    nav: {
      home: 'होम',
      dashboard: 'डैशबोर्ड',
      cropLibrary: 'फसल पुस्तकालय',
      knowledge: 'ज्ञान केंद्र',
      farmerCorner: 'किसान कॉर्नर',
      studentCorner: 'छात्र कॉर्नर',
      smartFarming: 'स्मार्ट खेती',
      soilHealth: 'मृदा स्वास्थ्य',
      marketplace: 'मंडी व योजनाएँ',
      studentResearch: 'शोध व अध्ययन',
      cropIntelligence: 'क्रॉप इंटेलिजेंस',
      about: 'हमारे बारे में'
    },
    auth: {
      signIn: 'साइन इन',
      signOut: 'लॉग आउट',
      farmerRole: 'किसान',
      studentRole: 'छात्र',
      researcherRole: 'शोधकर्ता',
      ownerRole: 'ओनर',
      switchRoleLabel: 'कार्यक्षेत्र भूमिका',
      verifiedLabel: 'सत्यापित सत्र'
    },
    hero: {
      kicker: 'संपूर्ण कृषि विज्ञान और स्मार्ट खेती मंच',
      headline: 'ज्ञान बढ़ाएं, कृषि को आगे बढ़ाएं।',
      subtitle: 'फसलों, स्मार्ट खेती रिकॉर्ड, मृदा स्वास्थ्य, सरकारी योजनाओं और कृषि शोध के लिए आपका विश्वसनीय मंच।',
      searchPlaceholder: 'फसलें, औषधीय पौधे, कीट या खेती के सुझाव खोजें...',
      searchCta: 'खोजें',
      quickLabel: 'लोकप्रिय:',
      browseCropsBtn: 'फसल पुस्तकालय देखें',
      openDashboardBtn: 'मेरा डैशबोर्ड खोलें'
    },
    explore: {
      heading: 'Agrovya इकोसिस्टम का अन्वेषण करें',
      subheading: 'व्यक्तिगत डैशबोर्ड, फार्म डायरी, मृदा जांच रिपोर्ट, सत्यापित सरकारी योजनाएं और AI फसल निदान तक सीधी पहुंच।',
      cards: {
        dashboard: {
          title: 'रोल डैशबोर्ड',
          desc: 'किसान, कृषि छात्र और शोधकर्ता भूमिकाओं के अनुसार व्यक्तिगत कार्यक्षेत्र।'
        },
        smartFarming: {
          title: 'स्मार्ट फार्मिंग हब',
          desc: 'डिजिटल फार्म डायरी, फसल चक्र योजनाकार, लाभ कैलकुलेटर और खर्च बहीखाता।'
        },
        soilHealth: {
          title: 'मृदा स्वास्थ्य हब',
          desc: 'pH, EC, NPK जांच रिपोर्ट सहेजें और मृदा सुधार के वैज्ञानिक उपाय देखें।'
        },
        cropIntelligence: {
          title: 'क्रॉप इंटेलिजेंस',
          desc: 'फोटो द्वारा रोग, कीट, खरपतवार पहचान, वृद्धि अवस्था और फसल स्वास्थ्य जांच।'
        },
        marketplace: {
          title: 'कृषि बाजार व योजनाएँ',
          desc: 'प्रमाणित सरकारी योजनाएं, MSP संदर्भ दरें और मंडी भाव तुलना लॉग।'
        },
        studentResearch: {
          title: 'छात्र व शोध हब',
          desc: 'कृषि नोट्स, प्रैक्टिकल रिकॉर्ड, प्रश्नोत्तरी, शोध पत्र और इंटर्नशिप पोर्टल।'
        },
        cropLibrary: {
          title: 'फसल पुस्तकालय',
          desc: 'फल, सब्ज़ियाँ, अनाज, दालें, तिलहन और औषधीय पौधों सहित 12 प्रमुख श्रेणियां।'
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
      },
      calculatorBanner: {
        kicker: '4 मुख्य श्रेणियाँ · 19 कृषि कैलकुलेटर',
        title: 'किसान कैलकुलेटर हब',
        desc: 'बीज दर, NPK यूरिया/DAP/MOP मात्रा, स्प्रे टैंक घोल, और ड्रिप या पंप सिंचाई समय की सटीक गणना हिंदी, मराठी व अंग्रेजी में करें।',
        cta: 'कैलकुलेटर हब खोलें'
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
      farmersStudentsTitle: 'किसानों, छात्रों और शोधकर्ताओं के लिए',
      farmersStudentsDesc: 'खेत के व्यावहारिक निर्णयों, कृषि शिक्षा और अनुसंधान तीनों के लिए एकीकृत मंच।',
      greenerFutureTitle: 'हरित भविष्य का निर्माण',
      greenerFutureDesc: 'जल संरक्षण सिंचाई, प्राकृतिक उर्वरता और टिकाऊ मृदा स्वास्थ्य को बढ़ावा।'
    },
    footer: {
      tagline: 'जहां कृषि नवाचार से मिलती है।',
      subtagline: 'ज्ञान बढ़ाएं, कृषि को आगे बढ़ाएं।',
      quickNavTitle: 'त्वरित नेविगेशन',
      contactTitle: 'संपर्क और मंच',
      databaseSyncBtn: 'Firestore डेटाबेस सिंक'
    },
    agrovyaAi: {
      kicker: 'प्रमाणित AgroVya फसल डेटा पर आधारित',
      heading: 'AGROVYA AI',
      subheading: 'अंग्रेजी, हिंदी या मराठी में कृषि प्रश्न पूछें, या 6-मोड AI क्रॉप इंटेलिजेंस से फसल विश्लेषण करें।',
      assistantCard: {
        title: 'Agrovya AI Assistant',
        desc: 'फसल उत्पादन, मिट्टी स्वास्थ्य, सिंचाई, उर्वरक, कृषि गणना और छात्र अध्ययन के लिए बहुभाषी AI सहायक।',
        cta: 'AI Assistant खोलें',
        highlights: [
          'English, हिंदी और मराठी में उत्तर',
          'बीज दर, NPK और सिंचाई गणना चरणों सहित',
          'AgroVya फसल डेटाबेस से प्रमाणित संदर्भ'
        ]
      },
      doctorCard: {
        title: 'क्रॉप इंटेलिजेंस व AI डॉक्टर',
        desc: 'रोग पहचान, कीट पहचान, खरपतवार पहचान, वृद्धि अवस्था, फसल सलाह और स्वास्थ्य जांच — KVK सलाह चेतावनी सहित।',
        cta: 'क्रॉप इंटेलिजेंस खोलें',
        highlights: [
          'रोग, कीट, खरपतवार व अवस्था फोटो जांच',
          'मिट्टी व मौसम आधारित फसल सुझाव मोड',
          'KVK और कृषि विशेषज्ञ से पुष्टि की चेतावनी'
        ]
      }
    },
    ecosystemHeaders: {
      dashboardTitle: 'Agrovya व्यक्तिगत डैशबोर्ड',
      dashboardSubtitle: 'आपकी भूमिका के अनुसार मौसम जानकारी, खेती गतिविधियां, त्वरित कैलकुलेटर, अध्ययन प्रगति और शोध नोट्स।',
      smartFarmingTitle: 'स्मार्ट फार्मिंग हब',
      smartFarmingSubtitle: 'डिजिटल फार्म डायरी, खर्च ट्रैकर, फसल लाभ कैलकुलेटर, फसल चक्र जांच और किस्म तुलना एक ही स्थान पर।',
      soilHealthTitle: 'मृदा स्वास्थ्य हब',
      soilHealthSubtitle: 'ICAR मृदा स्वास्थ्य कार्ड मानकों के अनुसार pH, EC, जैविक कार्बन और NPK की जांच करें व रिपोर्ट सहेजें।',
      marketplaceTitle: 'कृषि बाजार व सरकारी योजनाएँ',
      marketplaceSubtitle: 'सत्यापित भारत सरकार की योजनाएं, CACP MSP संदर्भ मूल्य, आधिकारिक पोर्टल और मंडी भाव तुलना।',
      studentResearchTitle: 'छात्र और शोध हब',
      studentResearchSubtitle: 'ICAR पाठ्यक्रम नोट्स, प्रैक्टिकल लॉग, कृषि प्रश्नोत्तरी, शोध पत्र सारांश और इंटर्नशिप अवसर।',
      cropIntelligenceTitle: 'क्रॉप इंटेलिजेंस व AI क्रॉप डॉक्टर',
      cropIntelligenceSubtitle: 'रोग, कीट, खरपतवार, वृद्धि अवस्था या फसल सुझाव के लिए फसल फोटो अपलोड करें या खेत विवरण दर्ज करें।'
    }
  },
  mr: {
    nav: {
      home: 'मुख्यपृष्ठ',
      dashboard: 'डॅशबोर्ड',
      cropLibrary: 'पीक ग्रंथालय',
      knowledge: 'ज्ञान केंद्र',
      farmerCorner: 'शेतकरी कॉर्नर',
      studentCorner: 'विद्यार्थी कॉर्नर',
      smartFarming: 'स्मार्ट शेती',
      soilHealth: 'मृदा आरोग्य',
      marketplace: 'बाजारभाव व योजना',
      studentResearch: 'अभ्यास व संशोधन',
      cropIntelligence: 'क्रॉप इंटेलिजेंस',
      about: 'आमच्याबद्दल'
    },
    auth: {
      signIn: 'साइन इन',
      signOut: 'लॉग आउट',
      farmerRole: 'शेतकरी',
      studentRole: 'विद्यार्थी',
      researcherRole: 'संशोधक',
      ownerRole: 'ओनर',
      switchRoleLabel: 'कार्यक्षेत्र भूमिका',
      verifiedLabel: 'सत्यापित सत्र'
    },
    hero: {
      kicker: 'संपूर्ण कृषी ज्ञान आणि संशोधन व्यासपीठ',
      headline: 'ज्ञान वाढवा. शेती समृद्ध करा.',
      subtitle: 'पिके, स्मार्ट शेती नोंदी, मातीचे आरोग्य, सरकारी योजना आणि कृषी संशोधनासाठी तुमचे विश्वासू व्यासपीठ.',
      searchPlaceholder: 'पिके, औषधी वनस्पती, कीड किंवा शेती मार्गदर्शक शोधा...',
      searchCta: 'शोधा',
      quickLabel: 'लोकप्रिय:',
      browseCropsBtn: 'पीक ग्रंथालय पहा',
      openDashboardBtn: 'माझा डॅशबोर्ड उघडा'
    },
    explore: {
      heading: 'Agrovya इकोसिस्टम एक्सप्लोर करा',
      subheading: 'भूमिकानिहाय डॅशबोर्ड, शेती डायरी, मृदा तपासणी नोंदी, प्रमाणित सरकारी योजना व AI पीक सल्ल्यापर्यंत थेट प्रवेश.',
      cards: {
        dashboard: {
          title: 'रोल डॅशबोर्ड',
          desc: 'शेतकरी, कृषी विद्यार्थी आणि संशोधकांसाठी वैयक्तिक डॅशबोर्ड कार्यक्षेत्र.'
        },
        smartFarming: {
          title: 'स्मार्ट फार्मिंग हब',
          desc: 'डिजिटल शेती डायरी, पीक फेरपालट नियोजक, नफा कॅल्क्युलेटर आणि खर्च नोंदवही.'
        },
        soilHealth: {
          title: 'मृदा आरोग्य हब',
          desc: 'pH, EC, NPK माती परीक्षण अहवाल जतन करा आणि सुधारणा उपाय मिळवा.'
        },
        cropIntelligence: {
          title: 'क्रॉप इंटेलिजेंस',
          desc: 'फोटोद्वारे रोग, कीड, तण ओळख, वाढीची अवस्था आणि पीक आरोग्य तपासणी.'
        },
        marketplace: {
          title: 'कृषी बाजारभाव व योजना',
          desc: 'अधिकृत शासकीय योजना, CACP MSP दर आणि बाजार समिती भाव तुलना.'
        },
        studentResearch: {
          title: 'विद्यार्थी व संशोधन हब',
          desc: 'अभ्यास टिपा, प्रात्यक्षिक नोंदी, प्रश्नमंजुषा, संशोधन लेख व इंटर्नशिप माहिती.'
        },
        cropLibrary: {
          title: 'पीक ग्रंथालय',
          desc: 'फळे, भाज्या, तृणधान्ये, कडधान्ये, तेलबिया आणि औषधी वनस्पतींसह १२ प्रमुख गट.'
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
      },
      calculatorBanner: {
        kicker: '4 मुख्य विभाग · 19 शेती कॅल्क्युलेटर',
        title: 'शेतकरी कॅल्क्युलेटर हब',
        desc: 'बियाणे दर, NPK युरिया/DAP/MOP खत मात्रा, फवारणी स्प्रे टँक आणि ठिबक किंवा पंप सिंचन कालावधीची अचूक गणना करा.',
        cta: 'कॅल्क्युलेटर हब उघडा'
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
      farmersStudentsTitle: 'शेतकरी, विद्यार्थी व संशोधकांसाठी',
      farmersStudentsDesc: 'प्रत्यक्ष शेती नियोजन, कृषी शिक्षण आणि संशोधन या तिन्हीसाठी उपयुक्त व्यासपीठ.',
      greenerFutureTitle: 'हरित भविष्याची निर्मिती',
      greenerFutureDesc: 'पाण्याची बचत करणारे सिंचन, नैसर्गिक नत्र स्थिरीकरण आणि मातीचे दीर्घकालीन आरोग्य.'
    },
    footer: {
      tagline: 'जिथे शेती आणि नवकल्पना एकत्र येतात.',
      subtagline: 'ज्ञान वाढवा. शेती समृद्ध करा.',
      quickNavTitle: 'त्वरित दुवे',
      contactTitle: 'संपर्क आणि व्यासपीठ',
      databaseSyncBtn: 'Firestore डेटाबेस सिंक'
    },
    agrovyaAi: {
      kicker: 'प्रमाणित AgroVya पीक माहितीवर आधारित',
      heading: 'AGROVYA AI',
      subheading: 'इंग्रजी, हिंदी किंवा मराठीत शेतीविषयक प्रश्न विचारा, किंवा 6-मोड AI क्रॉप इंटेलिजेंसने पिकांची प्राथमिक तपासणी करा.',
      assistantCard: {
        title: 'Agrovya AI Assistant',
        desc: 'पीक उत्पादन, मातीचे आरोग्य, सिंचन, खते, शेती गणिते आणि विद्यार्थी अभ्यासक्रमासाठी बहुभाषिक AI सहाय्यक.',
        cta: 'AI Assistant उघडा',
        highlights: [
          'English, हिंदी आणि मराठी समर्थन',
          'बियाणे दर, NPK व सिंचन गणना स्पष्टीकरणासह',
          'AgroVya पीक डेटाबेसचे अचूक संदर्भ'
        ]
      },
      doctorCard: {
        title: 'क्रॉप इंटेलिजेंस व AI डॉक्टर',
        desc: 'रोग, कीड, तण ओळख, वाढीची अवस्था, पीक शिफारस आणि पीक आरोग्य तपासणी — KVK सल्ला सूचनेसह.',
        cta: 'क्रॉप इंटेलिजेंस उघडा',
        highlights: [
          'रोग, कीड, तण व वाढीची अवस्था फोटो तपासणी',
          'माती व हंगामानुसार पीक शिफारस मोड',
          'KVK व कृषी तज्ज्ञांच्या पडताळणीची सूचना'
        ]
      }
    },
    ecosystemHeaders: {
      dashboardTitle: 'Agrovya वैयक्तिक डॅशबोर्ड',
      dashboardSubtitle: 'तुमच्या भूमिकेनुसार हवामान सल्ला, शेती कामे, कॅल्क्युलेटर शॉर्टकट, अभ्यास प्रगती आणि संशोधन नोंदी.',
      smartFarmingTitle: 'स्मार्ट फार्मिंग हब',
      smartFarmingSubtitle: 'डिजिटल शेती डायरी, खर्च नोंदवही, पीक नफा कॅल्क्युलेटर, पीक फेरपालट आणि बियाणे वाण तुलना एकाच ठिकाणी.',
      soilHealthTitle: 'मृदा आरोग्य हब',
      soilHealthSubtitle: 'ICAR मृदा आरोग्य पत्रिका निकषांनुसार सामू (pH), क्षारता (EC), सेंद्रिय कर्ब व NPK तपासा आणि अहवाल जतन करा.',
      marketplaceTitle: 'कृषी बाजारभाव व शासकीय योजना',
      marketplaceSubtitle: 'प्रमाणित शासकीय योजना, CACP आधारभूत किंमती (MSP), अधिकृत पोर्टल आणि स्थानिक बाजार समिती दर तुलना.',
      studentResearchTitle: 'विद्यार्थी आणि संशोधन हब',
      studentResearchSubtitle: 'ICAR अभ्यास टिपा, प्रात्यक्षिक नोंदी, कृषी प्रश्नमंजुषा, संशोधन लेख आणि इंटर्नशिप संधी.',
      cropIntelligenceTitle: 'क्रॉप इंटेलिजेंस व AI क्रॉप डॉक्टर',
      cropIntelligenceSubtitle: 'रोग, कीड, तण, वाढीची अवस्था किंवा पीक शिफारसीसाठी फोटो अपलोड करा किंवा शेताचा तपशील लिहा.'
    }
  }
};

export function getTranslations(lang: AppLanguage): UiTranslations {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}
