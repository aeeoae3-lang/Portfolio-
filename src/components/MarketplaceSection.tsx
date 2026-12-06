import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Edit3,
  ExternalLink,
  Landmark,
  Plus,
  Scale,
  ShieldCheck,
  Store,
  Trash2
} from 'lucide-react';
import type { FarmRecord, SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import {
  OFFICIAL_MSP_BENCHMARKS,
  VERIFIED_GOVT_SCHEMES,
  VERIFIED_MARKET_PORTALS
} from '../data/marketplaceData';
import { compareMandiPrices, parseMandiRecord } from '../utils/marketplaceLogic';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import { MODULE_PREVIEW_LIMITS, PendingUnlockTarget, slicePreviewItems, truncatePreviewText } from '../utils/accessControl';

interface MarketplaceSectionProps {
  language: AppLanguage;
  farmRecords: FarmRecord[];
  onSaveRecord: (raw: Partial<FarmRecord>) => Promise<{ item: FarmRecord; savedRemote: boolean }>;
  onDeleteRecord: (recordId: string) => Promise<{ deletedRemote: boolean }>;
  onNavigate: (section: SectionType) => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  backSection?: SectionType;
  backLabel?: string;
}

type MarketplaceTab = 'mandi' | 'schemes' | 'msp-portals';

export const MarketplaceSection: React.FC<MarketplaceSectionProps> = ({
  language,
  farmRecords,
  onSaveRecord,
  onDeleteRecord,
  onNavigate,
  onToast,
  isSignedIn,
  onRequestUnlock,
  backSection = 'dashboard',
  backLabel = 'Dashboard'
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? authCtx.isAuthenticated;
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const t = getTranslations(language);
  const [activeTab, setActiveTab] = useState<MarketplaceTab>('mandi');
  const [schemeCategory, setSchemeCategory] = useState<string>('All');
  const [mandiCropFilter, setMandiCropFilter] = useState<string>('All');

  // Mandi rate logger CRUD state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [cropName, setCropName] = useState('Wheat');
  const [marketName, setMarketName] = useState('');
  const [stateOrDistrict, setStateOrDistrict] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [modalPrice, setModalPrice] = useState('2550');
  const [minPrice, setMinPrice] = useState('2400');
  const [maxPrice, setMaxPrice] = useState('2680');
  const [sourceLabel, setSourceLabel] = useState('Farmer-Logged APMC Slip');
  const [saving, setSaving] = useState(false);

  const mandiEntries = useMemo(
    () =>
      farmRecords
        .map(parseMandiRecord)
        .filter((e): e is NonNullable<ReturnType<typeof parseMandiRecord>> => Boolean(e)),
    [farmRecords]
  );

  const uniqueLoggedCrops = useMemo(
    () => ['All', ...Array.from(new Set(mandiEntries.map((e) => e.cropName)))],
    [mandiEntries]
  );

  const comparison = useMemo(
    () => compareMandiPrices(mandiEntries, mandiCropFilter),
    [mandiEntries, mandiCropFilter]
  );

  const schemeCategories = useMemo(
    () => ['All', ...Array.from(new Set(VERIFIED_GOVT_SCHEMES.map((s) => s.category)))],
    []
  );

  const visibleSchemes = useMemo(
    () =>
      schemeCategory === 'All'
        ? VERIFIED_GOVT_SCHEMES
        : VERIFIED_GOVT_SCHEMES.filter((s) => s.category === schemeCategory),
    [schemeCategory]
  );

  const findMatchedMsp = (crop: string): number | undefined => {
    const lower = crop.trim().toLowerCase();
    const match = OFFICIAL_MSP_BENCHMARKS.find(
      (m) =>
        m.crop.toLowerCase() === lower ||
        m.crop.toLowerCase().includes(lower) ||
        lower.includes(m.crop.split('(')[0].trim().toLowerCase())
    );
    return match?.mspInrPerQuintal;
  };

  const resetMandiForm = () => {
    setEditingId(null);
    setMarketName('');
    setStateOrDistrict('');
    setModalPrice('2550');
    setMinPrice('2400');
    setMaxPrice('2680');
  };

  const startEditMandi = (entryId: string) => {
    const entry = mandiEntries.find((e) => e.id === entryId);
    if (!entry) return;
    setEditingId(entry.id);
    setCropName(entry.cropName);
    setMarketName(entry.marketName);
    setStateOrDistrict(entry.stateOrDistrict);
    setDate(entry.date);
    setModalPrice(String(entry.modalPriceInrPerQtl));
    setMinPrice(String(entry.minPriceInrPerQtl));
    setMaxPrice(String(entry.maxPriceInrPerQtl));
    setSourceLabel(entry.sourceLabel);
  };

  const openMarketUnlock = (mode: 'signin' | 'register' = 'signin') => {
    requestUnlock(mode, {
      type: 'section',
      section: 'marketplace',
      title: 'Agri Marketplace'
    });
  };

  const handleSaveMandiRate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveSignedIn) {
      openMarketUnlock('signin');
      return;
    }
    if (!marketName.trim()) {
      onToast('error', 'Please enter an APMC / Mandi market name.');
      return;
    }
    const modalNum = Math.max(0, Number(modalPrice) || 0);
    if (modalNum <= 0) {
      onToast('error', 'Modal price must be greater than 0 INR/qtl.');
      return;
    }
    setSaving(true);
    try {
      const existing = editingId ? farmRecords.find((r) => r.id === editingId) : undefined;
      const mspRef = findMatchedMsp(cropName);
      const res = await onSaveRecord({
        id: editingId || undefined,
        createdAt: existing?.createdAt,
        recordType: 'mandi_log',
        title: marketName.trim(),
        cropName: cropName.trim() || 'Wheat',
        season: stateOrDistrict.trim() || 'District APMC',
        date,
        status: 'Logged Rate',
        amountInr: modalNum,
        notes: `${sourceLabel.trim()} · Range ₹${minPrice}-₹${maxPrice}/qtl`,
        metricsJson: JSON.stringify({
          minPriceInrPerQtl: Math.max(0, Number(minPrice) || modalNum),
          maxPriceInrPerQtl: Math.max(0, Number(maxPrice) || modalNum),
          mspRefInrPerQtl: mspRef,
          stateOrDistrict: stateOrDistrict.trim() || 'District APMC',
          sourceLabel: sourceLabel.trim() || 'Farmer-Logged APMC Slip'
        })
      });
      onToast(
        'success',
        res.savedRemote
          ? `Logged ${res.item.cropName} mandi rate at ${res.item.title} to Firestore.`
          : `Logged ${res.item.cropName} mandi rate locally.`
      );
      resetMandiForm();
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save mandi rate.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMandi = async (entryId: string, label: string) => {
    if (!effectiveSignedIn) {
      openMarketUnlock('signin');
      return;
    }
    try {
      await onDeleteRecord(entryId);
      if (editingId === entryId) resetMandiForm();
      onToast('info', `Removed mandi entry for "${label}".`);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to remove mandi entry.');
    }
  };

  return (
    <section
      className="py-8 sm:py-12 bg-agro-bg text-agro-text min-h-[78vh]"
      aria-labelledby="marketplace-heading"
      data-testid="marketplace-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate(backSection)}
                data-testid="marketplace-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-agro-gold" />
                <span>Back to {backLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                data-testid="marketplace-back-home-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <span>Home</span>
              </button>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                Verified Public Portals &amp; Farmer Market Logs
              </p>
              <h1
                id="marketplace-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-agro-text"
              >
                {t.ecosystemHeaders.marketplaceTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-agro-muted max-w-2xl">
                {t.ecosystemHeaders.marketplaceSubtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Integrity Notice */}
        <div className="rounded-2xl p-4 bg-agro-card border border-agro-border flex items-start gap-3 text-xs sm:text-sm text-agro-muted">
          <ShieldCheck className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
          <p>
            <strong className="text-agro-text">Verified Information Policy:</strong> Agrovya displays verified Indian Government schemes with explicit verification dates, official CACP MSP benchmarks, and direct links to official <code className="text-agro-gold font-semibold">.gov.in</code> market portals. Local mandi comparison cards display only real APMC rates logged by you—never synthetic or guessed live quotes.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist">
          {(
            [
              { id: 'mandi', label: 'Mandi Tracker & Comparison', icon: Store },
              { id: 'schemes', label: `Verified Govt Schemes (${VERIFIED_GOVT_SCHEMES.length})`, icon: Landmark },
              { id: 'msp-portals', label: 'CACP MSP & Official Portals', icon: Scale }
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
                onClick={() => setActiveTab(tab.id)}
                data-testid={`marketplace-tab-${tab.id}`}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-agro-gold text-agro-bg border-agro-gold'
                    : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* TAB 1: MANDI PRICE TRACKER & MARKET COMPARISON               */}
        {/* ============================================================ */}
        {activeTab === 'mandi' && !effectiveSignedIn && (
          <div className="space-y-6" data-testid="marketplace-mandi-guest-preview">
            <div className="bg-agro-card rounded-3xl p-6 sm:p-8 border border-agro-border space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                APMC &amp; e-NAM Mandi Comparison Preview
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                Track Auction Rates, Market Spreads &amp; Official MSP Deltas
              </h2>
              <p className="text-xs sm:text-sm text-agro-muted max-w-2xl leading-relaxed">
                Sign in to log observed APMC mandi min/modal/max prices, compare nearby markets side by side, and view real-time differentials against CACP statutory Minimum Support Prices.
              </p>
            </div>
            <UnlockKnowledgePrompt
              contextLabel="APMC Mandi Rate Logger & Market Spread Comparison"
              testId="marketplace-mandi-unlock-prompt"
              onLoginClick={() => openMarketUnlock('signin')}
              onCreateAccountClick={() => openMarketUnlock('register')}
            />
          </div>
        )}

        {activeTab === 'mandi' && effectiveSignedIn && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={(e) => void handleSaveMandiRate(e)}
              className="lg:col-span-5 bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-agro-text">
                  {editingId ? 'Edit Logged Mandi Rate' : 'Log Observed APMC / Mandi Rate'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetMandiForm}
                    className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="mandi-crop" className="block text-xs font-bold text-agro-muted mb-1">
                    Commodity / Crop
                  </label>
                  <input
                    id="mandi-crop"
                    type="text"
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    data-testid="mandi-crop-input"
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="mandi-date" className="block text-xs font-bold text-agro-muted mb-1">
                    Arrival Date
                  </label>
                  <input
                    id="mandi-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mandi-market" className="block text-xs font-bold text-agro-muted mb-1">
                  APMC / Mandi Market Name
                </label>
                <input
                  id="mandi-market"
                  type="text"
                  required
                  value={marketName}
                  onChange={(e) => setMarketName(e.target.value)}
                  placeholder="e.g., Lasalgaon APMC, Indore Mandi, Karnal"
                  data-testid="mandi-market-input"
                  className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="mandi-district" className="block text-xs font-bold text-agro-muted mb-1">
                    District / State
                  </label>
                  <input
                    id="mandi-district"
                    type="text"
                    value={stateOrDistrict}
                    onChange={(e) => setStateOrDistrict(e.target.value)}
                    placeholder="e.g., Nashik, MH"
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="mandi-source" className="block text-xs font-bold text-agro-muted mb-1">
                    Receipt / Source
                  </label>
                  <input
                    id="mandi-source"
                    type="text"
                    value={sourceLabel}
                    onChange={(e) => setSourceLabel(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label htmlFor="mandi-min" className="block text-xs font-bold text-agro-muted mb-1">
                    Min (₹/qtl)
                  </label>
                  <input
                    id="mandi-min"
                    type="number"
                    min={0}
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="mandi-modal" className="block text-xs font-bold text-agro-gold mb-1">
                    Modal (₹/qtl)
                  </label>
                  <input
                    id="mandi-modal"
                    type="number"
                    min={1}
                    required
                    value={modalPrice}
                    onChange={(e) => setModalPrice(e.target.value)}
                    data-testid="mandi-modal-input"
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-gold/60 text-sm text-agro-text font-bold tabular-nums focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="mandi-max" className="block text-xs font-bold text-agro-muted mb-1">
                    Max (₹/qtl)
                  </label>
                  <input
                    id="mandi-max"
                    type="number"
                    min={0}
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                data-testid="mandi-save-btn"
                className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Saving...' : editingId ? 'Update Rate Entry' : 'Save Mandi Rate'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-5">
              {/* Comparison Analytics Strip */}
              <div className="bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-agro-text">
                    Market Price Comparison ({comparison.entryCount})
                  </h2>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {uniqueLoggedCrops.map((crop) => (
                      <button
                        key={crop}
                        type="button"
                        onClick={() => setMandiCropFilter(crop)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          mandiCropFilter === crop
                            ? 'bg-agro-gold text-agro-bg border-agro-gold'
                            : 'bg-agro-surface text-agro-text border-agro-border hover:border-agro-gold/60'
                        }`}
                      >
                        {crop}
                      </button>
                    ))}
                  </div>
                </div>

                {comparison.entryCount > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs tabular-nums">
                    <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                      <span className="text-agro-muted block">Highest Modal Market</span>
                      <strong className="text-sm text-agro-gold block mt-0.5">
                        {comparison.highestMarket?.marketName}
                      </strong>
                      <span className="font-bold text-base text-agro-text">
                        ₹{comparison.highestMarket?.modalPriceInrPerQtl.toLocaleString('en-IN')}/qtl
                      </span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                      <span className="text-agro-muted block">Average Across Logs</span>
                      <span className="font-bold text-lg text-agro-text block mt-1">
                        ₹{comparison.averageModalInr.toLocaleString('en-IN')}/qtl
                      </span>
                    </div>
                    <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                      <span className="text-agro-muted block">Market Spread</span>
                      <span className="font-bold text-lg text-agro-gold block mt-1">
                        ₹{comparison.spreadInr.toLocaleString('en-IN')}/qtl
                      </span>
                    </div>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-agro-muted">
                    Log rates from nearby APMC mandis or e-NAM auction slips on the left to compare modal prices and official MSP deltas.
                  </p>
                )}
              </div>

              {/* Logged Mandi Rates List */}
              {comparison.entriesWithSpread.length > 0 && (
                <div className="space-y-3" data-testid="mandi-entries-list">
                  {comparison.entriesWithSpread.map((entry) => (
                    <div
                      key={entry.id}
                      className="bg-agro-card rounded-2xl p-4 sm:p-5 border border-agro-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-agro-gold font-semibold">
                          {entry.cropName} · {entry.stateOrDistrict} · {entry.date}
                        </p>
                        <h3 className="font-bold text-base text-agro-text">{entry.marketName}</h3>
                        <p className="text-xs text-agro-muted tabular-nums">
                          Range ₹{entry.minPriceInrPerQtl.toLocaleString('en-IN')} – ₹{entry.maxPriceInrPerQtl.toLocaleString('en-IN')}/qtl · {entry.sourceLabel}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <div className="text-right tabular-nums">
                          <span className="font-display text-lg font-bold text-agro-gold block">
                            ₹{entry.modalPriceInrPerQtl.toLocaleString('en-IN')}/qtl
                          </span>
                          {entry.mspDeltaInr !== null && (
                            <span
                              className={`text-xs font-semibold ${
                                entry.mspDeltaInr >= 0 ? 'text-emerald-300' : 'text-amber-300'
                              }`}
                            >
                              {entry.mspDeltaInr >= 0 ? '+' : ''}₹{entry.mspDeltaInr} vs MSP
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => startEditMandi(entry.id)}
                            aria-label={`Edit ${entry.marketName}`}
                            className="p-2 rounded-lg bg-agro-surface hover:bg-agro-hover text-agro-text hover:text-agro-gold border border-agro-border hover:border-agro-gold/60 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteMandi(entry.id, entry.marketName)}
                            aria-label={`Delete ${entry.marketName}`}
                            data-testid={`delete-mandi-${entry.id}`}
                            className="p-2 rounded-lg bg-agro-surface hover:bg-red-900 text-red-300 hover:text-white border border-agro-border transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: VERIFIED GOVERNMENT SCHEMES & SUBSIDIES               */}
        {/* ============================================================ */}
        {activeTab === 'schemes' && (
          <div className="space-y-5" data-testid="govt-schemes-panel">
            <div className="flex flex-wrap items-center gap-1.5">
              {schemeCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSchemeCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    schemeCategory === cat
                      ? 'bg-agro-gold text-agro-bg border-agro-gold'
                      : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {slicePreviewItems(
                visibleSchemes,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.govtSchemes
              ).map((scheme) => (
                <article
                  key={scheme.id}
                  className="bg-agro-card rounded-3xl p-6 border border-agro-border flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-agro-muted">
                      <span className="font-bold text-agro-gold uppercase tracking-wider">
                        {scheme.category}
                      </span>
                      <span className="tabular-nums">Verified: {scheme.lastVerifiedDate}</span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-agro-text">
                      {scheme.name}
                    </h2>
                    <p className="text-xs font-semibold text-agro-gold">{scheme.ministry}</p>
                    <p className="text-xs sm:text-sm text-agro-text/90 leading-relaxed">
                      {effectiveSignedIn
                        ? scheme.benefitSummary
                        : truncatePreviewText(scheme.benefitSummary, 140)}
                    </p>
                    {effectiveSignedIn && (
                      <div className="pt-2 border-t border-agro-border space-y-1 text-xs text-agro-muted">
                        <p>
                          <strong className="text-agro-text">Eligibility:</strong> {scheme.eligibility}
                        </p>
                        <p>
                          <strong className="text-agro-text">Required Documents:</strong> {scheme.requiredDocuments}
                        </p>
                      </div>
                    )}
                  </div>

                  {effectiveSignedIn ? (
                    <a
                      href={scheme.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold transition-colors self-start"
                    >
                      <span>Official Portal ({scheme.officialPortalLabel})</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openMarketUnlock('signin')}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors self-start cursor-pointer"
                    >
                      <span>Login for Eligibility &amp; Application Links</span>
                    </button>
                  )}
                </article>
              ))}
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                contextLabel={`All ${VERIFIED_GOVT_SCHEMES.length} Verified Government Schemes, Eligibility & Official Portals`}
                testId="marketplace-schemes-unlock-prompt"
                onLoginClick={() => openMarketUnlock('signin')}
                onCreateAccountClick={() => openMarketUnlock('register')}
              />
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: OFFICIAL CACP MSP BENCHMARKS & PORTAL DIRECTORY       */}
        {/* ============================================================ */}
        {activeTab === 'msp-portals' && (
          <div className="space-y-6">
            <div className="bg-agro-card rounded-3xl border border-agro-border overflow-x-auto">
              <div className="p-5 sm:p-6 border-b border-agro-border flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-agro-text">
                    Official CACP Minimum Support Price (MSP) Reference Table
                  </h2>
                  <p className="text-xs text-agro-muted mt-0.5">
                    Published statutory price floors for Fair Average Quality (FAQ) produce (Verified 2025-11-01).
                  </p>
                </div>
              </div>
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-agro-bg text-agro-gold border-b border-agro-border">
                  <tr>
                    <th className="p-3.5 font-bold">Commodity</th>
                    <th className="p-3.5 font-bold">Season</th>
                    <th className="p-3.5 font-bold">Marketing Year</th>
                    <th className="p-3.5 font-bold text-right">MSP (₹ / Quintal)</th>
                    <th className="p-3.5 font-bold">Authority &amp; Note</th>
                  </tr>
                </thead>
                <tbody>
                  {slicePreviewItems(
                    OFFICIAL_MSP_BENCHMARKS,
                    effectiveSignedIn,
                    MODULE_PREVIEW_LIMITS.mspBenchmarks
                  ).map((m) => (
                    <tr key={m.id} className="border-t border-agro-border bg-agro-card even:bg-agro-surface">
                      <td className="p-3.5 font-bold text-agro-text">{m.crop}</td>
                      <td className="p-3.5 text-agro-muted">{m.season}</td>
                      <td className="p-3.5 tabular-nums text-agro-muted">{m.marketingSeason}</td>
                      <td className="p-3.5 text-right font-bold text-agro-gold tabular-nums">
                        ₹{m.mspInrPerQuintal.toLocaleString('en-IN')}
                      </td>
                      <td className="p-3.5 text-agro-muted">{m.varietyNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {effectiveSignedIn ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {VERIFIED_MARKET_PORTALS.map((portal) => (
                  <article
                    key={portal.id}
                    className="bg-agro-card rounded-2xl p-5 border border-agro-border flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-agro-gold">
                        {portal.source} · {portal.publishedDate}
                      </p>
                      <h3 className="font-display text-lg font-bold text-agro-text">{portal.title}</h3>
                      <p className="text-xs text-agro-muted leading-relaxed">{portal.summary}</p>
                    </div>
                    <a
                      href={portal.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-agro-gold hover:underline"
                    >
                      <span>Open Official Market Feed</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </article>
                ))}
              </div>
            ) : (
              <UnlockKnowledgePrompt
                contextLabel={`Full ${OFFICIAL_MSP_BENCHMARKS.length}-Crop CACP MSP Schedule & Official Govt Market Portals`}
                testId="marketplace-msp-unlock-prompt"
                onLoginClick={() => openMarketUnlock('signin')}
                onCreateAccountClick={() => openMarketUnlock('register')}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};
