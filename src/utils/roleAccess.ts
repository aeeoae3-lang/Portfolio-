import type { SectionType, UserRole } from '../types';
import type { DashboardPersona, DashboardSectionId } from './dashboardConfig';
import { getDashboardSectionForPersona, isDashboardSection } from './dashboardConfig';
import type { AppLanguage } from './i18n';
import { getTranslations } from './i18n';

export type ActiveRoleScope = 'guest' | 'owner' | DashboardPersona;
export type OwnerWorkspacePreference = 'owner' | DashboardPersona;

export interface RoleScopeInput {
  isAuthenticated: boolean;
  isOwner: boolean;
  profileRole?: UserRole | null;
  ownerWorkspacePreference?: OwnerWorkspacePreference | null;
}

export function isSelectableUserRole(value: unknown): value is DashboardPersona {
  return value === 'farmer' || value === 'student' || value === 'researcher';
}

export function resolveEffectiveRoleScope(input: RoleScopeInput): ActiveRoleScope {
  if (!input.isAuthenticated) {
    return 'guest';
  }
  if (input.isOwner) {
    if (isSelectableUserRole(input.ownerWorkspacePreference)) {
      return input.ownerWorkspacePreference;
    }
    return 'owner';
  }
  if (input.profileRole === 'student') return 'student';
  if (input.profileRole === 'researcher') return 'researcher';
  return 'farmer';
}

export function getRoleDisplayLabel(role: ActiveRoleScope | UserRole): string {
  if (role === 'student') return 'Student';
  if (role === 'researcher') return 'Researcher';
  if (role === 'owner') return 'Owner';
  if (role === 'guest') return 'Guest';
  return 'Farmer';
}

export function getDefaultDashboardForScope(scope: ActiveRoleScope): SectionType {
  if (scope === 'farmer' || scope === 'student' || scope === 'researcher') {
    return getDashboardSectionForPersona(scope);
  }
  return 'dashboard';
}

const SHARED_SECTIONS: readonly SectionType[] = [
  'home',
  'crops',
  'knowledge',
  'pests',
  'diseases',
  'tips',
  'weather',
  'articles',
  'glossary',
  'ai-assistant',
  'about'
];

const ROLE_ALLOWED_SECTIONS: Record<DashboardPersona, ReadonlySet<SectionType>> = {
  farmer: new Set<SectionType>([
    ...SHARED_SECTIONS,
    'farmer-dashboard',
    'farmer',
    'smart-farming',
    'soil-health',
    'marketplace',
    'crop-doctor',
    'crop-intelligence',
    'calculators'
  ]),
  student: new Set<SectionType>([
    ...SHARED_SECTIONS,
    'student-dashboard',
    'student',
    'student-research'
  ]),
  researcher: new Set<SectionType>([
    ...SHARED_SECTIONS,
    'researcher-dashboard',
    'student',
    'student-research',
    'soil-health',
    'marketplace'
  ])
};

export function isSectionAllowedForScope(
  section: SectionType,
  scope: ActiveRoleScope
): boolean {
  if (scope === 'guest' || scope === 'owner') {
    return true;
  }
  return ROLE_ALLOWED_SECTIONS[scope].has(section);
}

/**
 * Enforces role-based access in application routing & navigation logic.
 * - Locked role users ('farmer' | 'student' | 'researcher') resolving 'dashboard'
 *   are routed directly to their dedicated dashboard.
 * - Requests for another role's dashboard or tools redirect strictly to the
 *   user's authorized dashboard.
 */
export function resolveAuthorizedSection(
  requestedSection: SectionType,
  scope: ActiveRoleScope
): SectionType {
  if (scope === 'guest' || scope === 'owner') {
    return requestedSection;
  }
  if (requestedSection === 'dashboard') {
    return getDefaultDashboardForScope(scope);
  }
  if (isSectionAllowedForScope(requestedSection, scope)) {
    return requestedSection;
  }
  return getDefaultDashboardForScope(scope);
}

export function getVisibleDashboardIdsForScope(
  scope: ActiveRoleScope
): DashboardSectionId[] {
  if (scope === 'farmer') return ['farmer-dashboard'];
  if (scope === 'student') return ['student-dashboard'];
  if (scope === 'researcher') return ['researcher-dashboard'];
  return ['farmer-dashboard', 'student-dashboard', 'researcher-dashboard'];
}

