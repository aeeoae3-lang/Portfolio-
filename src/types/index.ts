export type SectionType =
  | 'home'
  | 'dashboard'
  | 'farmer-dashboard'
  | 'student-dashboard'
  | 'researcher-dashboard'
  | 'crops'
  | 'knowledge'
  | 'farmer'
  | 'student'
  | 'smart-farming'
  | 'soil-health'
  | 'marketplace'
  | 'student-research'
  | 'crop-intelligence'
  | 'weather'
  | 'glossary'
  | 'articles'
  | 'pests'
  | 'diseases'
  | 'tips'
  | 'about'
  | 'ai-assistant'
  | 'crop-doctor'
  | 'calculators';

export type CropCategory =
  | 'Cereals'
  | 'Pulses'
  | 'Oilseeds'
  | 'Fibre Crops'
  | 'Spices and Condiments'
  | 'Drug Crops'
  | 'Fodder Crops'
  | 'Sugar Crops'
  | 'Vegetables'
  | 'Fruits'
  | 'Flowers'
  | 'Medicinal Plants';

export type VegetableSubcategory =
  | 'Leafy Vegetables'
  | 'Root and Tuber Vegetables'
  | 'Fruiting Vegetables'
  | 'Bulb Vegetables'
  | 'Flower Vegetables';

