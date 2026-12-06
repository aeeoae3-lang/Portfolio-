import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Calculator,
  Calendar,
  CheckCircle2,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
  Home,
  Landmark,
  Layers,
  Microscope,
  NotebookPen,
  RefreshCw,
  ShieldCheck,
  Sprout,
  Store,
  Tractor,
  TrendingUp,
  Wheat,
  Wind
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
import { AppLanguage, getTranslations } from '../utils/i18n';
import {
  AgroWeatherSnapshot,
  PRESET_AGRO_LOCATIONS,
  describeWeatherCode,
  fetchAgroWeather
} from '../utils/agroWeather';
import { summarizeFarmRecords } from '../utils/smartFarmingLogic';
import { OFFICIAL_MSP_BENCHMARKS, VERIFIED_GOVT_SCHEMES } from '../data/marketplaceData';
import { parseMandiRecord } from '../utils/marketplaceLogic';
import {
  AGRICULTURE_STUDY_NOTES,
  VERIFIED_RESEARCH_PAPERS
} from '../data/studentResearchData';
import { SEASONAL_CALENDARS } from '../data/agroMeta';
import {
  buildCropCategoryDistribution,
  buildDashboardNotifications,
  buildRecentActivitiesFeed,
  getTimeAwareGreeting
} from '../utils/dashboardAnalytics';
import { filterCropsBySeason } from '../utils/cropFilters';
import { DEFAULT_CROP_FALLBACK_IMAGE, resolveCropCardImageSrc } from '../utils/cropCardImage';
import { CALCULATOR_CATEGORIES } from '../utils/farmerCalculators';
import type { CalculatorCategoryId } from '../utils/farmerCalculatorI18n';
import { BrandLogo } from './BrandLogo';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import type { PendingUnlockTarget } from '../utils/accessControl';
import { ALL_ROLE_DASHBOARDS, getDashboardSectionForPersona } from '../utils/dashboardConfig';

interface RoleDashboardSectionProps {
  language: AppLanguage;
  user: any | null;
  userProfile: UserProfile | null;
  isOwner: boolean;
  crops: Crop[];
  farmRecords: FarmRecord[];
  soilReports: SoilReport[];
  studentRecords: StudentRecord[];
  researchNotes: ResearchNote[];
  onNavigate: (section: SectionType) => void;
  onSelectCrop: (crop: Crop) => void;
  onChangeStudyRole?: (role: UserRole) => void;
  onOpenCalculatorCategory?: (category: CalculatorCategoryId) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
}

type DashboardPersona = 'farmer' | 'student' | 'researcher';

