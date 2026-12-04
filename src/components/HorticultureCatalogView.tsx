import React, { useMemo, useState } from 'react';
import {
  Sprout,
  ChevronRight,
  RotateCcw,
  Thermometer,
  Calendar,
  MapPin,
  Bookmark,
  Database
} from 'lucide-react';
import { HORTICULTURE_VEGETABLE_SUBGROUPS } from '../data/horticultureMeta';
import {
  LIBRARY_TO_HORTICULTURE_CATEGORY,
  getCropCategoryDisplayLabel,
  getMergedHorticultureView
} from '../utils/horticultureCatalogCore';
import { getCropGallery } from '../utils/cropGallery';
import type {
  Crop,
  CropPhoto,
  HorticultureCropProfile,
  HorticultureVegetableSubgroup
} from '../types';
import {
  HORTICULTURE_SHOWCASE_IMAGES,
  resolveHorticultureImage
} from './horticultureMedia';
import { CropCard } from './CropCard';

interface HorticultureCatalogViewProps {
  libraryCategory: 'Fruits' | 'Vegetables';
  activeSubgroup: string;
  searchQuery: string;
  horticultureProfiles: readonly HorticultureCropProfile[];
  dbCrops: Crop[];
  cropPhotosMap: Record<string, CropPhoto[]>;
  deletedCropPhotoIds: Set<string>;
  bookmarkedCropIds: readonly string[];
  showSavedOnly: boolean;
  isOwner: boolean;
  isSignedIn?: boolean;
  onChangeSubgroup: (subgroup: HorticultureVegetableSubgroup | 'All') => void;
  onSelectHorticultureCrop: (crop: HorticultureCropProfile) => void;
  onSelectDbCrop: (crop: Crop) => void;
  onZoomDbCrop?: (crop: Crop) => void;
  onToggleBookmark?: (crop: Crop) => void;
  onEditDbCrop?: (crop: Crop) => void;
  onDeleteDbCrop?: (crop: Crop) => void;
  onResetFilters: () => void;
}

