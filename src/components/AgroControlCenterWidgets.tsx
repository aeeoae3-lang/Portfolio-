import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Calculator,
  Calendar,
  CloudRain,
  CloudSun,
  Compass,
  Droplets,
  FlaskConical,
  GraduationCap,
  Landmark,
  LocateFixed,
  Newspaper,
  NotebookPen,
  RefreshCw,
  ScanSearch,
  ShieldCheck,
  Sprout,
  Store,
  Tractor,
  TrendingUp,
  UserCheck,
  Wheat,
  Wind
} from 'lucide-react';
import type {
  Crop,
  FarmRecord,
  SectionType,
  SoilReport,
  StudentRecord,
  UserProfile
} from '../types';
import type { AppLanguage } from '../utils/i18n';
import { getTimeAwareGreeting } from '../utils/dashboardAnalytics';
import {
  AgroWeatherLocation,
  AgroWeatherSnapshot,
  PRESET_AGRO_LOCATIONS,
  describeWeatherCode,
  fetchAgroWeather,
  reverseGeocodeCoordinates
} from '../utils/agroWeather';
import { filterCropsBySeason } from '../utils/cropFilters';
import { resolveCropCategory } from '../utils/cropCategories';
import { DEFAULT_CROP_FALLBACK_IMAGE, resolveCropCardImageSrc } from '../utils/cropCardImage';
import { SEASONAL_CALENDARS } from '../data/agroMeta';
import { PUBLIC_ARTICLE_PREVIEWS } from '../data/publicPreviews';
import {
  OFFICIAL_MSP_BENCHMARKS,
  VERIFIED_GOVT_SCHEMES,
  VERIFIED_MARKET_PORTALS
} from '../data/marketplaceData';
import {
  AGRICULTURE_STUDY_NOTES,
  AGRONOMY_QUIZ_BANK,
  PRACTICAL_TEMPLATES
} from '../data/studentResearchData';
import { CALCULATOR_CATEGORIES } from '../utils/farmerCalculators';
import type { CalculatorCategoryId } from '../utils/farmerCalculatorI18n';
import { summarizeFarmRecords } from '../utils/smartFarmingLogic';
import { BrandLogo } from './BrandLogo';

export interface AgroControlCenterWidgetsProps {
  language: AppLanguage;
  user: any | null;
  userProfile: UserProfile | null;
  isOwner: boolean;
  crops: Crop[];
  farmRecords: FarmRecord[];
  soilReports: SoilReport[];
  studentRecords: StudentRecord[];
  onNavigate: (section: SectionType) => void;
  onSelectCrop: (crop: Crop) => void;
  onSignIn: () => void;
  onOpenSavedCrops?: () => void;
  onOpenCalculatorCategory?: (category: CalculatorCategoryId) => void;
  sectionId?: string;
}

type ActiveSeasonKey = 'Kharif' | 'Rabi' | 'Zaid';
type UpdatesTabKey = 'schemes' | 'news' | 'market';

function getCurrentCalendarSeason(): ActiveSeasonKey {
  const month = new Date().getMonth(); // 0-indexed
  if (month >= 5 && month <= 9) return 'Kharif'; // Jun - Oct
  if (month >= 10 || month <= 1) return 'Rabi'; // Nov - Feb
  return 'Zaid'; // Mar - May
}

const CALCULATOR_ICON_MAP: Record<
  CalculatorCategoryId,
  React.ComponentType<{ className?: string }>
> = {
  'seeds-sowing': Sprout,
  'fertilizers-nutrients': FlaskConical,
  'crop-protection': ShieldCheck,
  'irrigation-water': Droplets
};

