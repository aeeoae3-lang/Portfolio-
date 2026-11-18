export interface GovtSchemeInfo {
  id: string;
  name: string;
  shortName: string;
  category: 'Income Support' | 'Crop Insurance' | 'Credit & Banking' | 'Soil & Inputs' | 'Irrigation & Tech' | 'Marketing';
  ministry: string;
  benefitSummary: string;
  eligibility: string;
  requiredDocuments: string;
  officialPortalUrl: string;
  officialPortalLabel: string;
  lastVerifiedDate: string;
}

export interface OfficialMspBenchmark {
  id: string;
  crop: string;
  season: 'Kharif' | 'Rabi';
  marketingSeason: string;
  mspInrPerQuintal: number;
  varietyNote: string;
  sourceAuthority: string;
  lastVerifiedDate: string;
}

export interface AgriMarketUpdate {
  id: string;
  title: string;
  source: string;
  summary: string;
  publishedDate: string;
  portalUrl: string;
}

export const VERIFIED_GOVT_SCHEMES: readonly GovtSchemeInfo[] = [
  {
    id: 'pm-kisan',
    name: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    shortName: 'PM-KISAN',
    category: 'Income Support',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: 'Direct income support of ₹6,000 per year transferred in three equal ₹2,000 four-monthly instalments directly into beneficiary bank accounts.',
    eligibility: 'All landholding farmer families with cultivable landholding subject to exclusion criteria.',
    requiredDocuments: 'Aadhaar card, landownership records (7/12 extract / RoR / Khatauni), Aadhaar-seeded bank account, e-KYC.',
    officialPortalUrl: 'https://pmkisan.gov.in/',
    officialPortalLabel: 'pmkisan.gov.in',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'pmfby',
    name: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    shortName: 'PMFBY',
    category: 'Crop Insurance',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: 'Comprehensive yield insurance against non-preventable natural risks (drought, flood, hailstorm, post-harvest losses). Farmer premium cap: 2% for Kharif, 1.5% for Rabi, 5% for commercial/horticultural crops.',
    eligibility: 'Loanee and non-loanee farmers cultivating notified crops in notified insurance units.',
    requiredDocuments: 'Aadhaar, bank passbook, land RoR / tenancy agreement, sowing certificate.',
    officialPortalUrl: 'https://pmfby.gov.in/',
    officialPortalLabel: 'pmfby.gov.in',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'kcc',
    name: 'Kisan Credit Card (KCC) & Modified Interest Subvention',
    shortName: 'KCC Loan',
    category: 'Credit & Banking',
    ministry: 'Department of Financial Services / NABARD / RBI',
    benefitSummary: 'Short-term crop loans up to ₹3 lakh with interest subvention and 3% prompt repayment incentive (effective interest rate 4% per annum for timely repayers).',
    eligibility: 'Owner cultivators, tenant farmers, oral lessees, SHGs/JLGs, animal husbandry & fisheries farmers.',
    requiredDocuments: 'KYC documents, landholding/cultivation proof, passport photos, bank account verification.',
    officialPortalUrl: 'https://www.myscheme.gov.in/schemes/kcc',
    officialPortalLabel: 'myscheme.gov.in (KCC)',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'shc',
    name: 'Soil Health Card (SHC) Scheme',
    shortName: 'Soil Health Card',
    category: 'Soil & Inputs',
    ministry: 'Department of Agriculture & Farmers Welfare',
    benefitSummary: 'Crop-wise soil nutrient status report across 12 physical and chemical parameters with balanced NPK, secondary, and micronutrient fertilizer recommendations every 2 years.',
    eligibility: 'All farmers seeking plot-level soil testing through State Soil Testing Laboratories or Krishi Vigyan Kendras (KVKs).',
    requiredDocuments: 'Farmer mobile number, village & survey/gat number for geo-tagged soil sample registration.',
    officialPortalUrl: 'https://soilhealth.dac.gov.in/',
    officialPortalLabel: 'soilhealth.dac.gov.in',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'enam',
    name: 'Electronic National Agriculture Market (e-NAM)',
    shortName: 'e-NAM Mandi',
    category: 'Marketing',
    ministry: 'Small Farmers Agribusiness Consortium (SFAC)',
    benefitSummary: 'Pan-India electronic trading portal networking APMC mandis for transparent e-bidding, assaying certificates, and direct bank settlement.',
    eligibility: 'Farmers, FPOs, licensed traders, and Commission Agents across integrated APMC mandis.',
    requiredDocuments: 'Aadhaar / Voter ID, bank account details, mobile number for APMC registration.',
    officialPortalUrl: 'https://enam.gov.in/',
    officialPortalLabel: 'enam.gov.in',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'pmksy-pdmc',
    name: 'Per Drop More Crop (PMKSY Micro-Irrigation)',
    shortName: 'PMKSY Drip/Sprinkler',
    category: 'Irrigation & Tech',
    ministry: 'Department of Agriculture & Farmers Welfare',
    benefitSummary: 'Capital subsidy on drip and sprinkler micro-irrigation systems (typically 55% for small & marginal farmers and 45% for other farmers, subject to state norms).',
    eligibility: 'Individual farmers, tenant farmers, and FPOs with assured water source on farm.',
    requiredDocuments: 'Aadhaar, land record 7/12 & 8A, water source availability proof, bank mandate, approved manufacturer quotation.',
    officialPortalUrl: 'https://pmksy.gov.in/',
    officialPortalLabel: 'pmksy.gov.in',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'smam',
    name: 'Sub-Mission on Agricultural Mechanization (SMAM)',
    shortName: 'SMAM Machinery',
    category: 'Irrigation & Tech',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: 'Financial assistance (40%-50% subsidy tiers; higher for CHCs/FPOs) for purchasing tractors, power tillers, seed drills, sprayers, threshers, and Kisan Drones.',
    eligibility: 'Small/marginal farmers, women farmers, SC/ST beneficiaries, Custom Hiring Centres (CHCs), and FPOs.',
    requiredDocuments: 'Aadhaar, caste certificate (if applicable), landholding extract, bank passbook, machinery test certificate.',
    officialPortalUrl: 'https://agrimachinery.nic.in/',
    officialPortalLabel: 'agrimachinery.nic.in',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'pkvy',
    name: 'Paramparagat Krishi Vikas Yojana (PKVY)',
    shortName: 'PKVY Organic',
    category: 'Soil & Inputs',
    ministry: 'Ministry of Agriculture & Farmers Welfare',
    benefitSummary: 'Cluster-based promotion of PGS-India certified organic farming with DBT input assistance, bio-input training, and organic market linkage.',
    eligibility: 'Farmer clusters forming a Participatory Guarantee System (PGS) organic group.',
    requiredDocuments: 'Cluster registration, Aadhaar, land parcel details, bank details.',
    officialPortalUrl: 'https://pgsindia-ncof.gov.in/',
    officialPortalLabel: 'pgsindia-ncof.gov.in',
    lastVerifiedDate: '2025-11-01'
  }
];