export function getAuthorizedBackDashboard(
  lastDashboardSection: SectionType,
  scope: ActiveRoleScope
): { backSection: SectionType; backLabel: string } {
  if (scope === 'farmer') {
    return { backSection: 'farmer-dashboard', backLabel: 'Farmer Dashboard' };
  }
  if (scope === 'student') {
    return { backSection: 'student-dashboard', backLabel: 'Student Dashboard' };
  }
  if (scope === 'researcher') {
    return { backSection: 'researcher-dashboard', backLabel: 'Researcher Dashboard' };
  }
  if (lastDashboardSection === 'farmer-dashboard') {
    return { backSection: 'farmer-dashboard', backLabel: 'Farmer Dashboard' };
  }
  if (lastDashboardSection === 'student-dashboard') {
    return { backSection: 'student-dashboard', backLabel: 'Student Dashboard' };
  }
  if (lastDashboardSection === 'researcher-dashboard') {
    return { backSection: 'researcher-dashboard', backLabel: 'Researcher Dashboard' };
  }
  return { backSection: 'dashboard', backLabel: 'Dashboard' };
}

export type StudentResearchTabId =
  | 'notes'
  | 'practicals'
  | 'quiz'
  | 'research'
  | 'terminology'
  | 'internships';

export function getAllowedStudentResearchTabsForScope(
  scope: ActiveRoleScope
): readonly StudentResearchTabId[] {
  if (scope === 'researcher') {
    return ['research', 'practicals', 'terminology'];
  }
  return ['notes', 'practicals', 'quiz', 'research', 'terminology', 'internships'];
}

export function resolveAuthorizedStudentResearchTab(
  requestedTab: string | null | undefined,
  scope: ActiveRoleScope
): StudentResearchTabId {
  const allowed = getAllowedStudentResearchTabsForScope(scope);
  if (requestedTab && (allowed as readonly string[]).includes(requestedTab)) {
    return requestedTab as StudentResearchTabId;
  }
  return scope === 'researcher' ? 'research' : 'notes';
}

export interface RoleNavLinkItem {
  id: string;
  label: string;
  section: SectionType;
  matchSections?: readonly SectionType[];
}

export function getPrimaryNavLinksForScope(
  scope: ActiveRoleScope,
  language: AppLanguage
): RoleNavLinkItem[] {
  const t = getTranslations(language);
  const dashboardMatches: readonly SectionType[] = [
    'dashboard',
    'farmer-dashboard',
    'student-dashboard',
    'researcher-dashboard'
  ];
  const knowledgeMatches: readonly SectionType[] = [
    'knowledge',
    'pests',
    'diseases',
    'tips',
    'glossary',
    'articles',
    'weather'
  ];

  if (scope === 'farmer') {
    return [
      { id: 'home', label: t.nav.home, section: 'home' },
      {
        id: 'dashboard',
        label: 'Farmer Dashboard',
        section: 'farmer-dashboard',
        matchSections: dashboardMatches
      },
      { id: 'crops', label: t.nav.cropLibrary, section: 'crops' },
      {
        id: 'knowledge',
        label: t.nav.knowledge,
        section: 'knowledge',
        matchSections: knowledgeMatches
      },
      { id: 'farmer', label: t.nav.farmerCorner, section: 'farmer' }
    ];
  }

  if (scope === 'student') {
    return [
      { id: 'home', label: t.nav.home, section: 'home' },
      {
        id: 'dashboard',
        label: 'Student Dashboard',
        section: 'student-dashboard',
        matchSections: dashboardMatches
      },
      { id: 'crops', label: t.nav.cropLibrary, section: 'crops' },
      {
        id: 'knowledge',
        label: t.nav.knowledge,
        section: 'knowledge',
        matchSections: knowledgeMatches
      },
      { id: 'student', label: t.nav.studentCorner, section: 'student' }
    ];
  }

  if (scope === 'researcher') {
    return [
      { id: 'home', label: t.nav.home, section: 'home' },
      {
        id: 'dashboard',
        label: 'Researcher Dashboard',
        section: 'researcher-dashboard',
        matchSections: dashboardMatches
      },
      { id: 'crops', label: t.nav.cropLibrary, section: 'crops' },
      {
        id: 'knowledge',
        label: t.nav.knowledge,
        section: 'knowledge',
        matchSections: knowledgeMatches
      },
      { id: 'student-research', label: 'Research Papers', section: 'student-research' }
    ];
  }

  return [
    { id: 'home', label: t.nav.home, section: 'home' },
    {
      id: 'dashboard',
      label: t.nav.dashboard,
      section: 'dashboard',
      matchSections: dashboardMatches
    },
    { id: 'crops', label: t.nav.cropLibrary, section: 'crops' },
    {
      id: 'knowledge',
      label: t.nav.knowledge,
      section: 'knowledge',
      matchSections: knowledgeMatches
    },
    { id: 'farmer', label: t.nav.farmerCorner, section: 'farmer' },
    { id: 'student', label: t.nav.studentCorner, section: 'student' }
  ];
}

