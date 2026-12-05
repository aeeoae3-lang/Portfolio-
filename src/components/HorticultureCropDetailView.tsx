import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  ChevronRight,
  Database,
  Info,
  MapPin,
  Sprout,
  Loader2
} from 'lucide-react';
import { HORTICULTURE_TEMPLATE_SECTIONS } from '../data/horticultureMeta';
import type {
  Crop,
  HorticultureCategory,
  HorticultureCropProfile
} from '../types';
import {
  HORTICULTURE_TO_LIBRARY_CATEGORY,
  getCropCategoryDisplayLabel
} from '../utils/horticultureCatalogCore';
import { getHorticultureGrowthStages } from '../utils/horticultureStageCore';
import { hasFullHorticultureDetails, PendingUnlockTarget } from '../utils/accessControl';
import { HorticultureGrowthStagesSection } from './HorticultureGrowthStagesSection';
import { ImageZoomModal } from './ImageZoomModal';
import { resolveHorticultureImage } from './horticultureMedia';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';

interface HorticultureCropDetailViewProps {
  crop: HorticultureCropProfile;
  libraryCategoryContext: 'Fruits' | 'Vegetables';
  linkedLibraryCrop: Crop | null;
  isSignedIn?: boolean;
  isHydrating?: boolean;
  isBookmarked?: boolean;
  onBackToCatalog: () => void;
  onBackToAllLibrary?: () => void;
  onBreadcrumbNavigate: (category: HorticultureCategory, withSubgroup?: boolean) => void;
  onOpenLibraryCrop?: (crop: Crop) => void;
  onToggleBookmark?: (crop: Crop) => void;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
}