export const RoleDashboardSection: React.FC<RoleDashboardSectionProps> = ({
  language,
  user,
  userProfile,
  isOwner,
  crops,
  farmRecords,
  soilReports,
  studentRecords,
  researchNotes,
  onNavigate,
  onSelectCrop,
  onChangeStudyRole,
  onOpenCalculatorCategory,
  isSignedIn,
  onRequestUnlock
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? (Boolean(user) || authCtx.isAuthenticated);
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const t = getTranslations(language);

  const initialPersona: DashboardPersona =
    userProfile?.role === 'student'
      ? 'student'
      : userProfile?.role === 'researcher'
        ? 'researcher'
        : 'farmer';

  const [activePersona, setActivePersona] = useState<DashboardPersona>(initialPersona);
  const [weatherSnapshot, setWeatherSnapshot] = useState<AgroWeatherSnapshot | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [selectedDayIdx, setSelectedDayIdx] = useState<number>(0);
  const [farmerChartMode, setFarmerChartMode] = useState<'expenses' | 'msp'>('expenses');
  const [activeSeasonTab, setActiveSeasonTab] = useState<'Kharif' | 'Rabi' | 'Zaid'>('Kharif');

  useEffect(() => {
    if (
      userProfile?.role === 'student' ||
      userProfile?.role === 'researcher' ||
      userProfile?.role === 'farmer'
    ) {
      setActivePersona(userProfile.role);
    }
  }, [userProfile?.role]);

  const loadQuickWeather = () => {
    setWeatherLoading(true);
    setWeatherError(null);
    fetchAgroWeather(PRESET_AGRO_LOCATIONS[0])
      .then((snap) => {
        setWeatherSnapshot(snap);
        setSelectedDayIdx(0);
      })
      .catch((err) => setWeatherError(err instanceof Error ? err.message : 'Weather unavailable'))
      .finally(() => setWeatherLoading(false));
  };

  useEffect(() => {
    if (!effectiveSignedIn) {
      setWeatherLoading(false);
      return;
    }
    loadQuickWeather();
  }, [effectiveSignedIn]);

  const farmSummary = useMemo(() => summarizeFarmRecords(farmRecords), [farmRecords]);
  const mandiEntries = useMemo(
    () =>
      farmRecords
        .map(parseMandiRecord)
        .filter((m): m is NonNullable<ReturnType<typeof parseMandiRecord>> => Boolean(m)),
    [farmRecords]
  );

  const diaryEntries = useMemo(
    () => farmRecords.filter((r) => r.recordType === 'diary').slice(0, 4),
    [farmRecords]
  );
  const calendarTasks = useMemo(
    () => farmRecords.filter((r) => r.recordType === 'calendar').slice(0, 4),
    [farmRecords]
  );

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

  const cropDistribution = useMemo(() => buildCropCategoryDistribution(crops, 6), [crops]);

  const recentActivities = useMemo(
    () => buildRecentActivitiesFeed(farmRecords, soilReports, studentRecords, researchNotes, 6),
    [farmRecords, soilReports, studentRecords, researchNotes]
  );

  const notifications = useMemo(
    () =>
      buildDashboardNotifications({
        weatherSnapshot,
        farmSummary,
        soilReports,
        latestScheme: VERIFIED_GOVT_SCHEMES[0] ?? null,
        cropCount: crops.length
      }),
    [weatherSnapshot, farmSummary, soilReports, crops.length]
  );

  const spotlightCrops = useMemo(() => {
    const bookmarkedIds = new Set(userProfile?.bookmarkedCrops || []);
    const bookmarked = crops.filter((c) => bookmarkedIds.has(c.id));
    if (bookmarked.length >= 4) return bookmarked.slice(0, 4);
    const remaining = crops.filter((c) => !bookmarkedIds.has(c.id));
    return [...bookmarked, ...remaining].slice(0, 4);
  }, [crops, userProfile?.bookmarkedCrops]);

  const weatherCond = weatherSnapshot ? describeWeatherCode(weatherSnapshot.weatherCode) : null;
  const greeting = getTimeAwareGreeting(new Date().getHours(), language);
  const displayName = user?.displayName?.split(' ')[0] || user?.email?.split('@')[0] || 'Grower';
  const todayFormatted = useMemo(
    () =>
      new Intl.DateTimeFormat(language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(new Date()),
    [language]
  );

  const handlePersonaSelect = (persona: DashboardPersona) => {
    setActivePersona(persona);
    if (user && !isOwner && onChangeStudyRole && userProfile?.role !== persona) {
      onChangeStudyRole(persona);
    }
    onNavigate(getDashboardSectionForPersona(persona));
  };

  // Weather chart geometry calculation
  const weatherChart = useMemo(() => {
    const daily = weatherSnapshot?.daily ?? [];
    if (daily.length === 0) return null;
    const maxT = Math.max(...daily.map((d) => d.tempMax), 35);
    const minT = Math.min(...daily.map((d) => d.tempMin), 12);
    const tempSpan = Math.max(8, maxT - minT);
    const maxRain = Math.max(...daily.map((d) => d.precipitationMm), 10);

    const width = 480;
    const height = 160;
    const padX = 36;
    const padY = 22;
    const innerW = width - padX * 2;
    const innerH = height - padY * 2;

    const points = daily.map((d, idx) => {
      const x = daily.length === 1 ? width / 2 : padX + (idx / (daily.length - 1)) * innerW;
      const yMax = padY + (1 - (d.tempMax - minT) / tempSpan) * (innerH * 0.72);
      const yMin = padY + (1 - (d.tempMin - minT) / tempSpan) * (innerH * 0.72) + 10;
      const rainBarH = Math.max(2, (d.precipitationMm / maxRain) * (innerH * 0.42));
      return {
        ...d,
        x: Math.round(x),
        yMax: Math.round(yMax),
        yMin: Math.round(yMin),
        rainBarH: Math.round(rainBarH),
        shortDay: new Date(d.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' })
      };
    });

    const maxPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.yMax}`).join(' ');
    const minPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.yMin}`).join(' ');

    return { width, height, padY, innerH, points, maxPath, minPath };
  }, [weatherSnapshot]);

  const maxExpenseCrop = useMemo(
    () => Math.max(...farmSummary.byCrop.map((c) => c.totalInr), 1),
    [farmSummary.byCrop]
  );

  const mspChartItems = useMemo(() => OFFICIAL_MSP_BENCHMARKS.slice(0, 5), []);
  const maxMsp = useMemo(
    () => Math.max(...mspChartItems.map((m) => m.mspInrPerQuintal), 1),
    [mspChartItems]
  );

  const quickActions: { label: string; section: SectionType; icon: React.ComponentType<{ className?: string }> }[] =
    activePersona === 'student'
      ? [
          { label: 'Student Corner Table', section: 'student', icon: GraduationCap },
          { label: 'Crop Library', section: 'crops', icon: Wheat },
          { label: 'Quizzes & Practicals', section: 'student-research', icon: BookOpen },
          { label: 'Soil Health Lab', section: 'soil-health', icon: FlaskConical },
          { label: 'Agrovya AI Study', section: 'ai-assistant', icon: Layers }
        ]
      : activePersona === 'researcher'
        ? [
            { label: 'Research Hub', section: 'student-research', icon: Microscope },
            { label: 'Soil Chemistry', section: 'soil-health', icon: FlaskConical },
            { label: 'Botanical Taxonomy', section: 'student', icon: FileSpreadsheet },
            { label: 'Crop Intelligence', section: 'crop-intelligence', icon: Compass },
            { label: 'Crop Library', section: 'crops', icon: Wheat }
          ]
        : [
            { label: 'Log Farm Diary', section: 'smart-farming', icon: NotebookPen },
            { label: 'Analyze Soil Health', section: 'soil-health', icon: FlaskConical },
            { label: 'Calculator Hub', section: 'calculators', icon: Calculator },
            { label: 'Crop Intelligence AI', section: 'crop-intelligence', icon: Compass },
            { label: 'Mandi & Schemes', section: 'marketplace', icon: Store },
            { label: 'Crop Library', section: 'crops', icon: Wheat }
          ];

  const seasonalHighlightCrops = useMemo(
    () => filterCropsBySeason(crops, activeSeasonTab).slice(0, 10),
    [crops, activeSeasonTab]
  );

  return (
    <section
      className="py-8 sm:py-10 bg-agro-bg agro-control-backdrop text-agro-text min-h-[82vh]"
      aria-labelledby="role-dashboard-heading"
      data-testid="role-dashboard-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* 1. Personalized Welcome Header + Live Microclimate + Role Switcher */}
        <div
          className="agro-glass-panel rounded-3xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          data-testid="dashboard-welcome-banner"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-agro-muted">
              <BrandLogo size="sm" alt="AgroVya official brand logo" />
              <span className="text-agro-gold font-semibold uppercase tracking-[0.14em] whitespace-nowrap">
                {todayFormatted}
              </span>
              <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                <span aria-hidden="true" className="text-agro-border">·</span>
                <span>{isOwner ? `${t.auth.ownerRole} Workspace` : `${activePersona.charAt(0).toUpperCase() + activePersona.slice(1)} Workspace`}</span>
              </span>
              {weatherSnapshot && (
                <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
                  <span aria-hidden="true" className="text-agro-border">·</span>
                  <span className="text-agro-text tabular-nums">
                    {weatherSnapshot.locationName.split('—')[0].trim()} {weatherSnapshot.temperatureC}°C
                  </span>
                </span>
              )}
            </div>

            <h1
              id="role-dashboard-heading"
              className="font-display text-2xl sm:text-4xl font-bold text-agro-text tracking-tight text-balance"
            >
              {greeting}, {displayName}
            </h1>

            <p className="text-xs sm:text-sm text-agro-muted max-w-2xl leading-relaxed">
              {t.ecosystemHeaders.dashboardSubtitle}
            </p>
          </div>

          <div className="flex flex-col items-stretch sm:items-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              data-testid="dashboard-back-home-btn"
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-surface hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 text-xs font-bold text-agro-text transition-colors cursor-pointer self-start sm:self-end"
            >
              <Home className="w-3.5 h-3.5 text-agro-gold" />
              <span>Back to Home</span>
            </button>

            <div
              className="grid grid-cols-3 sm:inline-flex items-center gap-1 sm:gap-1.5 p-1.5 bg-agro-bg rounded-2xl border border-agro-border w-full sm:w-auto self-start lg:self-auto shrink-0"
              role="navigation"
              aria-label="Dedicated Role Dashboards"
            >
              {(
                [
                  { id: 'farmer', mobileLabel: t.auth.farmerRole, label: `${t.auth.farmerRole} Dashboard`, icon: Tractor },
                  { id: 'student', mobileLabel: t.auth.studentRole, label: `${t.auth.studentRole} Dashboard`, icon: GraduationCap },
                  { id: 'researcher', mobileLabel: t.auth.researcherRole, label: `${t.auth.researcherRole} Dashboard`, icon: Microscope }
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activePersona === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-label={tab.label}
                    onClick={() => handlePersonaSelect(tab.id)}
                    data-testid={`dashboard-role-tab-${tab.id}`}
                    className={`inline-flex items-center justify-center gap-1.5 px-2 sm:px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      active
                        ? 'bg-agro-gold text-agro-bg font-bold shadow-sm'
                        : 'text-agro-muted hover:text-agro-text hover:bg-agro-hover'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    <span className="sm:hidden">{tab.mobileLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 1b. Dedicated Role Dashboard Selector Cards */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          data-testid="role-dashboard-hub-cards"
        >
          {ALL_ROLE_DASHBOARDS.map((dash) => {
            const RoleIcon =
              dash.role === 'farmer'
                ? Tractor
                : dash.role === 'student'
                  ? GraduationCap
                  : Microscope;
            const isPreferred = activePersona === dash.role;

            return (
              <button
                key={dash.id}
                type="button"
                onClick={() => onNavigate(dash.id)}
                data-testid={`hub-card-${dash.id}`}
                className={`group text-left agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5 flex flex-col justify-between gap-4 border transition-all cursor-pointer ${
                  isPreferred
                    ? 'border-agro-gold/75 ring-1 ring-agro-gold/30'
                    : 'border-agro-border hover:border-agro-gold/70'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="w-10 h-10 rounded-xl bg-agro-surface border border-agro-border group-hover:border-agro-gold/60 flex items-center justify-center shrink-0">
                      <RoleIcon className="w-5 h-5 text-agro-gold" />
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-agro-surface border border-agro-border text-[11px] font-bold text-agro-gold uppercase tracking-wider">
                      {dash.cards.length} Modules
                    </span>
                  </div>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-agro-text group-hover:text-agro-gold transition-colors">
                    {dash.title}
                  </h2>
                  <p className="text-xs text-agro-muted leading-relaxed line-clamp-2">
                    {dash.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {dash.cards.slice(0, 3).map((previewCard) => (
                      <span
                        key={previewCard.id}
                        className="px-2 py-0.5 rounded-md bg-agro-surface/90 border border-agro-border text-[11px] font-medium text-agro-text/90"
                      >
                        {previewCard.title}
                      </span>
                    ))}
                    <span className="px-2 py-0.5 rounded-md bg-agro-surface/90 border border-agro-border text-[11px] font-semibold text-agro-gold">
                      +{dash.cards.length - 3} more
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-agro-border/80 flex items-center justify-between text-xs sm:text-sm font-bold text-agro-gold">
                  <span>Open {dash.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* 2. Role-Adaptive Summary KPI Cards */}
        {activePersona === 'farmer' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-testid="farmer-dashboard-panel">
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Recorded Farm Expenses</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-gold tabular-nums">
                ₹{farmSummary.totalExpenseInr.toLocaleString('en-IN')}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85 tabular-nums">
                {farmSummary.byCrop.length} active crop accounts
              </p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Farm Diary Logs</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {farmSummary.totalDiaryEntries}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85 tabular-nums">
                {farmSummary.totalRotations} rotation plans saved
              </p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Pending Crop Tasks</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {farmSummary.pendingTasks}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85 tabular-nums">
                of {farmSummary.totalCalendarTasks} scheduled activities
              </p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Soil Health Reports</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {soilReports.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">
                pH, EC &amp; NPK plot records
              </p>
            </div>
          </div>
        )}

        {activePersona === 'student' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-testid="student-dashboard-panel">
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Average Quiz Score</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-gold tabular-nums">
                {quizAttempts.length > 0 ? `${averageQuizPct}%` : '0%'}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85 tabular-nums">
                {quizAttempts.length} quiz attempts logged
              </p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Practical &amp; Lab Logs</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {studentNotesAndPracticals.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">Fieldwork &amp; notes recorded</p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Bookmarked Crops</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {userProfile?.bookmarkedCrops?.length || 0}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85 tabular-nums">
                from {crops.length} verified species
              </p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">ICAR Study Modules</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {AGRICULTURE_STUDY_NOTES.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">Core B.Sc. (Agri) briefs</p>
            </div>
          </div>
        )}

        {activePersona === 'researcher' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4" data-testid="researcher-dashboard-panel">
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Saved Research Notes</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-gold tabular-nums">
                {researchNotes.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85 tabular-nums">
                {researchNotes.filter((n) => n.status === 'review').length} under peer review
              </p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Institutional Briefs</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {VERIFIED_RESEARCH_PAPERS.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">ICAR, IRRI &amp; CICR digests</p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Indexed Crop Species</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {crops.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">12 agronomic categories</p>
            </div>
            <div className="agro-glass-panel-soft agro-glass-widget-interactive rounded-2xl p-5">
              <p className="text-xs font-medium text-agro-muted">Lab Soil Datasets</p>
              <p className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tabular-nums">
                {soilReports.length}
              </p>
              <p className="mt-1.5 text-xs text-agro-muted/85">Plot chemistry histories</p>
            </div>
          </div>
        )}

        {/* 3. Quick Actions Strip for Frequently Used Features */}
        <div
          className="agro-glass-panel-soft rounded-2xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
          data-testid="dashboard-quick-actions"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold shrink-0">
            Quick Actions
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {quickActions.map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.section}
                  type="button"
                  onClick={() => onNavigate(act.section)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-surface hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 text-xs font-semibold text-agro-text transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Icon className="w-3.5 h-3.5 text-agro-gold" />
                  <span>{act.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-7. Authenticated Workspace Analytics, Notifications, Role Records & Seasonal Tools */}
        {!effectiveSignedIn ? (
          <UnlockKnowledgePrompt
            contextLabel="Personalized Role Workspace, Live Microclimate Chart & Field Records"
            testId="dashboard-unlock-prompt"
            onLoginClick={() =>
              requestUnlock('signin', {
                type: 'section',
                section: 'dashboard',
                title: 'Role Workspace Dashboard'
              })
            }
            onCreateAccountClick={() =>
              requestUnlock('register', {
                type: 'section',
                section: 'dashboard',
                title: 'Role Workspace Dashboard'
              })
            }
          />
        ) : (
          <>
            {/* 4. Responsive Visual Analytics & Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch" data-testid="dashboard-analytics-row">
          {/* Analytics Chart 1: 5-Day Live Weather & Rainfall Forecast */}
          <div className="lg:col-span-7 agro-glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Live Field Meteorology
                </p>
                <h2 className="font-display text-lg sm:text-xl font-bold text-agro-text mt-0.5">
                  5-Day Microclimate &amp; Precipitation Outlook
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {weatherSnapshot && (
                  <span className="text-xs font-medium text-agro-muted">
                    {weatherSnapshot.locationName.split('—')[0].trim()} · {weatherCond?.label}
                  </span>
                )}
                <button
                  type="button"
                  onClick={loadQuickWeather}
                  aria-label="Refresh dashboard weather"
                  className="p-2 rounded-xl bg-agro-surface hover:bg-agro-hover border border-agro-border text-agro-gold transition-colors cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${weatherLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {weatherSnapshot && weatherChart ? (
              <>
                {/* Current Metric Strip */}
                <div className="grid grid-cols-3 gap-3 text-xs sm:text-sm pb-4 border-b border-agro-border tabular-nums">
                  <div className="flex items-center gap-2.5">
                    <CloudSun className="w-4 h-4 text-agro-gold shrink-0" />
                    <div>
                      <p className="text-agro-muted text-xs">Temp / Humidity</p>
                      <p className="font-bold text-agro-text">
                        {weatherSnapshot.temperatureC}°C · {weatherSnapshot.humidityPct}%
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Wind className="w-4 h-4 text-agro-gold shrink-0" />
                    <div>
                      <p className="text-agro-muted text-xs">Wind Speed</p>
                      <p className="font-bold text-agro-text">{weatherSnapshot.windSpeedKmh} km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <CloudRain className="w-4 h-4 text-agro-gold shrink-0" />
                    <div>
                      <p className="text-agro-muted text-xs">Precipitation</p>
                      <p className="font-bold text-agro-text">{weatherSnapshot.precipitationMm} mm</p>
                    </div>
                  </div>
                </div>

                {/* Responsive Interactive SVG Forecast Chart */}
                <div className="w-full">
                  <svg
                    viewBox={`0 0 ${weatherChart.width} ${weatherChart.height}`}
                    className="w-full h-40 overflow-visible"
                    role="img"
                    aria-label="5-day temperature and rainfall chart"
                  >
                    {/* Subtle horizontal guide lines */}
                    {[0.25, 0.5, 0.75].map((ratio, i) => (
                      <line
                        key={i}
                        x1="20"
                        x2={weatherChart.width - 20}
                        y1={weatherChart.padY + ratio * weatherChart.innerH}
                        y2={weatherChart.padY + ratio * weatherChart.innerH}
                        stroke="var(--agrovya-border)"
                        strokeDasharray="4 4"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Daily Rainfall Bars */}
                    {weatherChart.points.map((pt, idx) => (
                      <rect
                        key={`rain-${pt.date}`}
                        x={pt.x - 10}
                        y={weatherChart.height - 26 - pt.rainBarH}
                        width="20"
                        rx="4"
                        height={pt.rainBarH}
                        fill={idx === selectedDayIdx ? 'var(--agrovya-accent-gold)' : 'var(--agrovya-border)'}
                        className="transition-all duration-200 cursor-pointer"
                        onClick={() => setSelectedDayIdx(idx)}
                      />
                    ))}

                    {/* Min Temperature Dashed Muted Line */}
                    <path
                      d={weatherChart.minPath}
                      fill="none"
                      stroke="var(--agrovya-text-secondary)"
                      strokeWidth="2"
                      strokeDasharray="4 3"
                    />

                    {/* Max Temperature Warm Gold Curve */}
                    <path
                      d={weatherChart.maxPath}
                      fill="none"
                      stroke="var(--agrovya-accent-gold)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Interactive Point Nodes */}
                    {weatherChart.points.map((pt, idx) => {
                      const isActive = idx === selectedDayIdx;
                      return (
                        <g
                          key={pt.date}
                          className="cursor-pointer"
                          onMouseEnter={() => setSelectedDayIdx(idx)}
                          onClick={() => setSelectedDayIdx(idx)}
                        >
                          <circle
                            cx={pt.x}
                            cy={pt.yMax}
                            r={isActive ? 5.5 : 3.5}
                            fill={isActive ? 'var(--agrovya-text-primary)' : 'var(--agrovya-accent-gold)'}
                            stroke="var(--agrovya-bg-card)"
                            strokeWidth="2"
                          />
                          <text
                            x={pt.x}
                            y={pt.yMax - 10}
                            textAnchor="middle"
                            fill="var(--agrovya-text-primary)"
                            className="text-[10px] font-bold tabular-nums"
                          >
                            {pt.tempMax}°
                          </text>
                          <text
                            x={pt.x}
                            y={weatherChart.height - 6}
                            textAnchor="middle"
                            fill={isActive ? 'var(--agrovya-accent-gold)' : 'var(--agrovya-text-secondary)'}
                            className="text-[10px] font-semibold"
                          >
                            {pt.shortDay}
                          </text>
                        </g>
                      );
                    })}
                  </svg>

                  {/* Selected Day Detail Readout */}
                  {weatherChart.points[selectedDayIdx] && (
                    <div className="mt-2 pt-3 border-t border-agro-border flex flex-wrap items-center justify-between gap-2 text-xs text-agro-muted tabular-nums">
                      <span>
                        <strong className="text-agro-text">
                          {weatherChart.points[selectedDayIdx].shortDay} ({weatherChart.points[selectedDayIdx].date})
                        </strong>
                        {' · '}High {weatherChart.points[selectedDayIdx].tempMax}°C / Low{' '}
                        {weatherChart.points[selectedDayIdx].tempMin}°C
                        {' · '}Rain {weatherChart.points[selectedDayIdx].precipitationMm} mm
                        {' · '}Wind {weatherChart.points[selectedDayIdx].windMaxKmh} km/h
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('weather')}
                        className="font-semibold text-agro-gold hover:underline cursor-pointer"
                      >
                        Full Weather Forecast →
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="py-10 text-center space-y-3 text-xs text-agro-muted">
                <p>{weatherError || 'Loading live agricultural telemetry...'}</p>
                {weatherError && (
                  <button
                    type="button"
                    onClick={() => onNavigate('weather')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border hover:border-agro-gold/60 font-semibold transition-colors cursor-pointer"
                  >
                    Open Weather Advisory
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Analytics Chart 2: Crop Expenses / CACP MSP Benchmarks / Botanical Category Analytics */}
          <div className="lg:col-span-5 agro-glass-panel rounded-3xl p-6 flex flex-col justify-between space-y-4">
            {activePersona === 'farmer' ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                      Financial &amp; Market Analytics
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-agro-text mt-0.5">
                      {farmerChartMode === 'expenses'
                        ? 'Expense Share by Crop'
                        : 'Official MSP Benchmarks'}
                    </h2>
                  </div>

                  <div className="inline-flex items-center p-1 bg-agro-bg rounded-xl border border-agro-border text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => setFarmerChartMode('expenses')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        farmerChartMode === 'expenses'
                          ? 'bg-agro-gold text-agro-bg font-bold'
                          : 'text-agro-muted hover:text-agro-text'
                      }`}
                    >
                      Expenses
                    </button>
                    <button
                      type="button"
                      onClick={() => setFarmerChartMode('msp')}
                      className={`px-2.5 py-1 rounded-lg transition-colors cursor-pointer ${
                        farmerChartMode === 'msp'
                          ? 'bg-agro-gold text-agro-bg font-bold'
                          : 'text-agro-muted hover:text-agro-text'
                      }`}
                    >
                      MSP Rates
                    </button>
                  </div>
                </div>

                {farmerChartMode === 'expenses' ? (
                  farmSummary.byCrop.length > 0 ? (
                    <div className="space-y-3.5 flex-1">
                      {farmSummary.byCrop.slice(0, 5).map((item) => {
                        const pct = Math.max(8, Math.round((item.totalInr / maxExpenseCrop) * 100));
                        return (
                          <div key={item.cropName} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                              <span className="text-agro-text">{item.cropName}</span>
                              <span className="text-agro-gold">
                                ₹{item.totalInr.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-agro-bg overflow-hidden">
                              <div
                                className="h-full rounded-full bg-agro-gold transition-all duration-300"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-2xl p-5 bg-agro-surface border border-agro-border space-y-3 my-auto">
                      <TrendingUp className="w-6 h-6 text-agro-gold" />
                      <p className="text-sm font-semibold text-agro-text">
                        No crop expenses logged yet
                      </p>
                      <p className="text-xs text-agro-muted leading-relaxed">
                        Record seed, fertilizer, or labor expenses in Smart Farming to visualize plot-level spending or switch to MSP Rates above.
                      </p>
                      <button
                        type="button"
                        onClick={() => onNavigate('smart-farming')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold cursor-pointer"
                      >
                        <span>Log First Expense</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )
                ) : (
                  <div className="space-y-3 flex-1">
                    {mspChartItems.map((msp) => {
                      const pct = Math.max(12, Math.round((msp.mspInrPerQuintal / maxMsp) * 100));
                      return (
                        <div key={msp.id} className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                            <span className="text-agro-text">{msp.crop}</span>
                            <span className="text-agro-gold">
                              ₹{msp.mspInrPerQuintal.toLocaleString('en-IN')}/qtl
                            </span>
                          </div>
                          <div className="h-2 rounded-full bg-agro-bg overflow-hidden">
                            <div
                              className="h-full rounded-full bg-agro-gold transition-all duration-300"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div className="pt-3 border-t border-agro-border flex items-center justify-between text-xs">
                  <span className="text-agro-muted">CACP Verified KMS 2024–25</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('marketplace')}
                    className="font-semibold text-agro-gold hover:underline cursor-pointer"
                  >
                    Open Marketplace →
                  </button>
                </div>
              </>
            ) : (
              <>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                    Crop Archive Analytics
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-agro-text mt-0.5">
                    Species Breakdown by Category
                  </h2>
                </div>

                <div className="space-y-3 flex-1">
                  {cropDistribution.map((slice) => (
                    <div key={slice.category} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                        <span className="text-agro-text truncate pr-2">{slice.category}</span>
                        <span className="text-agro-gold shrink-0">
                          {slice.count} crops ({slice.sharePct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-agro-bg overflow-hidden">
                        <div
                          className="h-full rounded-full bg-agro-gold"
                          style={{ width: `${Math.max(10, slice.sharePct * 2)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-agro-border flex items-center justify-between text-xs">
                  <span className="text-agro-muted">{crops.length} verified database species</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('crops')}
                    className="font-semibold text-agro-gold hover:underline cursor-pointer"
                  >
                    Browse Crop Library →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 5. Notifications & Updates + Recent Activities Feed */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Notifications & Important Updates */}
          <div
            className="lg:col-span-5 agro-glass-panel rounded-3xl p-6 space-y-4"
            data-testid="dashboard-notifications-panel"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-agro-gold" />
                <h2 className="font-display text-lg font-bold text-agro-text">
                  Notifications &amp; Updates
                </h2>
              </div>
              <span className="text-xs font-medium text-agro-muted tabular-nums">
                {notifications.length} active
              </span>
            </div>

            <div className="space-y-3">
              {notifications.map((notif) => {
                const isWarn = notif.severity === 'warning' || notif.severity === 'caution';
                return (
                  <div
                    key={notif.id}
                    className="rounded-2xl p-4 bg-agro-surface border border-agro-border space-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isWarn ? (
                          <AlertTriangle className="w-4 h-4 text-agro-gold shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-agro-gold shrink-0" />
                        )}
                        <p className="text-xs sm:text-sm font-bold text-agro-text">
                          {notif.title}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-agro-muted leading-relaxed">{notif.message}</p>
                    <button
                      type="button"
                      onClick={() => onNavigate(notif.targetSection)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-agro-gold hover:underline cursor-pointer pt-0.5"
                    >
                      <span>{notif.actionLabel}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Activities Timeline */}
          <div
            className="lg:col-span-7 agro-glass-panel rounded-3xl p-6 space-y-4"
            data-testid="dashboard-recent-activities"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-agro-gold" />
                <h2 className="font-display text-lg font-bold text-agro-text">
                  Recent Farming &amp; Research Activities
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    activePersona === 'farmer' ? 'smart-farming' : 'student-research'
                  )
                }
                className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
              >
                Manage All Logs →
              </button>
            </div>

            {recentActivities.length === 0 ? (
              <div className="rounded-2xl p-6 bg-agro-surface border border-agro-border text-center space-y-3">
                <p className="text-sm font-semibold text-agro-text">
                  No personal activities recorded yet
                </p>
                <p className="text-xs text-agro-muted max-w-md mx-auto leading-relaxed">
                  {user
                    ? 'Your saved Farm Diary logs, Soil Health plot reports, Crop Calendar actions, and Research Notes will appear here.'
                    : 'Sign in with Google or open Smart Farming / Soil Health to start logging field operations and lab reports.'}
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onNavigate('smart-farming')}
                    className="px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold cursor-pointer"
                  >
                    Log Farm Activity
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('soil-health')}
                    className="px-4 py-2 rounded-xl bg-agro-card hover:bg-agro-hover border border-agro-border text-agro-text text-xs font-semibold cursor-pointer"
                  >
                    Add Soil Test
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-agro-border">
                {recentActivities.map((act) => (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => onNavigate(act.targetSection)}
                    className="w-full py-3.5 first:pt-1 last:pb-1 text-left flex items-center justify-between gap-4 hover:bg-agro-hover/60 px-2 -mx-2 rounded-xl transition-colors cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-agro-gold">
                        {act.categoryLabel}
                        {act.date ? ` · ${act.date}` : ''}
                      </p>
                      <p className="text-sm font-semibold text-agro-text truncate mt-0.5">
                        {act.title}
                      </p>
                      <p className="text-xs text-agro-muted truncate mt-0.5">{act.detail}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-agro-muted group-hover:text-agro-gold group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 6. Role-Specific Crop Records, Calendar & Management Shortcuts */}
        {activePersona === 'farmer' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Farm Diary & Crop Calendar Summary */}
            <div className="lg:col-span-6 agro-glass-panel rounded-3xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-agro-gold" />
                  <h2 className="font-display text-lg font-bold text-agro-text">
                    Crop Calendar &amp; Diary
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('smart-farming')}
                  className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
                >
                  Open Smart Farming →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-agro-muted">
                    Recent Diary Logs
                  </h3>
                  {diaryEntries.length === 0 ? (
                    <div className="rounded-xl p-3.5 agro-glass-subtile text-xs text-agro-muted">
                      No diary entries saved yet. Log field sprays, irrigation, or sowing dates.
                    </div>
                  ) : (
                    diaryEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="rounded-xl p-3 agro-glass-subtile text-xs"
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold text-agro-text">
                          <span className="truncate">{entry.title}</span>
                          <span className="text-agro-muted shrink-0 tabular-nums">{entry.date}</span>
                        </div>
                        <p className="text-agro-gold mt-0.5">{entry.cropName || 'General Plot'}</p>
                      </div>
                    ))
                  )}
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-agro-muted">
                    Seasonal Action Guide
                  </h3>
                  {calendarTasks.length > 0 ? (
                    calendarTasks.map((task) => (
                      <div
                        key={task.id}
                        className="rounded-xl p-3 agro-glass-subtile text-xs flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-agro-text truncate">{task.title}</p>
                          <p className="text-agro-muted">
                            {task.cropName} · {task.status}
                          </p>
                        </div>
                        <span className="text-agro-gold font-semibold shrink-0 tabular-nums">
                          {task.date}
                        </span>
                      </div>
                    ))
                  ) : (
                    <div className="rounded-xl p-3.5 agro-glass-subtile text-xs space-y-1.5">
                      <p className="font-bold text-agro-gold">{SEASONAL_CALENDARS[0].season}</p>
                      <p className="text-agro-muted">{SEASONAL_CALENDARS[0].window}</p>
                      <p className="text-agro-text/90 leading-relaxed">
                        {SEASONAL_CALENDARS[0].fieldChecklist[0]}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Crop Records & Verified Govt Scheme Highlights */}
            <div className="lg:col-span-6 agro-glass-panel rounded-3xl p-6 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Wheat className="w-5 h-5 text-agro-gold" />
                  <h2 className="font-display text-lg font-bold text-agro-text">
                    Crop Records &amp; Mandi Feed
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('crops')}
                  className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
                >
                  View Crop Library →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {spotlightCrops.map((crop) => (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => onSelectCrop(crop)}
                    className="text-left rounded-2xl p-2.5 agro-glass-subtile cursor-pointer flex items-center justify-between gap-2.5 group active:scale-[0.985]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={resolveCropCardImageSrc(crop)}
                        referrerPolicy="no-referrer"
                        alt={crop.commonName}
                        className="w-11 h-11 rounded-xl object-cover shrink-0 border border-white/10"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_CROP_FALLBACK_IMAGE;
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-agro-text truncate">
                          {crop.commonName}
                        </p>
                        <p className="text-xs italic font-serif text-agro-muted truncate">
                          {crop.scientificName}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-agro-gold shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>

              {mandiEntries.length > 0 ? (
                <div className="pt-3 border-t border-agro-border space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-agro-muted">
                    Recent Farmer-Logged Mandi Rates
                  </p>
                  {mandiEntries.slice(0, 2).map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between text-xs text-agro-text/90 tabular-nums"
                    >
                      <span>
                        {m.cropName} · {m.marketName}
                      </span>
                      <span className="font-bold text-agro-gold">
                        ₹{m.modalPriceInrPerQtl.toLocaleString('en-IN')}/qtl
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="pt-3 border-t border-agro-border flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 text-agro-muted">
                    <Landmark className="w-4 h-4 text-agro-gold shrink-0" />
                    <span>
                      {VERIFIED_GOVT_SCHEMES[0]?.shortName}: Active Government Farmer Support
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('marketplace')}
                    className="font-semibold text-agro-gold hover:underline shrink-0 cursor-pointer"
                  >
                    {VERIFIED_GOVT_SCHEMES.length} Schemes →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activePersona === 'student' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 agro-glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-agro-text">
                  Featured Agriculture Study Notes
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('student-research')}
                  className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
                >
                  Open Study Hub →
                </button>
              </div>
              <div className="space-y-3">
                {AGRICULTURE_STUDY_NOTES.slice(0, 3).map((note) => (
                  <div
                    key={note.id}
                    className="rounded-2xl p-4 agro-glass-subtile space-y-1"
                  >
                    <p className="text-xs font-semibold text-agro-gold">
                      {note.subject} · {note.level}
                    </p>
                    <p className="text-sm font-bold text-agro-text">{note.title}</p>
                    <p className="text-xs text-agro-muted">{note.examFormulaOrTakeaway}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 agro-glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-agro-text">
                  Botanical Crop Records
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('student')}
                  className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
                >
                  13-Col Table →
                </button>
              </div>
              <div className="space-y-2.5">
                {spotlightCrops.map((crop) => {
                  const thumbSrc = resolveCropCardImageSrc(crop);
                  return (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => onSelectCrop(crop)}
                      className="w-full text-left rounded-2xl p-2.5 agro-glass-subtile agro-glass-widget-interactive hover:border-agro-gold/60 cursor-pointer flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-agro-bg/60 border border-agro-border shrink-0">
                          <img
                            src={thumbSrc}
                            alt={crop.commonName}
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src = DEFAULT_CROP_FALLBACK_IMAGE;
                            }}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-agro-text truncate">{crop.commonName}</p>
                          <p className="text-xs italic font-serif text-agro-muted truncate">
                            {crop.scientificName} · {crop.family}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-agro-gold shrink-0 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activePersona === 'researcher' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 agro-glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-agro-text">
                  Institutional Research Library
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('student-research')}
                  className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
                >
                  Open Research Hub →
                </button>
              </div>
              <div className="space-y-3">
                {VERIFIED_RESEARCH_PAPERS.map((paper) => (
                  <div
                    key={paper.id}
                    className="rounded-2xl p-4 agro-glass-subtile space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-agro-gold">
                      {paper.journalOrBody} · {paper.publishedYear}
                    </p>
                    <h3 className="text-sm font-bold text-agro-text">{paper.title}</h3>
                    <p className="text-xs text-agro-muted leading-relaxed">{paper.summary}</p>
                    <a
                      href={paper.doiOrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-agro-gold hover:underline"
                    >
                      <span>Visit Source Publication</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 agro-glass-panel rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-agro-text">
                  My Research Notes
                </h2>
                <button
                  type="button"
                  onClick={() => onNavigate('student-research')}
                  className="px-3 py-1.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold cursor-pointer"
                >
                  Add / Edit Notes
                </button>
              </div>

              {researchNotes.length === 0 ? (
                <div className="rounded-2xl p-4 agro-glass-subtile text-xs text-agro-muted space-y-2">
                  <p>No research hypotheses or literature notes saved yet.</p>
                  <button
                    type="button"
                    onClick={() => onNavigate('student-research')}
                    className="font-semibold text-agro-gold hover:underline cursor-pointer"
                  >
                    Create first research note →
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {researchNotes.slice(0, 4).map((note) => (
                    <div
                      key={note.id}
                      className="rounded-xl p-3 agro-glass-subtile text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-bold text-agro-text truncate">{note.title}</span>
                        <span className="text-agro-gold font-semibold capitalize shrink-0">
                          {note.status}
                        </span>
                      </div>
                      <p className="text-agro-muted line-clamp-2">{note.hypothesisOrSummary}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 7. Seasonal Crops Carousel & Precision Calculator Hub Widgets */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 agro-glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Seasonal Crops
                </p>
                <h2 className="font-display text-lg font-bold text-agro-text mt-0.5">
                  {activeSeasonTab} Cropping Rail
                </h2>
              </div>
              <div className="inline-flex items-center gap-1 p-1 bg-agro-bg/80 rounded-xl border border-white/10">
                {(['Kharif', 'Rabi', 'Zaid'] as const).map((season) => (
                  <button
                    key={season}
                    type="button"
                    onClick={() => setActiveSeasonTab(season)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      activeSeasonTab === season
                        ? 'bg-agro-gold text-agro-bg font-bold'
                        : 'text-agro-muted hover:text-agro-text'
                    }`}
                  >
                    {season}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory pb-2">
              {seasonalHighlightCrops.map((crop) => (
                <button
                  key={crop.id}
                  type="button"
                  onClick={() => onSelectCrop(crop)}
                  className="group snap-start shrink-0 w-44 agro-glass-subtile rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer hover:-translate-y-0.5 active:scale-[0.985]"
                >
                  <div className="h-24 w-full overflow-hidden bg-agro-bg">
                    <img
                      src={resolveCropCardImageSrc(crop)}
                      referrerPolicy="no-referrer"
                      alt={crop.commonName}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = DEFAULT_CROP_FALLBACK_IMAGE;
                      }}
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="text-xs font-bold text-agro-text truncate">{crop.commonName}</p>
                    <p className="text-[11px] italic font-serif text-agro-muted truncate">
                      {crop.scientificName}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 agro-glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Calculator Hub
                </p>
                <h2 className="font-display text-lg font-bold text-agro-text mt-0.5">
                  4 Core Field Categories
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('calculators')}
                className="text-xs font-semibold text-agro-gold hover:underline cursor-pointer"
              >
                Open All 19 →
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CALCULATOR_CATEGORIES.map((cat) => {
                const Icon =
                  cat.id === 'seeds-sowing'
                    ? Sprout
                    : cat.id === 'fertilizers-nutrients'
                      ? FlaskConical
                      : cat.id === 'crop-protection'
                        ? ShieldCheck
                        : Droplets;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      onOpenCalculatorCategory
                        ? onOpenCalculatorCategory(cat.id)
                        : onNavigate('calculators')
                    }
                    className="agro-glass-subtile rounded-2xl p-3 text-left flex items-center justify-between gap-2 cursor-pointer active:scale-[0.985]"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-agro-bg/80 border border-white/10 text-agro-gold flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-agro-text truncate">{cat.title.en}</p>
                        <p className="text-[11px] text-agro-muted tabular-nums">
                          {cat.calculatorIds.length} calculators
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-agro-gold shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
          </>
        )}
      </div>
    </section>
  );
};