export interface RoleHomeDirectoryCard {
  index: string;
  title: string;
  description: string;
  section: SectionType;
}

export function getHomepageDirectoryCardsForScope(
  scope: ActiveRoleScope,
  cropCount: number
): RoleHomeDirectoryCard[] {
  if (scope === 'farmer') {
    return [
      {
        index: '01',
        title: 'Crop Library',
        description: `${cropCount} verified botanical and horticultural crop guides.`,
        section: 'crops'
      },
      {
        index: '02',
        title: 'Farmer Corner',
        description: 'Seasonal Kharif, Rabi and Zaid crop calendars and sowing checklists.',
        section: 'farmer'
      },
      {
        index: '03',
        title: 'Farmer Calculator Hub',
        description: '19 field calculators for seeds, NPK fertilizers, spray tanks, and drip irrigation.',
        section: 'calculators'
      },
      {
        index: '04',
        title: 'AI Crop Doctor',
        description: '6-mode crop diagnostics, weather advisories, and smart farming diary.',
        section: 'crop-doctor'
      }
    ];
  }

  if (scope === 'student') {
    return [
      {
        index: '01',
        title: 'Crop Library',
        description: `${cropCount} verified botanical and horticultural crop profiles.`,
        section: 'crops'
      },
      {
        index: '02',
        title: 'Student Corner',
        description: '13-column taxonomic reference table, plant ID, and study briefs.',
        section: 'student'
      },
      {
        index: '03',
        title: 'Study Notes & MCQs',
        description: 'Subject-wise ICAR study modules, quiz practice, and practical manuals.',
        section: 'student-research'
      },
      {
        index: '04',
        title: 'Agricultural Terminology',
        description: 'Verified definitions across Agronomy, Soil Science, Botany, and Pathology.',
        section: 'glossary'
      }
    ];
  }

  if (scope === 'researcher') {
    return [
      {
        index: '01',
        title: 'Research Library',
        description: 'Curated agronomic research briefs, climate trials, and scientific insights.',
        section: 'articles'
      },
      {
        index: '02',
        title: 'Research Papers & Trials',
        description: 'Institutional ICAR/IRRI papers, field experiment logs, and documentation.',
        section: 'student-research'
      },
      {
        index: '03',
        title: 'Crop Research Matrix',
        description: `${cropCount} indexed species with 13-column taxonomic and agronomic datasets.`,
        section: 'student'
      },
      {
        index: '04',
        title: 'Soil Research & Chemistry',
        description: 'pH, EC, organic carbon, NPK threshold evaluation, and soil lab records.',
        section: 'soil-health'
      }
    ];
  }

  return [
    {
      index: '01',
      title: 'Crop Library',
      description: `${cropCount} verified botanical and horticultural crop profiles.`,
      section: 'crops'
    },
    {
      index: '02',
      title: 'Farmer Corner',
      description: 'Seasonal Kharif, Rabi and Zaid schedules, soil health, and calculators.',
      section: 'farmer'
    },
    {
      index: '03',
      title: 'Student Corner',
      description: '13-column taxonomic reference tables, study archives, and ICAR MCQs.',
      section: 'student'
    },
    {
      index: '04',
      title: 'Agriculture Intelligence',
      description: 'Crop Doctor diagnostics, weather advisories, and field insights.',
      section: 'crop-doctor'
    }
  ];
}

export function isAnyDashboardSection(section: SectionType): boolean {
  return section === 'dashboard' || isDashboardSection(section);
}
