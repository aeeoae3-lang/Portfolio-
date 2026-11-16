export type SectionType =
  | 'home'
  | 'crops'
  | 'knowledge'
  | 'farmer'
  | 'student'
  | 'weather'
  | 'glossary'
  | 'articles'
  | 'pests'
  | 'diseases'
  | 'tips'
  | 'about'
  | 'ai-assistant'
  | 'crop-doctor';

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
  fertilizerRequirements?: string;
  irrigation?: string;
  harvesting?: string;
  yield?: string;
  uses?: string;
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

export interface SheetConfig {
  spreadsheetId: string;
  spreadsheetUrl: string;
  lastSyncedAt?: string;
  autoSync: boolean;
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

export type UserRole = 'owner' | 'farmer' | 'student';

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
  category: 'Disease' | 'Pest' | 'Nutrient Deficiency' | 'Abiotic Stress' | 'Healthy / No Major Issue';
  likelihood: string;
  reasoning: string;
}

export interface AiCropDoctorReport {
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