export const OFFICIAL_MSP_BENCHMARKS: readonly OfficialMspBenchmark[] = [
  {
    id: 'msp-paddy-common',
    crop: 'Paddy (Common)',
    season: 'Kharif',
    marketingSeason: 'KMS 2024-25',
    mspInrPerQuintal: 2300,
    varietyNote: 'Grade A notified at ₹2,320/qtl',
    sourceAuthority: 'Cabinet Committee on Economic Affairs (CCEA) / CACP',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-soybean',
    crop: 'Soybean (Yellow)',
    season: 'Kharif',
    marketingSeason: 'KMS 2024-25',
    mspInrPerQuintal: 4892,
    varietyNote: 'FAQ moisture <=12%',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-cotton-medium',
    crop: 'Cotton (Medium Staple)',
    season: 'Kharif',
    marketingSeason: 'KMS 2024-25',
    mspInrPerQuintal: 7121,
    varietyNote: 'Long Staple notified at ₹7,521/qtl',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-tur',
    crop: 'Tur / Pigeon Pea (Arhar)',
    season: 'Kharif',
    marketingSeason: 'KMS 2024-25',
    mspInrPerQuintal: 7550,
    varietyNote: 'Fair Average Quality (FAQ)',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-maize',
    crop: 'Maize',
    season: 'Kharif',
    marketingSeason: 'KMS 2024-25',
    mspInrPerQuintal: 2225,
    varietyNote: 'Fair Average Quality (FAQ)',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-wheat',
    crop: 'Wheat',
    season: 'Rabi',
    marketingSeason: 'RMS 2025-26',
    mspInrPerQuintal: 2425,
    varietyNote: 'Fair Average Quality (FAQ)',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-gram',
    crop: 'Chickpea / Gram (Chana)',
    season: 'Rabi',
    marketingSeason: 'RMS 2025-26',
    mspInrPerQuintal: 5650,
    varietyNote: 'Fair Average Quality (FAQ)',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  },
  {
    id: 'msp-mustard',
    crop: 'Rapeseed & Mustard',
    season: 'Rabi',
    marketingSeason: 'RMS 2025-26',
    mspInrPerQuintal: 5950,
    varietyNote: 'Fair Average Quality (FAQ)',
    sourceAuthority: 'CCEA / CACP Official Notification',
    lastVerifiedDate: '2025-11-01'
  }
];

export const VERIFIED_MARKET_PORTALS: readonly AgriMarketUpdate[] = [
  {
    id: 'upd-agmarknet',
    title: 'AGMARKNET Daily APMC Arrival & Modal Price Portal',
    source: 'Directorate of Marketing & Inspection (DMI), Govt. of India',
    summary: 'Verify real-time daily state, district, and mandi-wise minimum, maximum, and modal commodity prices directly from APMC reporting desks.',
    publishedDate: 'Live Official Portal',
    portalUrl: 'https://agmarknet.gov.in/'
  },
  {
    id: 'upd-enam-trade',
    title: 'e-NAM Inter-Mandi & Farmgate Electronic Auction',
    source: 'SFAC / Ministry of Agriculture',
    summary: 'Track daily e-auction modal prices across 1,389+ integrated mandis and access transparent quality assaying standards.',
    publishedDate: 'Live Official Portal',
    portalUrl: 'https://enam.gov.in/web/dashboard/trade-data'
  },
  {
    id: 'upd-cacp',
    title: 'CACP Minimum Support Price (MSP) Cost & Notification Archives',
    source: 'Commission for Agricultural Costs & Prices',
    summary: 'Consult official seasonal A2+FL cost structures, state procurement recommendations, and MSP circulars prior to sowing.',
    publishedDate: 'Updated Seasonally',
    portalUrl: 'https://cacp.da.gov.in/'
  }
];
