import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  Droplets,
  FlaskConical,
  AlertTriangle,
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

interface FarmerCalculatorHubProps {
  crops?: Crop[];
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onNavigate: (section: SectionType) => void;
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
  onNavigate
}) => {
  const ui = getCalculatorHubUi(language);
  const [selectedCategory, setSelectedCategory] = useState<CalculatorCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCalculatorId, setActiveCalculatorId] = useState<CalculatorId>('seed-rate');
  const [selectedCropId, setSelectedCropId] = useState<string>('custom');

  const initialDef = getCalculatorById('seed-rate');
  const initialState = buildInitialFieldValues(initialDef);

  const [inputValues, setInputValues] = useState<Record<string, string>>(initialState.values);
  const [unitSelections, setUnitSelections] = useState<Record<string, string>>(initialState.units);
  const [hasCalculated, setHasCalculated] = useState<boolean>(true);
  const [lastOutcome, setLastOutcome] = useState<CalculationOutcome | null>(() =>
    calculateFarmerResult('seed-rate', initialState.values, initialState.units, language)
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
      className="py-8 sm:py-12 bg-[#F5F3E8] min-h-screen"
      aria-labelledby="farmer-calculator-hub-heading"
      data-testid="farmer-calculator-hub"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Top Breadcrumb + Language Quick Switch + Back to Farmer Corner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate('farmer')}
            data-testid="calc-back-farmer-btn"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#174D35] hover:text-[#103826] self-start cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{ui.backToFarmerCorner}</span>
          </button>

          <div
            className="inline-flex items-center gap-1 bg-white border border-[#E5E8DD] rounded-xl p-1 self-start sm:self-auto"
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
                      ? 'bg-[#174D35] text-white'
                      : 'text-[#26352D]/75 hover:bg-[#F5F3E8]'
                  }`}
                >
                  {langOpt.nativeLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hero / Header Banner (Green & White Agrovya Theme) */}
        <div className="bg-[#174D35] text-white rounded-3xl p-6 sm:p-8 border border-[#256347] shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D9A441] mb-1.5">
                {ui.kicker}
              </p>
              <h1
                id="farmer-calculator-hub-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight flex items-center gap-3"
              >
                <Calculator className="w-7 h-7 sm:w-8 sm:h-8 text-[#D9A441] shrink-0" />
                <span>{ui.title}</span>
              </h1>
              <p className="mt-2 text-sm sm:text-base text-[#F5F3E8]/85 leading-relaxed">
                {ui.subtitle}
              </p>
            </div>

            {/* Live Search Box */}
            <div className="w-full lg:w-[420px] shrink-0">
              <div className="relative">
                <Search className="w-4 h-4 text-[#174D35]/70 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={ui.searchPlaceholder}
                  aria-label={ui.searchPlaceholder}
                  data-testid="calculator-search-input"
                  className="w-full pl-10 pr-9 py-3 rounded-xl bg-white text-[#26352D] placeholder-[#26352D]/50 text-xs sm:text-sm font-medium border border-white/20 focus:outline-hidden focus:ring-2 focus:ring-[#D9A441]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label={ui.clearSearch}
                    data-testid="calculator-search-clear"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#26352D]/50 hover:text-[#26352D] cursor-pointer"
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
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#26352D]/70">
              {ui.categoriesHeading}
            </h2>
            <button
              type="button"
              onClick={() => handleCategorySelect('all')}
              data-testid="calc-category-all"
              aria-pressed={selectedCategory === 'all'}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#174D35] text-white border-[#174D35]'
                  : 'bg-white text-[#26352D] border-[#E5E8DD] hover:border-[#72A85B]'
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
                      ? 'bg-[#174D35] text-white border-[#174D35] shadow-md'
                      : 'bg-white text-[#26352D] border-[#E5E8DD] hover:border-[#72A85B] shadow-2xs'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-white/15 text-[#D9A441]'
                          : 'bg-[#174D35]/10 text-[#174D35]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-mono tabular-nums font-bold ${
                        isSelected ? 'text-[#D9A441]' : 'text-[#174D35]'
                      }`}
                    >
                      {category.calculatorIds.length} {ui.calculatorsCountSuffix}
                    </span>
                  </div>

                  <div>
                    <h3
                      className={`text-base font-bold ${
                        isSelected ? 'text-white' : 'text-[#26352D]'
                      }`}
                    >
                      {pickText(category.title, language)}
                    </h3>
                    <p
                      className={`mt-1 text-xs leading-relaxed line-clamp-2 ${
                        isSelected ? 'text-[#F5F3E8]/85' : 'text-[#26352D]/70'
                      }`}
                    >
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
          <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E5E8DD] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E5E8DD]">
              <h2 className="text-sm font-bold text-[#26352D]">
                {ui.calculatorsHeading} ({filteredCalculators.length})
              </h2>
              {selectedCategory !== 'all' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('all')}
                  className="text-xs font-bold text-[#174D35] hover:underline cursor-pointer"
                >
                  {ui.showAllBtn}
                </button>
              )}
            </div>

            {filteredCalculators.length === 0 ? (
              <div className="py-8 px-3 text-center space-y-2.5" data-testid="calculator-empty-search">
                <Search className="w-8 h-8 text-[#72A85B]/60 mx-auto" />
                <p className="text-sm font-bold text-[#26352D]">{ui.noSearchMatchTitle}</p>
                <p className="text-xs text-[#26352D]/70 leading-relaxed">{ui.noSearchMatchDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-1 px-4 py-2 rounded-xl bg-[#174D35] text-white text-xs font-bold cursor-pointer"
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
                          ? 'bg-[#174D35] text-white border-[#174D35] shadow-2xs'
                          : 'bg-[#F5F3E8]/55 hover:bg-[#F5F3E8] text-[#26352D] border-[#E5E8DD]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                            isActive
                              ? 'bg-white/15 text-[#D9A441]'
                              : 'bg-white text-[#174D35] border border-[#E5E8DD]'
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
                              isActive ? 'text-[#F5F3E8]/80' : 'text-[#26352D]/60'
                            }`}
                          >
                            {catTitle}
                          </div>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 mt-1 ${
                          isActive ? 'text-[#D9A441]' : 'text-[#26352D]/35'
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
              className="bg-white rounded-3xl border border-[#E5E8DD] p-5 sm:p-7 space-y-6"
              data-testid="calculator-workspace"
            >
              {/* Active Calculator Title Bar */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#E5E8DD]">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-[#174D35] text-[#D9A441] flex items-center justify-center shrink-0">
                    <ActiveCategoryIcon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#72A85B]">
                      {pickText(activeCategoryMeta.title, language)} · {ui.activeCalculatorBadge}
                    </p>
                    <h2
                      className="font-display text-xl sm:text-2xl font-bold text-[#26352D] mt-0.5"
                      data-testid="active-calculator-title"
                    >
                      {pickText(activeCalculator.title, language)}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#26352D]/75 leading-relaxed">
                      {pickText(activeCalculator.shortDesc, language)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Configurable Crop-Specific Recommendation + Worked Examples */}
              <div className="bg-[#F5F3E8]/70 rounded-2xl p-4 border border-[#E5E8DD] space-y-4">
                {cropPresets.length > 0 && (
                  <div className="space-y-2">
                    <label
                      htmlFor="calc-crop-preset-select"
                      className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174D35]"
                    >
                      <Sprout className="w-3.5 h-3.5 text-[#72A85B]" />
                      <span>{ui.cropConfig.heading}</span>
                    </label>
                    <select
                      id="calc-crop-preset-select"
                      value={selectedCropId}
                      onChange={e => handleCropPresetChange(e.target.value)}
                      data-testid="calc-crop-preset-select"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#E5E8DD] text-xs sm:text-sm font-bold text-[#26352D] focus:outline-hidden focus:border-[#174D35]"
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
                        className="bg-white rounded-xl p-3.5 border border-[#E5E8DD] space-y-2.5"
                        data-testid="calc-crop-reference-panel"
                      >
                        <div className="text-xs font-bold text-[#174D35]">
                          {selectedCropPatch.noteType === 'crop-protection-manual'
                            ? ui.cropConfig.cropProtectionManualNotice
                            : selectedCropPatch.appliedFromCrop
                              ? ui.cropConfig.appliedBadge
                              : ui.cropConfig.referenceOnlyBadge}
                        </div>
                        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          <div className="bg-[#F5F3E8]/60 rounded-lg p-2">
                            <dt className="font-bold text-[#26352D]/65">{ui.cropConfig.refSeedRate}</dt>
                            <dd className="font-semibold text-[#26352D] mt-0.5">{selectedCropPreset.rawSeedRate}</dd>
                          </div>
                          <div className="bg-[#F5F3E8]/60 rounded-lg p-2">
                            <dt className="font-bold text-[#26352D]/65">{ui.cropConfig.refSpacing}</dt>
                            <dd className="font-semibold text-[#26352D] mt-0.5">{selectedCropPreset.rawSpacing}</dd>
                          </div>
                          <div className="bg-[#F5F3E8]/60 rounded-lg p-2">
                            <dt className="font-bold text-[#26352D]/65">{ui.cropConfig.refNpk}</dt>
                            <dd className="font-semibold text-[#26352D] mt-0.5">{selectedCropPreset.rawFertilizer}</dd>
                          </div>
                          <div className="bg-[#F5F3E8]/60 rounded-lg p-2">
                            <dt className="font-bold text-[#26352D]/65">{ui.cropConfig.refWater}</dt>
                            <dd className="font-semibold text-[#26352D] mt-0.5">
                              {selectedCropPreset.rawWaterRequirement &&
                              selectedCropPreset.rawIrrigation &&
                              selectedCropPreset.rawWaterRequirement !== selectedCropPreset.rawIrrigation
                                ? `${selectedCropPreset.rawWaterRequirement} — ${selectedCropPreset.rawIrrigation}`
                                : selectedCropPreset.rawIrrigation || selectedCropPreset.rawWaterRequirement}
                            </dd>
                          </div>
                        </dl>
                        <p className="text-[11px] font-semibold text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                          <span>{ui.cropConfig.localWarning}</span>
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174D35]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span>{ui.examplesHeading}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCalculator.examples.map(ex => (
                      <button
                        key={ex.index}
                        type="button"
                        onClick={() => handleApplyExample(ex.index)}
                        data-testid={`calc-example-btn-${ex.index}`}
                        className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#174D35] text-[#26352D] hover:text-white border border-[#E5E8DD] hover:border-[#174D35] text-xs font-bold transition-colors cursor-pointer inline-flex items-center gap-1.5"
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
                <h3 className="text-sm font-bold text-[#26352D]">{ui.inputsHeading}</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {activeCalculator.inputs.map(field => {
                    const value = inputValues[field.key] ?? '';
                    const selectedUnit = unitSelections[field.key] ?? field.defaultUnit ?? '';
                    return (
                      <div key={field.key} className="space-y-1.5">
                        <label
                          htmlFor={`calc-input-${field.key}`}
                          className="block text-xs font-bold text-[#26352D]"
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/60 border border-[#E5E8DD] text-sm font-medium text-[#26352D] focus:outline-hidden focus:border-[#174D35] focus:bg-white"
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
                              className="w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/60 border border-[#E5E8DD] text-sm font-mono tabular-nums font-semibold text-[#26352D] placeholder-[#26352D]/40 focus:outline-hidden focus:border-[#174D35] focus:bg-white"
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
                                className="px-2.5 py-2.5 rounded-xl bg-[#F5F3E8] border border-[#E5E8DD] text-xs font-bold text-[#174D35] focus:outline-hidden focus:border-[#174D35] shrink-0"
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
                    className="px-6 py-3 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 text-[#D9A441]" />
                    <span>{ui.calculateBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    data-testid="calc-reset-btn"
                    className="px-5 py-3 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#26352D] border border-[#E5E8DD] text-sm font-bold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4 text-[#174D35]" />
                    <span>{ui.resetBtn}</span>
                  </button>
                </div>
              </form>

              {/* Result Display Area */}
              {!displayedOutcome ? (
                <div
                  className="bg-[#F5F3E8]/60 rounded-2xl border border-[#E5E8DD] p-6 text-center space-y-2"
                  data-testid="calc-empty-result"
                >
                  <Calculator className="w-8 h-8 text-[#72A85B] mx-auto" />
                  <h3 className="text-base font-bold text-[#26352D]">{ui.emptyPromptTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#26352D]/70 max-w-lg mx-auto">
                    {ui.emptyPromptDesc}
                  </p>
                </div>
              ) : !displayedOutcome.ok ? (
                <div
                  className="bg-red-50 rounded-2xl border border-red-200 p-4 flex items-start gap-3 text-red-900"
                  role="alert"
                  data-testid="calc-error-banner"
                >
                  <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm font-semibold">{displayedOutcome.error}</p>
                </div>
              ) : (
                <div className="space-y-5 pt-2" data-testid="calc-result-panel">
                  {/* Primary Result Banner */}
                  <div className="bg-[#174D35] text-white rounded-2xl p-5 sm:p-6 border border-[#256347]">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D9A441]">
                      {ui.resultsHeading} · {displayedOutcome.primaryMetric.label}
                    </p>
                    <div
                      className="mt-1.5 font-mono tabular-nums text-2xl sm:text-4xl font-bold text-white"
                      data-testid="calc-primary-value"
                    >
                      {displayedOutcome.primaryMetric.value}
                    </div>
                    {displayedOutcome.primaryMetric.sublabel && (
                      <p className="mt-1.5 text-xs sm:text-sm text-[#F5F3E8]/85 font-medium">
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
                          className="bg-[#F5F3E8]/75 rounded-2xl p-4 border border-[#E5E8DD]"
                        >
                          <div className="text-xs font-semibold text-[#26352D]/65">
                            {metric.label}
                          </div>
                          <div className="mt-1 font-mono tabular-nums text-base sm:text-lg font-bold text-[#174D35]">
                            {metric.value}
                          </div>
                          {metric.sublabel && (
                            <div className="mt-0.5 text-[11px] font-mono tabular-nums text-[#26352D]/70">
                              {metric.sublabel}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Formula + Step-by-Step Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-[#F5F3E8]/60 rounded-2xl p-4 sm:p-5 border border-[#E5E8DD] space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174D35]">
                        <BookOpen className="w-4 h-4 text-[#72A85B]" />
                        <span>{ui.formulaHeading}</span>
                      </div>
                      <p
                        className="font-mono text-xs sm:text-sm text-[#26352D] leading-relaxed break-words"
                        data-testid="calc-formula-text"
                      >
                        {displayedOutcome.formula}
                      </p>
                    </div>

                    <div className="bg-[#F5F3E8]/60 rounded-2xl p-4 sm:p-5 border border-[#E5E8DD] space-y-2">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#174D35]">
                        <CheckCircle2 className="w-4 h-4 text-[#72A85B]" />
                        <span>{ui.stepsHeading}</span>
                      </div>
                      <ul
                        className="space-y-1.5 text-xs sm:text-sm text-[#26352D] font-mono tabular-nums"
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
                        ? 'bg-amber-50 border-amber-200 text-amber-950'
                        : 'bg-emerald-50/70 border-emerald-200 text-[#26352D]'
                    }`}
                    data-testid="calc-safety-advisory"
                  >
                    {activeCalculator.safetyType === 'pesticide-label' ? (
                      <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    ) : (
                      <ShieldCheck className="w-5 h-5 text-[#174D35] shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <div className="text-xs font-bold uppercase tracking-wider">
                        {ui.advisoryHeading}
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed">
                        {displayedOutcome.advisoryNote}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
