import type { SectionType } from '../types';
import type { CalculatorCategoryId } from './farmerCalculatorI18n';

export type DashboardSectionId =
  | 'farmer-dashboard'
  | 'student-dashboard'
  | 'researcher-dashboard';

export type DashboardPersona = 'farmer' | 'student' | 'researcher';

export type DashboardCardIconKey =
  | 'wheat'
  | 'book-open'
  | 'notebook'
  | 'trophy'
  | 'flask'
  | 'sprout'
  | 'book-text'
  | 'microscope'
  | 'bookmark'
  | 'scan'
  | 'calendar'
  | 'bug'
  | 'cloud-sun'
  | 'droplets'
  | 'calculator'
  | 'tractor'
  | 'file-text'
  | 'clipboard'
  | 'trending-up';

export interface DashboardFeatureTarget {
  section: SectionType;
  tab?: string;
  calculatorCategory?: CalculatorCategoryId;
  savedOnly?: boolean;
  requiresAuthForPersonal?: boolean;
}

export interface DashboardFeatureCard {
  id: string;
  title: string;
  description: string;
  badge: string;
  ctaLabel: string;
  iconKey: DashboardCardIconKey;
  target: DashboardFeatureTarget;
}

export interface RoleDashboardDefinition {
  id: DashboardSectionId;
  role: DashboardPersona;
  shortLabel: string;
  title: string;
  badgeLabel: string;
  subtitle: string;
  welcomeSummary: string;
  cards: readonly DashboardFeatureCard[];
}

