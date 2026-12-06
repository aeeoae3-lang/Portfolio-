import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Calculator,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Home,
  IndianRupee,
  NotebookPen,
  Plus,
  RefreshCw,
  Sprout,
  Trash2
} from 'lucide-react';
import type { Crop, FarmRecord, FarmRecordType, SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import {
  ROTATION_CROP_PROFILES,
  VERIFIED_SEED_VARIETIES,
  calculateCropProfit,
  evaluateCropRotationSequence,
  summarizeFarmRecords
} from '../utils/smartFarmingLogic';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import { MODULE_PREVIEW_LIMITS, PendingUnlockTarget, slicePreviewItems } from '../utils/accessControl';

export type SmartTab =
  | 'diary'
  | 'expenses'
  | 'profit'
  | 'rotation'
  | 'calendar'
  | 'varieties'
  | 'records';

const VALID_SMART_TABS: readonly SmartTab[] = [
  'diary',
  'expenses',
  'profit',
  'rotation',
  'calendar',
  'varieties',
  'records'
];

interface SmartFarmingHubProps {
  language: AppLanguage;
  crops: Crop[];
  farmRecords: FarmRecord[];
  onSaveRecord: (raw: Partial<FarmRecord>) => Promise<{ item: FarmRecord; savedRemote: boolean }>;
  onDeleteRecord: (recordId: string) => Promise<{ deletedRemote: boolean }>;
  onNavigate: (section: SectionType) => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  initialTab?: string | null;
  onTabChange?: (tab: SmartTab) => void;
  backSection?: SectionType;
  backLabel?: string;
}

export const SmartFarmingHub: React.FC<SmartFarmingHubProps> = ({
  language,
  crops,
  farmRecords,
  onSaveRecord,
  onDeleteRecord,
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
  const resolvedInitialTab: SmartTab =
    initialTab && (VALID_SMART_TABS as readonly string[]).includes(initialTab)
      ? (initialTab as SmartTab)
      : 'diary';
  const [activeTab, setActiveTab] = useState<SmartTab>(resolvedInitialTab);

  useEffect(() => {
    if (initialTab && (VALID_SMART_TABS as readonly string[]).includes(initialTab)) {
      setActiveTab(initialTab as SmartTab);
    }
  }, [initialTab]);

  // Shared Record CRUD state for Diary, Expense, Calendar, and General Management
  const [editingId, setEditingId] = useState<string | null>(null);
  const [recordType, setRecordType] = useState<FarmRecordType>('diary');
  const [title, setTitle] = useState('');
  const [cropName, setCropName] = useState('Wheat');
  const [season, setSeason] = useState('Rabi');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState('Planned');
  const [amountInr, setAmountInr] = useState('0');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);

  // Filter state for Records list
  const [recordFilter, setRecordFilter] = useState<'all' | FarmRecordType>('all');

  // Crop Profit Calculator state
  const [profitCrop, setProfitCrop] = useState('Soybean');
  const [area, setArea] = useState('2');
  const [areaUnit, setAreaUnit] = useState<'acre' | 'hectare'>('acre');
  const [yieldPerAcre, setYieldPerAcre] = useState('9');
  const [pricePerQtl, setPricePerQtl] = useState('4892');
  const [seedCost, setSeedCost] = useState('3200');
  const [fertCost, setFertCost] = useState('4500');
  const [irrigCost, setIrrigCost] = useState('1500');
  const [protCost, setProtCost] = useState('2800');
  const [laborCost, setLaborCost] = useState('9000');
  const [otherCost, setOtherCost] = useState('1200');

  // Crop Rotation Planner state
  const [kharifCrop, setKharifCrop] = useState('Soybean');
  const [rabiCrop, setRabiCrop] = useState('Wheat');
  const [zaidCrop, setZaidCrop] = useState('Green Gram / Moong');

  // Variety Comparison state
  const [varietyCropFilter, setVarietyCropFilter] = useState<string>('All');
  const [selectedVarietyIds, setSelectedVarietyIds] = useState<string[]>([
    VERIFIED_SEED_VARIETIES[0].id,
    VERIFIED_SEED_VARIETIES[1].id
  ]);

  const summary = useMemo(() => summarizeFarmRecords(farmRecords), [farmRecords]);

  const profitResult = useMemo(
    () =>
      calculateCropProfit({
        cropName: profitCrop,
        area: Number(area) || 0,
        areaUnit,
        expectedYieldQuintalPerAcre: Number(yieldPerAcre) || 0,
        marketPricePerQuintalInr: Number(pricePerQtl) || 0,
        seedCostInr: Number(seedCost) || 0,
        fertilizerCostInr: Number(fertCost) || 0,
        irrigationCostInr: Number(irrigCost) || 0,
        cropProtectionCostInr: Number(protCost) || 0,
        laborAndMachineryCostInr: Number(laborCost) || 0,
        otherCostInr: Number(otherCost) || 0
      }),
    [profitCrop, area, areaUnit, yieldPerAcre, pricePerQtl, seedCost, fertCost, irrigCost, protCost, laborCost, otherCost]
  );

  const rotationEval = useMemo(
    () => evaluateCropRotationSequence(kharifCrop, rabiCrop, zaidCrop),
    [kharifCrop, rabiCrop, zaidCrop]
  );

  const switchTab = (next: SmartTab) => {
    setActiveTab(next);
    onTabChange?.(next);
    setEditingId(null);
    if (next === 'diary') {
      setRecordType('diary');
      setStatus('Logged');
    } else if (next === 'expenses') {
      setRecordType('expense');
      setStatus('Paid');
    } else if (next === 'calendar') {
      setRecordType('calendar');
      setStatus('Planned');
    }
  };

  const resetRecordForm = (targetType: FarmRecordType = recordType) => {
    setEditingId(null);
    setRecordType(targetType);
    setTitle('');
    setAmountInr('0');
    setNotes('');
    setStatus(targetType === 'calendar' ? 'Planned' : 'Completed');
  };

  const startEditRecord = (rec: FarmRecord) => {
    setEditingId(rec.id);
    setRecordType(rec.recordType);
    setTitle(rec.title);
    setCropName(rec.cropName || 'Wheat');
    setSeason(rec.season || 'Rabi');
    setDate(rec.date || new Date().toISOString().slice(0, 10));
    setStatus(rec.status || 'Planned');
    setAmountInr(String(rec.amountInr ?? 0));
    setNotes(rec.notes || '');
    if (rec.recordType === 'diary') setActiveTab('diary');
    else if (rec.recordType === 'expense') setActiveTab('expenses');
    else if (rec.recordType === 'calendar') setActiveTab('calendar');
    else setActiveTab('records');
  };

  const openSmartUnlock = (mode: 'signin' | 'register' = 'signin') => {
    requestUnlock(mode, {
      type: 'section',
      section: 'smart-farming',
      title: 'Smart Farming Hub'
    });
  };

  const handleSaveForm = async (e: React.FormEvent, forcedType?: FarmRecordType) => {
    e.preventDefault();
    if (!effectiveSignedIn) {
      openSmartUnlock('signin');
      return;
    }
    const effectiveType = forcedType || recordType;
    if (!title.trim()) {
      onToast('error', 'Please enter a title or activity description.');
      return;
    }
    setSaving(true);
    try {
      const existing = editingId ? farmRecords.find((r) => r.id === editingId) : undefined;
      const res = await onSaveRecord({
        id: editingId || undefined,
        createdAt: existing?.createdAt,
        recordType: effectiveType,
        title: title.trim(),
        cropName: cropName.trim() || 'General Farm',
        season: season.trim() || 'Annual',
        date,
        status: status.trim() || 'Logged',
        amountInr: Math.max(0, Number(amountInr) || 0),
        notes: notes.trim()
      });
      onToast(
        'success',
        res.savedRemote
          ? `Saved "${res.item.title}" to Firestore.`
          : `Saved "${res.item.title}" locally (sign in to sync to Firestore).`
      );
      resetRecordForm(effectiveType);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save farm record.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteRecord = async (rec: FarmRecord) => {
    if (!effectiveSignedIn) {
      openSmartUnlock('signin');
      return;
    }
    try {
      await onDeleteRecord(rec.id);
      if (editingId === rec.id) resetRecordForm();
      onToast('info', `Deleted "${rec.title}".`);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to delete record.');
    }
  };

  const handleSaveProfitPlan = async () => {
    if (!effectiveSignedIn) {
      openSmartUnlock('signin');
      return;
    }
    setSaving(true);
    try {
      const res = await onSaveRecord({
        recordType: 'profit_plan',
        title: `${profitCrop} Profit Projection (${profitResult.areaInAcres} ac)`,
        cropName: profitCrop,
        season: 'Planned',
        date: new Date().toISOString().slice(0, 10),
        status: profitResult.profitable ? 'Profitable' : 'Loss Warning',
        amountInr: Math.max(0, Math.round(profitResult.netProfitInr)),
        notes: `Est. Gross: ₹${profitResult.grossRevenueInr.toLocaleString('en-IN')}, Total Cost: ₹${profitResult.totalCostInr.toLocaleString('en-IN')}, BCR: ${profitResult.benefitCostRatio}`,
        metricsJson: JSON.stringify(profitResult)
      });
      onToast('success', `Saved "${res.item.title}" to your Farm Records.`);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save profit projection.');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveRotationPlan = async () => {
    if (!effectiveSignedIn) {
      openSmartUnlock('signin');
      return;
    }
    setSaving(true);
    try {
      const seqLabel = [kharifCrop, rabiCrop, zaidCrop].filter(Boolean).join(' -> ');
      const res = await onSaveRecord({
        recordType: 'rotation',
        title: `Rotation Plan: ${seqLabel}`,
        cropName: kharifCrop,
        season: 'Annual Sequence',
        date: new Date().toISOString().slice(0, 10),
        status: rotationEval.rating,
        amountInr: rotationEval.score,
        notes: [...rotationEval.benefits, ...rotationEval.warnings].join(' ')
      });
      onToast('success', `Saved crop rotation sequence "${seqLabel}".`);
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save rotation plan.');
    } finally {
      setSaving(false);
    }
  };

  const filteredRecords = useMemo(() => {
    const base = farmRecords.filter((r) => r.recordType !== 'mandi_log');
    if (recordFilter === 'all') return base;
    return base.filter((r) => r.recordType === recordFilter);
  }, [farmRecords, recordFilter]);

  const varietyCrops = useMemo(
    () => ['All', ...Array.from(new Set(VERIFIED_SEED_VARIETIES.map((v) => v.crop)))],
    []
  );

  const visibleVarieties = useMemo(
    () =>
      varietyCropFilter === 'All'
        ? VERIFIED_SEED_VARIETIES
        : VERIFIED_SEED_VARIETIES.filter((v) => v.crop === varietyCropFilter),
    [varietyCropFilter]
  );

  const comparedVarieties = useMemo(
    () => VERIFIED_SEED_VARIETIES.filter((v) => selectedVarietyIds.includes(v.id)),
    [selectedVarietyIds]
  );

  const toggleCompareVariety = (id: string) => {
    setSelectedVarietyIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev.slice(-2), id]
    );
  };

  const renderRecordList = (items: FarmRecord[], emptyLabel: string) => {
    if (items.length === 0) {
      return (
        <div className="bg-agro-card rounded-2xl p-8 text-center border border-agro-border text-sm text-agro-muted">
          {emptyLabel}
        </div>
      );
    }
    return (
      <div className="space-y-3" data-testid="smart-farming-records-list">
        {items.map((rec) => (
          <div
            key={rec.id}
            className="bg-agro-card rounded-2xl p-4 sm:p-5 border border-agro-border flex flex-col sm:flex-row sm:items-start justify-between gap-4"
          >
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-agro-muted">
                <span className="font-bold uppercase tracking-wider text-agro-gold">
                  {rec.recordType.replace('_', ' ')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{rec.cropName}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{rec.date}</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-agro-text">{rec.status}</span>
              </div>
              <h3 className="text-base font-bold text-agro-text">{rec.title}</h3>
              {rec.notes && (
                <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">{rec.notes}</p>
              )}
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
              {rec.amountInr > 0 && (
                <span className="font-display text-base font-bold text-agro-gold tabular-nums">
                  {rec.recordType === 'rotation'
                    ? `Score ${rec.amountInr}/100`
                    : `₹${rec.amountInr.toLocaleString('en-IN')}`}
                </span>
              )}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEditRecord(rec)}
                  aria-label={`Edit ${rec.title}`}
                  data-testid={`edit-farm-record-${rec.id}`}
                  className="p-2 rounded-lg bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteRecord(rec)}
                  aria-label={`Delete ${rec.title}`}
                  data-testid={`delete-farm-record-${rec.id}`}
                  className="p-2 rounded-lg bg-agro-surface hover:bg-red-900 text-red-300 hover:text-white border border-agro-border transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section
      className="py-8 sm:py-12 bg-agro-bg text-agro-text min-h-[78vh]"
      aria-labelledby="smart-farming-heading"
      data-testid="smart-farming-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate(backSection)}
                data-testid="smart-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-agro-gold" />
                <span>Back to {backLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                data-testid="smart-back-home-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Home className="w-4 h-4 text-agro-gold" />
                <span>Home</span>
              </button>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                Farm Operations, Rotation &amp; Economics
              </p>
              <h1
                id="smart-farming-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-agro-text"
              >
                {t.ecosystemHeaders.smartFarmingTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-agro-muted max-w-2xl">
                {t.ecosystemHeaders.smartFarmingSubtitle}
              </p>
            </div>
          </div>

          <div className="bg-agro-card rounded-2xl px-4 py-2.5 border border-agro-border text-xs flex items-center gap-4 shrink-0 tabular-nums">
            <div>
              <span className="text-agro-muted block">Total Expenses</span>
              <span className="font-bold text-sm text-agro-gold">
                ₹{effectiveSignedIn ? summary.totalExpenseInr.toLocaleString('en-IN') : '0'}
              </span>
            </div>
            <div className="h-7 w-px bg-agro-border" />
            <div>
              <span className="text-agro-muted block">Saved Records</span>
              <span className="font-bold text-sm text-agro-text">
                {effectiveSignedIn ? farmRecords.filter((r) => r.recordType !== 'mandi_log').length : 0}
              </span>
            </div>
          </div>
        </div>

        {/* 7 Sub-Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
          role="tablist"
          aria-label="Smart Farming Hub tools"
        >
          {(
            [
              { id: 'diary', label: 'Farm Diary', icon: NotebookPen },
              { id: 'expenses', label: 'Expense Tracker', icon: IndianRupee },
              { id: 'profit', label: 'Profit Calculator', icon: Calculator },
              { id: 'rotation', label: 'Rotation Planner', icon: RefreshCw },
              { id: 'calendar', label: 'Activity Calendar', icon: Calendar },
              { id: 'varieties', label: 'Seed Varieties', icon: Sprout },
              { id: 'records', label: 'All Farm Records', icon: ClipboardList }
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
                onClick={() => switchTab(tab.id)}
                data-testid={`smart-tab-${tab.id}`}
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
        {/* TAB 1, 2, 5: FARM DIARY / EXPENSE TRACKER / ACTIVITY CALENDAR */}
        {/* ============================================================ */}
        {(activeTab === 'diary' || activeTab === 'expenses' || activeTab === 'calendar') &&
          !effectiveSignedIn && (
            <div className="space-y-6" data-testid="smart-farming-guest-preview">
              <div className="bg-agro-card rounded-3xl p-6 sm:p-8 border border-agro-border space-y-4">
                <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                  Smart Farming Operations Preview
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                  {activeTab === 'diary'
                    ? 'Plot-Level Farm Diary & Field Observation Logbook'
                    : activeTab === 'expenses'
                      ? 'Input Cost & Per-Crop Expense Breakdown Tracker'
                      : 'Seasonal Crop Activity Scheduler & Spray Calendar'}
                </h2>
                <p className="text-xs sm:text-sm text-agro-muted max-w-2xl leading-relaxed">
                  Sign in with your AgroVya account to record daily sowing, irrigation, and fertilizer operations, track plot costs in INR, and sync field schedules safely across sessions.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                    <span className="font-bold text-agro-gold block">Plot Attribution</span>
                    <span className="text-agro-muted mt-1 block">Tag Kharif, Rabi &amp; Zaid crops</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                    <span className="font-bold text-agro-gold block">Cost Ledger</span>
                    <span className="text-agro-muted mt-1 block">Automatic per-crop ₹ analytics</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                    <span className="font-bold text-agro-gold block">Cloud Sync</span>
                    <span className="text-agro-muted mt-1 block">Saved securely to your profile</span>
                  </div>
                </div>
              </div>
              <UnlockKnowledgePrompt
                contextLabel="Smart Farming Diary, Expense Ledger & Activity Scheduler"
                testId="smart-farming-unlock-prompt"
                onLoginClick={() => openSmartUnlock('signin')}
                onCreateAccountClick={() => openSmartUnlock('register')}
              />
            </div>
          )}

        {(activeTab === 'diary' || activeTab === 'expenses' || activeTab === 'calendar') &&
          effectiveSignedIn && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={(e) =>
                void handleSaveForm(
                  e,
                  activeTab === 'diary' ? 'diary' : activeTab === 'expenses' ? 'expense' : 'calendar'
                )
              }
              className="lg:col-span-5 bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-bold text-agro-text">
                  {editingId
                    ? 'Edit Farm Entry'
                    : activeTab === 'diary'
                      ? 'Log Farm Diary Activity'
                      : activeTab === 'expenses'
                        ? 'Add Farm Expense'
                        : 'Schedule Crop Activity'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => resetRecordForm()}
                    className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="sf-title" className="block text-xs font-bold text-agro-text mb-1">
                  {activeTab === 'expenses'
                    ? 'Expense Item / Input Name'
                    : activeTab === 'calendar'
                      ? 'Scheduled Activity'
                      : 'Operation / Observation Title'}
                </label>
                <input
                  id="sf-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  data-testid="smart-record-title-input"
                  placeholder={
                    activeTab === 'expenses'
                      ? 'e.g., DAP + Urea Basal Dose (10 bags)'
                      : activeTab === 'calendar'
                        ? 'e.g., CRI Stage Irrigation'
                        : 'e.g., Wheat Seed Sowing Plot B'
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sf-crop" className="block text-xs font-bold text-agro-text mb-1">
                    Crop
                  </label>
                  <input
                    id="sf-crop"
                    type="text"
                    list="sf-crop-list"
                    value={cropName}
                    onChange={(e) => setCropName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                  <datalist id="sf-crop-list">
                    {crops.slice(0, 80).map((c) => (
                      <option key={c.id} value={c.commonName} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label htmlFor="sf-date" className="block text-xs font-bold text-agro-text mb-1">
                    Date
                  </label>
                  <input
                    id="sf-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sf-season" className="block text-xs font-bold text-agro-text mb-1">
                    Season
                  </label>
                  <select
                    id="sf-season"
                    value={season}
                    onChange={(e) => setSeason(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  >
                    <option value="Kharif">Kharif</option>
                    <option value="Rabi">Rabi</option>
                    <option value="Zaid">Zaid</option>
                    <option value="Perennial">Perennial</option>
                  </select>
                </div>

                {activeTab === 'expenses' ? (
                  <div>
                    <label htmlFor="sf-amount" className="block text-xs font-bold text-agro-text mb-1">
                      Cost (₹ INR)
                    </label>
                    <input
                      id="sf-amount"
                      type="number"
                      min={0}
                      step="1"
                      value={amountInr}
                      onChange={(e) => setAmountInr(e.target.value)}
                      data-testid="smart-record-amount-input"
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                ) : (
                  <div>
                    <label htmlFor="sf-status" className="block text-xs font-bold text-agro-text mb-1">
                      Status
                    </label>
                    <select
                      id="sf-status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    >
                      <option value="Planned">Planned</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label htmlFor="sf-notes" className="block text-xs font-bold text-agro-text mb-1">
                  Field Notes / Quantity Details
                </label>
                <textarea
                  id="sf-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Enter plot block, labour count, weather condition, or input brand..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                data-testid="smart-record-save-btn"
                className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>{saving ? 'Saving...' : editingId ? 'Update Record' : 'Save Farm Record'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              {activeTab === 'expenses' && summary.byCrop.length > 0 && (
                <div className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-3">
                  <h3 className="text-sm font-bold text-agro-gold">Expense Breakdown by Crop</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {summary.byCrop.map((item) => (
                      <div key={item.cropName} className="rounded-xl p-3 bg-agro-surface border border-agro-border">
                        <p className="text-xs text-agro-muted truncate">{item.cropName}</p>
                        <p className="font-bold text-sm text-agro-text tabular-nums">
                          ₹{item.totalInr.toLocaleString('en-IN')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {renderRecordList(
                farmRecords.filter((r) =>
                  activeTab === 'diary'
                    ? r.recordType === 'diary'
                    : activeTab === 'expenses'
                      ? r.recordType === 'expense'
                      : r.recordType === 'calendar'
                ),
                `No ${activeTab} entries saved yet. Use the form on the left to add your first entry.`
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: CROP PROFIT CALCULATOR                                */}
        {/* ============================================================ */}
        {activeTab === 'profit' && !effectiveSignedIn && (
          <div className="space-y-6" data-testid="smart-profit-guest-preview">
            <div className="bg-agro-card rounded-3xl p-6 sm:p-8 border border-agro-border space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                Farm Economics &amp; Benefit-Cost Preview
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                Seasonal Crop Profit &amp; Benefit-Cost Calculator
              </h2>
              <p className="text-xs sm:text-sm text-agro-muted max-w-2xl leading-relaxed">
                Evaluate seed, fertilizer, irrigation, plant protection, and labour expenses against expected yield and market rates to compute net profit, break-even yield, ROI %, and Benefit-Cost Ratio.
              </p>
            </div>
            <UnlockKnowledgePrompt
              contextLabel="Crop Profit & Benefit-Cost Ratio (BCR) Calculator"
              testId="smart-farming-unlock-prompt"
              onLoginClick={() => openSmartUnlock('signin')}
              onCreateAccountClick={() => openSmartUnlock('register')}
            />
          </div>
        )}

        {activeTab === 'profit' && effectiveSignedIn && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 bg-agro-card rounded-3xl p-6 border border-agro-border space-y-4">
              <h2 className="font-display text-xl font-bold text-agro-text">
                Seasonal Crop Profit &amp; Benefit-Cost Calculator
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label htmlFor="profit-crop" className="block text-xs font-bold text-agro-text mb-1">
                    Crop Name
                  </label>
                  <input
                    id="profit-crop"
                    type="text"
                    value={profitCrop}
                    onChange={(e) => setProfitCrop(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="profit-area" className="block text-xs font-bold text-agro-text mb-1">
                    Cultivated Area
                  </label>
                  <input
                    id="profit-area"
                    type="number"
                    min={0.1}
                    step="0.1"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="profit-unit" className="block text-xs font-bold text-agro-text mb-1">
                    Unit
                  </label>
                  <select
                    id="profit-unit"
                    value={areaUnit}
                    onChange={(e) => setAreaUnit(e.target.value as 'acre' | 'hectare')}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  >
                    <option value="acre">Acres</option>
                    <option value="hectare">Hectares</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="profit-yield" className="block text-xs font-bold text-agro-text mb-1">
                    Expected Yield (Quintals / Acre)
                  </label>
                  <input
                    id="profit-yield"
                    type="number"
                    min={0}
                    step="0.5"
                    value={yieldPerAcre}
                    onChange={(e) => setYieldPerAcre(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
                <div>
                  <label htmlFor="profit-price" className="block text-xs font-bold text-agro-text mb-1">
                    Expected Market Rate (₹ / Quintal)
                  </label>
                  <input
                    id="profit-price"
                    type="number"
                    min={0}
                    step="10"
                    value={pricePerQtl}
                    onChange={(e) => setPricePerQtl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                  />
                </div>
              </div>

              <div className="pt-2 border-t border-agro-border">
                <p className="text-xs font-bold uppercase tracking-wider text-agro-gold mb-3">
                  Total Input &amp; Cultivation Costs (₹ for entire plot)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { id: 'c-seed', label: 'Seeds (₹)', val: seedCost, set: setSeedCost },
                    { id: 'c-fert', label: 'Fertilizers (₹)', val: fertCost, set: setFertCost },
                    { id: 'c-irrig', label: 'Irrigation (₹)', val: irrigCost, set: setIrrigCost },
                    { id: 'c-prot', label: 'Plant Protection (₹)', val: protCost, set: setProtCost },
                    { id: 'c-labor', label: 'Labour & Tractor (₹)', val: laborCost, set: setLaborCost },
                    { id: 'c-other', label: 'Harvest & Misc (₹)', val: otherCost, set: setOtherCost }
                  ].map((field) => (
                    <div key={field.id}>
                      <label htmlFor={field.id} className="block text-xs font-semibold text-agro-muted mb-1">
                        {field.label}
                      </label>
                      <input
                        id={field.id}
                        type="number"
                        min={0}
                        value={field.val}
                        onChange={(e) => field.set(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text tabular-nums focus:outline-hidden focus:border-agro-gold"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-agro-card rounded-3xl p-6 border border-agro-border space-y-5" data-testid="profit-result-card">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                  Projected Financial Outcome
                </p>
                <p
                  className={`mt-1 font-display text-3xl sm:text-4xl font-bold tabular-nums ${
                    profitResult.profitable ? 'text-agro-gold' : 'text-red-300'
                  }`}
                >
                  ₹{profitResult.netProfitInr.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-agro-muted mt-0.5">
                  Net {profitResult.profitable ? 'Profit' : 'Loss'} · ROI {profitResult.roiPercent}% · BCR{' '}
                  {profitResult.benefitCostRatio}:1
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-agro-surface border border-agro-border">
                  <dt className="text-agro-muted">Gross Revenue</dt>
                  <dd className="font-bold text-sm text-agro-text mt-0.5 tabular-nums">
                    ₹{profitResult.grossRevenueInr.toLocaleString('en-IN')}
                  </dd>
                </div>
                <div className="p-3 rounded-xl bg-agro-surface border border-agro-border">
                  <dt className="text-agro-muted">Total Input Cost</dt>
                  <dd className="font-bold text-sm text-agro-text mt-0.5 tabular-nums">
                    ₹{profitResult.totalCostInr.toLocaleString('en-IN')}
                  </dd>
                </div>
                <div className="p-3 rounded-xl bg-agro-surface border border-agro-border">
                  <dt className="text-agro-muted">Break-Even Yield</dt>
                  <dd className="font-bold text-sm text-agro-gold mt-0.5 tabular-nums">
                    {profitResult.breakEvenYieldQuintals} qtl
                  </dd>
                </div>
                <div className="p-3 rounded-xl bg-agro-surface border border-agro-border">
                  <dt className="text-agro-muted">Production Cost / qtl</dt>
                  <dd className="font-bold text-sm text-agro-text mt-0.5 tabular-nums">
                    ₹{profitResult.costPerQuintalInr.toLocaleString('en-IN')}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSaveProfitPlan()}
                data-testid="save-profit-plan-btn"
                className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-sm font-bold cursor-pointer transition-colors"
              >
                Save Projection to Farm Records
              </button>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: CROP ROTATION PLANNER                                 */}
        {/* ============================================================ */}
        {activeTab === 'rotation' && !effectiveSignedIn && (
          <div className="space-y-6" data-testid="smart-rotation-guest-preview">
            <div className="bg-agro-card rounded-3xl p-6 sm:p-8 border border-agro-border space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                Botanical Sequence Preview
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                3-Season Botanical Crop Rotation Checker
              </h2>
              <p className="text-xs sm:text-sm text-agro-muted max-w-2xl leading-relaxed">
                Sign in to score Kharif, Rabi, and Zaid crop sequences across {ROTATION_CROP_PROFILES.length} crop profiles for botanical family diversity, biological nitrogen fixation, and pest cycle breaking.
              </p>
            </div>
            <UnlockKnowledgePrompt
              contextLabel="3-Season Botanical Crop Rotation Planner"
              testId="smart-farming-unlock-prompt"
              onLoginClick={() => openSmartUnlock('signin')}
              onCreateAccountClick={() => openSmartUnlock('register')}
            />
          </div>
        )}

        {activeTab === 'rotation' && effectiveSignedIn && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-agro-card rounded-3xl p-6 border border-agro-border space-y-4">
              <h2 className="font-display text-xl font-bold text-agro-text">
                3-Season Botanical Crop Rotation Checker
              </h2>
              <p className="text-xs text-agro-muted">
                Evaluate botanical family diversity, biological nitrogen fixation, and root-zone alternation before finalizing annual sowing plans.
              </p>

              {[
                { id: 'rot-kharif', label: '1. Kharif Crop (Monsoon)', val: kharifCrop, set: setKharifCrop, allowEmpty: false },
                { id: 'rot-rabi', label: '2. Rabi Crop (Winter)', val: rabiCrop, set: setRabiCrop, allowEmpty: false },
                { id: 'rot-zaid', label: '3. Zaid / Summer Catch Crop (Optional)', val: zaidCrop, set: setZaidCrop, allowEmpty: true }
              ].map((slot) => (
                <div key={slot.id}>
                  <label htmlFor={slot.id} className="block text-xs font-bold text-agro-text mb-1">
                    {slot.label}
                  </label>
                  <select
                    id={slot.id}
                    value={slot.val}
                    onChange={(e) => slot.set(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  >
                    {slot.allowEmpty && <option value="">None (Fallow / Green Manure)</option>}
                    {ROTATION_CROP_PROFILES.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name} ({p.family} · {p.nitrogenRole === 'fixer' ? 'N-Fixer' : p.nitrogenRole === 'heavy_feeder' ? 'Heavy N-Feeder' : 'Moderate'})
                      </option>
                    ))}
                  </select>
                </div>
              ))}

              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSaveRotationPlan()}
                data-testid="save-rotation-plan-btn"
                className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-sm font-bold cursor-pointer transition-colors"
              >
                Save Rotation Plan
              </button>
            </div>

            <div className="lg:col-span-7 bg-agro-card rounded-3xl p-6 border border-agro-border space-y-5" data-testid="rotation-evaluation-result">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-agro-border">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Agronomic Rotation Rating
                  </p>
                  <h3 className="font-display text-2xl font-bold text-agro-text">
                    {rotationEval.rating}
                  </h3>
                </div>
                <div className="text-right">
                  <span className="text-xs text-agro-muted block">Rotation Balance Index</span>
                  <span className="font-display text-3xl font-bold text-agro-gold tabular-nums">
                    {rotationEval.score}/100
                  </span>
                </div>
              </div>

              {rotationEval.benefits.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Agronomic Advantages
                  </p>
                  {rotationEval.benefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-agro-text/90">
                      <CheckCircle2 className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              )}

              {rotationEval.warnings.length > 0 && (
                <div className="space-y-2 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Pest &amp; Nutrient Cautions
                  </p>
                  {rotationEval.warnings.map((w, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-agro-text/90">
                      <AlertTriangle className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
                      <span>{w}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 6: SEED VARIETY COMPARISON                               */}
        {/* ============================================================ */}
        {activeTab === 'varieties' && (
          <div className="space-y-6">
            <div className="bg-agro-card rounded-2xl p-4 border border-agro-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {varietyCrops.map((vc) => (
                  <button
                    key={vc}
                    type="button"
                    onClick={() => setVarietyCropFilter(vc)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                      varietyCropFilter === vc
                        ? 'bg-agro-gold text-agro-bg border-agro-gold'
                        : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                    }`}
                  >
                    {vc}
                  </button>
                ))}
              </div>
              <p className="text-xs text-agro-muted">
                Select up to 3 varieties below to compare side by side
              </p>
            </div>

            {effectiveSignedIn && comparedVarieties.length > 0 && (
              <div className="bg-agro-card rounded-3xl border border-agro-border overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-agro-bg text-agro-gold border-b border-agro-border">
                    <tr>
                      <th className="p-3.5 font-bold">Variety</th>
                      <th className="p-3.5 font-bold">Crop &amp; Season</th>
                      <th className="p-3.5 font-bold">Maturity</th>
                      <th className="p-3.5 font-bold">Yield Potential</th>
                      <th className="p-3.5 font-bold">Resistance / Trait</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparedVarieties.map((v) => (
                      <tr key={v.id} className="border-t border-agro-border bg-agro-card even:bg-agro-surface">
                        <td className="p-3.5 font-bold text-agro-gold">{v.varietyName}</td>
                        <td className="p-3.5 text-agro-text">
                          {v.crop} · {v.season}
                        </td>
                        <td className="p-3.5 tabular-nums text-agro-text">{v.maturityDays}</td>
                        <td className="p-3.5 font-semibold tabular-nums text-agro-text">{v.potentialYieldQtlPerHa}</td>
                        <td className="p-3.5 text-agro-muted">
                          {v.resistanceHighlights} — {v.keyTrait}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {slicePreviewItems(
                visibleVarieties,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.seedVarieties
              ).map((v) => {
                const selected = effectiveSignedIn && selectedVarietyIds.includes(v.id);
                return (
                  <div
                    key={v.id}
                    className={`bg-agro-card rounded-2xl p-5 border flex flex-col justify-between gap-4 transition-colors ${
                      selected ? 'border-agro-gold' : 'border-agro-border'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-agro-gold">
                        {v.crop} · {v.season}
                      </p>
                      <h3 className="font-bold text-base text-agro-text">{v.varietyName}</h3>
                      {effectiveSignedIn ? (
                        <>
                          <p className="text-xs text-agro-muted">
                            <strong className="text-agro-text">Maturity:</strong> {v.maturityDays}
                          </p>
                          <p className="text-xs text-agro-muted">
                            <strong className="text-agro-text">Yield:</strong> {v.potentialYieldQtlPerHa}
                          </p>
                          <p className="text-xs text-agro-muted">{v.suitableRegions}</p>
                        </>
                      ) : (
                        <p className="text-xs text-agro-muted">
                          Sign in to view maturity days, yield potential, disease resistance &amp; agro-climatic suitability.
                        </p>
                      )}
                    </div>
                    {effectiveSignedIn ? (
                      <button
                        type="button"
                        onClick={() => toggleCompareVariety(v.id)}
                        className={`w-full py-2 rounded-xl text-xs font-bold border cursor-pointer transition-colors ${
                          selected
                            ? 'bg-agro-gold text-agro-bg border-agro-gold'
                            : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                        }`}
                      >
                        {selected ? 'Selected for Comparison' : 'Compare Variety'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openSmartUnlock('signin')}
                        className="w-full py-2 rounded-xl text-xs font-bold border bg-agro-surface text-agro-gold border-agro-border hover:border-agro-gold/60 cursor-pointer transition-colors"
                      >
                        Login to Compare Specs
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                contextLabel={`All ${VERIFIED_SEED_VARIETIES.length} Verified Seed Varieties & Side-by-Side Comparison`}
                testId="smart-varieties-unlock-prompt"
                onLoginClick={() => openSmartUnlock('signin')}
                onCreateAccountClick={() => openSmartUnlock('register')}
              />
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 7: ALL FARM RECORDS MANAGEMENT                           */}
        {/* ============================================================ */}
        {activeTab === 'records' && !effectiveSignedIn && (
          <div className="space-y-6" data-testid="smart-records-guest-preview">
            <UnlockKnowledgePrompt
              contextLabel="Personal Farm Records, Diary, Expenses & Profit Archives"
              testId="smart-farming-unlock-prompt"
              onLoginClick={() => openSmartUnlock('signin')}
              onCreateAccountClick={() => openSmartUnlock('register')}
            />
          </div>
        )}

        {activeTab === 'records' && effectiveSignedIn && (
          <div className="space-y-4">
            <div className="bg-agro-card rounded-2xl p-4 border border-agro-border flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: 'All Records' },
                    { id: 'diary', label: 'Diary' },
                    { id: 'expense', label: 'Expenses' },
                    { id: 'calendar', label: 'Calendar' },
                    { id: 'rotation', label: 'Rotations' },
                    { id: 'profit_plan', label: 'Profit Plans' }
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setRecordFilter(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer border transition-colors ${
                      recordFilter === f.id
                        ? 'bg-agro-gold text-agro-bg border-agro-gold'
                        : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <span className="text-xs font-semibold text-agro-muted tabular-nums">
                {filteredRecords.length} record(s)
              </span>
            </div>

            {renderRecordList(
              filteredRecords,
              'No farm records saved yet. Create Diary, Expense, Rotation, or Profit entries from the tabs above.'
            )}
          </div>
        )}
      </div>
    </section>
  );
};
