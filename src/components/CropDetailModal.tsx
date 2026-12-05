import React from 'react';
import {
  X,
  ArrowLeft,
  Sparkles,
  Droplets,
  Sun,
  Sprout,
  Clock,
  Layers,
  Edit3,
  Trash2,
  Tag,
  ZoomIn,
  Camera,
  Bookmark,
  BookOpen,
  Calendar,
  Loader2
} from 'lucide-react';
import { Crop, CropPhoto, HorticultureCropProfile } from '../types';
import { resolveCropCategory, resolveVegetableSubcategory } from '../utils/cropCategories';
import { findHorticultureProfileForLibraryCrop } from '../utils/horticultureCatalogCore';
import {
  getLibraryFruitOrVegGrowthStagesWithProfiles,
  isFruitOrVegetableCategory,
  isUsableStageImageUrl
} from '../utils/horticultureStageCore';
import { resolveStudentCropRow } from '../utils/studentAgronomy';
import {
  CatalogAccessTier,
  canDisplayUnlockedCropModal,
  hasFullCropDetails,
  PendingUnlockTarget
} from '../utils/accessControl';
import { CropGallerySection } from './CropGallerySection';
import { HorticultureGrowthStagesSection } from './HorticultureGrowthStagesSection';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';

interface CropDetailModalProps {
  crop: Crop | null;
  galleryPhotos: CropPhoto[];
  horticultureProfiles?: readonly HorticultureCropProfile[];
  onClose: () => void;
  backLabel?: string;
  onZoom?: (crop: Crop, photoIndex?: number) => void;
  isOwner: boolean;
  isSignedIn?: boolean;
  isHydrating?: boolean;
  catalogAccessTier?: CatalogAccessTier;
  isBookmarked?: boolean;
  onToggleBookmark?: (crop: Crop) => void;
  onEdit?: (crop: Crop) => void;
  onDelete?: (crop: Crop) => void;
  onAddPhotos: (
    crop: Crop,
    items: Array<{ imageUrl: string; caption: string; notes?: string }>
  ) => Promise<void> | void;
  onUpdatePhoto: (crop: Crop, photo: CropPhoto) => Promise<void> | void;
  onDeletePhoto: (crop: Crop, photo: CropPhoto) => Promise<void> | void;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  onOpenHorticultureGuide?: (profile: HorticultureCropProfile) => void;
}

const HERO_FALLBACK_IMAGE = '/assets/images/hero_young_crops_1794716663417.jpg';

