import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookText,
  Bookmark,
  Bug,
  Calculator,
  Calendar,
  ClipboardList,
  CloudSun,
  Droplets,
  FileText,
  FlaskConical,
  GraduationCap,
  Home,
  LayoutDashboard,
  Lock,
  Microscope,
  NotebookPen,
  RefreshCw,
  ScanSearch,
  Sprout,
  Tractor,
  TrendingUp,
  Trophy,
  Wheat,
  X
} from 'lucide-react';
import type {
  Crop,
  FarmRecord,
  ResearchNote,
  SectionType,
  SoilReport,
  StudentRecord,
  UserProfile,
  UserRole
} from '../types';
import type { AppLanguage } from '../utils/i18n';
import type { PendingUnlockTarget } from '../utils/accessControl';
import {
  ALL_ROLE_DASHBOARDS,
  DashboardCardIconKey,
  DashboardFeatureTarget,
  DashboardSectionId,
  getDashboardDefinition
} from '../utils/dashboardConfig';
import { getTimeAwareGreeting } from '../utils/dashboardAnalytics';
import { summarizeFarmRecords } from '../utils/smartFarmingLogic';
import {
  AGRICULTURE_STUDY_NOTES,
  AGRONOMY_QUIZ_BANK,
  PRACTICAL_TEMPLATES,
  VERIFIED_RESEARCH_PAPERS
} from '../data/studentResearchData';
import { OFFICIAL_MSP_BENCHMARKS } from '../data/marketplaceData';
import { BrandLogo } from './BrandLogo';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import { ActiveRoleScope, getRoleDisplayLabel } from '../utils/roleAccess';

interface RoleWorkspacePageProps {
  dashboardId: DashboardSectionId;
  language: AppLanguage;
  user: any | null;
  userProfile: UserProfile | null;
  isOwner: boolean;
  activeRoleScope?: ActiveRoleScope;
  crops: Crop[];
  farmRecords: FarmRecord[];
  soilReports: SoilReport[];
  studentRecords: StudentRecord[];
  researchNotes: ResearchNote[];
  onNavigate: (section: SectionType) => void;
  onNavigateTarget: (target: DashboardFeatureTarget) => void;
  onSelectCrop: (crop: Crop) => void;
  onRequestRoleChange?: (role: UserRole) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
}

const CARD_ICON_MAP: Record<DashboardCardIconKey, React.ComponentType<{ className?: string }>> = {
  wheat: Wheat,
  'book-open': BookOpen,
  notebook: NotebookPen,
  trophy: Trophy,
  flask: FlaskConical,
  sprout: Sprout,
  'book-text': BookText,
  microscope: Microscope,
  bookmark: Bookmark,
  scan: ScanSearch,
  calendar: Calendar,
  bug: Bug,
  'cloud-sun': CloudSun,
  droplets: Droplets,
  calculator: Calculator,
  tractor: Tractor,
  'file-text': FileText,
  clipboard: ClipboardList,
  'trending-up': TrendingUp
};

const ROLE_ICON_MAP: Record<DashboardSectionId, React.ComponentType<{ className?: string }>> = {
  'farmer-dashboard': Tractor,
  'student-dashboard': GraduationCap,
  'researcher-dashboard': Microscope
};

