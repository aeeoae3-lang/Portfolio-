import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  FlaskConical,
  Home,
  Layers,
  Plus,
  Trash2
} from 'lucide-react';
import type { SectionType, SoilReport } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import {
  INDIAN_SOIL_TYPES,
  SOIL_HEALTH_CARD_PARAMS,
  analyzeSoilParameters
} from '../utils/soilHealthLogic';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import { MODULE_PREVIEW_LIMITS, slicePreviewItems } from '../utils/accessControl';
import type { PendingUnlockTarget } from '../utils/accessControl';

export type SoilTab = 'reports' | 'chemistry' | 'shc' | 'soil-types';

const VALID_SOIL_TABS: readonly SoilTab[] = ['reports', 'chemistry', 'shc', 'soil-types'];

interface SoilHealthHubProps {
  language: AppLanguage;
  soilReports: SoilReport[];
  onSaveSoilReport: (raw: Partial<SoilReport>) => Promise<{ item: SoilReport; savedRemote: boolean }>;
  onDeleteSoilReport: (reportId: string) => Promise<{ deletedRemote: boolean }>;
  onNavigate: (section: SectionType) => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  initialTab?: string | null;
  onTabChange?: (tab: SoilTab) => void;
  backSection?: SectionType;
  backLabel?: string;
}

