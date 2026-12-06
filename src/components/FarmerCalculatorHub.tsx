import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Droplets,
  FlaskConical,
  AlertTriangle,
  Home,
  RotateCcw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  X
} from 'lucide-react';
import { Crop, SectionType } from '../types';
import { AppLanguage, SUPPORTED_LANGUAGES } from '../utils/i18n';
import {
  CALCULATOR_CATEGORIES,
  CalculationOutcome,
  FarmerCalculatorDefinition,
  calculateFarmerResult,
  getCalculatorById,
  searchCalculators
} from '../utils/farmerCalculators';
import {
  CalculatorCategoryId,
  CalculatorId,
  getCalculatorHubUi,
  pickText
} from '../utils/farmerCalculatorI18n';
import {
  buildCropPresets,
  buildPresetPatchForCalculator,
  ParsedCropPreset
} from '../utils/farmerCropPresets';
import { BrandLogo } from './BrandLogo';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import type { PendingUnlockTarget } from '../utils/accessControl';

interface FarmerCalculatorHubProps {
  crops?: Crop[];
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onNavigate: (section: SectionType) => void;
  initialCategory?: CalculatorCategoryId | 'all';
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  backSection?: SectionType;
  backLabel?: string;
}

const CATEGORY_ICONS: Record<
  CalculatorCategoryId,
  React.ComponentType<{ className?: string }>
> = {
  'seeds-sowing': Sprout,
  'fertilizers-nutrients': FlaskConical,
  'crop-protection': ShieldCheck,
  'irrigation-water': Droplets
};

function buildInitialFieldValues(def: FarmerCalculatorDefinition): {
  values: Record<string, string>;
  units: Record<string, string>;
} {
  const values: Record<string, string> = {};
  const units: Record<string, string> = {};
  for (const field of def.inputs) {
    values[field.key] = field.defaultValue;
    if (field.unitOptions && field.defaultUnit) {
      units[field.key] = field.defaultUnit;
    }
  }
  return { values, units };
}

function buildBlankFieldValues(def: FarmerCalculatorDefinition): {
  values: Record<string, string>;
  units: Record<string, string>;
} {
  const values: Record<string, string> = {};
  const units: Record<string, string> = {};
  for (const field of def.inputs) {
    values[field.key] = field.selectOptions ? field.defaultValue : '';
    if (field.unitOptions && field.defaultUnit) {
      units[field.key] = field.defaultUnit;
    }
  }
  return { values, units };
}