export const HorticultureCatalogView: React.FC<HorticultureCatalogViewProps> = ({
  libraryCategory,
  activeSubgroup,
  searchQuery,
  horticultureProfiles,
  dbCrops,
  cropPhotosMap,
  deletedCropPhotoIds,
  bookmarkedCropIds,
  showSavedOnly,
  isOwner,
  isSignedIn = false,
  onChangeSubgroup,
  onSelectHorticultureCrop,
  onSelectDbCrop,
  onZoomDbCrop,
  onToggleBookmark,
  onEditDbCrop,
  onDeleteDbCrop,
  onResetFilters
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeHorticultureCategory = LIBRARY_TO_HORTICULTURE_CATEGORY[libraryCategory];
  const categoryDisplayLabel = getCropCategoryDisplayLabel(libraryCategory);

  const normalizedSubgroup: HorticultureVegetableSubgroup | 'All' =
    libraryCategory === 'Vegetables' &&
    (HORTICULTURE_VEGETABLE_SUBGROUPS as readonly string[]).includes(activeSubgroup)
      ? (activeSubgroup as HorticultureVegetableSubgroup)
      : 'All';

  const merged = useMemo(
    () =>
      getMergedHorticultureView({
        libraryCategory,
        dbCrops,
        subgroup: normalizedSubgroup,
        query: searchQuery,
        showSavedOnly,
        bookmarkedCropIds,
        profiles: horticultureProfiles
      }),
    [
      libraryCategory,
      dbCrops,
      normalizedSubgroup,
      searchQuery,
      showSavedOnly,
      bookmarkedCropIds,
      horticultureProfiles
    ]
  );

  const totalVisible = merged.entries.length + merged.unlinkedDbCrops.length;

  const bannerPrimaryImage =
    libraryCategory === 'Fruits'
      ? HORTICULTURE_SHOWCASE_IMAGES.fruits_orchard
      : HORTICULTURE_SHOWCASE_IMAGES.vegetables_harvest;

  const bannerSecondaryImage =
    libraryCategory === 'Fruits'
      ? HORTICULTURE_SHOWCASE_IMAGES.citrus_berries
      : HORTICULTURE_SHOWCASE_IMAGES.cucurbits_roots;

  return (
    <div
      className="space-y-6"
      data-testid={`horticulture-catalog-${libraryCategory === 'Fruits' ? 'fruits' : 'vegetables'}`}
    >
      {/* Editorial Category Banner */}
      <div className="bg-agro-card rounded-3xl border border-agro-border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-agro-gold tracking-wide">
              {libraryCategory === 'Fruits'
                ? `${categoryDisplayLabel} · Orchard & Berry Knowledge Base (${merged.totalAvailable} Crops)`
                : `${categoryDisplayLabel} · 8 Botanical & Agronomic Subgroups (${merged.totalAvailable} Crops)`}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-agro-text tracking-tight text-balance">
              {libraryCategory === 'Fruits'
                ? 'Fruit Crops Cultivation & Agronomy Library'
                : 'Vegetable Crops Cultivation & Agronomy Library'}
            </h2>
            <p className="text-sm text-agro-muted leading-relaxed max-w-2xl">
              {libraryCategory === 'Fruits'
                ? 'Explore orchard establishment, rootstocks, bahar moisture regulation, ICAR & Maharashtra university varieties, IPM practices, and cold-chain storage across all verified fruit crops.'
                : 'Browse Solanaceous, Cole, Root, Bulb, Cucurbitaceous, Leguminous, Leafy, and specialty crops—documented across a standardized 23-section agronomy template alongside linked library records.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-agro-border/70 text-xs text-agro-muted">
            <span>
              Filter using the <strong className="text-agro-text">Crop Library</strong> search bar above by crop name, Hindi/Marathi name, or botanical species.
            </span>
            {(searchQuery.trim() !== '' ||
              normalizedSubgroup !== 'All' ||
              showSavedOnly) && (
              <button
                type="button"
                onClick={onResetFilters}
                data-testid="horticulture-reset-filters-btn"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 text-agro-gold" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[210px] lg:min-h-[240px] bg-agro-surface border-t lg:border-t-0 lg:border-l border-agro-border overflow-hidden grid grid-cols-2">
          <div className="relative h-full overflow-hidden border-r border-agro-border/60">
            <img
              src={bannerPrimaryImage}
              alt={
                libraryCategory === 'Fruits'
                  ? 'Fresh Indian mango, pomegranate, banana, papaya, and guava orchard harvest'
                  : 'Fresh Indian tomatoes, brinjal, okra, cauliflower, cabbage, and spinach harvest'
              }
              referrerPolicy="no-referrer"
              className="lg:absolute lg:inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="relative h-full overflow-hidden">
            <img
              src={bannerSecondaryImage}
              alt={
                libraryCategory === 'Fruits'
                  ? 'Fresh Nagpur oranges, green sweet lime mosambi, grapes, strawberries, and litchis'
                  : 'Fresh bitter gourd, bottle gourd, ridge gourd, carrots, beetroot, and red onions'
              }
              referrerPolicy="no-referrer"
              className="lg:absolute lg:inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-agro-bg via-agro-bg/45 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3 pointer-events-none">
            <div className="text-xs text-agro-text">
              <p className="font-semibold text-agro-gold">ICAR &amp; State Agricultural Universities</p>
              <p className="text-agro-muted">Includes MPKV, Dr. BSKKV, Dr. PDKV, NRCP &amp; DOGR notes</p>
            </div>
            <span className="text-2xl font-display font-bold text-agro-gold tabular-nums shrink-0">
              {totalVisible}
            </span>
          </div>
        </div>
      </div>

      {/* Vegetable Subgroups Segmented Controls */}
      {libraryCategory === 'Vegetables' && (
        <div
          className="bg-agro-card rounded-2xl p-3 border border-agro-border space-y-2"
          aria-label="Vegetable botanical subgroups"
        >
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold text-agro-muted">
              Filter by Vegetable Crop Group
            </span>
            <span className="text-xs text-agro-gold tabular-nums font-semibold">
              Showing {totalVisible} of {merged.totalAvailable} entries
            </span>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Vegetable subgroup filters">
            <button
              type="button"
              onClick={() => onChangeSubgroup('All')}
              data-testid="veg-subgroup-all"
              aria-pressed={normalizedSubgroup === 'All'}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                normalizedSubgroup === 'All'
                  ? 'bg-agro-gold text-agro-bg border-agro-gold'
                  : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
              }`}
            >
              All Vegetables ({merged.totalAvailable})
            </button>
            {HORTICULTURE_VEGETABLE_SUBGROUPS.map((subgroup) => {
              const active = normalizedSubgroup === subgroup;
              const slug = subgroup.toLowerCase().replace(/[^a-z0-9]+/g, '-');
              return (
                <button
                  key={subgroup}
                  type="button"
                  onClick={() => onChangeSubgroup(subgroup)}
                  data-testid={`veg-subgroup-${slug}`}
                  aria-pressed={active}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                    active
                      ? 'bg-agro-gold text-agro-bg border-agro-gold'
                      : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                  }`}
                >
                  {subgroup} ({merged.subgroupCounts[subgroup]})
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Result Count Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-agro-muted">
        <span className="tabular-nums">
          Displaying <strong className="text-agro-text">{totalVisible}</strong>{' '}
          {libraryCategory === 'Fruits' ? 'fruit crops' : 'vegetable crops'}
          {libraryCategory === 'Vegetables' && normalizedSubgroup !== 'All'
            ? ` · ${normalizedSubgroup}`
            : ''}
          {showSavedOnly ? ' · Saved only' : ''}
        </span>
        <span>
          {isSignedIn
            ? '23-section cultivation reference & verified stage photos'
            : 'Public crop overview · Sign in to unlock full 23-section cultivation guides'}
        </span>
      </div>

      {/* Empty Search / Filter State */}
      {totalVisible === 0 ? (
        <div
          className="bg-agro-card rounded-3xl border border-agro-border p-10 text-center space-y-4"
          data-testid="horticulture-empty-state"
        >
          <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mx-auto">
            <Sprout className="w-6 h-6" />
          </div>
          <div className="space-y-1 max-w-md mx-auto">
            <h3 className="font-display text-lg font-bold text-agro-text">
              No matching {libraryCategory.toLowerCase()} found
            </h3>
            <p className="text-xs sm:text-sm text-agro-muted">
              Try another common name, Hindi/Marathi name, botanical species, or reset your active filters.
            </p>
          </div>
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Show All {categoryDisplayLabel}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {merged.entries.map(({ profile, linkedCrop }, index) => {
            const customUploadedThumb =
              linkedCrop?.imageUrl &&
              (linkedCrop.imageUrl.startsWith('data:') ||
                linkedCrop.imageUrl.includes('firebasestorage'))
                ? linkedCrop.imageUrl
                : null;
            const thumbSrc = customUploadedThumb || resolveHorticultureImage(profile, linkedCrop);
            const hasUniquePhoto = Boolean(thumbSrc && !failedImages[profile.id]);
            const isDualCategory = Boolean(profile.secondaryCategories?.length);
            const isSaved = Boolean(linkedCrop && bookmarkedCropIds.includes(linkedCrop.id));

            return (
              <article
                key={profile.id}
                className="group bg-agro-card rounded-2xl border border-agro-border hover:border-agro-gold/70 p-5 flex flex-col justify-between space-y-4 transition-colors"
                data-testid={`horticulture-card-${profile.id}`}
              >
                <div className="space-y-3">
                  {/* Top Header Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium">
                        <span className="text-agro-gold/90 tabular-nums">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true" className="text-agro-border">
                          ·
                        </span>
                        <span className="text-agro-gold">
                          {profile.vegetableSubgroup && activeHorticultureCategory === 'Vegetable Crops'
                            ? profile.vegetableSubgroup
                            : categoryDisplayLabel}
                        </span>
                        <span aria-hidden="true" className="text-agro-border">
                          ·
                        </span>
                        <span className="text-agro-muted">{profile.sections.family}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-agro-text leading-snug group-hover:text-agro-gold transition-colors">
                        {profile.commonName}
                      </h3>
                      <p className="text-xs italic font-serif text-agro-gold/90 truncate">
                        {profile.sections.botanicalName}
                      </p>
                    </div>

                    {hasUniquePhoto ? (
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-agro-border bg-agro-surface shrink-0">
                        <img
                          src={thumbSrc}
                          alt={`${profile.commonName} specimen`}
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [profile.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        className="w-10 h-10 rounded-xl border border-agro-border bg-agro-surface text-agro-gold flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        <Sprout className="w-5 h-5" />
                      </div>
                    )}
                  </div>

                  {/* Local Names & Introduction */}
                  <p className="text-xs text-agro-muted leading-relaxed line-clamp-3">
                    <span className="text-agro-text font-medium">{profile.localNames}</span>
                    {isDualCategory ? ' · Fruit & Cucurbit' : ''}
                    <span aria-hidden="true"> — </span>
                    {profile.sections.cropIntroduction}
                  </p>

                  {/* Scannable Preview Metadata */}
                  <div className="pt-2.5 border-t border-agro-border/80 space-y-1.5 text-xs text-agro-muted">
                    <div className="flex items-start gap-2">
                      <Thermometer className="w-3.5 h-3.5 text-agro-gold shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{profile.climateSummary}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Calendar className="w-3.5 h-3.5 text-agro-gold shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{profile.seasonSummary}</span>
                    </div>
                    {isSignedIn && profile.maharashtraNotes && (
                      <div className="flex items-start gap-2">
                        <MapPin className="w-3.5 h-3.5 text-agro-gold shrink-0 mt-0.5" />
                        <span className="line-clamp-1">Maharashtra: {profile.maharashtraNotes}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectHorticultureCrop(profile)}
                      data-testid={`open-horticulture-crop-${profile.id}`}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-agro-surface hover:bg-agro-gold text-agro-text hover:text-agro-bg border border-agro-border hover:border-agro-gold text-xs sm:text-sm font-bold transition-colors flex items-center justify-between cursor-pointer whitespace-nowrap"
                    >
                      <span>Open 23-Section Crop Guide</span>
                      <ChevronRight className="w-4 h-4 shrink-0" />
                    </button>

                    {linkedCrop && onToggleBookmark && (
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(linkedCrop)}
                        aria-label={
                          isSaved
                            ? `Remove ${profile.commonName} from Saved Crops`
                            : `Bookmark ${profile.commonName}`
                        }
                        aria-pressed={isSaved}
                        data-testid={`horticulture-bookmark-${profile.id}`}
                        className={`p-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                          isSaved
                            ? 'bg-agro-gold text-agro-bg border-agro-gold'
                            : 'bg-agro-surface text-agro-gold border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover'
                        }`}
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                      </button>
                    )}
                  </div>

                  {isSignedIn && linkedCrop && (
                    <button
                      type="button"
                      onClick={() => onSelectDbCrop(linkedCrop)}
                      data-testid={`open-linked-db-crop-${linkedCrop.id}`}
                      className="w-full py-1.5 px-3 rounded-lg bg-agro-surface/60 hover:bg-agro-hover text-agro-muted hover:text-agro-gold border border-agro-border/80 text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Database className="w-3.5 h-3.5 text-agro-gold shrink-0" />
                        <span>Stage Photos &amp; DB Profile</span>
                      </span>
                      <span className="text-[11px] tabular-nums">
                        {getCropGallery(linkedCrop, cropPhotosMap, deletedCropPhotoIds).length} photos
                      </span>
                    </button>
                  )}
                </div>
              </article>
            );
          })}

          {/* Preserved Unlinked DB Records */}
          {merged.unlinkedDbCrops.map((crop) => (
            <CropCard
              key={crop.id}
              crop={crop}
              galleryCount={getCropGallery(crop, cropPhotosMap, deletedCropPhotoIds).length}
              onSelect={onSelectDbCrop}
              onZoom={onZoomDbCrop}
              isOwner={isOwner}
              isSignedIn={isSignedIn}
              isBookmarked={bookmarkedCropIds.includes(crop.id)}
              onToggleBookmark={onToggleBookmark}
              onEdit={onEditDbCrop}
              onDelete={onDeleteDbCrop}
            />
          ))}
        </div>
      )}
    </div>
  );
};