export const AgroControlCenterWidgets: React.FC<AgroControlCenterWidgetsProps> = ({
  language,
  user,
  userProfile,
  isOwner,
  crops,
  farmRecords,
  soilReports,
  studentRecords,
  onNavigate,
  onSelectCrop,
  onSignIn,
  onOpenSavedCrops,
  onOpenCalculatorCategory,
  sectionId = 'agro-control-center'
}) => {
  const [selectedLoc, setSelectedLoc] = useState<AgroWeatherLocation>(PRESET_AGRO_LOCATIONS[0]);
  const [weatherSnapshot, setWeatherSnapshot] = useState<AgroWeatherSnapshot | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<string | null>(null);
  const [activeSeason, setActiveSeason] = useState<ActiveSeasonKey>(getCurrentCalendarSeason);
  const [updatesTab, setUpdatesTab] = useState<UpdatesTabKey>('schemes');

  const loadWeather = (loc: AgroWeatherLocation) => {
    setWeatherLoading(true);
    setWeatherError(null);
    fetchAgroWeather(loc)
      .then((snap) => setWeatherSnapshot(snap))
      .catch((err) => setWeatherError(err instanceof Error ? err.message : 'Weather unavailable'))
      .finally(() => setWeatherLoading(false));
  };

  useEffect(() => {
    loadWeather(selectedLoc);
  }, [selectedLoc]);

  const handleUseGpsWeather = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      onNavigate('weather');
      return;
    }
    setWeatherLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const resolved = await reverseGeocodeCoordinates(pos.coords.latitude, pos.coords.longitude);
        setSelectedLoc({
          id: 'widget-gps',
          name: resolved.name,
          region: resolved.region,
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
          source: 'gps'
        });
      },
      () => {
        setWeatherLoading(false);
        onNavigate('weather');
      },
      { timeout: 6500, maximumAge: 300000 }
    );
  };

  const greeting = getTimeAwareGreeting(new Date().getHours(), language);
  const displayName =
    user?.displayName?.trim() || user?.email?.split('@')[0] || 'Grower & Scholar';
  const roleLabel = isOwner
    ? 'Verified Owner'
    : userProfile?.role === 'student'
      ? 'Agriculture Student'
      : userProfile?.role === 'researcher'
        ? 'Agri Researcher'
        : 'Farmer Workspace';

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

  const weatherCond = weatherSnapshot ? describeWeatherCode(weatherSnapshot.weatherCode) : null;
  const farmSummary = useMemo(() => summarizeFarmRecords(farmRecords), [farmRecords]);

  const seasonalCounts = useMemo(
    () => ({
      Kharif: filterCropsBySeason(crops, 'Kharif').length,
      Rabi: filterCropsBySeason(crops, 'Rabi').length,
      Zaid: filterCropsBySeason(crops, 'Zaid').length
    }),
    [crops]
  );

  const seasonalCrops = useMemo(
    () => filterCropsBySeason(crops, activeSeason).slice(0, 12),
    [crops, activeSeason]
  );

  const activeSeasonMeta = useMemo(
    () =>
      SEASONAL_CALENDARS.find((s) => s.season.startsWith(activeSeason)) || SEASONAL_CALENDARS[0],
    [activeSeason]
  );

  // Curate a visually balanced horizontal showcase from Crop Library (bookmarked first, then diverse categories)
  const libraryShowcaseCrops = useMemo(() => {
    const bookmarkedIds = new Set(userProfile?.bookmarkedCrops || []);
    const bookmarked = crops.filter((c) => bookmarkedIds.has(c.id));
    const categorySeen = new Set<string>();
    const diverse: Crop[] = [];

    const orderedCandidates = [...crops].sort((a, b) => {
      const aSrc = resolveCropCardImageSrc(a);
      const bSrc = resolveCropCardImageSrc(b);
      const aScore = (aSrc.startsWith('/assets/') ? 2 : 0) + (a.featured ? 1 : 0);
      const bScore = (bSrc.startsWith('/assets/') ? 2 : 0) + (b.featured ? 1 : 0);
      return bScore - aScore;
    });

    for (const crop of orderedCandidates) {
      if (bookmarkedIds.has(crop.id)) continue;
      const cat = resolveCropCategory(crop);
      if (!categorySeen.has(cat)) {
        categorySeen.add(cat);
        diverse.push(crop);
      }
      if (diverse.length >= 12) break;
    }

    const combined = [...bookmarked, ...diverse];
    return combined.slice(0, 12);
  }, [crops, userProfile?.bookmarkedCrops]);

  const studentSubjects = useMemo(
    () => Array.from(new Set(AGRICULTURE_STUDY_NOTES.map((n) => n.subject))),
    []
  );

  const quizAttemptsCount = useMemo(
    () => studentRecords.filter((r) => r.recordType === 'quiz_attempt').length,
    [studentRecords]
  );

  const quickActions: Array<{
    id: string;
    title: string;
    subtitle: string;
    section: SectionType;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      id: 'ai-crop-doctor',
      title: 'AI Crop Doctor',
      subtitle: 'Visual pest & disease scan',
      section: 'crop-doctor',
      icon: ScanSearch
    },
    {
      id: 'crop-library',
      title: 'Crop Library',
      subtitle: `${crops.length} verified species`,
      section: 'crops',
      icon: Wheat
    },
    {
      id: 'soil-health',
      title: 'Soil Health',
      subtitle:
        soilReports.length > 0
          ? `${soilReports.length} saved plot tests`
          : 'NPK, pH & EC diagnostics',
      section: 'soil-health',
      icon: FlaskConical
    },
    {
      id: 'calculators',
      title: 'Calculators',
      subtitle: '19 precision farm tools',
      section: 'calculators',
      icon: Calculator
    }
  ];

  return (
    <section
      id={sectionId}
      className="py-10 sm:py-14 bg-agro-bg agro-control-backdrop text-agro-text border-b border-agro-border"
      aria-label="AgroVya Smart Control Center"
      data-testid="agro-control-center"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Section Eyebrow & Quick Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-agro-gold">
              AgroVya Control Center
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-agro-text tracking-tight mt-0.5 text-balance">
              Field Intelligence &amp; Agronomy Workspace
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            <span>Open Full Analytics Dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 12-Column Responsive Glassmorphism Widget Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          {/* WIDGET 1: Welcome Widget (Personalized Greeting & User Profile) */}
          <article
            className="md:col-span-7 lg:col-span-8 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            data-testid="widget-welcome"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    referrerPolicy="no-referrer"
                    alt={`${displayName} profile`}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl object-cover border border-agro-gold/40 shrink-0"
                  />
                ) : (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-agro-bg/75 border border-agro-border flex items-center justify-center shrink-0">
                    <BrandLogo size="md" alt="AgroVya official brand logo" />
                  </div>
                )}

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-agro-muted tabular-nums">
                    <span className="font-semibold text-agro-gold">{todayFormatted}</span>
                    <span aria-hidden="true">·</span>
                    <span>{roleLabel}</span>
                    {user?.email && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="truncate max-w-[200px]">{user.email}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-agro-text tracking-tight mt-1 text-balance">
                    {greeting}, {displayName}
                  </h3>

                  <p className="text-xs sm:text-sm text-agro-muted mt-1 leading-relaxed max-w-2xl">
                    {user
                      ? 'Your AgroVya workspace syncs saved crops, farm logs, soil test records, and calculator benchmarks across sessions.'
                      : 'Sign in with Google to save plot soil reports, bookmark crops, track farm expenses, and sync study progress.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {user ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('dashboard')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.985]"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>My Workspace</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onSignIn}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 active:scale-[0.985]"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>Sign In / Profile</span>
                  </button>
                )}
              </div>
            </div>

            {/* Clean Unboxed Profile Telemetry Footer */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() =>
                  user && onOpenSavedCrops ? onOpenSavedCrops() : onNavigate('crops')
                }
                className="agro-glass-subtile rounded-2xl p-3 text-left cursor-pointer active:scale-[0.985]"
              >
                <div className="flex items-center justify-between text-xs text-agro-muted">
                  <span>Saved Crops</span>
                  <Bookmark className="w-3.5 h-3.5 text-agro-gold" />
                </div>
                <p className="mt-1 font-display text-xl font-bold text-agro-text tabular-nums">
                  {userProfile?.bookmarkedCrops?.length || 0}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('smart-farming')}
                className="agro-glass-subtile rounded-2xl p-3 text-left cursor-pointer active:scale-[0.985]"
              >
                <div className="flex items-center justify-between text-xs text-agro-muted">
                  <span>Farm Logs</span>
                  <NotebookPen className="w-3.5 h-3.5 text-agro-gold" />
                </div>
                <p className="mt-1 font-display text-xl font-bold text-agro-text tabular-nums">
                  {farmSummary.totalDiaryEntries}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('soil-health')}
                className="agro-glass-subtile rounded-2xl p-3 text-left cursor-pointer active:scale-[0.985]"
              >
                <div className="flex items-center justify-between text-xs text-agro-muted">
                  <span>Soil Reports</span>
                  <FlaskConical className="w-3.5 h-3.5 text-agro-gold" />
                </div>
                <p className="mt-1 font-display text-xl font-bold text-agro-text tabular-nums">
                  {soilReports.length}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('crops')}
                className="agro-glass-subtile rounded-2xl p-3 text-left cursor-pointer active:scale-[0.985]"
              >
                <div className="flex items-center justify-between text-xs text-agro-muted">
                  <span>Crop Catalog</span>
                  <Wheat className="w-3.5 h-3.5 text-agro-gold" />
                </div>
                <p className="mt-1 font-display text-xl font-bold text-agro-text tabular-nums">
                  {crops.length}
                </p>
              </button>
            </div>
          </article>

          {/* WIDGET 2: Weather Widget (Local Temp, Humidity, Rainfall, Conditions) */}
          <article
            className="md:col-span-5 lg:col-span-4 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            data-testid="widget-weather"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Field Weather
                </p>
                <h3 className="font-display text-lg font-bold text-agro-text truncate mt-0.5">
                  {weatherSnapshot
                    ? weatherSnapshot.locationName.split('—')[0].trim()
                    : selectedLoc.name}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleUseGpsWeather}
                  aria-label="Use current GPS location for weather"
                  title="Detect my location"
                  className="p-2 rounded-xl agro-glass-subtile text-agro-gold cursor-pointer active:scale-[0.97]"
                >
                  <LocateFixed className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => loadWeather(selectedLoc)}
                  aria-label="Refresh weather widget"
                  title="Refresh weather"
                  className="p-2 rounded-xl agro-glass-subtile text-agro-gold cursor-pointer active:scale-[0.97]"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${weatherLoading ? 'animate-spin' : ''}`} />
                </button>
              </div>
            </div>

            {weatherSnapshot ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-agro-bg/70 border border-white/10 flex items-center justify-center text-agro-gold shrink-0">
                      <CloudSun className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-display text-3xl font-bold text-agro-text tabular-nums leading-none">
                        {weatherSnapshot.temperatureC}°C
                      </p>
                      <p className="text-xs font-medium text-agro-muted mt-1">
                        {weatherCond?.label || 'Clear Sky'}
                      </p>
                    </div>
                  </div>

                  <span className="text-xs font-semibold text-agro-gold text-right">
                    {weatherCond?.spraySuitable ? 'Spray Suitable' : 'Hold Spraying'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-xs tabular-nums">
                  <div className="agro-glass-subtile rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-agro-muted">
                      <Droplets className="w-3 h-3 text-agro-gold" />
                      <span>Humidity</span>
                    </div>
                    <p className="font-bold text-agro-text mt-1">{weatherSnapshot.humidityPct}%</p>
                  </div>
                  <div className="agro-glass-subtile rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-agro-muted">
                      <CloudRain className="w-3 h-3 text-agro-gold" />
                      <span>Rainfall</span>
                    </div>
                    <p className="font-bold text-agro-text mt-1">
                      {weatherSnapshot.precipitationMm} mm
                    </p>
                  </div>
                  <div className="agro-glass-subtile rounded-xl p-2.5">
                    <div className="flex items-center gap-1 text-agro-muted">
                      <Wind className="w-3 h-3 text-agro-gold" />
                      <span>Wind</span>
                    </div>
                    <p className="font-bold text-agro-text mt-1">
                      {weatherSnapshot.windSpeedKmh} km/h
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="py-6 text-xs text-agro-muted">
                {weatherError || 'Loading live agricultural weather...'}
              </div>
            )}

            <div className="flex items-center justify-between gap-2 pt-1 text-xs">
              <select
                aria-label="Select weather hub"
                value={selectedLoc.id}
                onChange={(e) => {
                  const found = PRESET_AGRO_LOCATIONS.find((l) => l.id === e.target.value);
                  if (found) setSelectedLoc(found);
                }}
                className="bg-agro-bg/75 border border-white/10 rounded-xl px-2.5 py-1.5 text-xs text-agro-text focus:outline-hidden cursor-pointer"
              >
                {selectedLoc.source === 'gps' && (
                  <option value={selectedLoc.id}>{selectedLoc.name} (GPS)</option>
                )}
                {PRESET_AGRO_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => onNavigate('weather')}
                className="inline-flex items-center gap-1 font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>5-Day Advisory</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* WIDGET 3: Quick Actions Widget (AI Crop Doctor, Crop Library, Soil Health, Calculators) */}
          <article
            className="md:col-span-12 agro-glass-panel-soft rounded-3xl p-4 sm:p-5"
            data-testid="widget-quick-actions"
          >
            <div className="flex items-center justify-between gap-2 mb-3.5 px-1">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                Quick Actions
              </p>
              <span className="text-xs text-agro-muted">Instant module launch</span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <button
                    key={action.id}
                    type="button"
                    onClick={() => onNavigate(action.section)}
                    data-testid={`quick-action-${action.id}`}
                    className="group agro-glass-subtile rounded-2xl p-3.5 sm:p-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:-translate-y-0.5 active:scale-[0.985]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-agro-bg/80 border border-white/10 text-agro-gold flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs sm:text-sm font-bold text-agro-text truncate">
                          {action.title}
                        </p>
                        <p className="text-xs text-agro-muted truncate mt-0.5">{action.subtitle}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-agro-muted group-hover:text-agro-gold transition-colors shrink-0" />
                  </button>
                );
              })}
            </div>
          </article>

          {/* WIDGET 4: Seasonal Crops Widget (Kharif, Rabi, Zaid + Horizontally Scrollable Crop Cards) */}
          <article
            className="md:col-span-12 lg:col-span-7 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            data-testid="widget-seasonal-crops"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Seasonal Crops · {activeSeasonMeta.window}
                </p>
                <h3 className="font-display text-xl font-bold text-agro-text mt-0.5">
                  {activeSeason} Cropping Selection
                </h3>
              </div>

              <div
                className="inline-flex items-center gap-1 p-1 bg-agro-bg/80 rounded-xl border border-white/10 self-start sm:self-auto"
                role="tablist"
                aria-label="Seasonal Crop Switcher"
              >
                {(['Kharif', 'Rabi', 'Zaid'] as const).map((season) => {
                  const active = activeSeason === season;
                  return (
                    <button
                      key={season}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSeason(season)}
                      data-testid={`seasonal-widget-tab-${season.toLowerCase()}`}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-agro-gold text-agro-bg font-bold shadow-xs'
                          : 'text-agro-muted hover:text-agro-text'
                      }`}
                    >
                      {season} ({seasonalCounts[season]})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Horizontally Scrollable Seasonal Crop Cards */}
            <div
              className="flex items-stretch gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 -mx-1 px-1"
              role="region"
              aria-label={`${activeSeason} seasonal crops carousel`}
            >
              {seasonalCrops.map((crop) => {
                const imgSrc = resolveCropCardImageSrc(crop);
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => onSelectCrop(crop)}
                    className="group snap-start shrink-0 w-48 sm:w-52 agro-glass-subtile rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer hover:-translate-y-0.5 active:scale-[0.985]"
                  >
                    <div className="relative h-28 w-full overflow-hidden bg-agro-bg">
                      <img
                        src={imgSrc}
                        referrerPolicy="no-referrer"
                        alt={crop.commonName}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_CROP_FALLBACK_IMAGE;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <span className="absolute bottom-2 left-2.5 right-2.5 text-[11px] font-medium text-agro-text/90 truncate">
                        {resolveCropCategory(crop)}
                      </span>
                    </div>

                    <div className="p-3 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-bold text-agro-text truncate">
                          {crop.commonName}
                        </p>
                        <p className="text-xs italic font-serif text-agro-muted truncate mt-0.5">
                          {crop.scientificName}
                        </p>
                      </div>
                      <p className="mt-2 text-[11px] text-agro-gold truncate tabular-nums">
                        {crop.growthDuration || crop.waterRequirement || activeSeason}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs text-agro-muted">
              <span className="truncate max-w-md">{activeSeasonMeta.rainfallNeed}</span>
              <button
                type="button"
                onClick={() => onNavigate('farmer')}
                className="inline-flex items-center gap-1 font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Farmer Season Filter</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* WIDGET 5: Calculator Hub Widget (4 Core Categories) */}
          <article
            className="md:col-span-12 lg:col-span-5 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            data-testid="widget-calculator-hub"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Calculator Hub
                </p>
                <h3 className="font-display text-xl font-bold text-agro-text mt-0.5">
                  Precision Field Calculators
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('calculators')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>All 19 Tools</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CALCULATOR_CATEGORIES.map((cat) => {
                const Icon = CALCULATOR_ICON_MAP[cat.id];
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      onOpenCalculatorCategory
                        ? onOpenCalculatorCategory(cat.id)
                        : onNavigate('calculators')
                    }
                    data-testid={`widget-calc-category-${cat.id}`}
                    className="group agro-glass-subtile rounded-2xl p-3.5 text-left flex flex-col justify-between gap-2 cursor-pointer hover:-translate-y-0.5 active:scale-[0.985]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-xl bg-agro-bg/80 border border-white/10 text-agro-gold flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-semibold text-agro-muted tabular-nums">
                        {cat.calculatorIds.length} tools
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-agro-text">{cat.title.en}</p>
                      <p className="text-[11px] text-agro-muted mt-0.5 leading-relaxed">
                        {cat.shortDesc.en}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-agro-muted">
              <span>Supports English, हिंदी &amp; मराठी</span>
              <button
                type="button"
                onClick={() => onNavigate('calculators')}
                className="font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer"
              >
                Launch Calculator Hub →
              </button>
            </div>
          </article>

          {/* WIDGET 6: Crop Library Widget (Visual Crop Cards with Images & Scientific Names) */}
          <article
            className="md:col-span-12 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 space-y-4"
            data-testid="widget-crop-library"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Crop Library · 12 Categories
                </p>
                <h3 className="font-display text-xl font-bold text-agro-text mt-0.5">
                  Botanical &amp; Horticultural Crop Profiles
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('crops')}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer self-start sm:self-auto whitespace-nowrap shrink-0"
              >
                <span>Browse All {crops.length} Crops</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div
              className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-1 px-1"
              role="region"
              aria-label="Featured Crop Library cards"
            >
              {libraryShowcaseCrops.map((crop) => {
                const imgSrc = resolveCropCardImageSrc(crop);
                const categoryName = resolveCropCategory(crop);
                return (
                  <button
                    key={crop.id}
                    type="button"
                    onClick={() => onSelectCrop(crop)}
                    className="group snap-start shrink-0 w-56 sm:w-60 agro-glass-subtile rounded-2xl overflow-hidden text-left flex flex-col cursor-pointer hover:-translate-y-0.5 active:scale-[0.985]"
                  >
                    <div className="relative h-36 w-full overflow-hidden bg-agro-bg">
                      <img
                        src={imgSrc}
                        referrerPolicy="no-referrer"
                        alt={`${crop.commonName} (${crop.scientificName})`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = DEFAULT_CROP_FALLBACK_IMAGE;
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[11px] font-medium text-agro-text/90">
                        <span className="truncate">{categoryName}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-agro-gold shrink-0" />
                      </div>
                    </div>

                    <div className="p-3.5 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-bold text-agro-text truncate">
                          {crop.commonName}
                        </p>
                        <p className="text-xs italic font-serif text-agro-gold truncate mt-0.5">
                          {crop.scientificName}
                        </p>
                      </div>
                      <p className="mt-2 text-xs text-agro-muted truncate">
                        {crop.family} · {crop.season || 'Seasonal'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </article>

          {/* WIDGET 7: Farmer Corner Widget */}
          <article
            className="md:col-span-6 lg:col-span-4 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            data-testid="widget-farmer-corner"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-agro-bg/80 border border-white/10 text-agro-gold flex items-center justify-center shrink-0">
                  <Tractor className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                    Farmer Corner
                  </p>
                  <h3 className="font-display text-lg font-bold text-agro-text">
                    Smart Farming &amp; Guidance
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="agro-glass-subtile rounded-2xl p-3.5 space-y-1">
                <div className="flex items-center justify-between text-xs text-agro-gold font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{activeSeasonMeta.season} Field Note</span>
                  </span>
                </div>
                <p className="text-xs text-agro-text/90 leading-relaxed">
                  {activeSeasonMeta.fieldChecklist[0]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('smart-farming')}
                  className="agro-glass-subtile rounded-xl p-3 text-left cursor-pointer active:scale-[0.985]"
                >
                  <p className="text-xs font-bold text-agro-text">Smart Farming Hub</p>
                  <p className="text-[11px] text-agro-muted mt-0.5">
                    Diary, profit &amp; rotation
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('tips')}
                  className="agro-glass-subtile rounded-xl p-3 text-left cursor-pointer active:scale-[0.985]"
                >
                  <p className="text-xs font-bold text-agro-text">Farming Guide</p>
                  <p className="text-[11px] text-agro-muted mt-0.5">Best practices &amp; IPM</p>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-agro-muted tabular-nums">
                {farmSummary.pendingTasks > 0
                  ? `${farmSummary.pendingTasks} pending tasks`
                  : 'Kharif · Rabi · Zaid advisory'}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('farmer')}
                className="inline-flex items-center gap-1 font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer"
              >
                <span>Open Farmer Corner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* WIDGET 8: Student Corner Widget */}
          <article
            className="md:col-span-6 lg:col-span-4 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            data-testid="widget-student-corner"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-agro-bg/80 border border-white/10 text-agro-gold flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                    Student Corner
                  </p>
                  <h3 className="font-display text-lg font-bold text-agro-text">
                    Study Notes, MCQs &amp; Labs
                  </h3>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                <button
                  type="button"
                  onClick={() => onNavigate('student-research')}
                  className="agro-glass-subtile rounded-xl p-2.5 cursor-pointer active:scale-[0.985]"
                >
                  <p className="font-display text-lg font-bold text-agro-gold">
                    {AGRICULTURE_STUDY_NOTES.length}
                  </p>
                  <p className="text-[11px] text-agro-muted">Study Notes</p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('student-research')}
                  className="agro-glass-subtile rounded-xl p-2.5 cursor-pointer active:scale-[0.985]"
                >
                  <p className="font-display text-lg font-bold text-agro-text">
                    {AGRONOMY_QUIZ_BANK.length}
                  </p>
                  <p className="text-[11px] text-agro-muted">ICAR MCQs</p>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('student-research')}
                  className="agro-glass-subtile rounded-xl p-2.5 cursor-pointer active:scale-[0.985]"
                >
                  <p className="font-display text-lg font-bold text-agro-text">
                    {PRACTICAL_TEMPLATES.length}
                  </p>
                  <p className="text-[11px] text-agro-muted">Practicals</p>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('student')}
                className="w-full agro-glass-subtile rounded-2xl p-3 text-left flex items-center justify-between gap-2 cursor-pointer active:scale-[0.985]"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-agro-text truncate">
                    Subjects: {studentSubjects.slice(0, 3).join(' · ')}
                  </p>
                  <p className="text-[11px] text-agro-muted truncate mt-0.5">
                    13-Column Botanical Taxonomy Reference Table
                  </p>
                </div>
                <BookOpen className="w-4 h-4 text-agro-gold shrink-0" />
              </button>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-agro-muted tabular-nums">
                {quizAttemptsCount > 0
                  ? `${quizAttemptsCount} quiz attempts saved`
                  : 'B.Sc. Agri & ICAR JRF ready'}
              </span>
              <button
                type="button"
                onClick={() => onNavigate('student')}
                className="inline-flex items-center gap-1 font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer"
              >
                <span>Open Student Corner</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>

          {/* WIDGET 9: Agriculture Updates Widget (Govt Schemes, News, Market Updates) */}
          <article
            className="md:col-span-12 lg:col-span-4 agro-glass-panel agro-glass-widget-interactive rounded-3xl p-5 sm:p-6 flex flex-col justify-between gap-4"
            data-testid="widget-agriculture-updates"
          >
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-agro-gold">
                  Agriculture Updates
                </p>
                <h3 className="font-display text-lg font-bold text-agro-text mt-0.5">
                  Schemes, News &amp; Markets
                </h3>
              </div>

              <div
                className="grid grid-cols-3 gap-1 p-1 bg-agro-bg/80 rounded-xl border border-white/10"
                role="tablist"
                aria-label="Agriculture Updates Tabs"
              >
                {(
                  [
                    { id: 'schemes', label: 'Schemes' },
                    { id: 'news', label: 'News' },
                    { id: 'market', label: 'Market' }
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={updatesTab === tab.id}
                    data-testid={`updates-widget-tab-${tab.id}`}
                    onClick={() => setUpdatesTab(tab.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap text-center ${
                      updatesTab === tab.id
                        ? 'bg-agro-gold text-agro-bg font-bold'
                        : 'text-agro-muted hover:text-agro-text'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2.5 flex-1">
              {updatesTab === 'schemes' &&
                VERIFIED_GOVT_SCHEMES.slice(0, 3).map((scheme) => (
                  <button
                    key={scheme.id}
                    type="button"
                    onClick={() => onNavigate('marketplace')}
                    className="w-full agro-glass-subtile rounded-xl p-3 text-left flex items-start justify-between gap-2.5 cursor-pointer active:scale-[0.985]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-agro-text truncate">
                        {scheme.shortName} · {scheme.category}
                      </p>
                      <p className="text-[11px] text-agro-muted line-clamp-1 mt-0.5">
                        {scheme.benefitSummary}
                      </p>
                    </div>
                    <Landmark className="w-3.5 h-3.5 text-agro-gold shrink-0 mt-0.5" />
                  </button>
                ))}

              {updatesTab === 'news' &&
                PUBLIC_ARTICLE_PREVIEWS.slice(0, 3).map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onNavigate('articles')}
                    className="w-full agro-glass-subtile rounded-xl p-3 text-left flex items-start justify-between gap-2.5 cursor-pointer active:scale-[0.985]"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-agro-text truncate">{art.title}</p>
                      <p className="text-[11px] text-agro-muted truncate mt-0.5">
                        {art.category} · {art.readTime}
                      </p>
                    </div>
                    <Newspaper className="w-3.5 h-3.5 text-agro-gold shrink-0 mt-0.5" />
                  </button>
                ))}

              {updatesTab === 'market' && (
                <>
                  {OFFICIAL_MSP_BENCHMARKS.slice(0, 2).map((msp) => (
                    <button
                      key={msp.id}
                      type="button"
                      onClick={() => onNavigate('marketplace')}
                      className="w-full agro-glass-subtile rounded-xl p-3 text-left flex items-center justify-between gap-2 cursor-pointer active:scale-[0.985]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-agro-text truncate">
                          {msp.crop} ({msp.season})
                        </p>
                        <p className="text-[11px] text-agro-muted truncate">
                          {msp.marketingSeason} · CACP MSP
                        </p>
                      </div>
                      <span className="text-xs font-bold text-agro-gold tabular-nums shrink-0">
                        ₹{msp.mspInrPerQuintal.toLocaleString('en-IN')}/qtl
                      </span>
                    </button>
                  ))}
                  {VERIFIED_MARKET_PORTALS.slice(0, 1).map((portal) => (
                    <button
                      key={portal.id}
                      type="button"
                      onClick={() => onNavigate('marketplace')}
                      className="w-full agro-glass-subtile rounded-xl p-3 text-left flex items-center justify-between gap-2 cursor-pointer active:scale-[0.985]"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-agro-text truncate">{portal.title}</p>
                        <p className="text-[11px] text-agro-muted truncate">{portal.source}</p>
                      </div>
                      <TrendingUp className="w-3.5 h-3.5 text-agro-gold shrink-0" />
                    </button>
                  ))}
                </>
              )}
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
              <span className="text-agro-muted">Verified ICAR &amp; .gov.in data</span>
              <button
                type="button"
                onClick={() => onNavigate(updatesTab === 'news' ? 'articles' : 'marketplace')}
                className="inline-flex items-center gap-1 font-semibold text-agro-gold hover:text-agro-text transition-colors cursor-pointer"
              >
                <span>
                  {updatesTab === 'news' ? 'All Agro Articles' : 'Marketplace & Schemes'}
                </span>
                <Store className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