export const FarmerCalculatorHub: React.FC<FarmerCalculatorHubProps> = ({
  crops = [],
  language,
  onChangeLanguage,
  onNavigate,
  initialCategory = 'all',
  isSignedIn,
  onRequestUnlock,
  backSection = 'farmer',
  backLabel
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? authCtx.isAuthenticated;
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const ui = getCalculatorHubUi(language);
  const initialCalcId: CalculatorId =
    initialCategory !== 'all'
      ? searchCalculators('', language, initialCategory)[0]?.id || 'seed-rate'
      : 'seed-rate';

  const [selectedCategory, setSelectedCategory] = useState<CalculatorCategoryId | 'all'>(
    initialCategory
  );
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCalculatorId, setActiveCalculatorId] = useState<CalculatorId>(initialCalcId);
  const [selectedCropId, setSelectedCropId] = useState<string>('custom');

  const initialDef = getCalculatorById(initialCalcId);
  const initialState = buildInitialFieldValues(initialDef);

  const [inputValues, setInputValues] = useState<Record<string, string>>(initialState.values);
  const [unitSelections, setUnitSelections] = useState<Record<string, string>>(initialState.units);
  const [hasCalculated, setHasCalculated] = useState<boolean>(true);
  const [lastOutcome, setLastOutcome] = useState<CalculationOutcome | null>(() =>
    calculateFarmerResult(initialCalcId, initialState.values, initialState.units, language)
  );

  const activeCalculator = useMemo(
    () => getCalculatorById(activeCalculatorId),
    [activeCalculatorId]
  );

  const cropPresets = useMemo(() => buildCropPresets(crops), [crops]);
  const selectedCropPreset: ParsedCropPreset | null = useMemo(
    () => cropPresets.find(p => p.cropId === selectedCropId) || null,
    [cropPresets, selectedCropId]
  );
  const selectedCropPatch = useMemo(
    () =>
      selectedCropPreset
        ? buildPresetPatchForCalculator(
            activeCalculator.id,
            activeCalculator.categoryId,
            selectedCropPreset
          )
        : null,
    [selectedCropPreset, activeCalculator]
  );

  const filteredCalculators = useMemo(
    () => searchCalculators(searchQuery, language, selectedCategory),
    [searchQuery, language, selectedCategory]
  );

  // Recompute displayed result in active language cleanly when language changes
  const displayedOutcome = useMemo(() => {
    if (!hasCalculated) return null;
    if (lastOutcome && !lastOutcome.ok) {
      return calculateFarmerResult(activeCalculatorId, inputValues, unitSelections, language);
    }
    return calculateFarmerResult(activeCalculatorId, inputValues, unitSelections, language);
  }, [hasCalculated, lastOutcome, activeCalculatorId, inputValues, unitSelections, language]);

  const applyCalculatorWithCrop = (
    calc: FarmerCalculatorDefinition,
    cropPreset: ParsedCropPreset | null
  ) => {
    const defaults = buildInitialFieldValues(calc);
    let nextValues = defaults.values;
    let nextUnits = defaults.units;

    if (cropPreset) {
      const patch = buildPresetPatchForCalculator(calc.id, calc.categoryId, cropPreset);
      if (patch.appliedFromCrop) {
        nextValues = { ...nextValues, ...patch.values };
        nextUnits = { ...nextUnits, ...patch.units };
      }
    }

    setInputValues(nextValues);
    setUnitSelections(nextUnits);
    setHasCalculated(true);
    setLastOutcome(calculateFarmerResult(calc.id, nextValues, nextUnits, language));
  };

  const selectCalculator = (calc: FarmerCalculatorDefinition) => {
    setActiveCalculatorId(calc.id);
    applyCalculatorWithCrop(calc, selectedCropPreset);
  };

  const handleCropPresetChange = (nextCropId: string) => {
    setSelectedCropId(nextCropId);
    const nextPreset = cropPresets.find(p => p.cropId === nextCropId) || null;
    applyCalculatorWithCrop(activeCalculator, nextPreset);
  };

  const handleCategorySelect = (catId: CalculatorCategoryId | 'all') => {
    setSelectedCategory(catId);
    if (catId !== 'all') {
      const firstInCat = searchCalculators(searchQuery, language, catId)[0];
      if (firstInCat && activeCalculator.categoryId !== catId) {
        selectCalculator(firstInCat);
      }
    }
  };

  useEffect(() => {
    setSelectedCategory(initialCategory);
    if (initialCategory !== 'all') {
      const firstInCat = searchCalculators('', language, initialCategory)[0];
      if (firstInCat) {
        setActiveCalculatorId(firstInCat.id);
        applyCalculatorWithCrop(firstInCat, selectedCropPreset);
      }
    }
  }, [initialCategory]);

  const handleCalculate = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const res = calculateFarmerResult(activeCalculatorId, inputValues, unitSelections, language);
    setHasCalculated(true);
    setLastOutcome(res);
  };

  const handleReset = () => {
    const blank = buildBlankFieldValues(activeCalculator);
    setSelectedCropId('custom');
    setInputValues(blank.values);
    setUnitSelections(blank.units);
    setHasCalculated(false);
    setLastOutcome(null);
  };

  const handleApplyExample = (exampleIdx: 0 | 1) => {
    setSelectedCropId('custom');
    const example = activeCalculator.examples[exampleIdx];
    const nextValues = { ...buildInitialFieldValues(activeCalculator).values, ...example.values };
    const nextUnits = { ...buildInitialFieldValues(activeCalculator).units, ...example.units };
    setInputValues(nextValues);
    setUnitSelections(nextUnits);
    setHasCalculated(true);
    setLastOutcome(calculateFarmerResult(activeCalculatorId, nextValues, nextUnits, language));
  };

  const activeCategoryMeta = CALCULATOR_CATEGORIES.find(
    c => c.id === activeCalculator.categoryId
  )!;
  const ActiveCategoryIcon = CATEGORY_ICONS[activeCalculator.categoryId];

  return (
    <section
      className="py-8 sm:py-12 bg-agro-bg text-agro-text min-h-screen"
      aria-labelledby="farmer-calculator-hub-heading"
      data-testid="farmer-calculator-hub"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Top Breadcrumb + Language Quick Switch + Back to Dashboard/Farmer Corner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate(backSection)}
              data-testid="calc-back-farmer-btn"
              className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-agro-gold" />
              <span>{backLabel ? `Back to ${backLabel}` : ui.backToFarmerCorner}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              data-testid="calc-back-home-btn"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4 text-agro-gold" />
              <span>Home</span>
            </button>
          </div>

          <div
            className="inline-flex items-center gap-1 bg-agro-card border border-agro-border rounded-xl p-1 self-start sm:self-auto"
            role="group"
            aria-label="Calculator Hub language"
          >
            {SUPPORTED_LANGUAGES.map(langOpt => {
              const active = language === langOpt.code;
              return (
                <button
                  key={langOpt.code}
                  type="button"
                  onClick={() => onChangeLanguage(langOpt.code)}
                  data-testid={`calc-lang-${langOpt.code}`}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-agro-gold text-agro-bg'
                      : 'text-agro-muted hover:text-agro-text hover:bg-agro-hover'
                  }`}
                >
                  {langOpt.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hero / Header Banner */}
        <div className="bg-agro-card text-agro-text rounded-3xl p-6 sm:p-8 border border-agro-border shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-2">
                <BrandLogo size="sm" alt="AgroVya official brand logo" />
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-agro-gold">
                  {ui.kicker}
                </p>
              </div>
              <h1
                id="farmer-calculator-hub-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-agro-text tracking-tight flex items-center gap-3"
              >
                <Calculator className="w-7 h-7 sm:w-8 sm:h-8 text-agro-gold shrink-0" />
                <span>{ui.title}</span>
              </h1>
              <p className="mt-2 text-sm sm:text-base text-agro-muted leading-relaxed">
                {ui.subtitle}
              </p>
            </div>

            {/* Live Search Box */}
            <div className="w-full lg:w-[420px] shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-agro-gold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchPlaceholder}
                  data-testid="calculator-search-input"
                  className="w-full pl-10 pr-9 py-3 rounded-xl bg-agro-surface text-agro-text placeholder:text-agro-muted/65 text-xs sm:text-sm font-medium border border-agro-border focus:outline-hidden focus:border-agro-gold"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={ui.clearSearch}
                    data-testid="calculator-search-clear"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-agro-muted hover:text-agro-text cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Category Cards (STRICTLY ONLY THESE 4 CATEGORIES) */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-agro-gold">
              {ui.categoriesHeading}
            </h2>
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              data-testid="calc-category-all"
              aria-pressed={selectedCategory === 'all'}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-agro-gold text-agro-bg border-agro-gold'
                  : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover'
              }`}
            >
              {ui.allCategoriesLabel} (19)
            </button>
          </div>

          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
            data-testid="calculator-category-cards"
          >
            {CALCULATOR_CATEGORIES.map(category => {
              const Icon = CATEGORY_ICONS[category.id];
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategorySelect(isSelected ? 'all' : category.id)}
                  aria-pressed={isSelected}
                  data-testid={`calc-category-card-${category.id}`}
                  className={`text-left rounded-2xl p-4 sm:p-5 border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                    isSelected
                      ? 'bg-agro-hover text-agro-text border-agro-gold shadow-md'
                      : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-agro-gold text-agro-bg'
                          : 'bg-agro-surface text-agro-gold border border-agro-border'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono tabular-nums font-bold text-agro-gold">
                      {category.calculatorIds.length} {ui.calculatorsCountSuffix}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-agro-text">
                      {pickText(category.title, language)}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed line-clamp-2 text-agro-muted">
                      {pickText(category.shortDesc, language)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Calculator List + Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Searchable / Filtered Calculators List */}
          <div className="lg:col-span-4 bg-agro-card rounded-2xl border border-agro-border p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-agro-border">
              <h2 className="text-sm font-bold text-agro-text">
                {ui.calculatorsHeading} ({filteredCalculators.length})
              </h2>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                >
                  {ui.showAllBtn}
                </button>
              )}
            </div>

            {filteredCalculators.length === 0 ? (
              <div className="py-8 px-3 text-center space-y-2.5" data-testid="calculator-empty-search">
                <Search className="w-8 h-8 text-agro-gold/60 mx-auto" />
                <p className="text-sm font-bold text-agro-text">{ui.noSearchMatchTitle}</p>
                <p className="text-xs text-agro-muted leading-relaxed">{ui.noSearchMatchDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-1 px-4 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold cursor-pointer"
                >
                  {ui.showAllBtn}
                </button>
              </div>
            ) : (
              <div
                className="space-y-1.5 max-h-[300px] lg:max-h-[740px] overflow-y-auto pr-0.5"
                data-testid="calculator-list"
              >
                {filteredCalculators.map(calc => {
                  const isActive = calc.id === activeCalculatorId;
                  const CatIcon = CATEGORY_ICONS[calc.categoryId];
                  const catTitle = pickText(
                    CALCULATOR_CATEGORIES.find(c => c.id === calc.categoryId)!.title,
                    language
                  );
                  return (
                    <button
                      key={calc.id}
                      type="button"
                      onClick={() => selectCalculator(calc)}
                      data-testid={`calculator-item-${calc.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-2.5 ${
                        isActive
                          ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-2xs'
                          : 'bg-agro-surface hover:bg-agro-hover text-agro-text border-agro-border hover:border-agro-gold/60'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            isActive
                              ? 'bg-agro-bg/15 text-agro-bg'
                              : 'bg-agro-card text-agro-gold border border-agro-border'
                          }`}
                        >
                          <CatIcon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold leading-snug">
                            {pickText(calc.title, language)}
                          </div>
                          <div
                            className={`text-[11px] mt-0.5 font-medium ${
                              isActive ? 'text-agro-bg/80' : 'text-agro-muted'
                            }`}
                          >
                            {catTitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                          isActive ? 'text-agro-bg' : 'text-agro-muted'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Column: Active Calculator Form + Results + Formula + Steps + Safety Notice */}
          <div className="lg:col-span-8 space-y-5">
            <div
              className="bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-7 space-y-6"
              data-testid="calculator-workspace"
            >
              {/* Active Calculator Title Bar */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-agro-border">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                    <ActiveCategoryIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                      {pickText(activeCategoryMeta.title, language)} · {ui.activeCalculatorBadge}
                    </p>
                    <h2
                      className="font-display text-xl sm:text-2xl font-bold text-agro-text mt-0.5"
                      data-testid="active-calculator-title"
                    >
                      {pickText(activeCalculator.title, language)}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-agro-muted leading-relaxed">
                      {pickText(activeCalculator.shortDesc, language)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Guest Preview vs Full Interactive Calculator Workspace */}
              {!effectiveSignedIn ? (
                <div className="space-y-5" data-testid="calculator-guest-preview">
                  <div className="bg-agro-surface rounded-2xl p-4 sm:p-5 border border-agro-border space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                      Calculator Input Scope Preview ({activeCalculator.inputs.length} Parameters)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeCalculator.inputs.map(field => (
                        <span
                          key={field.key}
                          className="px-3 py-1.5 rounded-xl bg-agro-card border border-agro-border text-xs font-semibold text-agro-text"
                        >
                          {pickText(field.label, language)}
                        </span>
                      ))}
                    </div>
                    <p className="text-xs text-agro-muted leading-relaxed">
                      Includes crop-specific presets, unit conversions, step-by-step calculation formulas, and ICAR safety advisories after sign-in.
                    </p>
                  </div>

                  <UnlockKnowledgePrompt
                    contextLabel={pickText(activeCalculator.title, language)}
                    testId="calculator-unlock-prompt"
                    onLoginClick={() =>
                      requestUnlock('signin', {
                        type: 'section',
                        section: 'calculators',
                        title: pickText(activeCalculator.title, language)
                      })
                    }
                    onCreateAccountClick={() =>
                      requestUnlock('register', {
                        type: 'section',
                        section: 'calculators',
                        title: pickText(activeCalculator.title, language)
                      })
                    }
                  />
                </div>
              ) : (
                <>
                  {/* Configurable Crop-Specific Recommendation + Worked Examples */}
                  <div className="bg-agro-surface rounded-2xl p-4 border border-agro-border space-y-4">
                {cropPresets.length > 0 && (
                  <div className="space-y-2">
                    <label
                      htmlFor="calc-crop-preset-select"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-agro-gold"
                    >
                      <Sprout className="w-3.5 h-3.5 text-agro-gold" />
                      <span>{ui.cropConfig.heading}</span>
                    </label>
                    <select
                      id="calc-crop-preset-select"
                      value={selectedCropId}
                      onChange={e => handleCropPresetChange(e.target.value)}
                      data-testid="calc-crop-preset-select"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-agro-bg border border-agro-border text-xs sm:text-sm font-bold text-agro-text focus:outline-hidden focus:border-agro-gold"
                    >
                      <option value="custom">{ui.cropConfig.customManualOption}</option>
                      {cropPresets.map(preset => (
                        <option key={preset.cropId} value={preset.cropId}>
                          {preset.commonName} ({preset.cropCategory} · {preset.season})
                        </option>
                      ))}
                    </select>

                    {selectedCropPreset && selectedCropPatch && (
                      <div
                        className="bg-agro-card rounded-xl p-3.5 border border-agro-border space-y-2.5"
                        data-testid="calc-crop-reference-panel"
                      >
                        <div className="text-xs font-bold text-agro-gold">
                          {selectedCropPatch.noteType === 'crop-protection-manual'
                            ? ui.cropConfig.cropProtectionManualNotice
                            : selectedCropPatch.appliedFromCrop
                              ? ui.cropConfig.appliedBadge
                              : ui.cropConfig.referenceOnlyBadge}
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div className="bg-agro-surface border border-agro-border/60 rounded-lg p-2">
                            <dt className="font-bold text-agro-muted">{ui.cropConfig.refSeedRate}</dt>
                            <dd className="font-semibold text-agro-text mt-0.5">{selectedCropPreset.rawSeedRate}</dd>
                          </div>
                          <div className="bg-agro-surface border border-agro-border/60 rounded-lg p-2">
                            <dt className="font-bold text-agro-muted">{ui.cropConfig.refSpacing}</dt>
                            <dd className="font-semibold text-agro-text mt-0.5">{selectedCropPreset.rawSpacing}</dd>
                          </div>
                          <div className="bg-agro-surface border border-agro-border/60 rounded-lg p-2">
                            <dt className="font-bold text-agro-muted">{ui.cropConfig.refNpk}</dt>
                            <dd className="font-semibold text-agro-text mt-0.5">{selectedCropPreset.rawFertilizer}</dd>
                          </div>
                          <div className="bg-agro-surface border border-agro-border/60 rounded-lg p-2">
                            <dt className="font-bold text-agro-muted">{ui.cropConfig.refWater}</dt>
                            <dd className="font-semibold text-agro-text mt-0.5">
                              {selectedCropPreset.rawWaterRequirement &&
                              selectedCropPreset.rawIrrigation &&
                              selectedCropPreset.rawWaterRequirement !== selectedCropPreset.rawIrrigation
                                ? `${selectedCropPreset.rawWaterRequirement} — ${selectedCropPreset.rawIrrigation}`
                                : selectedCropPreset.rawIrrigation || selectedCropPreset.rawWaterRequirement}
                            </dd>
                          </div>
                        </dl>
                        <p className="text-[11px] font-semibold text-agro-text bg-agro-gold/15 border border-agro-gold/45 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-agro-gold shrink-0 mt-0.5" />
                          <span>{ui.cropConfig.localWarning}</span>
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-agro-gold">
                    <Sparkles className="w-3.5 h-3.5 text-agro-gold" />
                    <span>{ui.examplesHeading}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCalculator.examples.map(ex => (
                      <button
                        key={ex.index}
                        type="button"
                        onClick={() => handleApplyExample(ex.index)}
                        data-testid={`calc-example-btn-${ex.index}`}
                        className="px-3.5 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text hover:text-agro-gold border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <span>{ui.loadExampleLabel}:</span>
                        <span>{pickText(ex.title, language)}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Inputs Form */}
              <form onSubmit={handleCalculate} className="space-y-5">
                <h3 className="text-sm font-bold text-agro-text">{ui.inputsHeading}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeCalculator.inputs.map(field => {
                    const value = inputValues[field.key] ?? '';
                    const selectedUnit = unitSelections[field.key] ?? field.defaultUnit ?? '';
                    return (
                      <div key={field.key} className="space-y-1.5">
                        <label
                          htmlFor={`calc-input-${field.key}`}
                          className="block text-xs font-bold text-agro-muted"
                        >
                          {pickText(field.label, language)}
                        </label>

                        {field.selectOptions ? (
                          <select
                            id={`calc-input-${field.key}`}
                            value={value}
                            onChange={e =>
                              setInputValues(prev => ({ ...prev, [field.key]: e.target.value }))
                            }
                            data-testid={`calc-field-${field.key}`}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm font-medium text-agro-text focus:outline-hidden focus:border-agro-gold"
                          >
                            {field.selectOptions.map(opt => (
                              <option key={opt.value} value={opt.value}>
                                {pickText(opt.label, language)}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <div className="flex items-stretch gap-2">
                            <input
                              id={`calc-input-${field.key}`}
                              type="number"
                              inputMode="decimal"
                              step={field.step || 'any'}
                              min={field.min}
                              max={field.max}
                              value={value}
                              onChange={e =>
                                setInputValues(prev => ({ ...prev, [field.key]: e.target.value }))
                              }
                              placeholder={field.placeholder}
                              data-testid={`calc-field-${field.key}`}
                              className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-sm font-mono tabular-nums font-semibold text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                            />
                            {field.unitOptions && (
                              <select
                                aria-label={`${pickText(field.label, language)} unit`}
                                value={selectedUnit}
                                onChange={e =>
                                  setUnitSelections(prev => ({
                                    ...prev,
                                    [field.key]: e.target.value
                                  }))
                                }
                                data-testid={`calc-unit-${field.key}`}
                                className="px-2.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border text-xs font-bold text-agro-gold focus:outline-hidden focus:border-agro-gold shrink-0"
                              >
                                {field.unitOptions.map(u => (
                                  <option key={u.value} value={u.value}>
                                    {pickText(u.label, language)}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Calculate & Reset Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    data-testid="calc-submit-btn"
                    className="px-6 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>{ui.calculateBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    data-testid="calc-reset-btn"
                    className="px-5 py-3 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-agro-gold" />
                    <span>{ui.resetBtn}</span>
                  </button>
                </div>
              </form>

              {/* Result Display Area */}
              {!displayedOutcome ? (
                <div
                  className="bg-agro-surface rounded-2xl border border-agro-border p-6 text-center space-y-2"
                  data-testid="calc-empty-result"
                >
                  <Calculator className="w-8 h-8 text-agro-gold mx-auto" />
                  <h3 className="text-base font-bold text-agro-text">{ui.emptyPromptTitle}</h3>
                  <p className="text-xs sm:text-sm text-agro-muted max-w-lg mx-auto">
                    {ui.emptyPromptDesc}
                  </p>
                </div>
              ) : !displayedOutcome.ok ? (
                <div
                  className="bg-red-950/60 rounded-2xl border border-red-400/45 p-4 flex items-start gap-3 text-red-100"
                  role="alert"
                  data-testid="calc-error-banner"
                >
                  <AlertTriangle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-semibold">{displayedOutcome.error}</p>
                </div>
              ) : (
                <div className="space-y-5 pt-2" data-testid="calc-result-panel">
                  {/* Primary Result Banner */}
                  <div className="bg-agro-bg text-agro-text rounded-2xl p-5 sm:p-6 border border-agro-gold/60">
                    <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                      {ui.resultsHeading} · {displayedOutcome.primaryMetric.label}
                    </p>
                    <div
                      className="mt-1.5 font-mono tabular-nums text-2xl sm:text-4xl font-bold text-agro-text"
                      data-testid="calc-primary-value"
                    >
                      {displayedOutcome.primaryMetric.value}
                    </div>
                    {displayedOutcome.primaryMetric.sublabel && (
                      <p className="mt-1.5 text-xs sm:text-sm text-agro-muted font-medium">
                        {displayedOutcome.primaryMetric.sublabel}
                      </p>
                    )}
                  </div>

                  {/* Secondary Metrics Grid */}
                  {displayedOutcome.secondaryMetrics.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {displayedOutcome.secondaryMetrics.map((metric, idx) => (
                        <div
                          key={idx}
                          className="bg-agro-surface rounded-2xl p-4 border border-agro-border"
                        >
                          <div className="text-xs font-semibold text-agro-muted">
                            {metric.label}
                          </div>
                          <div className="mt-1 font-mono tabular-nums text-base sm:text-lg font-bold text-agro-gold">
                            {metric.value}
                          </div>
                          {metric.sublabel && (
                            <div className="mt-0.5 text-[11px] font-mono tabular-nums text-agro-muted">
                              {metric.sublabel}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Formula + Step-by-Step Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-agro-surface rounded-2xl p-4 sm:p-5 border border-agro-border space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-agro-gold">
                        <BookOpen className="w-4 h-4 text-agro-gold" />
                        <span>{ui.formulaHeading}</span>
                      </div>
                      <p
                        className="font-mono text-xs sm:text-sm text-agro-text leading-relaxed break-words"
                        data-testid="calc-formula-text"
                      >
                        {displayedOutcome.formula}
                      </p>
                    </div>

                    <div className="bg-agro-surface rounded-2xl p-4 sm:p-5 border border-agro-border space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-agro-gold">
                        <CheckCircle2 className="w-4 h-4 text-agro-gold" />
                        <span>{ui.stepsHeading}</span>
                      </div>
                      <ul
                        className="space-y-1.5 text-xs sm:text-sm text-agro-text font-mono tabular-nums"
                        data-testid="calc-steps-list"
                      >
                        {displayedOutcome.steps.map((step, idx) => (
                          <li key={idx} className="leading-relaxed">
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Safety & Agronomic Advisory Box */}
                  <div
                    className={`rounded-2xl p-4 sm:p-5 border flex items-start gap-3 ${
                      activeCalculator.safetyType === 'pesticide-label'
                        ? 'bg-agro-gold/15 border-agro-gold/55 text-agro-text'
                        : 'bg-agro-surface border-agro-border text-agro-text'
                    }`}
                    data-testid="calc-safety-advisory"
                  >
                    {activeCalculator.safetyType === 'pesticide-label' ? (
                      <ShieldAlert className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                    ) : (
                      <ShieldCheck className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                        {ui.advisoryHeading}
                      </div>
                      <p className="text-xs sm:text-sm text-agro-text/90 leading-relaxed">
                        {displayedOutcome.advisoryNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