export const HorticultureCropDetailView: React.FC<HorticultureCropDetailViewProps> = ({
  crop,
  libraryCategoryContext,
  linkedLibraryCrop,
  isSignedIn = false,
  isHydrating = false,
  isBookmarked = false,
  onBackToCatalog,
  onBackToAllLibrary,
  onBreadcrumbNavigate,
  onOpenLibraryCrop,
  onToggleBookmark,
  onRequestUnlock
}) => {
  const [imageFailed, setImageFailed] = useState(false);
  const [stageZoomIndex, setStageZoomIndex] = useState<number | null>(null);

  const canViewFull = hasFullHorticultureDetails(crop, isSignedIn);

  const customUploadedHero =
    linkedLibraryCrop?.imageUrl &&
    (linkedLibraryCrop.imageUrl.startsWith('data:') ||
      linkedLibraryCrop.imageUrl.includes('firebasestorage'))
      ? linkedLibraryCrop.imageUrl
      : null;

  const stages = canViewFull ? getHorticultureGrowthStages(crop, linkedLibraryCrop) : [];
  const heroSrc = customUploadedHero || resolveHorticultureImage(crop, linkedLibraryCrop);
  const categoryDisplay = getCropCategoryDisplayLabel(libraryCategoryContext);
  const horticultureCategory: HorticultureCategory =
    libraryCategoryContext === 'Fruits' ? 'Fruit Crops' : 'Vegetable Crops';

  const showSubgroupCrumb =
    libraryCategoryContext === 'Vegetables' && Boolean(crop.vegetableSubgroup);

  const unlockTarget: PendingUnlockTarget = {
    type: 'horticulture',
    profileId: crop.id,
    libraryCategory: libraryCategoryContext,
    title: crop.commonName
  };

  return (
    <div
      className="space-y-6"
      data-testid="horticulture-crop-detail-page"
      data-crop-id={crop.id}
    >
      {/* Top Breadcrumb Navigation & Back Control */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-agro-card rounded-2xl border border-agro-border px-4 py-3">
        <nav
          aria-label="Crop Library Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm"
          data-testid="horticulture-breadcrumbs"
        >
          <button
            type="button"
            onClick={onBackToAllLibrary || onBackToCatalog}
            className="text-agro-muted hover:text-agro-gold transition-colors cursor-pointer font-medium"
          >
            Crop Library
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-agro-border shrink-0" />
          <button
            type="button"
            onClick={() => onBreadcrumbNavigate(horticultureCategory, false)}
            data-testid="breadcrumb-category-btn"
            className="text-agro-muted hover:text-agro-gold transition-colors cursor-pointer font-medium"
          >
            {categoryDisplay}
          </button>
          {showSubgroupCrumb && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-agro-border shrink-0" />
              <button
                type="button"
                onClick={() => onBreadcrumbNavigate('Vegetable Crops', true)}
                data-testid="breadcrumb-subgroup-btn"
                className="text-agro-muted hover:text-agro-gold transition-colors cursor-pointer font-medium"
              >
                {crop.vegetableSubgroup}
              </button>
            </>
          )}
          <ChevronRight className="w-3.5 h-3.5 text-agro-border shrink-0" />
          <span className="text-agro-gold font-semibold" aria-current="page">
            {crop.commonName}
          </span>
        </nav>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onBackToCatalog}
            data-testid="horticulture-back-btn"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-agro-gold" />
            <span>Back to {categoryDisplay}</span>
          </button>

          {linkedLibraryCrop && onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(linkedLibraryCrop)}
              aria-pressed={isBookmarked}
              data-testid="horticulture-detail-bookmark-btn"
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                isBookmarked
                  ? 'bg-agro-gold text-agro-bg border-agro-gold hover:bg-agro-gold-hover'
                  : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : 'text-agro-gold'}`} />
              <span>{isBookmarked ? 'Saved' : 'Save Crop'}</span>
            </button>
          )}

          {canViewFull && linkedLibraryCrop && onOpenLibraryCrop && (
            <button
              type="button"
              onClick={() => onOpenLibraryCrop(linkedLibraryCrop)}
              data-testid="horticulture-open-library-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Stage Photos &amp; DB Profile</span>
            </button>
          )}
        </div>
      </div>

      {/* Hero Split Panel */}
      <div className="bg-agro-card rounded-3xl border border-agro-border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-5 relative h-64 sm:h-72 lg:h-auto lg:min-h-[340px] bg-agro-surface border-b lg:border-b-0 lg:border-r border-agro-border overflow-hidden">
          {!imageFailed ? (
            <img
              src={heroSrc}
              alt={`${crop.commonName} (${crop.sections.botanicalName}) botanical harvest`}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="lg:absolute lg:inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <Sprout className="w-12 h-12 text-agro-gold mb-2" />
              <p className="font-display text-xl font-bold text-agro-text">
                {crop.commonName}
              </p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-agro-bg via-agro-bg/65 to-agro-bg/10" />
          <div className="absolute bottom-5 left-5 right-5 space-y-1">
            <p className="text-xs font-semibold text-agro-gold drop-shadow-xs">
              {getCropCategoryDisplayLabel(HORTICULTURE_TO_LIBRARY_CATEGORY[crop.primaryCategory])}
              {crop.vegetableSubgroup ? ` · ${crop.vegetableSubgroup}` : ''}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-agro-text leading-tight drop-shadow-xs">
              {crop.commonName}
            </h2>
            <p className="text-sm italic font-serif text-agro-gold/95 drop-shadow-xs">
              {crop.sections.botanicalName}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-agro-muted border-b border-agro-border pb-3">
              <span className="text-agro-text font-semibold">{crop.localNames}</span>
              <span aria-hidden="true">·</span>
              <span>Family: {crop.sections.family}</span>
              {canViewFull && crop.sections.origin && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Origin: {crop.sections.origin}</span>
                </>
              )}
            </div>

            <p className="text-sm sm:text-base text-agro-text/95 leading-relaxed">
              {crop.sections.cropIntroduction}
            </p>

            {/* Quick Key Facts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-agro-surface rounded-2xl border border-agro-border p-3.5">
                <p className="text-xs font-semibold text-agro-gold mb-0.5">
                  Climate Window
                </p>
                <p className="text-xs sm:text-sm text-agro-text">{crop.climateSummary}</p>
              </div>
              <div className="bg-agro-surface rounded-2xl border border-agro-border p-3.5">
                <p className="text-xs font-semibold text-agro-gold mb-0.5">
                  Planting &amp; Harvest Cycle
                </p>
                <p className="text-xs sm:text-sm text-agro-text">{crop.seasonSummary}</p>
              </div>
            </div>
          </div>

          {canViewFull && crop.maharashtraNotes && (
            <div className="rounded-2xl bg-agro-surface border border-agro-gold/45 p-4 space-y-1.5">
              <p className="text-xs font-bold text-agro-gold flex items-center gap-1.5">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>Maharashtra Regional &amp; SAU Recommendations</span>
              </p>
              <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                {crop.maharashtraNotes}
              </p>
            </div>
          )}
        </div>
      </div>

      {!canViewFull ? (
        isSignedIn ? (
          <div
            data-testid="horticulture-hydrating"
            className="p-8 rounded-3xl bg-agro-card border border-agro-gold/40 flex items-center justify-center gap-3 text-sm font-semibold text-agro-gold"
          >
            <Loader2 className="w-5 h-5 animate-spin shrink-0" />
            <span>
              {isHydrating
                ? `Loading complete 23-section guide for ${crop.commonName}...`
                : `Unlocking full horticulture knowledge for ${crop.commonName}...`}
            </span>
          </div>
        ) : (
          <UnlockKnowledgePrompt
            contextLabel={`${crop.commonName} · Complete 23-Section Agronomy Guide`}
            testId="horticulture-unlock-prompt"
            onLoginClick={() => onRequestUnlock?.('signin', unlockTarget)}
            onCreateAccountClick={() => onRequestUnlock?.('register', unlockTarget)}
          />
        )
      ) : (
        <>
          {/* Chronological 3 Crop Growth Stages */}
          <HorticultureGrowthStagesSection
            cropName={crop.commonName}
            stages={stages as [any, any, any]}
            onZoomStage={(idx) => setStageZoomIndex(idx)}
          />

          {/* Quick Jump Strip for the 23 Sections */}
          <div className="bg-agro-card rounded-2xl border border-agro-border p-4 space-y-2.5">
            <p className="text-xs font-semibold text-agro-muted">
              23-Section Complete Cultivation Index — Jump to Section
            </p>
            <div className="flex flex-wrap gap-1.5">
              {HORTICULTURE_TEMPLATE_SECTIONS.map((sec) => (
                <a
                  key={sec.key}
                  href={`#section-${crop.id}-${sec.number}`}
                  className="px-2.5 py-1 rounded-lg bg-agro-surface hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 text-xs text-agro-text transition-colors tabular-nums whitespace-nowrap"
                >
                  {String(sec.number).padStart(2, '0')}. {sec.label}
                </a>
              ))}
            </div>
          </div>

          {/* All 23 Structured Sections */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            data-testid="horticulture-23-sections-grid"
          >
            {HORTICULTURE_TEMPLATE_SECTIONS.map((sec) => {
              const content = crop.sections[sec.key];
              return (
                <section
                  key={sec.key}
                  id={`section-${crop.id}-${sec.number}`}
                  data-testid={`horticulture-section-${sec.number}`}
                  className="bg-agro-card rounded-2xl border border-agro-border p-5 space-y-2 scroll-mt-24"
                >
                  <h3 className="font-display text-base sm:text-lg font-bold text-agro-text flex items-baseline gap-2">
                    <span className="text-agro-gold text-sm font-sans font-bold tabular-nums shrink-0">
                      {String(sec.number).padStart(2, '0')}.
                    </span>
                    <span>{sec.label}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                    {content}
                  </p>
                </section>
              );
            })}
          </div>

          {/* Scientific Field Safety Notice & Sources/References */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <div className="lg:col-span-7 bg-agro-card rounded-2xl border border-agro-border p-5 space-y-3">
              <h3 className="text-sm font-bold text-agro-gold flex items-center gap-2">
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>Sources &amp; Institutional References</span>
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-agro-muted marker:text-agro-gold">
                {crop.sources.map((src, idx) => (
                  <li key={idx}>{src}</li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-agro-gold/10 border border-agro-gold/40 p-5 space-y-2">
              <h3 className="text-sm font-bold text-agro-text flex items-center gap-2">
                <Info className="w-4 h-4 text-agro-gold shrink-0" />
                <span>Local Soil Test &amp; Label Advisory</span>
              </h3>
              <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                General fertilizer ranges and varietal timelines vary with district rainfall, soil pH/EC, and cropping intensity. Adjust nutrient schedules to a current Soil Health Card / KVK report and follow CIB&amp;RC-approved product labels for pest or disease control.
              </p>
            </div>
          </div>

          <ImageZoomModal
            isOpen={stageZoomIndex !== null}
            imageUrl={stages[stageZoomIndex ?? 0]?.imageUrl || heroSrc}
            title={crop.commonName}
            subtitle={crop.sections.botanicalName}
            badge={categoryDisplay}
            initialIndex={stageZoomIndex ?? 0}
            photos={stages.map((s) => ({
              id: `${crop.id}-${s.stageKey}`,
              imageUrl: s.imageUrl,
              caption: `${s.stageNumber}. ${s.emoji} ${s.stageTitle}${s.seedName ? ` — ${s.seedName}` : ''}`,
              notes: s.caption
            }))}
            onClose={() => setStageZoomIndex(null)}
          />
        </>
      )}
    </div>
  );
};
