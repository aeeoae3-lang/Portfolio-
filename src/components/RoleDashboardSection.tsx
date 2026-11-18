import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpenText,
  Calculator,
  Calendar,
  CloudSun,
  Compass,
  FileSpreadsheet,
  FlaskConical,
  GraduationCap,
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
  Trophy,
  Wheat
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
import { SEASONAL_CALENDARS } from '../data/agroContent';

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
  onChangeStudyRole
}) => {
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

  useEffect(() => {
    if (userProfile?.role === 'student' || userProfile?.role === 'researcher' || userProfile?.role === 'farmer') {
      setActivePersona(userProfile.role);
    }
  }, [userProfile?.role]);

  const loadQuickWeather = () => {
    setWeatherLoading(true);
    setWeatherError(null);
    fetchAgroWeather(PRESET_AGRO_LOCATIONS[0])
      .then((snap) => setWeatherSnapshot(snap))
      .catch((err) => setWeatherError(err instanceof Error ? err.message : 'Weather unavailable'))
      .finally(() => setWeatherLoading(false));
  };

  useEffect(() => {
    loadQuickWeather();
  }, []);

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

  const spotlightCrops = useMemo(() => crops.slice(0, 4), [crops]);
  const weatherCond = weatherSnapshot ? describeWeatherCode(weatherSnapshot.weatherCode) : null;

  const handlePersonaSelect = (persona: DashboardPersona) => {
    setActivePersona(persona);
    if (user && !isOwner && onChangeStudyRole && userProfile?.role !== persona) {
      onChangeStudyRole(persona);
    }
  };

  return (
    <section
      className="py-8 sm:py-12 bg-[#F5F3E8] min-h-[78vh]"
      aria-labelledby="role-dashboard-heading"
      data-testid="role-dashboard-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Command Header + Role Switcher */}
        <div className="bg-white rounded-3xl p-5 sm:p-7 border border-[#E5E8DD] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B]">
              {user
                ? `${user.displayName || user.email} · ${isOwner ? t.auth.ownerRole : activePersona}`
                : 'Agrovya Unified Command Center'}
            </p>
            <h1
              id="role-dashboard-heading"
              className="font-display text-2xl sm:text-4xl font-bold text-[#26352D] tracking-tight mt-1"
            >
              {t.ecosystemHeaders.dashboardTitle}
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-[#26352D]/75 max-w-2xl leading-relaxed">
              {t.ecosystemHeaders.dashboardSubtitle}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F5F3E8] rounded-2xl border border-[#E5E8DD] self-start lg:self-auto"
            role="tablist"
            aria-label="Dashboard Role View"
          >
            {(
              [
                { id: 'farmer', label: t.auth.farmerRole, icon: Tractor },
                { id: 'student', label: t.auth.studentRole, icon: GraduationCap },
                { id: 'researcher', label: t.auth.researcherRole, icon: Microscope }
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activePersona === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handlePersonaSelect(tab.id)}
                  data-testid={`dashboard-role-tab-${tab.id}`}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#174D35] text-white shadow-2xs'
                      : 'text-[#26352D] hover:bg-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================================================ */}
        {/* FARMER DASHBOARD                                             */}
        {/* ============================================================ */}
        {activePersona === 'farmer' && (
          <div className="space-y-6" data-testid="farmer-dashboard-panel">
            {/* KPI Summary Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Recorded Farm Expenses</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#174D35] tabular-nums">
                  ₹{farmSummary.totalExpenseInr.toLocaleString('en-IN')}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  Across {farmSummary.byCrop.length || 0} tracked crop accounts
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Farm Diary Logs</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#26352D] tabular-nums">
                  {farmSummary.totalDiaryEntries}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  {farmSummary.totalRotations} rotation plans saved
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Crop Activity Tasks</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#26352D] tabular-nums">
                  {farmSummary.pendingTasks}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  Pending of {farmSummary.totalCalendarTasks} scheduled tasks
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Saved Soil Reports</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#174D35] tabular-nums">
                  {soilReports.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  pH, EC &amp; NPK plot history
                </p>
              </div>
            </div>

            {/* Primary Shortcuts Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('calculators')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <Calculator className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Calculator Hub</p>
                  <p className="text-xs text-[#26352D]/65">Seed, NPK &amp; water math</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('smart-farming')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <NotebookPen className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Smart Farming Hub</p>
                  <p className="text-xs text-[#26352D]/65">Diary, Profit &amp; Rotation</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('soil-health')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <FlaskConical className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Soil Health Hub</p>
                  <p className="text-xs text-[#26352D]/65">Soil test analyzer &amp; SHC</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('crop-intelligence')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <Sprout className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Crop Intelligence</p>
                  <p className="text-xs text-[#26352D]/65">Disease, pest &amp; weed AI</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
            </div>

            {/* Weather + Farm Diary & Crop Calendar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Weather Information Card */}
              <div className="lg:col-span-5 bg-[#174D35] text-white rounded-3xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CloudSun className="w-5 h-5 text-[#D9A441]" />
                    <h2 className="font-display text-lg font-bold">Weather Advisory</h2>
                  </div>
                  <button
                    type="button"
                    onClick={loadQuickWeather}
                    aria-label="Refresh dashboard weather"
                    className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                  >
                    <RefreshCw className={`w-4 h-4 ${weatherLoading ? 'animate-spin' : ''}`} />
                  </button>
                </div>

                {weatherSnapshot ? (
                  <>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-[#F5F3E8]/80">{weatherSnapshot.locationName}</p>
                        <p className="font-display text-4xl font-bold mt-1 tabular-nums">
                          {weatherSnapshot.temperatureC}°C
                        </p>
                        <p className="text-sm font-semibold text-[#D9A441] mt-0.5">
                          {weatherCond?.label}
                        </p>
                      </div>
                      <div className="text-right text-xs text-[#F5F3E8]/85 space-y-1 tabular-nums">
                        <p>Humidity: {weatherSnapshot.humidityPct}%</p>
                        <p>Wind: {weatherSnapshot.windSpeedKmh} km/h</p>
                        <p>Rain: {weatherSnapshot.precipitationMm} mm</p>
                      </div>
                    </div>
                    <p className="text-xs bg-white/10 rounded-xl px-3 py-2 text-[#F5F3E8]">
                      {weatherCond?.spraySuitable && weatherSnapshot.windSpeedKmh <= 15
                        ? 'Calm conditions suitable for foliar spray operations.'
                        : 'Monitor wind speed & rainfall before spraying crop protection products.'}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-[#F5F3E8]/80">
                    {weatherError || 'Loading live agricultural weather...'}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => onNavigate('weather')}
                  className="w-full py-2.5 rounded-xl bg-[#D9A441] hover:bg-[#c89434] text-[#174D35] text-xs font-bold cursor-pointer transition-colors"
                >
                  Open Full 5-Day Weather &amp; GPS Location Search
                </button>
              </div>

              {/* Farm Diary & Crop Activity Calendar */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#26352D]">
                      Farm Diary &amp; Crop Activity Calendar
                    </h2>
                    <p className="text-xs text-[#26352D]/65">
                      Recent field logs alongside Kharif &amp; Rabi seasonal checklists
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('smart-farming')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#174D35] hover:underline cursor-pointer"
                  >
                    <span>Manage Records</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Recent Diary Logs */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#174D35] flex items-center gap-1.5">
                      <NotebookPen className="w-3.5 h-3.5" />
                      <span>Recent Farm Diary</span>
                    </h3>
                    {diaryEntries.length === 0 ? (
                      <div className="rounded-2xl p-4 bg-[#F5F3E8] border border-[#E5E8DD] text-xs text-[#26352D]/75 space-y-2">
                        <p>No farm diary logs recorded yet.</p>
                        <button
                          type="button"
                          onClick={() => onNavigate('smart-farming')}
                          className="font-bold text-[#174D35] hover:underline cursor-pointer"
                        >
                          Log your first field operation →
                        </button>
                      </div>
                    ) : (
                      diaryEntries.map((entry) => (
                        <div
                          key={entry.id}
                          className="rounded-xl p-3 bg-[#F5F3E8]/70 border border-[#E5E8DD] text-xs"
                        >
                          <div className="flex items-center justify-between gap-2 font-bold text-[#26352D]">
                            <span className="truncate">{entry.title}</span>
                            <span className="text-[#26352D]/60 shrink-0 tabular-nums">{entry.date}</span>
                          </div>
                          <p className="text-[#174D35] font-semibold mt-0.5">{entry.cropName || 'General Plot'}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Scheduled Tasks or Seasonal Calendar */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#174D35] flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Upcoming Crop Calendar</span>
                    </h3>
                    {calendarTasks.length > 0 ? (
                      calendarTasks.map((task) => (
                        <div
                          key={task.id}
                          className="rounded-xl p-3 bg-[#F5F3E8]/70 border border-[#E5E8DD] text-xs flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="font-bold text-[#26352D] truncate">{task.title}</p>
                            <p className="text-[#26352D]/65">
                              {task.cropName} · {task.status}
                            </p>
                          </div>
                          <span className="text-[#174D35] font-semibold shrink-0 tabular-nums">{task.date}</span>
                        </div>
                      ))
                    ) : (
                      <div className="rounded-2xl p-4 bg-[#F5F3E8] border border-[#E5E8DD] text-xs space-y-1.5">
                        <p className="font-bold text-[#174D35]">{SEASONAL_CALENDARS[0].season}</p>
                        <p className="text-[#26352D]/75">{SEASONAL_CALENDARS[0].window}</p>
                        <p className="text-[#26352D]/85">{SEASONAL_CALENDARS[0].fieldChecklist[0]}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Mandi Price Updates & Verified Govt Scheme Highlights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Store className="w-5 h-5 text-[#174D35]" />
                    <h2 className="font-display text-lg font-bold text-[#26352D]">
                      Mandi Rate &amp; Official MSP Feed
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('marketplace')}
                    className="text-xs font-bold text-[#174D35] hover:underline cursor-pointer"
                  >
                    Open Marketplace →
                  </button>
                </div>

                {mandiEntries.length > 0 ? (
                  <div className="space-y-2">
                    {mandiEntries.slice(0, 3).map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#26352D]">
                            {m.cropName} · {m.marketName}
                          </p>
                          <p className="text-[#26352D]/65">
                            {m.stateOrDistrict} · Logged {m.date}
                          </p>
                        </div>
                        <p className="font-bold text-[#174D35] tabular-nums shrink-0">
                          ₹{m.modalPriceInrPerQtl.toLocaleString('en-IN')}/qtl
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-[#26352D]/70">
                      Official CACP MSP benchmarks (log your local APMC rates in Agri Marketplace to track spreads):
                    </p>
                    {OFFICIAL_MSP_BENCHMARKS.slice(0, 3).map((msp) => (
                      <div
                        key={msp.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] text-xs"
                      >
                        <div>
                          <p className="font-bold text-[#26352D]">{msp.crop}</p>
                          <p className="text-[#26352D]/65">
                            {msp.marketingSeason} · Verified {msp.lastVerifiedDate}
                          </p>
                        </div>
                        <p className="font-bold text-[#174D35] tabular-nums shrink-0">
                          ₹{msp.mspInrPerQuintal.toLocaleString('en-IN')}/qtl
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Landmark className="w-5 h-5 text-[#174D35]" />
                    <h2 className="font-display text-lg font-bold text-[#26352D]">
                      Verified Government Schemes
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('marketplace')}
                    className="text-xs font-bold text-[#174D35] hover:underline cursor-pointer"
                  >
                    All {VERIFIED_GOVT_SCHEMES.length} Schemes →
                  </button>
                </div>

                <div className="space-y-2.5">
                  {VERIFIED_GOVT_SCHEMES.slice(0, 3).map((scheme) => (
                    <div
                      key={scheme.id}
                      className="rounded-xl p-3 bg-[#F5F3E8]/70 border border-[#E5E8DD] text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-bold text-[#26352D]">{scheme.shortName}</p>
                        <span className="text-[11px] text-[#26352D]/65 tabular-nums">
                          Verified {scheme.lastVerifiedDate}
                        </span>
                      </div>
                      <p className="text-[#26352D]/80 line-clamp-2">{scheme.benefitSummary}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* STUDENT DASHBOARD                                            */}
        {/* ============================================================ */}
        {activePersona === 'student' && (
          <div className="space-y-6" data-testid="student-dashboard-panel">
            {/* Learning Progress KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Average Quiz Score</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#174D35] tabular-nums">
                  {quizAttempts.length > 0 ? `${averageQuizPct}%` : '0%'}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  {quizAttempts.length} agronomy quiz attempts
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Practical &amp; Study Logs</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#26352D] tabular-nums">
                  {studentNotesAndPracticals.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  Saved lab practicals &amp; notes
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Bookmarked Study Crops</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#26352D] tabular-nums">
                  {userProfile?.bookmarkedCrops?.length || 0}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  From {crops.length} verified crops
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Core Study Modules</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#174D35] tabular-nums">
                  {AGRICULTURE_STUDY_NOTES.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  ICAR B.Sc. (Agri) unit briefs
                </p>
              </div>
            </div>

            {/* Student Shortcuts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => onNavigate('student')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <div>
                  <GraduationCap className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Student Corner</p>
                  <p className="text-xs text-[#26352D]/65">13-col Botanical table</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('crops')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <div>
                  <Wheat className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Crop Database</p>
                  <p className="text-xs text-[#26352D]/65">12 Botanical categories</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('student-research')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <div>
                  <Trophy className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Quiz &amp; Practicals</p>
                  <p className="text-xs text-[#26352D]/65">ICAR notes &amp; lab logs</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('glossary')}
                className="bg-white hover:border-[#174D35] border border-[#E5E8DD] rounded-2xl p-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
              >
                <div>
                  <BookOpenText className="w-5 h-5 text-[#174D35] mb-1.5" />
                  <p className="text-sm font-bold text-[#26352D]">Glossary &amp; Keys</p>
                  <p className="text-xs text-[#26352D]/65">Agronomy definitions</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#174D35] shrink-0" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Agriculture Notes & Practicals Preview */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#26352D]">
                    Featured Agriculture Notes &amp; Practical Records
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('student-research')}
                    className="text-xs font-bold text-[#174D35] hover:underline cursor-pointer"
                  >
                    Open Study Hub →
                  </button>
                </div>
                <div className="space-y-3">
                  {AGRICULTURE_STUDY_NOTES.slice(0, 3).map((note) => (
                    <div
                      key={note.id}
                      className="rounded-2xl p-4 bg-[#F5F3E8]/75 border border-[#E5E8DD] space-y-1"
                    >
                      <p className="text-xs font-semibold text-[#72A85B]">
                        {note.subject} · {note.level}
                      </p>
                      <p className="text-sm font-bold text-[#26352D]">{note.title}</p>
                      <p className="text-xs text-[#26352D]/80">{note.examFormulaOrTakeaway}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Crop Database Quick Study Cards */}
              <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-4">
                <h2 className="font-display text-lg font-bold text-[#26352D]">
                  Quick Botanical Reference
                </h2>
                <div className="space-y-2.5">
                  {spotlightCrops.map((crop) => (
                    <button
                      key={crop.id}
                      type="button"
                      onClick={() => onSelectCrop(crop)}
                      className="w-full text-left rounded-xl p-3 bg-[#F5F3E8]/75 hover:bg-[#174D35] hover:text-white border border-[#E5E8DD] transition-colors cursor-pointer flex items-center justify-between gap-2 group"
                    >
                      <div>
                        <p className="text-sm font-bold">{crop.commonName}</p>
                        <p className="text-xs italic font-serif opacity-75">
                          {crop.scientificName} · {crop.family}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 shrink-0 opacity-70 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* RESEARCH DASHBOARD                                           */}
        {/* ============================================================ */}
        {activePersona === 'researcher' && (
          <div className="space-y-6" data-testid="researcher-dashboard-panel">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Saved Research Notes</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#174D35] tabular-nums">
                  {researchNotes.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">
                  {researchNotes.filter((n) => n.status === 'review').length} under review
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Curated Research Briefs</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#26352D] tabular-nums">
                  {VERIFIED_RESEARCH_PAPERS.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">ICAR, IRRI &amp; CICR digests</p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Indexed Crop Species</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#26352D] tabular-nums">
                  {crops.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">12 agronomic categories</p>
              </div>
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E5E8DD]">
                <p className="text-xs font-semibold text-[#26352D]/65">Lab Soil Datasets</p>
                <p className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-[#174D35] tabular-nums">
                  {soilReports.length}
                </p>
                <p className="mt-1 text-xs text-[#26352D]/65">Saved plot pH/EC/NPK logs</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Research Library & Updates */}
              <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-[#26352D]">
                    Agricultural Research Library &amp; Institutional Updates
                  </h2>
                  <button
                    type="button"
                    onClick={() => onNavigate('student-research')}
                    className="text-xs font-bold text-[#174D35] hover:underline cursor-pointer"
                  >
                    Open Research Hub →
                  </button>
                </div>
                <div className="space-y-3">
                  {VERIFIED_RESEARCH_PAPERS.map((paper) => (
                    <div
                      key={paper.id}
                      className="rounded-2xl p-4 bg-[#F5F3E8]/75 border border-[#E5E8DD] space-y-1.5"
                    >
                      <p className="text-xs font-semibold text-[#72A85B]">
                        {paper.journalOrBody} · {paper.publishedYear}
                      </p>
                      <h3 className="text-sm font-bold text-[#26352D]">{paper.title}</h3>
                      <p className="text-xs text-[#26352D]/80 leading-relaxed">{paper.summary}</p>
                      <a
                        href={paper.doiOrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#174D35] hover:underline"
                      >
                        <span>Visit Source Publication</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Research Notes & Scientific Tools */}
              <div className="lg:col-span-5 space-y-5">
                <div className="bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display text-lg font-bold text-[#26352D]">
                      My Research Notes
                    </h2>
                    <button
                      type="button"
                      onClick={() => onNavigate('student-research')}
                      className="px-3 py-1.5 rounded-xl bg-[#174D35] text-white text-xs font-bold cursor-pointer"
                    >
                      Add / Edit Notes
                    </button>
                  </div>

                  {researchNotes.length === 0 ? (
                    <div className="rounded-2xl p-4 bg-[#F5F3E8] border border-[#E5E8DD] text-xs text-[#26352D]/75 space-y-2">
                      <p>No research hypotheses or literature notes saved yet.</p>
                      <button
                        type="button"
                        onClick={() => onNavigate('student-research')}
                        className="font-bold text-[#174D35] hover:underline cursor-pointer"
                      >
                        Create first research note →
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {researchNotes.slice(0, 4).map((note) => (
                        <div
                          key={note.id}
                          className="rounded-xl p-3 bg-[#F5F3E8]/75 border border-[#E5E8DD] text-xs space-y-1"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-[#26352D] truncate">{note.title}</span>
                            <span className="text-[#174D35] font-semibold capitalize shrink-0">
                              {note.status}
                            </span>
                          </div>
                          <p className="text-[#26352D]/75 line-clamp-2">{note.hypothesisOrSummary}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-3xl p-6 border border-[#E5E8DD] space-y-3">
                  <h2 className="font-display text-lg font-bold text-[#26352D]">
                    Scientific Resource Shortcuts
                  </h2>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('student')}
                      className="px-4 py-2.5 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35] hover:text-white text-left text-xs font-bold text-[#26352D] border border-[#E5E8DD] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4" />
                        <span>Botanical Taxonomy Matrix (Student Corner)</span>
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('soil-health')}
                      className="px-4 py-2.5 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35] hover:text-white text-left text-xs font-bold text-[#26352D] border border-[#E5E8DD] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <FlaskConical className="w-4 h-4" />
                        <span>Soil Health Chemistry &amp; ICAR Thresholds</span>
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('crop-intelligence')}
                      className="px-4 py-2.5 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35] hover:text-white text-left text-xs font-bold text-[#26352D] border border-[#E5E8DD] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <Compass className="w-4 h-4" />
                        <span>6-Mode Crop Intelligence Screening</span>
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('ai-assistant')}
                      className="px-4 py-2.5 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35] hover:text-white text-left text-xs font-bold text-[#26352D] border border-[#E5E8DD] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2">
                        <Layers className="w-4 h-4" />
                        <span>Agrovya AI Research &amp; Terminology Assistant</span>
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