export const CropDetailModal: React.FC<CropDetailModalProps> = ({
  crop,
  galleryPhotos,
  horticultureProfiles = [],
  onClose,
  backLabel,
  onZoom,
  isOwner,
  isSignedIn = false,
  isHydrating = false,
  catalogAccessTier,
  isBookmarked = false,
  onToggleBookmark,
  onEdit,
  onDelete,
  onAddPhotos,
  onUpdatePhoto,
  onDeletePhoto,
  onRequestUnlock,
  onOpenHorticultureGuide
}) => {
  const [failedStageKeys, setFailedStageKeys] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    setFailedStageKeys({});
  }, [crop?.id]);

  if (!crop) return null;

  const canViewFull = canDisplayUnlockedCropModal({
    crop,
    isSignedIn,
    catalogAccessTier: catalogAccessTier ?? (hasFullCropDetails(crop, isSignedIn) ? 'full' : 'public')
  });
  const category = resolveCropCategory(crop);
  const isFruitOrVeg = isFruitOrVegetableCategory(category);
  const vegetableSubcategory = category === 'Vegetables' ? resolveVegetableSubcategory(crop) : null;
  const horticultureProfile = findHorticultureProfileForLibraryCrop(crop, horticultureProfiles);
  const resolvedAgronomy = canViewFull ? resolveStudentCropRow(crop, 1) : null;
  const fruitVegStages =
    canViewFull && isFruitOrVeg
      ? getLibraryFruitOrVegGrowthStagesWithProfiles(crop, horticultureProfiles)
      : null;

  const heroImageUrl =
    fruitVegStages?.[2]?.imageUrl ||
    galleryPhotos.find((p) => isUsableStageImageUrl(p.imageUrl))?.imageUrl ||
    (isUsableStageImageUrl(crop.matureImageUrl) ? crop.matureImageUrl : '') ||
    (isUsableStageImageUrl(crop.imageUrl) ? crop.imageUrl : '') ||
    HERO_FALLBACK_IMAGE;

  const resolveSlotUrl = (explicitUrl?: string, captionKey?: string): string => {
    if (isUsableStageImageUrl(explicitUrl)) return explicitUrl;
    const match = galleryPhotos.find(
      (p) => p.caption.toLowerCase() === captionKey && isUsableStageImageUrl(p.imageUrl)
    );
    return match?.imageUrl || '';
  };

  const stageSlots = [
    {
      key: 'seed',
      label: 'Seed / Planting Material',
      imageUrl: resolveSlotUrl(crop.seedImageUrl, 'seed'),
      emptyHint: 'No Seed / Planting Photo uploaded'
    },
    {
      key: 'flowering',
      label: 'Flowering Stage Photo',
      imageUrl: resolveSlotUrl(crop.floweringImageUrl, 'flowering stage'),
      emptyHint: 'No Flowering Stage Photo uploaded'
    },
    {
      key: 'mature',
      label: 'Mature Crop Photo',
      imageUrl: resolveSlotUrl(crop.matureImageUrl, 'mature crop'),
      emptyHint: 'No Mature Crop Photo uploaded'
    }
  ] as const;

  const handleOpenStagePhoto = (imageUrl: string) => {
    const idx = galleryPhotos.findIndex((p) => p.imageUrl === imageUrl);
    onZoom?.(crop, idx >= 0 ? idx : 0);
  };

  const unlockTarget: PendingUnlockTarget = {
    type: 'crop',
    cropId: crop.id,
    title: crop.commonName
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto">
      <div
        className="w-full max-w-3xl bg-agro-card text-agro-text rounded-3xl shadow-2xl border border-agro-border overflow-hidden my-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="crop-modal-title"
        data-testid="crop-detail-modal"
      >
        {/* Top Modal Back Navigation Bar */}
        <div className="px-4 sm:px-6 py-2.5 bg-agro-surface border-b border-agro-border flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            data-testid="crop-detail-back-btn"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-agro-gold shrink-0" />
            <span>{backLabel || 'Back'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-muted hover:text-agro-text border border-agro-border transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Header Media */}
        <div className="relative h-56 sm:h-72 w-full bg-agro-bg group">
          <button
            type="button"
            onClick={() => onZoom?.(crop, 0)}
            aria-label={`Zoom photo of ${crop.commonName}`}
            className="relative w-full h-full block text-left cursor-zoom-in focus:outline-hidden"
          >
            <img
              src={heroImageUrl}
              alt={crop.commonName}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              onError={(e) => {
                (e.target as HTMLImageElement).src = HERO_FALLBACK_IMAGE;
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-agro-bg via-agro-bg/35 to-transparent" />

            {/* Tap to zoom badge */}
            <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-agro-bg/80 group-hover:bg-agro-gold text-agro-text group-hover:text-agro-bg text-xs font-bold border border-agro-border transition-colors">
              <ZoomIn className="w-3.5 h-3.5" />
              <span>
                {canViewFull && galleryPhotos.length > 1
                  ? `Tap photo to zoom · ${galleryPhotos.length} photos`
                  : 'Tap photo to zoom'}
              </span>
            </span>

            {/* Badges and Names */}
            <div className="absolute bottom-6 left-6 right-6 text-agro-text">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {crop.featured && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-agro-gold text-agro-bg text-xs font-bold shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    Primary Featured Crop
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-agro-surface/90 border border-agro-border text-agro-gold text-xs font-bold shadow-md">
                  <Tag className="w-3.5 h-3.5" />
                  {category}
                </span>
                {vegetableSubcategory && (
                  <span className="px-3 py-1 rounded-full bg-agro-card/90 border border-agro-border text-agro-text text-xs font-bold shadow-md">
                    {vegetableSubcategory}
                  </span>
                )}
                <span className="px-3 py-1 rounded-full bg-agro-bg/75 border border-agro-border text-agro-muted text-xs font-semibold">
                  {crop.family}
                </span>
              </div>

              <h2 id="crop-modal-title" className="text-3xl sm:text-4xl font-black tracking-tight text-agro-text">
                {crop.commonName}
              </h2>
              <p className="text-base sm:text-lg italic font-serif text-agro-gold mt-0.5">
                {crop.scientificName}
              </p>
            </div>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 space-y-6 max-h-[64vh] overflow-y-auto">
          {!canViewFull ? (
            <>
              {/* Public Preview Metadata + Short Introduction */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
                <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                  <span className="text-xs font-bold text-agro-gold block mb-1">Botanical Family</span>
                  <span className="font-semibold text-agro-text">{crop.family}</span>
                </div>
                <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                  <span className="text-xs font-bold text-agro-gold block mb-1">Crop Category</span>
                  <span className="font-semibold text-agro-text">{category}</span>
                </div>
                <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border flex items-start gap-2">
                  <Calendar className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-agro-gold block mb-0.5">Growing Season</span>
                    <span className="font-semibold text-agro-text">{crop.season || 'Seasonal crop'}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold mb-2">
                  Crop Introduction Preview
                </h3>
                <p className="text-sm sm:text-base text-agro-text/95 leading-relaxed bg-agro-surface p-4 rounded-2xl border border-agro-border">
                  {crop.description}
                </p>
              </div>

              {isSignedIn ? (
                <div
                  data-testid="crop-modal-hydrating"
                  className="p-6 rounded-2xl bg-agro-surface border border-agro-gold/40 flex items-center justify-center gap-3 text-sm font-semibold text-agro-gold"
                >
                  <Loader2 className="w-5 h-5 animate-spin shrink-0" />
                  <span>
                    {isHydrating
                      ? `Loading complete crop information for ${crop.commonName}...`
                      : `Unlocking full agronomic guide for ${crop.commonName}...`}
                  </span>
                </div>
              ) : (
                <UnlockKnowledgePrompt
                  contextLabel={`${crop.commonName} · Full Cultivation & Agronomy`}
                  testId="crop-modal-unlock-prompt"
                  onLoginClick={() => onRequestUnlock?.('signin', unlockTarget)}
                  onCreateAccountClick={() => onRequestUnlock?.('register', unlockTarget)}
                />
              )}
            </>
          ) : (
            <>
              {/* Fruits & Vegetables: strictly 3 chronological Crop Growth Stages */}
              {fruitVegStages ? (
                <HorticultureGrowthStagesSection
                  cropName={crop.commonName}
                  stages={fruitVegStages}
                  compact
                  canEdit={isOwner}
                  onEditStages={() => {
                    onClose();
                    onEdit?.(crop);
                  }}
                  onZoomStage={(idx) => handleOpenStagePhoto(fruitVegStages[idx]?.imageUrl || '')}
                />
              ) : (
                <section
                  aria-labelledby="crop-stage-photos-heading"
                  data-testid="crop-stage-photos-section"
                  className="space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      id="crop-stage-photos-heading"
                      className="text-xs font-bold uppercase tracking-wider text-agro-gold flex items-center gap-1.5"
                    >
                      <Camera className="w-4 h-4 text-agro-gold" />
                      <span>Crop Stage Photos (Seed · Flowering · Mature)</span>
                    </h3>
                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onEdit?.(crop);
                        }}
                        className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                      >
                        Edit Stage Photos
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {stageSlots.map((slot) => (
                      <div
                        key={slot.key}
                        data-testid={`stage-photo-${slot.key}`}
                        className="rounded-2xl border border-agro-border bg-agro-surface overflow-hidden flex flex-col"
                      >
                        <div className="px-3 py-2 bg-agro-bg/70 border-b border-agro-border text-xs font-bold text-agro-gold">
                          {slot.label}
                        </div>
                        {slot.imageUrl && !failedStageKeys[slot.key] ? (
                          <button
                            type="button"
                            onClick={() => handleOpenStagePhoto(slot.imageUrl)}
                            aria-label={`View ${slot.label} for ${crop.commonName}`}
                            className="relative aspect-[4/3] w-full bg-agro-bg group overflow-hidden cursor-zoom-in focus:outline-hidden"
                          >
                            <img
                              src={slot.imageUrl}
                              alt={`${crop.commonName} — ${slot.label}`}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              onError={() => {
                                setFailedStageKeys((prev) => ({ ...prev, [slot.key]: true }));
                              }}
                            />
                            <span className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-agro-bg/85 text-agro-gold opacity-90 group-hover:bg-agro-gold group-hover:text-agro-bg transition-colors">
                              <ZoomIn className="w-3.5 h-3.5" />
                            </span>
                          </button>
                        ) : (
                          <div className="aspect-[4/3] w-full flex flex-col items-center justify-center p-4 text-center text-agro-muted">
                            <Camera className="w-6 h-6 mb-1.5 opacity-60" />
                            <span className="text-xs font-medium text-agro-muted">{slot.emptyHint}</span>
                            {isOwner && (
                              <button
                                type="button"
                                onClick={() => {
                                  onClose();
                                  onEdit?.(crop);
                                }}
                                className="mt-2 px-2.5 py-1 rounded-lg bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-[11px] font-bold cursor-pointer"
                              >
                                Upload Photo
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Multiple Photos Gallery */}
              <CropGallerySection
                crop={crop}
                photos={galleryPhotos}
                isOwner={isOwner}
                isSignedIn={isSignedIn}
                onOpenPhoto={(idx) => onZoom?.(crop, idx)}
                onAddPhotos={onAddPhotos}
                onUpdatePhoto={onUpdatePhoto}
                onDeletePhoto={onDeletePhoto}
                onRequestSignIn={() => onRequestUnlock?.('signin', unlockTarget)}
              />

              {/* Morphological Physical Traits */}
              <div className="pt-2 border-t border-agro-border">
                <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold mb-3 flex items-center gap-1.5">
                  <Layers className="w-4 h-4" />
                  Morphological &amp; Physical Specifications
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                    <span className="text-xs font-bold text-agro-gold block mb-1">Colour</span>
                    <span className="text-sm font-semibold text-agro-text leading-snug">{crop.colour}</span>
                  </div>
                  <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                    <span className="text-xs font-bold text-agro-gold block mb-1">Shape</span>
                    <span className="text-sm font-semibold text-agro-text leading-snug">{crop.shape}</span>
                  </div>
                  <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                    <span className="text-xs font-bold text-agro-gold block mb-1">Grain / Seed Size</span>
                    <span className="text-sm font-semibold text-agro-text leading-snug">{crop.size}</span>
                  </div>
                </div>
              </div>

              {/* Detailed Agronomic Description */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold mb-2">
                  Comprehensive Agronomic Overview
                </h3>
                <p className="text-sm sm:text-base text-agro-text/95 leading-relaxed bg-agro-surface p-4 rounded-2xl border border-agro-border">
                  {crop.description}
                </p>
              </div>

              {/* Cultivation, Agronomic Practices & Culinary/Economic Uses */}
              {resolvedAgronomy && (
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                    Cultivation, Agronomic Requirements &amp; Harvest Guide
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {crop.origin && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Origin</span>
                        <span className="text-agro-text">{crop.origin}</span>
                      </div>
                    )}

                    {crop.climate && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Climate</span>
                        <span className="text-agro-text">{crop.climate}</span>
                      </div>
                    )}

                    <div className="flex items-start gap-3 p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <Sun className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-agro-gold block">Sowing Season</span>
                        <span className="text-agro-text">{crop.season || 'Standard growing window'}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <Sprout className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-agro-gold block">Soil Requirements</span>
                        <span className="text-agro-text">{crop.soilType || 'Loamy fertile soil'}</span>
                      </div>
                    </div>

                    {crop.landPreparation && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Land Preparation</span>
                        <span className="text-agro-text">{crop.landPreparation}</span>
                      </div>
                    )}

                    <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <span className="font-bold text-agro-gold block">Seed Rate / Planting Material</span>
                      <span className="text-agro-text">{resolvedAgronomy.seedRate}</span>
                    </div>

                    {crop.seedTreatment && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Seed Treatment</span>
                        <span className="text-agro-text">{crop.seedTreatment}</span>
                      </div>
                    )}

                    <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <span className="font-bold text-agro-gold block">Recommended Spacing</span>
                      <span className="text-agro-text">{resolvedAgronomy.spacing}</span>
                    </div>

                    <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <span className="font-bold text-agro-gold block">Sowing Time</span>
                      <span className="text-agro-text">{resolvedAgronomy.sowingTime}</span>
                    </div>

                    {crop.sowingMethod && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Sowing / Planting Method</span>
                        <span className="text-agro-text">{crop.sowingMethod}</span>
                      </div>
                    )}

                    <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <span className="font-bold text-agro-gold block">Fertilizer Requirements</span>
                      <span className="text-agro-text">{resolvedAgronomy.fertilizerRecommendation}</span>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <Droplets className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-agro-gold block">Irrigation &amp; Water Requirement</span>
                        <span className="text-agro-text">{resolvedAgronomy.irrigation}</span>
                      </div>
                    </div>

                    {crop.weedManagement && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Weed Management</span>
                        <span className="text-agro-text">{crop.weedManagement}</span>
                      </div>
                    )}

                    {crop.majorPests && (
                      <div className="p-3 bg-agro-gold/15 rounded-xl border border-agro-gold/40">
                        <span className="font-bold text-agro-gold block">Major Pests</span>
                        <span className="text-agro-text">{crop.majorPests}</span>
                      </div>
                    )}

                    {crop.majorDiseases && (
                      <div className="p-3 bg-red-950/50 rounded-xl border border-red-400/40">
                        <span className="font-bold text-red-200 block">Major Diseases</span>
                        <span className="text-red-100">{crop.majorDiseases}</span>
                      </div>
                    )}

                    <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <span className="font-bold text-agro-gold block">Harvesting</span>
                      <span className="text-agro-text">{resolvedAgronomy.harvesting}</span>
                    </div>

                    {crop.yield && (
                      <div className="p-3 bg-agro-surface rounded-xl border border-agro-border">
                        <span className="font-bold text-agro-gold block">Expected Yield</span>
                        <span className="text-agro-text">{crop.yield}</span>
                      </div>
                    )}

                    <div className="flex items-start gap-3 p-3 bg-agro-surface rounded-xl border border-agro-border">
                      <Clock className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-agro-gold block">Growth Duration</span>
                        <span className="text-agro-text">{crop.growthDuration || '100-140 days'}</span>
                      </div>
                    </div>
                  </div>

                  {crop.importantVarieties && (
                    <div className="p-4 bg-agro-gold/15 rounded-2xl border border-agro-gold/40 text-xs sm:text-sm">
                      <span className="text-xs font-bold uppercase tracking-wider text-agro-gold block mb-1">
                        Important Improved &amp; Regional Varieties
                      </span>
                      <p className="text-agro-text leading-relaxed font-medium">{crop.importantVarieties}</p>
                    </div>
                  )}

                  {crop.uses && (
                    <div className="p-4 bg-agro-surface rounded-2xl border border-agro-border text-xs sm:text-sm">
                      <span className="text-xs font-bold uppercase tracking-wider text-agro-gold block mb-1">
                        Culinary, Industrial &amp; Medicinal Uses
                      </span>
                      <p className="text-agro-text leading-relaxed">{crop.uses}</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-agro-surface border-t border-agro-border flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-agro-muted">
            Botanical family: <strong className="text-agro-text">{crop.family}</strong>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {horticultureProfile && onOpenHorticultureGuide && (
              <button
                type="button"
                onClick={() => onOpenHorticultureGuide(horticultureProfile)}
                data-testid="modal-open-horticulture-btn"
                className="px-3.5 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-gold border border-agro-gold/60 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>Open 23-Section Crop Guide</span>
              </button>
            )}

            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(crop)}
                aria-pressed={isBookmarked}
                data-testid="modal-bookmark-btn"
                className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'bg-agro-gold text-agro-bg border-agro-gold hover:bg-agro-gold-hover'
                    : 'bg-agro-card text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : 'text-agro-gold'}`} />
                <span>{isBookmarked ? 'Saved' : 'Save Crop'}</span>
              </button>
            )}

            {isOwner && (
              <>
                <button
                  onClick={() => {
                    onClose();
                    onEdit?.(crop);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-agro-card border border-agro-border text-agro-text hover:bg-agro-hover hover:border-agro-gold/60 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5 text-agro-gold" />
                  Edit Crop
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onDelete?.(crop);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-agro-card hover:bg-red-900 text-red-300 hover:text-white border border-agro-border text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </>
            )}

            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