export const RoleWorkspacePage: React.FC<RoleWorkspacePageProps> = ({
  dashboardId,
  language,
  user,
  userProfile,
  isOwner,
  activeRoleScope,
  crops,
  farmRecords,
  soilReports,
  studentRecords,
  researchNotes,
  onNavigate,
  onNavigateTarget,
  onSelectCrop,
  onRequestRoleChange,
  isSignedIn,
  onRequestUnlock
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? (Boolean(user) || authCtx.isAuthenticated);
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const effectiveScope = activeRoleScope ?? authCtx.activeRoleScope;
  const requestRoleChange = onRequestRoleChange ?? authCtx.requestRoleChange;
  const isRoleLocked =
    effectiveSignedIn &&
    (effectiveScope === 'farmer' || effectiveScope === 'student' || effectiveScope === 'researcher');
  const [roleSwitchModalOpen, setRoleSwitchModalOpen] = useState(false);

  const definition = getDashboardDefinition(dashboardId);
  const greeting = getTimeAwareGreeting(new Date().getHours(), language);
  const displayName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'Guest';

  const farmSummary = useMemo(() => summarizeFarmRecords(farmRecords), [farmRecords]);

  const quizAttempts = useMemo(
    () => studentRecords.filter((r) => r.recordType === 'quiz_attempt'),
    [studentRecords]
  );

  const averageQuizPct = useMemo(() => {
    if (quizAttempts.length === 0) return 0;
    const total = quizAttempts.reduce((sum, item) => sum + (item.scorePct || 0), 0);
    return Math.round(total / quizAttempts.length);
  }, [quizAttempts]);

  const studentNotesAndPracticals = useMemo(
    () => studentRecords.filter((r) => r.recordType !== 'quiz_attempt'),
    [studentRecords]
  );

  const bookmarkedCrops = useMemo(() => {
    const bookmarkedIds = new Set(userProfile?.bookmarkedCrops || []);
    return crops.filter((c) => bookmarkedIds.has(c.id));
  }, [crops, userProfile?.bookmarkedCrops]);

  const kpiCards = useMemo(() => {
    if (dashboardId === 'student-dashboard') {
      if (effectiveSignedIn) {
        return [
          {
            label: 'ICAR Study Modules',
            value: String(AGRICULTURE_STUDY_NOTES.length),
            note: 'B.Sc. (Agri) core briefs',
            accent: true
          },
          {
            label: 'Average Quiz Score',
            value: `${averageQuizPct}%`,
            note: `${quizAttempts.length} quiz attempts logged`,
            accent: false
          },
          {
            label: 'Practical & Lab Logs',
            value: String(studentNotesAndPracticals.length),
            note: 'Personal fieldwork records',
            accent: false
          },
          {
            label: 'Bookmarked Crops',
            value: String(bookmarkedCrops.length),
            note: `from ${crops.length} verified species`,
            accent: false
          }
        ];
      }
      return [
        {
          label: 'Indexed Crop Library',
          value: String(crops.length),
          note: '12 agricultural categories',
          accent: true
        },
        {
          label: 'ICAR Study Modules',
          value: String(AGRICULTURE_STUDY_NOTES.length),
          note: '6 B.Sc. Agriculture subjects',
          accent: false
        },
        {
          label: 'Practice MCQs',
          value: String(AGRONOMY_QUIZ_BANK.length),
          note: 'Agronomy & soil exam prep',
          accent: false
        },
        {
          label: 'Lab Practical Manuals',
          value: String(PRACTICAL_TEMPLATES.length),
          note: 'Verified field protocols',
          accent: false
        }
      ];
    }

    if (dashboardId === 'farmer-dashboard') {
      if (effectiveSignedIn) {
        return [
          {
            label: 'Recorded Farm Expenses',
            value: `₹${farmSummary.totalExpenseInr.toLocaleString('en-IN')}`,
            note: `${farmSummary.byCrop.length} active crop accounts`,
            accent: true
          },
          {
            label: 'Farm Diary Logs',
            value: String(farmSummary.totalDiaryEntries),
            note: `${farmSummary.totalRotations} rotation plans saved`,
            accent: false
          },
          {
            label: 'Pending Crop Tasks',
            value: String(farmSummary.pendingTasks),
            note: `of ${farmSummary.totalCalendarTasks} scheduled activities`,
            accent: false
          },
          {
            label: 'Soil Health Reports',
            value: String(soilReports.length),
            note: 'pH, EC & NPK plot records',
            accent: false
          }
        ];
      }
      return [
        {
          label: 'Verified Crop Guides',
          value: String(crops.length),
          note: 'Sowing, yield & harvest data',
          accent: true
        },
        {
          label: 'Farmer Calculators',
          value: '19',
          note: 'Seeds, NPK, sprays & irrigation',
          accent: false
        },
        {
          label: 'Cropping Seasons',
          value: '3',
          note: 'Kharif, Rabi & Zaid calendars',
          accent: false
        },
        {
          label: 'AI Crop Doctor Modes',
          value: '6',
          note: 'Pest, disease & weed diagnostics',
          accent: false
        }
      ];
    }

    if (effectiveSignedIn) {
      return [
        {
          label: 'Saved Research Notes',
          value: String(researchNotes.length),
          note: `${researchNotes.filter((n) => n.status === 'review').length} under review`,
          accent: true
        },
        {
          label: 'Institutional Papers',
          value: String(VERIFIED_RESEARCH_PAPERS.length),
          note: 'ICAR, IRRI & CICR digests',
          accent: false
        },
        {
          label: 'Indexed Crop Species',
          value: String(crops.length),
          note: 'Taxonomy & morphology dataset',
          accent: false
        },
        {
          label: 'Lab Soil Datasets',
          value: String(soilReports.length),
          note: 'Plot pH, EC & NPK profiles',
          accent: false
        }
      ];
    }

    return [
      {
        label: 'Institutional Briefs',
        value: String(VERIFIED_RESEARCH_PAPERS.length),
        note: 'ICAR, IRRI, CICR & ICRISAT',
        accent: true
      },
      {
        label: 'Indexed Crop Species',
        value: String(crops.length),
        note: '13-column botanical taxonomy',
        accent: false
      },
      {
        label: 'Experiment Protocols',
        value: String(PRACTICAL_TEMPLATES.length),
        note: 'Trial & germination templates',
        accent: false
      },
      {
        label: 'CACP MSP Benchmarks',
        value: String(OFFICIAL_MSP_BENCHMARKS.length),
        note: 'Official agricultural price series',
        accent: false
      }
    ];
  }, [
    averageQuizPct,
    bookmarkedCrops.length,
    crops.length,
    dashboardId,
    effectiveSignedIn,
    farmSummary.byCrop.length,
    farmSummary.pendingTasks,
    farmSummary.totalCalendarTasks,
    farmSummary.totalDiaryEntries,
    farmSummary.totalExpenseInr,
    farmSummary.totalRotations,
    quizAttempts.length,
    researchNotes,
    soilReports.length,
    studentNotesAndPracticals.length
  ]);

  const ActiveHeaderIcon = ROLE_ICON_MAP[dashboardId];

  return (
    <section
      className="py-8 sm:py-10 bg-agro-bg agro-control-backdrop text-agro-text min-h-[82vh]"
      aria-labelledby="role-workspace-heading"
      data-testid={`${dashboardId}-section`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Navigation & Role Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {!isRoleLocked && (
              <button
                type="button"
                onClick={() => onNavigate('dashboard')}
                data-testid="workspace-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-agro-gold" />
                <LayoutDashboard className="w-3.5 h-3.5 text-agro-gold" />
                <span>Back to Overview</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('home')}
              data-testid="workspace-back-home-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 text-agro-gold" />
              <span>Back to Home</span>
            </button>
          </div>

          {isRoleLocked ? (
            <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
              <span
                data-testid="workspace-active-role-badge"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-gold/45 text-xs font-bold text-agro-gold"
              >
                <ActiveHeaderIcon className="w-4 h-4" />
                <span>Active Profile: {getRoleDisplayLabel(effectiveScope)}</span>
              </span>
              <button
                type="button"
                onClick={() => setRoleSwitchModalOpen(true)}
                data-testid="workspace-change-role-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5 text-agro-gold" />
                <span>Change Role in Profile</span>
              </button>
            </div>
          ) : (
            <nav
              aria-label="Role Dashboard Switcher"
              className="grid grid-cols-3 sm:inline-flex items-center gap-1 sm:gap-1.5 p-1.5 bg-agro-surface rounded-2xl border border-agro-border w-full sm:w-auto"
            >
              {ALL_ROLE_DASHBOARDS.map((dash) => {
                const Icon = ROLE_ICON_MAP[dash.id];
                const active = dash.id === dashboardId;
                return (
                  <button
                    key={dash.id}
                    type="button"
                    onClick={() => onNavigate(dash.id)}
                    aria-current={active ? 'page' : undefined}
                    aria-label={dash.shortLabel}
                    data-testid={`dashboard-nav-${dash.role}`}
                    className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-agro-gold text-agro-bg font-bold shadow-xs'
                        : 'text-agro-muted hover:text-agro-text hover:bg-agro-hover'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="sm:hidden">
                      {dash.role === 'farmer' ? 'Farmer' : dash.role === 'student' ? 'Student' : 'Researcher'}
                    </span>
                    <span className="hidden sm:inline">{dash.shortLabel}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>

        {/* Dedicated Dashboard Hero Banner */}
        <div
          className="agro-glass-panel rounded-3xl p-5 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-testid={`${dashboardId}-banner`}
        >
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-agro-muted">
              <BrandLogo size="sm" alt="AgroVya official brand logo" />
              <span className="text-agro-gold font-bold uppercase tracking-[0.14em]">
                {definition.badgeLabel}
              </span>
              {isOwner && (
                <span className="px-2 py-0.5 rounded-md bg-agro-gold/15 border border-agro-gold/35 text-agro-gold font-bold">
                  Owner Access
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <span className="w-11 h-11 rounded-2xl bg-agro-surface border border-agro-gold/40 flex items-center justify-center shrink-0">
                <ActiveHeaderIcon className="w-6 h-6 text-agro-gold" />
              </span>
              <div>
                <p className="text-xs font-semibold text-agro-muted">
                  {greeting}, {displayName}
                </p>
                <h1
                  id="role-workspace-heading"
                  className="font-display text-2xl sm:text-4xl font-bold text-agro-text tracking-tight"
                >
                  {definition.title}
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base text-agro-muted leading-relaxed">
              {definition.subtitle}
            </p>
            <p className="text-xs font-medium text-agro-gold/90">
              {definition.welcomeSummary}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5">
            {!effectiveSignedIn ? (
              <button
                type="button"
                onClick={() =>
                  requestUnlock('signin', {
                    type: 'section',
                    section: dashboardId,
                    title: definition.title
                  })
                }
                data-testid="workspace-signin-btn"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                <Lock className="w-4 h-4" />
                <span>Sign In to Unlock Full Data</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-gold/40 text-xs font-bold text-agro-gold">
                <span>Full Workspace Unlocked</span>
              </span>
            )}
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-testid={`${dashboardId}-kpis`}>
          {kpiCards.map((kpi) => (
            <div
              key={kpi.label}
              className="agro-glass-panel-soft rounded-2xl p-4 sm:p-5 border border-agro-border"
            >
              <p className="text-xs font-medium text-agro-muted">{kpi.label}</p>
              <p
                className={`mt-2 font-display text-2xl sm:text-3xl font-bold tabular-nums ${
                  kpi.accent ? 'text-agro-gold' : 'text-agro-text'
                }`}
              >
                {kpi.value}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">{kpi.note}</p>
            </div>
          ))}
        </div>

        {/* Dedicated Role Modules Grid */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                {definition.title} Tools &amp; Modules
              </h2>
              <p className="text-xs sm:text-sm text-agro-muted">
                Select any module card below to jump straight into its dedicated tools and resources.
              </p>
            </div>
            <span className="text-xs font-bold text-agro-gold uppercase tracking-wider">
              {definition.cards.length} Core Modules
            </span>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
            data-testid={`${dashboardId}-cards-grid`}
          >
            {definition.cards.map((card) => {
              const Icon = CARD_ICON_MAP[card.iconKey];
              const needsLogin = Boolean(card.target.requiresAuthForPersonal && !effectiveSignedIn);

              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigateTarget(card.target)}
                  data-testid={`dashboard-card-${card.id}`}
                  className="group text-left agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5 flex flex-col justify-between gap-4 border border-agro-border hover:border-agro-gold/75 transition-all cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="w-10 h-10 rounded-xl bg-agro-surface border border-agro-border group-hover:border-agro-gold/50 flex items-center justify-center shrink-0 transition-colors">
                        <Icon className="w-5 h-5 text-agro-gold" />
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-agro-surface border border-agro-border text-[11px] font-bold text-agro-gold uppercase tracking-wider">
                        {needsLogin && <Lock className="w-3 h-3" />}
                        <span>{card.badge}</span>
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-agro-text group-hover:text-agro-gold transition-colors">
                        {card.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                        {card.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-agro-border/80 flex items-center justify-between gap-2 text-xs sm:text-sm font-bold text-agro-gold">
                    <span>{needsLogin ? 'Sign In to View Saved' : card.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Personalized Activity / Guest Unlock Panel */}
        {!effectiveSignedIn ? (
          <UnlockKnowledgePrompt
            contextLabel={`${definition.title} Full Access, Personal Saved Vault & Interactive Records`}
            testId={`${dashboardId}-unlock-prompt`}
            onLoginClick={() =>
              requestUnlock('signin', {
                type: 'section',
                section: dashboardId,
                title: definition.title
              })
            }
            onCreateAccountClick={() =>
              requestUnlock('register', {
                type: 'section',
                section: dashboardId,
                title: definition.title
              })
            }
          />
        ) : (
          <div
            className="agro-glass-panel rounded-3xl p-5 sm:p-6 space-y-4"
            data-testid={`${dashboardId}-personal-summary`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg sm:text-xl font-bold text-agro-text">
                {dashboardId === 'student-dashboard'
                  ? 'Your Saved Study Crops & Recent Lab Activity'
                  : dashboardId === 'farmer-dashboard'
                    ? 'Your Saved Field Crops & Recent Farm Records'
                    : 'Your Research Documentation & Reference Digests'}
              </h2>
              <button
                type="button"
                onClick={() =>
                  onNavigateTarget(
                    dashboardId === 'student-dashboard'
                      ? { section: 'crops', savedOnly: true }
                      : dashboardId === 'farmer-dashboard'
                        ? { section: 'smart-farming', tab: 'diary' }
                        : { section: 'student-research', tab: 'research' }
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-bold text-agro-gold hover:underline cursor-pointer"
              >
                <span>Open Full Records</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {dashboardId === 'researcher-dashboard' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-agro-surface/80 rounded-2xl p-4 border border-agro-border space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Personal Research Notes ({researchNotes.length})
                  </p>
                  {researchNotes.length === 0 ? (
                    <p className="text-xs text-agro-muted">
                      No research documentation logged yet. Open Research Documentation to record hypotheses and citations.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {researchNotes.slice(0, 3).map((note) => (
                        <li
                          key={note.id}
                          className="p-2.5 rounded-xl bg-agro-card border border-agro-border flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-agro-text truncate">{note.title}</p>
                            <p className="text-[11px] text-agro-muted truncate">{note.domain}</p>
                          </div>
                          <span className="px-2 py-0.5 rounded-md bg-agro-surface text-[11px] font-bold text-agro-gold uppercase shrink-0">
                            {note.status}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="bg-agro-surface/80 rounded-2xl p-4 border border-agro-border space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Featured Institutional Briefs
                  </p>
                  <ul className="space-y-2">
                    {VERIFIED_RESEARCH_PAPERS.slice(0, 3).map((paper) => (
                      <li
                        key={paper.id}
                        className="p-2.5 rounded-xl bg-agro-card border border-agro-border"
                      >
                        <p className="text-xs font-bold text-agro-text line-clamp-1">{paper.title}</p>
                        <p className="text-[11px] text-agro-muted truncate">
                          {paper.journalOrBody} · {paper.publishedYear}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-agro-surface/80 rounded-2xl p-4 border border-agro-border space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Bookmarked Crops ({bookmarkedCrops.length})
                  </p>
                  {bookmarkedCrops.length === 0 ? (
                    <p className="text-xs text-agro-muted">
                      No crops bookmarked yet. Explore Crop Library and bookmark crops for quick access here.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {bookmarkedCrops.slice(0, 4).map((crop) => (
                        <button
                          key={crop.id}
                          type="button"
                          onClick={() => onSelectCrop(crop)}
                          className="p-2.5 rounded-xl bg-agro-card hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 text-left transition-colors cursor-pointer"
                        >
                          <p className="text-xs font-bold text-agro-text truncate">{crop.commonName}</p>
                          <p className="text-[11px] italic text-agro-muted truncate">{crop.scientificName}</p>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-agro-surface/80 rounded-2xl p-4 border border-agro-border space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    {dashboardId === 'student-dashboard'
                      ? `Recent Study & Quiz Logs (${studentRecords.length})`
                      : `Recent Farm & Soil Logs (${farmRecords.length + soilReports.length})`}
                  </p>
                  {dashboardId === 'student-dashboard' ? (
                    studentRecords.length === 0 ? (
                      <p className="text-xs text-agro-muted">
                        Complete an Agriculture Quiz or add a Practical Record to see your progress here.
                      </p>
                    ) : (
                      <ul className="space-y-2">
                        {studentRecords.slice(0, 3).map((rec) => (
                          <li
                            key={rec.id}
                            className="p-2.5 rounded-xl bg-agro-card border border-agro-border flex items-center justify-between gap-2"
                          >
                            <span className="text-xs font-bold text-agro-text truncate">{rec.title}</span>
                            <span className="text-[11px] font-semibold text-agro-gold shrink-0">
                              {rec.scorePct !== undefined ? `${rec.scorePct}%` : rec.subject}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )
                  ) : farmRecords.length === 0 && soilReports.length === 0 ? (
                    <p className="text-xs text-agro-muted">
                      Log a farm diary activity or plot soil test report to monitor your field analytics.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {farmRecords.slice(0, 3).map((rec) => (
                        <li
                          key={rec.id}
                          className="p-2.5 rounded-xl bg-agro-card border border-agro-border flex items-center justify-between gap-2"
                        >
                          <span className="text-xs font-bold text-agro-text truncate">{rec.title}</span>
                          <span className="text-[11px] font-semibold text-agro-gold shrink-0">
                            {rec.cropName} · {rec.date}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* On-Demand Profile Role Change Picker (only mounted when requested) */}
      {roleSwitchModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="workspace-role-picker-title"
          data-testid="workspace-role-picker-modal"
        >
          <div className="w-full max-w-md bg-agro-card text-agro-text rounded-2xl border border-agro-border shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="workspace-role-picker-title" className="text-lg font-bold text-agro-text">
                  Change Profile Role
                </h2>
                <p className="text-xs text-agro-muted mt-1 leading-relaxed">
                  Choose your agricultural profile role. You will be asked to confirm before your dashboard and visible tools switch.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRoleSwitchModalOpen(false)}
                aria-label="Close role picker"
                className="p-1.5 rounded-lg text-agro-muted hover:text-agro-text hover:bg-agro-hover cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              {(
                [
                  {
                    role: 'farmer' as const,
                    title: 'Farmer',
                    desc: 'Shows Farmer Dashboard, AI Crop Doctor, seasonal crops, calculators & smart farming.',
                    icon: Tractor
                  },
                  {
                    role: 'student' as const,
                    title: 'Student',
                    desc: 'Shows Student Dashboard, study notes, MCQs, practicals, plant ID & saved resources.',
                    icon: GraduationCap
                  },
                  {
                    role: 'researcher' as const,
                    title: 'Researcher',
                    desc: 'Shows Researcher Dashboard, research library, papers, experiments & soil/MSP datasets.',
                    icon: Microscope
                  }
                ]
              ).map((item) => {
                const Icon = item.icon;
                const isCurrent = effectiveScope === item.role;
                return (
                  <button
                    key={item.role}
                    type="button"
                    disabled={isCurrent}
                    data-testid={`workspace-pick-role-${item.role}`}
                    onClick={() => {
                      setRoleSwitchModalOpen(false);
                      requestRoleChange(item.role);
                    }}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition-colors ${
                      isCurrent
                        ? 'bg-agro-surface border-agro-gold text-agro-text opacity-85 cursor-default'
                        : 'bg-agro-bg/70 hover:bg-agro-hover border-agro-border hover:border-agro-gold/70 cursor-pointer'
                    }`}
                  >
                    <Icon className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-agro-text">{item.title}</span>
                        {isCurrent && (
                          <span className="text-[11px] font-bold text-agro-gold uppercase">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-agro-muted mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </button>
                );
              })}

              {isOwner && (
                <button
                  type="button"
                  data-testid="workspace-pick-role-owner"
                  onClick={() => {
                    setRoleSwitchModalOpen(false);
                    requestRoleChange('owner');
                  }}
                  className="w-full p-3 rounded-xl border border-agro-gold/40 bg-agro-surface hover:bg-agro-hover text-xs font-bold text-agro-gold text-center transition-colors cursor-pointer"
                >
                  Return to Owner (All Dashboards)
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