export interface Crop {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  botanical_family?: string;
  cropCategory: CropCategory | string;
  category?: CropCategory | string;
  subcategory?: VegetableSubcategory | string;
  colour: string;
  shape: string;
  size: string;
  description: string;
  imageUrl: string;
  seedImageUrl?: string;
  floweringImageUrl?: string;
  matureImageUrl?: string;
  seedName?: string;
  seedCaption?: string;
  floweringCaption?: string;
  matureCaption?: string;
  season?: string;
  soilType?: string;
  waterRequirement?: string;
  growthDuration?: string;
  origin?: string;
  climate?: string;
  seedRate?: string;
  spacing?: string;
  sowingTime?: string;
  sowingMethod?: string;
  landPreparation?: string;
  seedTreatment?: string;
  fertilizerRequirements?: string;
  irrigation?: string;
  weedManagement?: string;
  majorPests?: string;
  majorDiseases?: string;
  harvesting?: string;
  yield?: string;
  uses?: string;
  importantVarieties?: string;
  featured?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CropPhoto {
  id: string;
  cropId: string;
  imageUrl: string;
  caption: string;
  notes?: string;
  isPrimaryCover?: boolean;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Pest {
  id: string;
  name: string;
  scientificName: string;
  affectedCrops: string[];
  symptoms: string;
  prevention: string;
  controlMethod: string;
  imageUrl: string;
  severity: 'Low' | 'Moderate' | 'High';
  createdAt?: string;
  updatedAt?: string;
}

export interface Disease {
  id: string;
  name: string;
  causalOrganism: string;
  pathogenType: 'Fungal' | 'Bacterial' | 'Viral' | 'Nematode';
  affectedCrops: string[];
  symptoms: string;
  treatment: string;
  prevention: string;
  imageUrl: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface FarmingTip {
  id: string;
  title: string;
  category: 'Soil Health' | 'Irrigation' | 'Crop Rotation' | 'Pest Management' | 'Harvesting';
  summary: string;
  fullGuide: string;
  targetAudience: 'Farmers' | 'Students' | 'All';
  readTime: string;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SearchResultItem {
  id: string;
  type: 'crop' | 'pest' | 'disease' | 'tip';
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  item: Crop | Pest | Disease | FarmingTip;
}

export type UserRole = 'owner' | 'farmer' | 'student' | 'researcher';

export interface UserProfile {
  userId: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: UserRole;
  bookmarkedCrops: string[];
  lastLoginAt?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type AiLanguage = 'en' | 'hi' | 'mr';

export type CropIntelligenceMode =
  | 'disease'
  | 'pest'
  | 'weed'
  | 'growth_stage'
  | 'crop_recommendation'
  | 'crop_health';

export interface AiGroundedCropRef {
  id: string;
  commonName: string;
  scientificName: string;
  family: string;
  cropCategory: string;
  season?: string;
}

export interface AiGroundedPestRef {
  id: string;
  name: string;
  scientificName: string;
  severity: 'Low' | 'Moderate' | 'High';
  affectedCrops: string[];
}

export interface AiGroundedDiseaseRef {
  id: string;
  name: string;
  causalOrganism: string;
  pathogenType: 'Fungal' | 'Bacterial' | 'Viral' | 'Nematode';
  affectedCrops: string[];
}

export interface AiGroundedTipRef {
  id: string;
  title: string;
  category: string;
}

export interface AiGroundedContextRefs {
  crops: AiGroundedCropRef[];
  pests: AiGroundedPestRef[];
  diseases: AiGroundedDiseaseRef[];
  tips: AiGroundedTipRef[];
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
  groundedRefs?: AiGroundedContextRefs;
  usedDatabase?: boolean;
}

export interface AiChatSession {
  id: string;
  title: string;
  language: AiLanguage;
  messages: AiChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface AiCropDoctorCondition {
  name: string;
  category: 'Disease' | 'Pest' | 'Nutrient Deficiency' | 'Abiotic Stress' | 'Weed / Competition' | 'Growth Stage / Advisory' | 'Healthy / No Major Issue';
  likelihood: string;
  reasoning: string;
}

export interface AiCropDoctorReport {
  mode?: CropIntelligenceMode;
  cropIdentified: string;
  overallObservation: string;
  visibleSymptoms: string[];
  possibleConditions: AiCropDoctorCondition[];
  possibleCauses: string[];
  managementPractices: string[];
  preventiveMeasures: string[];
  uncertaintyAndExpertNote: string;
  groundedRefs?: AiGroundedContextRefs;
}

export interface AiServiceStatus {
  configured: boolean;
  model: string;
  authenticated: boolean;
  role: UserRole | 'guest';
  quota: {
    remainingDaily: number;
    dailyLimit: number;
    windowRemaining: number;
    windowLimit: number;
  };
}

export type FarmRecordType =
  | 'diary'
  | 'expense'
  | 'rotation'
  | 'calendar'
  | 'profit_plan'
  | 'mandi_log';

export interface FarmRecord {
  id: string;
  userId: string;
  recordType: FarmRecordType;
  title: string;
  cropName: string;
  season: string;
  date: string;
  status: string;
  amountInr: number;
  notes: string;
  metricsJson: string;
  createdAt: string;
  updatedAt: string;
}

export interface SoilReport {
  id: string;
  userId: string;
  plotName: string;
  sampleDate: string;
  soilType: string;
  ph: number;
  ec: number;
  nitrogenKgHa: number;
  phosphorusKgHa: number;
  potassiumKgHa: number;
  organicCarbonPct: number;
  recommendationsSummary: string;
  createdAt: string;
  updatedAt: string;
}

export type StudentRecordType = 'study_note' | 'practical_record' | 'quiz_attempt';

export interface StudentRecord {
  id: string;
  userId: string;
  recordType: StudentRecordType;
  title: string;
  subject: string;
  content: string;
  observationData: string;
  scorePct: number;
  topic: string;
  completedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ResearchNote {
  id: string;
  userId: string;
  title: string;
  domain: string;
  citationRef: string;
  hypothesisOrSummary: string;
  tags: string[];
  status: 'draft' | 'review' | 'archived';
  createdAt: string;
  updatedAt: string;
}

export type HorticultureCategory = 'Fruit Crops' | 'Vegetable Crops';

export type HorticultureVegetableSubgroup =
  | 'Solanaceous vegetables'
  | 'Cole crops'
  | 'Root crops'
  | 'Bulb crops'
  | 'Cucurbitaceous vegetables'
  | 'Leguminous vegetables'
  | 'Leafy vegetables'
  | 'Other vegetables';

export type HorticultureImageKey =
  | 'fruits_orchard'
  | 'citrus_berries'
  | 'vegetables_harvest'
  | 'cucurbits_roots';

export interface HorticultureCropSections {
  cropIntroduction: string;
  botanicalName: string;
  family: string;
  origin: string;
  economicImportance: string;
  climateRequirements: string;
  soilRequirements: string;
  improvedVarietiesAndHybrids: string;
  landPreparation: string;
  propagationMethod: string;
  seedRateOrPlantingMaterial: string;
  sowingOrPlantingSeason: string;
  spacing: string;
  manuresAndFertilizers: string;
  irrigationManagement: string;
  interculturalOperations: string;
  weedManagement: string;
  majorPestsAndDiseases: string;
  harvestingAndMaturity: string;
  expectedYield: string;
  postHarvestManagement: string;
  storage: string;
  usesAndNutritionalImportance: string;
}

export type CropGrowthStageKey = 'seed' | 'flowering' | 'mature';

export interface CropGrowthStageEntry {
  stageKey: CropGrowthStageKey;
  stageNumber: 1 | 2 | 3;
  emoji: '🌱' | '🌼' | '🌾';
  stageTitle: 'Seed Stage' | 'Flowering Stage' | 'Mature Crop Stage';
  imageUrl: string;
  seedName?: string;
  caption: string;
}

export interface HorticultureStageSet {
  seed: {
    imageUrl: string;
    seedName: string;
    caption: string;
  };
  flowering: {
    imageUrl: string;
    caption: string;
  };
  mature: {
    imageUrl: string;
    caption: string;
  };
}

export interface HorticultureCropProfile {
  id: string;
  commonName: string;
  localNames: string;
  primaryCategory: HorticultureCategory;
  secondaryCategories?: HorticultureCategory[];
  vegetableSubgroup?: HorticultureVegetableSubgroup;
  linkedCropId?: string;
  imageKey: HorticultureImageKey;
  directImageUrl?: string;
  stages?: HorticultureStageSet;
  climateSummary: string;
  seasonSummary: string;
  maharashtraNotes: string;
  sources: string[];
  sections: HorticultureCropSections;
}