export const ROLE_DASHBOARD_DEFINITIONS: Record<DashboardSectionId, RoleDashboardDefinition> = {
  'student-dashboard': {
    id: 'student-dashboard',
    role: 'student',
    shortLabel: 'Student Dashboard',
    title: 'Student Dashboard',
    badgeLabel: 'B.Sc. Agriculture & ICAR Study Workspace',
    subtitle:
      'Access crop taxonomy, subject-wise study materials, interactive MCQs, lab practicals, botanical plant ID, terminology, research archives, and your saved resources.',
    welcomeSummary:
      'Everything organized for university exams, field practicals, ICAR JRF preparation, and botanical mastery.',
    cards: [
      {
        id: 'student-crop-library',
        title: 'Crop Library',
        description:
          'Explore all 12 agricultural crop categories with botanical names, morphology, sowing guides, and growth stages.',
        badge: '12 Categories',
        ctaLabel: 'Open Crop Library',
        iconKey: 'wheat',
        target: { section: 'crops' }
      },
      {
        id: 'student-study-materials',
        title: 'Agriculture Study Materials',
        description:
          'Structured ICAR-aligned lecture briefs covering photosynthetic pathways, soil fertility, breeding, and agronomy.',
        badge: 'ICAR Modules',
        ctaLabel: 'Open Study Materials',
        iconKey: 'book-open',
        target: { section: 'student-research', tab: 'notes' }
      },
      {
        id: 'student-subject-notes',
        title: 'Subject-wise Notes',
        description:
          'Filter exam notes by Agronomy, Soil Science, Plant Pathology, Genetics & Breeding, Entomology, and Economics.',
        badge: '6 Subjects',
        ctaLabel: 'Browse Subject Notes',
        iconKey: 'notebook',
        target: { section: 'student-research', tab: 'notes' }
      },
      {
        id: 'student-mcqs',
        title: 'MCQs and Practice Questions',
        description:
          'Practice topic-wise Agronomy, Soil Science, Plant Protection, and Seed Science MCQs with instant explanations.',
        badge: 'Quiz Zone',
        ctaLabel: 'Start Practice Quiz',
        iconKey: 'trophy',
        target: { section: 'student-research', tab: 'quiz' }
      },
      {
        id: 'student-practicals',
        title: 'Practical Knowledge',
        description:
          'Lab manuals, germination testing protocols, field practical templates, and your personal lab observation logbook.',
        badge: 'Lab Manuals',
        ctaLabel: 'Open Practicals',
        iconKey: 'flask',
        target: { section: 'student-research', tab: 'practicals' }
      },
      {
        id: 'student-plant-id',
        title: 'Plant Identification',
        description:
          '13-column botanical taxonomy matrix with family filters, binomial nomenclature, seed dimensions, and morphology.',
        badge: 'Taxonomy & ID',
        ctaLabel: 'Open Plant ID Table',
        iconKey: 'sprout',
        target: { section: 'student' }
      },
      {
        id: 'student-terminology',
        title: 'Agricultural Terminology',
        description:
          'Verified definitions across Agronomy, Soil Science, Botany, Entomology, and Plant Pathology with field examples.',
        badge: 'Glossary',
        ctaLabel: 'Open Terminology',
        iconKey: 'book-text',
        target: { section: 'glossary' }
      },
      {
        id: 'student-research-resources',
        title: 'Student Research Resources',
        description:
          'Institutional ICAR & IRRI research digests, RAWE internships, literature review notes, and crop ID keys.',
        badge: 'Research & RAWE',
        ctaLabel: 'Open Research Resources',
        iconKey: 'microscope',
        target: { section: 'student-research', tab: 'research' }
      },
      {
        id: 'student-saved-resources',
        title: 'Saved Resources',
        description:
          'Quickly reopen your bookmarked study crops, saved practical logs, and personalized revision entries.',
        badge: 'Personal Vault',
        ctaLabel: 'View Saved Resources',
        iconKey: 'bookmark',
        target: { section: 'crops', savedOnly: true, requiresAuthForPersonal: true }
      }
    ]
  },

  'farmer-dashboard': {
    id: 'farmer-dashboard',
    role: 'farmer',
    shortLabel: 'Farmer Dashboard',
    title: 'Farmer Dashboard',
    badgeLabel: 'Practical Field Operations & Smart Farming Workspace',
    subtitle:
      'Run AI crop diagnostics, plan Kharif/Rabi/Zaid crops, calculate fertilizer and irrigation schedules, manage pests, check live weather, and apply modern practices.',
    welcomeSummary:
      'Built for daily field decisions—from seed selection and nutrient dosing to spray weather alerts and harvest economics.',
    cards: [
      {
        id: 'farmer-ai-crop-doctor',
        title: 'AI Crop Doctor',
        description:
          'Upload a crop photo or enter field symptoms for 6-mode AI disease, pest, weed, growth stage, and crop health checks.',
        badge: '6-Mode AI',
        ctaLabel: 'Open AI Crop Doctor',
        iconKey: 'scan',
        target: { section: 'crop-doctor' }
      },
      {
        id: 'farmer-crop-guidance',
        title: 'Crop Guidance',
        description:
          'Complete crop-by-crop cultivation guidance including land prep, seed rate, spacing, varieties, yield, and harvest.',
        badge: 'Full Crop Guides',
        ctaLabel: 'Open Crop Guidance',
        iconKey: 'wheat',
        target: { section: 'crops' }
      },
      {
        id: 'farmer-seasonal-crops',
        title: 'Kharif, Rabi and Zaid Crops',
        description:
          'Filter all verified crops by Kharif, Rabi, and Zaid cropping seasons with rainfall needs and readiness checklists.',
        badge: '3 Seasons',
        ctaLabel: 'Explore Seasonal Crops',
        iconKey: 'calendar',
        target: { section: 'farmer' }
      },
      {
        id: 'farmer-fertilizer-guidance',
        title: 'Fertilizer and Nutrient Guidance',
        description:
          'Compute exact Urea, DAP, MOP, NPK schedules, basal/top-dressing splits, and foliar micronutrient spray doses.',
        badge: 'NPK & Nutrients',
        ctaLabel: 'Open Nutrient Tools',
        iconKey: 'flask',
        target: { section: 'calculators', calculatorCategory: 'fertilizers-nutrients' }
      },
      {
        id: 'farmer-pest-disease',
        title: 'Pest and Disease Management',
        description:
          'Identify major crop pests and pathogens with early warning symptoms, biological controls, and IPM remedies.',
        badge: 'IPM & Pathology',
        ctaLabel: 'Open Pest & Disease',
        iconKey: 'bug',
        target: { section: 'pests' }
      },
      {
        id: 'farmer-weather',
        title: 'Weather Information',
        description:
          'Live local temperature, humidity, rainfall, spray wind suitability alerts, and 5-day agricultural forecast.',
        badge: 'Live Weather',
        ctaLabel: 'Check Weather',
        iconKey: 'cloud-sun',
        target: { section: 'weather' }
      },
      {
        id: 'farmer-irrigation',
        title: 'Irrigation Management',
        description:
          'Plan crop water requirements, drip emitter discharge, sprinkler runtime, and pump scheduling efficiently.',
        badge: 'Water & Drip',
        ctaLabel: 'Open Irrigation Tools',
        iconKey: 'droplets',
        target: { section: 'calculators', calculatorCategory: 'irrigation-water' }
      },
      {
        id: 'farmer-calculator-hub',
        title: 'Farmer Calculator Hub',
        description:
          'All 19 verified field calculators across seeds, fertilizers, crop protection sprays, and irrigation in 3 languages.',
        badge: '19 Calculators',
        ctaLabel: 'Open Calculator Hub',
        iconKey: 'calculator',
        target: { section: 'calculators' }
      },
      {
        id: 'farmer-modern-practices',
        title: 'Modern Farming Practices',
        description:
          'Digital farm diary, crop rotation planner, profit & ROI analyzer, high-yielding seed comparison, and AWD guides.',
        badge: 'Smart Farming',
        ctaLabel: 'Open Modern Practices',
        iconKey: 'tractor',
        target: { section: 'smart-farming' }
      }
    ]
  },

  'researcher-dashboard': {
    id: 'researcher-dashboard',
    role: 'researcher',
    shortLabel: 'Researcher Dashboard',
    title: 'Researcher Dashboard',
    badgeLabel: 'Agronomy Research, Field Trials & Data Workspace',
    subtitle:
      'Explore agricultural research briefs, institutional papers, field experiment logs, crop and soil datasets, market statistics, and structured documentation.',
    welcomeSummary:
      'Designed for agricultural scholars, trial investigators, and data analysts working with verified ICAR & field records.',
    cards: [
      {
        id: 'researcher-library',
        title: 'Agricultural Research Library',
        description:
          'Browse curated agronomic research briefs, climate-resilient cropping studies, and soil-crop science insights.',
        badge: 'Field Briefs',
        ctaLabel: 'Open Research Library',
        iconKey: 'book-text',
        target: { section: 'articles' }
      },
      {
        id: 'researcher-papers',
        title: 'Research Papers',
        description:
          'Peer-reviewed institutional digests and DOI links from ICAR, IRRI, CICR, and ICRISAT agronomy trials.',
        badge: 'ICAR · IRRI',
        ctaLabel: 'Open Research Papers',
        iconKey: 'file-text',
        target: { section: 'student-research', tab: 'research' }
      },
      {
        id: 'researcher-experiments',
        title: 'Field Experiment Records',
        description:
          'Standardized experimental protocols, germination/yield trial templates, and personal field observation logbooks.',
        badge: 'Trial Records',
        ctaLabel: 'Open Experiment Logs',
        iconKey: 'clipboard',
        target: { section: 'student-research', tab: 'practicals' }
      },
      {
        id: 'researcher-crop-research',
        title: 'Crop Research',
        description:
          'Filterable 13-column botanical taxonomy and comparative agronomy database across indexed crop species.',
        badge: 'Taxonomy Matrix',
        ctaLabel: 'Open Crop Research',
        iconKey: 'sprout',
        target: { section: 'student' }
      },
      {
        id: 'researcher-soil-research',
        title: 'Soil Research',
        description:
          'Soil chemistry threshold evaluator for pH, EC, organic carbon, and NPK alongside plot-level soil test datasets.',
        badge: 'Soil Chemistry',
        ctaLabel: 'Open Soil Research',
        iconKey: 'flask',
        target: { section: 'soil-health', tab: 'chemistry' }
      },
      {
        id: 'researcher-data-stats',
        title: 'Agricultural Data and Statistics',
        description:
          'Official CACP MSP historical benchmarks, verified government portals, and APMC mandi market data comparisons.',
        badge: 'Data & MSP',
        ctaLabel: 'Open Agri Data',
        iconKey: 'trending-up',
        target: { section: 'marketplace' }
      },
      {
        id: 'researcher-documentation',
        title: 'Research Documentation',
        description:
          'Create, edit, tag, and track draft or under-review research hypotheses, citations, and literature summaries.',
        badge: 'Notes & Citations',
        ctaLabel: 'Open Documentation',
        iconKey: 'notebook',
        target: { section: 'student-research', tab: 'research' }
      },
      {
        id: 'researcher-resources',
        title: 'Research Resources',
        description:
          'Scientific terminology bank, botanical crop identification keys, and verified institutional research portals.',
        badge: 'Keys & Terms',
        ctaLabel: 'Open Resources',
        iconKey: 'microscope',
        target: { section: 'student-research', tab: 'terminology' }
      }
    ]
  }
};

export const ALL_ROLE_DASHBOARDS: readonly RoleDashboardDefinition[] = [
  ROLE_DASHBOARD_DEFINITIONS['farmer-dashboard'],
  ROLE_DASHBOARD_DEFINITIONS['student-dashboard'],
  ROLE_DASHBOARD_DEFINITIONS['researcher-dashboard']
];

export function isDashboardSection(section: SectionType): section is DashboardSectionId {
  return (
    section === 'farmer-dashboard' ||
    section === 'student-dashboard' ||
    section === 'researcher-dashboard'
  );
}

export function getDashboardDefinition(id: DashboardSectionId): RoleDashboardDefinition {
  return ROLE_DASHBOARD_DEFINITIONS[id];
}

export function getDashboardSectionForPersona(persona: DashboardPersona): DashboardSectionId {
  if (persona === 'student') return 'student-dashboard';
  if (persona === 'researcher') return 'researcher-dashboard';
  return 'farmer-dashboard';
}

export function getDashboardPersonaForSection(section: SectionType): DashboardPersona | null {
  if (section === 'farmer-dashboard') return 'farmer';
  if (section === 'student-dashboard') return 'student';
  if (section === 'researcher-dashboard') return 'researcher';
  return null;
}