export const SoilHealthHub: React.FC<SoilHealthHubProps> = ({
  language,
  soilReports,
  onSaveSoilReport,
  onDeleteSoilReport,
  onNavigate,
  onToast,
  isSignedIn,
  onRequestUnlock,
  initialTab,
  onTabChange,
  backSection = 'dashboard',
  backLabel = 'Dashboard'
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? authCtx.isAuthenticated;
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const t = getTranslations(language);
  const resolvedInitialTab: SoilTab =
    initialTab && (VALID_SOIL_TABS as readonly string[]).includes(initialTab)
      ? (initialTab as SoilTab)
      : 'reports';
  const [activeTab, setActiveTab] = useState<SoilTab>(resolvedInitialTab);

  useEffect(() => {
    if (initialTab && (VALID_SOIL_TABS as readonly string[]).includes(initialTab)) {
      setActiveTab(initialTab as SoilTab);
    }
  }, [initialTab]);

  const handleSelectTab = (tab: SoilTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };

  const [editingId, setEditingId] = useState<string | null>(null);
  const [plotName, setPlotName] = useState('North Field Plot A');
  const [sampleDate, setSampleDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [soilType, setSoilType] = useState(INDIAN_SOIL_TYPES[0].name);
  const [ph, setPh] = useState('7.1');
  const [ec, setEc] = useState('0.45');
  const [nitrogenKgHa, setNitrogenKgHa] = useState('240');
  const [phosphorusKgHa, setPhosphorusKgHa] = useState('16');
  const [potassiumKgHa, setPotassiumKgHa] = useState('220');
  const [organicCarbonPct, setOrganicCarbonPct] = useState('0.48');
  const [saving, setSaving] = useState(false);

  const liveAnalysis = useMemo(
    () =>
      analyzeSoilParameters({
        ph: Number(ph) || 7.0,
        ec: Number(ec) || 0.45,
        nitrogenKgHa: Number(nitrogenKgHa) || 0,
        phosphorusKgHa: Number(phosphorusKgHa) || 0,
        potassiumKgHa: Number(potassiumKgHa) || 0,
        organicCarbonPct: Number(organicCarbonPct) || 0
      }),
    [ph, ec, nitrogenKgHa, phosphorusKgHa, potassiumKgHa, organicCarbonPct]
  );

  const startEditReport = (rep: SoilReport) => {
    setEditingId(rep.id);
    setPlotName(rep.plotName);
    setSampleDate(rep.sampleDate);
    setSoilType(rep.soilType);
    setPh(String(rep.ph));
    setEc(String(rep.ec));
    setNitrogenKgHa(String(rep.nitrogenKgHa));
    setPhosphorusKgHa(String(rep.phosphorusKgHa));
    setPotassiumKgHa(String(rep.potassiumKgHa));
    setOrganicCarbonPct(String(rep.organicCarbonPct));
    setActiveTab('reports');
  };

  const resetForm = () => {
    setEditingId(null);
    setPlotName('North Field Plot A');
    setPh('7.1');
    setEc('0.45');
    setNitrogenKgHa('240');
    setPhosphorusKgHa('16');
    setPotassiumKgHa('220');
    setOrganicCarbonPct('0.48');
  };

  const handleSaveReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!plotName.trim()) {
      onToast('error', 'Please enter a plot or sample name.');
      return;
    }
    setSaving(true);
    try {
      const existing = editingId ? soilReports.find((r) => r.id === editingId) : undefined;
      const res = await onSaveSoilReport({
        id: editingId || undefined,
        createdAt: existing?.createdAt,
        plotName: plotName.trim(),
        sampleDate,
        soilType,
        ph: Number(ph) || 7.0,
        ec: Number(ec) || 0,
        nitrogenKgHa: Number(nitrogenKgHa) || 0,
        phosphorusKgHa: Number(phosphorusKgHa) || 0,
        potassiumKgHa: Number(potassiumKgHa) || 0,
        organicCarbonPct: Number(organicCarbonPct) || 0,
        recommendationsSummary: liveAnalysis.summaryText
      });
      onToast(
        'success',
        res.savedRemote
          ? `Saved Soil Report for "${res.item.plotName}" to Firestore.`
          : `Saved Soil Report for "${res.item.plotName}" locally.`
      );
      resetForm();
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save soil report.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteReport = async (rep: SoilReport) => {
    try {
      await onDeleteSoilReport(rep.id);
      if (editingId === rep.id) resetForm();
      onToast('info', `Deleted soil test report "${rep.plotName}".`);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to delete soil report.');
    }
  };

  return (
    <section
      className="py-8 sm:py-12 bg-agro-bg text-agro-text min-h-[78vh]"
      aria-labelledby="soil-health-heading"
      data-testid="soil-health-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate(backSection)}
                data-testid="soil-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-agro-gold" />
                <span>Back to {backLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                data-testid="soil-back-home-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Home className="w-4 h-4 text-agro-gold" />
                <span>Home</span>
              </button>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                ICAR Soil Health Card Standards
              </p>
              <h1
                id="soil-health-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-agro-text"
              >
                {t.ecosystemHeaders.soilHealthTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-agro-muted max-w-2xl">
                {t.ecosystemHeaders.soilHealthSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist">
          {(
            [
              { id: 'reports', label: 'Soil Test Analyzer & Reports', icon: FlaskConical },
              { id: 'chemistry', label: 'Soil pH, EC & NPK Guide', icon: CheckCircle2 },
              { id: 'shc', label: 'Soil Health Card (12 Params)', icon: ClipboardCheck },
              { id: 'soil-types', label: 'Indian Soil Types', icon: Layers }
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                data-testid={`soil-tab-${tab.id}`}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-agro-gold text-agro-bg border-agro-gold'
                    : 'bg-agro-card text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* TAB 1: INTERACTIVE ANALYZER + SAVED REPORTS                  */}
        {/* ============================================================ */}
        {activeTab === 'reports' && !effectiveSignedIn && (
          <div className="space-y-6" data-testid="soil-reports-guest-preview">
            <div className="bg-agro-card rounded-3xl p-6 sm:p-8 border border-agro-border space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                ICAR Soil Fertility &amp; Salinity Screening Preview
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                Evaluate Soil pH, EC, Organic Carbon &amp; NPK Plot Reports
              </h2>
              <p className="text-xs sm:text-sm text-agro-muted max-w-2xl leading-relaxed">
                Sign in to enter laboratory soil test readings, compute an ICAR Fertility Index (0–100), receive lime/gypsum/micronutrient reclamation advice, and save plot histories securely.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
                {['Soil pH', 'EC (dS/m)', 'Organic Carbon %', 'Available N', 'Available P', 'Available K'].map(
                  (param) => (
                    <div key={param} className="p-3 rounded-xl bg-agro-surface border border-agro-border font-semibold text-agro-text">
                      {param}
                    </div>
                  )
                )}
              </div>
            </div>
            <UnlockKnowledgePrompt
              contextLabel="ICAR Soil Test Analyzer & Plot Reports"
              testId="soil-reports-unlock-prompt"
              onLoginClick={() =>
                requestUnlock('signin', {
                  type: 'section',
                  section: 'soil-health',
                  title: 'Soil Health Hub'
                })
              }
              onCreateAccountClick={() =>
                requestUnlock('register', {
                  type: 'section',
                  section: 'soil-health',
                  title: 'Soil Health Hub'
                })
              }
            />
          </div>
        )}
        {activeTab === 'reports' && effectiveSignedIn && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Form */}
              <form
                onSubmit={(e) => void handleSaveReport(e)}
                className="lg:col-span-5 bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-agro-text">
                    {editingId ? 'Edit Soil Test Report' : 'Log Lab Soil Test Values'}
                  </h2>
                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div>
                  <label htmlFor="soil-plot-name" className="block text-xs font-bold text-agro-text mb-1">
                    Plot Name / Survey No.
                  </label>
                  <input
                    id="soil-plot-name"
                    type="text"
                    required
                    value={plotName}
                    onChange={(e) => setPlotName(e.target.value)}
                    data-testid="soil-plot-input"
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="soil-date" className="block text-xs font-bold text-agro-text mb-1">
                      Sample Date
                    </label>
                    <input
                      id="soil-date"
                      type="date"
                      value={sampleDate}
                      onChange={(e) => setSampleDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="soil-type-select" className="block text-xs font-bold text-agro-text mb-1">
                      Soil Type
                    </label>
                    <select
                      id="soil-type-select"
                      value={soilType}
                      onChange={(e) => setSoilType(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    >
                      {INDIAN_SOIL_TYPES.map((st) => (
                        <option key={st.name} value={st.name}>
                          {st.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor="soil-ph" className="block text-xs font-bold text-agro-text mb-1">
                      Soil pH (0-14)
                    </label>
                    <input
                      id="soil-ph"
                      type="number"
                      min={0}
                      max={14}
                      step="0.1"
                      value={ph}
                      onChange={(e) => setPh(e.target.value)}
                      data-testid="soil-ph-input"
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="soil-ec" className="block text-xs font-bold text-agro-text mb-1">
                      EC (dS/m)
                    </label>
                    <input
                      id="soil-ec"
                      type="number"
                      min={0}
                      max={50}
                      step="0.05"
                      value={ec}
                      onChange={(e) => setEc(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="soil-oc" className="block text-xs font-bold text-agro-text mb-1">
                      Org. Carbon (%)
                    </label>
                    <input
                      id="soil-oc"
                      type="number"
                      min={0}
                      max={20}
                      step="0.02"
                      value={organicCarbonPct}
                      onChange={(e) => setOrganicCarbonPct(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="soil-n" className="block text-xs font-bold text-agro-text mb-1">
                      Avail. N (kg/ha)
                    </label>
                    <input
                      id="soil-n"
                      type="number"
                      min={0}
                      value={nitrogenKgHa}
                      onChange={(e) => setNitrogenKgHa(e.target.value)}
                      data-testid="soil-n-input"
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="soil-p" className="block text-xs font-bold text-agro-text mb-1">
                      Avail. P (kg/ha)
                    </label>
                    <input
                      id="soil-p"
                      type="number"
                      min={0}
                      value={phosphorusKgHa}
                      onChange={(e) => setPhosphorusKgHa(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="soil-k" className="block text-xs font-bold text-agro-text mb-1">
                      Avail. K (kg/ha)
                    </label>
                    <input
                      id="soil-k"
                      type="number"
                      min={0}
                      value={potassiumKgHa}
                      onChange={(e) => setPotassiumKgHa(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  data-testid="soil-save-report-btn"
                  className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{saving ? 'Saving...' : editingId ? 'Update Soil Report' : 'Save Soil Test Report'}</span>
                </button>
              </form>

              {/* Live ICAR Soil Evaluation Panel */}
              <div className="lg:col-span-7 bg-agro-card rounded-3xl p-6 border border-agro-border space-y-5" data-testid="soil-live-analysis">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-agro-border">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                      ICAR Soil Status Classification
                    </p>
                    <h2 className="font-display text-2xl font-bold text-agro-text">
                      {liveAnalysis.phStatus} · {liveAnalysis.ecStatus}
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-agro-muted block">Soil Fertility Index</span>
                    <span className="font-display text-3xl font-bold text-agro-gold tabular-nums">
                      {liveAnalysis.healthIndexScore}/100
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  {[
                    { label: 'Nitrogen (N)', rating: liveAnalysis.nitrogenStatus, val: `${nitrogenKgHa} kg/ha` },
                    { label: 'Phosphorus (P)', rating: liveAnalysis.phosphorusStatus, val: `${phosphorusKgHa} kg/ha` },
                    { label: 'Potassium (K)', rating: liveAnalysis.potassiumStatus, val: `${potassiumKgHa} kg/ha` },
                    { label: 'Org. Carbon', rating: liveAnalysis.organicCarbonStatus, val: `${organicCarbonPct}%` }
                  ].map((item) => (
                    <div key={item.label} className="p-3 rounded-xl bg-agro-surface border border-agro-border">
                      <p className="text-agro-muted">{item.label}</p>
                      <p className="font-bold text-sm text-agro-gold mt-0.5">{item.rating}</p>
                      <p className="text-[11px] text-agro-muted tabular-nums">{item.val}</p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Soil Improvement Recommendations
                  </h3>
                  {liveAnalysis.recommendations.map((rec, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-agro-text/90 leading-relaxed"
                    >
                      {liveAnalysis.healthIndexScore >= 75 ? (
                        <CheckCircle2 className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
                      )}
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Saved Soil Reports List */}
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-agro-text">
                Saved Soil Test Reports ({soilReports.length})
              </h2>
              {soilReports.length === 0 ? (
                <div className="bg-agro-card rounded-2xl p-8 text-center border border-agro-border text-sm text-agro-muted">
                  No soil test reports saved yet. Enter your Soil Health Card readings above and save plot records.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-testid="saved-soil-reports-list">
                  {soilReports.map((rep) => (
                    <article
                      key={rep.id}
                      className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs text-agro-gold font-semibold">
                            {rep.soilType} · Sampled {rep.sampleDate}
                          </p>
                          <h3 className="font-bold text-base text-agro-text">{rep.plotName}</h3>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditReport(rep)}
                            aria-label={`Edit ${rep.plotName}`}
                            className="p-2 rounded-lg bg-agro-surface hover:bg-agro-hover text-agro-text hover:text-agro-gold border border-agro-border hover:border-agro-gold/60 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteReport(rep)}
                            aria-label={`Delete ${rep.plotName}`}
                            data-testid={`delete-soil-report-${rep.id}`}
                            className="p-2 rounded-lg bg-agro-surface hover:bg-red-900 text-red-300 hover:text-white border border-agro-border transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-xs tabular-nums">
                        <div className="p-2 rounded-lg bg-agro-surface border border-agro-border/60">
                          <span className="text-agro-muted block">pH</span>
                          <strong className="text-agro-text">{rep.ph}</strong>
                        </div>
                        <div className="p-2 rounded-lg bg-agro-surface border border-agro-border/60">
                          <span className="text-agro-muted block">EC</span>
                          <strong className="text-agro-text">{rep.ec}</strong>
                        </div>
                        <div className="p-2 rounded-lg bg-agro-surface border border-agro-border/60">
                          <span className="text-agro-muted block">OC%</span>
                          <strong className="text-agro-text">{rep.organicCarbonPct}%</strong>
                        </div>
                        <div className="p-2 rounded-lg bg-agro-surface border border-agro-border/60">
                          <span className="text-agro-muted block">N</span>
                          <strong className="text-agro-text">{rep.nitrogenKgHa}</strong>
                        </div>
                        <div className="p-2 rounded-lg bg-agro-surface border border-agro-border/60">
                          <span className="text-agro-muted block">P</span>
                          <strong className="text-agro-text">{rep.phosphorusKgHa}</strong>
                        </div>
                        <div className="p-2 rounded-lg bg-agro-surface border border-agro-border/60">
                          <span className="text-agro-muted block">K</span>
                          <strong className="text-agro-text">{rep.potassiumKgHa}</strong>
                        </div>
                      </div>

                      {rep.recommendationsSummary && (
                        <p className="text-xs text-agro-muted leading-relaxed pt-2 border-t border-agro-border">
                          {rep.recommendationsSummary}
                        </p>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: SOIL pH, EC & NPK REFERENCE GUIDE                     */}
        {/* ============================================================ */}
        {activeTab === 'chemistry' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <article className="bg-agro-card rounded-3xl p-6 border border-agro-border space-y-3">
                <h2 className="font-display text-xl font-bold text-agro-gold">Soil Reaction (pH)</h2>
                <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                  pH governs microbial activity and mineral solubility. Optimal availability of N, P, K, Ca, Mg, and S occurs between pH 6.5 and 7.5.
                </p>
                {effectiveSignedIn && (
                  <ul className="space-y-1.5 text-xs text-agro-text/90 tabular-nums">
                    <li><strong className="text-agro-gold">&lt; 5.5:</strong> Strongly Acidic — Aluminium toxicity risk; reclaim with Lime.</li>
                    <li><strong className="text-agro-gold">6.5 – 7.5:</strong> Neutral — Best balance for pulses, cereals &amp; oilseeds.</li>
                    <li><strong className="text-agro-gold">&gt; 8.5:</strong> Sodic / Alkaline — Iron &amp; Zinc lock-up; reclaim with Gypsum.</li>
                  </ul>
                )}
              </article>

              {effectiveSignedIn && (
                <>
                  <article className="bg-agro-card rounded-3xl p-6 border border-agro-border space-y-3">
                    <h2 className="font-display text-xl font-bold text-agro-gold">Electrical Conductivity (EC)</h2>
                    <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                      Measures dissolved soluble salts in the root zone (dS/m). Excess salinity restricts osmotic water uptake even in moist fields.
                    </p>
                    <ul className="space-y-1.5 text-xs text-agro-text/90 tabular-nums">
                      <li><strong className="text-agro-gold">&lt; 1.0 dS/m:</strong> Normal (safe for all crops including pulses).</li>
                      <li><strong className="text-agro-gold">1.0 – 2.0 dS/m:</strong> Slight hazard for sensitive seedlings.</li>
                      <li><strong className="text-agro-gold">&gt; 4.0 dS/m:</strong> Saline soil requiring leaching &amp; salt-tolerant crops.</li>
                    </ul>
                  </article>

                  <article className="bg-agro-card rounded-3xl p-6 border border-agro-border space-y-3">
                    <h2 className="font-display text-xl font-bold text-agro-gold">Primary NPK Benchmarks</h2>
                    <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                      Standard ICAR laboratory rating limits used across Indian Soil Testing Laboratories (kg/ha).
                    </p>
                    <ul className="space-y-1.5 text-xs text-agro-text/90 tabular-nums">
                      <li><strong className="text-agro-gold">Nitrogen (N):</strong> Low &lt; 280 · Medium 280–560 · High &gt; 560</li>
                      <li><strong className="text-agro-gold">Phosphorus (P):</strong> Low &lt; 10 · Medium 10–25 · High &gt; 25</li>
                      <li><strong className="text-agro-gold">Potassium (K):</strong> Low &lt; 110 · Medium 110–280 · High &gt; 280</li>
                      <li><strong className="text-agro-gold">Organic Carbon:</strong> Low &lt; 0.50% · Med 0.50–0.75% · High &gt; 0.75%</li>
                    </ul>
                  </article>
                </>
              )}
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                compact
                contextLabel="EC Salinity & ICAR NPK Laboratory Benchmarks"
                testId="soil-chemistry-unlock-prompt"
                onLoginClick={() =>
                  requestUnlock('signin', {
                    type: 'section',
                    section: 'soil-health',
                    title: 'Soil Chemistry & NPK Guide'
                  })
                }
                onCreateAccountClick={() =>
                  requestUnlock('register', {
                    type: 'section',
                    section: 'soil-health',
                    title: 'Soil Chemistry & NPK Guide'
                  })
                }
              />
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: SOIL HEALTH CARD 12 PARAMETERS                        */}
        {/* ============================================================ */}
        {activeTab === 'shc' && (
          <div className="space-y-6">
            <div className="bg-agro-card rounded-3xl p-6 sm:p-8 border border-agro-border space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-agro-text">
                  National Soil Health Card — 12 Standard Parameters
                </h2>
                <p className="text-xs sm:text-sm text-agro-muted mt-1">
                  Collect representative 15 cm V-shaped soil cores from 6–8 points per plot, shade-dry, and submit to your nearest KVK or State Soil Testing Lab every 2 years.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {slicePreviewItems(
                  SOIL_HEALTH_CARD_PARAMS,
                  effectiveSignedIn,
                  MODULE_PREVIEW_LIMITS.shcGroups
                ).map((group) => (
                  <div key={group.group} className="rounded-2xl p-4 bg-agro-surface border border-agro-border space-y-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                      {group.group}
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-agro-text">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-agro-gold shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                compact
                contextLabel="All 12 National Soil Health Card Parameters"
                testId="soil-shc-unlock-prompt"
                onLoginClick={() =>
                  requestUnlock('signin', {
                    type: 'section',
                    section: 'soil-health',
                    title: 'Soil Health Card (12 Params)'
                  })
                }
                onCreateAccountClick={() =>
                  requestUnlock('register', {
                    type: 'section',
                    section: 'soil-health',
                    title: 'Soil Health Card (12 Params)'
                  })
                }
              />
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: INDIAN SOIL TYPES                                     */}
        {/* ============================================================ */}
        {activeTab === 'soil-types' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {slicePreviewItems(
                INDIAN_SOIL_TYPES,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.soilTypes
              ).map((soil) => (
                <article
                  key={soil.name}
                  className="bg-agro-card rounded-2xl p-5 sm:p-6 border border-agro-border space-y-2.5"
                >
                  <p className="text-xs font-semibold text-agro-gold">pH Range: {soil.typicalPhRange}</p>
                  <h2 className="font-display text-lg font-bold text-agro-text">{soil.name}</h2>
                  <p className="text-xs text-agro-muted">
                    <strong className="text-agro-text">Regions:</strong> {soil.regions}
                  </p>
                  <p className="text-xs text-agro-muted leading-relaxed">{soil.textureAndRetention}</p>
                  {effectiveSignedIn && (
                    <>
                      <p className="text-xs text-agro-muted">
                        <strong className="text-agro-gold">Key Crops:</strong> {soil.majorCrops}
                      </p>
                      <p className="text-xs text-agro-text/90 pt-2 border-t border-agro-border">
                        <strong className="text-agro-gold">Management:</strong> {soil.managementTip}
                      </p>
                    </>
                  )}
                </article>
              ))}
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                compact
                contextLabel={`Complete Indian Soil Types Reference (${INDIAN_SOIL_TYPES.length} Soil Orders)`}
                testId="soil-types-unlock-prompt"
                onLoginClick={() =>
                  requestUnlock('signin', {
                    type: 'section',
                    section: 'soil-health',
                    title: 'Indian Soil Types'
                  })
                }
                onCreateAccountClick={() =>
                  requestUnlock('register', {
                    type: 'section',
                    section: 'soil-health',
                    title: 'Indian Soil Types'
                  })
                }
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};
