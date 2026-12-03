import React from 'react';
import { Sparkles, Calendar, Layers, Eye, Edit3, Trash2, Tag, ZoomIn, Bookmark } from 'lucide-react';
import { Crop } from '../types';
import { resolveCropCategory, resolveVegetableSubcategory } from '../utils/cropCategories';
import {
  getLibraryFruitOrVegGrowthStages,
  isFruitOrVegetableCategory,
  isUsableStageImageUrl
} from '../utils/horticultureStages';

interface CropCardProps {
  crop: Crop;
  onSelect: (crop: Crop) => void;
  onZoom?: (crop: Crop) => void;
  galleryCount?: number;
  isOwner: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: (crop: Crop) => void;
  onEdit?: (crop: Crop) => void;
  onDelete?: (crop: Crop) => void;
}

export const CropCard: React.FC<CropCardProps> = ({
  crop,
  onSelect,
  onZoom,
  galleryCount,
  isOwner,
  isBookmarked = false,
  onToggleBookmark,
  onEdit,
  onDelete
}) => {
  const category = resolveCropCategory(crop);
  const vegetableSubcategory = category === 'Vegetables' ? resolveVegetableSubcategory(crop) : null;
  const isCustomUploaded = Boolean(
    crop.imageUrl &&
      (crop.imageUrl.startsWith('data:') || crop.imageUrl.includes('firebasestorage'))
  );
  const fruitVegStages = isFruitOrVegetableCategory(category)
    ? getLibraryFruitOrVegGrowthStages(crop)
    : null;
  const fruitVegMatureSrc = fruitVegStages?.[2]?.imageUrl || '';
  const fruitVegAnyStageSrc =
    fruitVegMatureSrc || fruitVegStages?.[1]?.imageUrl || fruitVegStages?.[0]?.imageUrl || '';
  const usableCover = isUsableStageImageUrl(crop.imageUrl) ? crop.imageUrl : '';
  const cardImageSrc = isCustomUploaded
    ? crop.imageUrl
    : fruitVegAnyStageSrc ||
      usableCover ||
      (isUsableStageImageUrl(crop.matureImageUrl) ? crop.matureImageUrl : '') ||
      (isUsableStageImageUrl(crop.floweringImageUrl) ? crop.floweringImageUrl : '') ||
      (isUsableStageImageUrl(crop.seedImageUrl) ? crop.seedImageUrl : '') ||
      '/assets/images/hero_young_crops_1794716663417.jpg';

  return (
    <div className={`group relative bg-agro-card text-agro-text rounded-3xl border overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
      crop.featured ? 'border-agro-gold ring-1 ring-agro-gold/35' : 'border-agro-border hover:border-agro-gold/60'
    }`}>
      
      {/* Media Container (Overlays stay siblings outside the photo button for valid accessible HTML) */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-agro-surface">
        {/* Featured Ribbon */}
        {crop.featured && (
          <div className="absolute top-3 left-3 z-10 pointer-events-none flex items-center gap-1.5 px-3 py-1 rounded-full bg-agro-gold text-agro-bg text-xs font-bold shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Staple</span>
          </div>
        )}

        {/* Owner Quick Action Buttons */}
        {isOwner && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-agro-surface/95 backdrop-blur-md p-1 rounded-xl shadow-md border border-agro-border">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(crop);
              }}
              className="p-1.5 text-agro-muted hover:text-agro-gold hover:bg-agro-hover rounded-lg transition-colors cursor-pointer"
              title="Edit Crop (Owner)"
              aria-label={`Edit ${crop.commonName}`}
            >
              <Edit3 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete?.(crop);
              }}
              className="p-1.5 text-agro-muted hover:text-red-300 hover:bg-red-950/60 rounded-lg transition-colors cursor-pointer"
              title="Delete Crop (Owner)"
              aria-label={`Delete ${crop.commonName}`}
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Clickable Crop Photo Trigger (Opens full-screen zoom popup) */}
        <button
          type="button"
          onClick={() => (onZoom ? onZoom(crop) : onSelect(crop))}
          aria-label={`Zoom photo of ${crop.commonName}`}
          className="relative w-full h-full block text-left cursor-zoom-in focus:outline-hidden focus-visible:ring-2 focus-visible:ring-agro-gold"
        >
          <img
            src={cardImageSrc}
            alt={crop.commonName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/images/hero_young_crops_1794716663417.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-agro-bg/95 via-agro-bg/35 to-transparent" />
          
          {/* Title overlay + Zoom badge on bottom of image */}
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-agro-text">
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight leading-snug drop-shadow-xs line-clamp-2 text-agro-text">
                {crop.commonName}
              </h3>
              <p className="text-xs sm:text-sm italic font-serif text-agro-gold/95 drop-shadow-xs truncate">
                {crop.scientificName}
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-agro-bg/85 group-hover:bg-agro-gold group-hover:text-agro-bg text-agro-text text-[11px] font-bold backdrop-blur-xs border border-agro-border transition-colors">
              <ZoomIn className="w-3 h-3" />
              <span>{galleryCount && galleryCount > 1 ? `${galleryCount} photos` : 'Zoom'}</span>
            </span>
          </div>
        </button>
      </div>

      {/* Content Details */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3.5">
          {/* Category, Subcategory, Family & Season */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-agro-surface border border-agro-border text-agro-gold text-xs font-bold">
              <Tag className="w-3 h-3 text-agro-gold" />
              {category}
            </span>

            {vegetableSubcategory && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-agro-gold/15 text-agro-gold text-[11px] font-semibold border border-agro-gold/30">
                {vegetableSubcategory}
              </span>
            )}

            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-agro-surface text-agro-text text-[11px] font-medium border border-agro-border">
              <Layers className="w-3 h-3 text-agro-gold" />
              {crop.family}
            </span>

            {crop.season && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-agro-surface/80 text-agro-muted text-[11px] font-medium border border-agro-border/70">
                <Calendar className="w-3 h-3 text-agro-gold" />
                {crop.season}
              </span>
            )}
          </div>

          {/* Key Traits: Colour, Shape, Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-agro-muted">
            <div className="bg-agro-surface p-2.5 rounded-xl border border-agro-border">
              <span className="font-bold text-agro-text block mb-0.5">Colour</span>
              <span className="line-clamp-1">{crop.colour}</span>
            </div>
            <div className="bg-agro-surface p-2.5 rounded-xl border border-agro-border">
              <span className="font-bold text-agro-text block mb-0.5">Grain Size</span>
              <span className="line-clamp-1">{crop.size}</span>
            </div>
          </div>

          <div className="bg-agro-surface p-2.5 rounded-xl border border-agro-border text-xs text-agro-muted">
            <span className="font-bold text-agro-text block mb-0.5">Shape</span>
            <span className="line-clamp-2">{crop.shape}</span>
          </div>

          {/* Description snippet */}
          <p className="text-xs sm:text-sm text-agro-muted line-clamp-2 leading-relaxed">
            {crop.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-4 border-t border-agro-border flex items-center gap-2">
          <button
            onClick={() => onSelect(crop)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-agro-surface hover:bg-agro-gold text-agro-text hover:text-agro-bg border border-agro-border hover:border-agro-gold text-xs sm:text-sm font-bold transition-all cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>View Details</span>
          </button>

          {onToggleBookmark && (
            <button
              type="button"
              onClick={() => onToggleBookmark(crop)}
              aria-label={isBookmarked ? `Remove ${crop.commonName} from Saved Crops` : `Bookmark ${crop.commonName}`}
              aria-pressed={isBookmarked}
              title={isBookmarked ? 'Saved in your profile' : 'Save crop to your profile'}
              data-testid={`bookmark-crop-${crop.id}`}
              className={`p-2.5 rounded-xl border transition-all shrink-0 cursor-pointer ${
                isBookmarked
                  ? 'bg-agro-gold text-agro-bg border-agro-gold hover:bg-agro-gold-hover shadow-2xs'
                  : 'bg-agro-surface text-agro-muted border-agro-border hover:bg-agro-hover hover:text-agro-gold'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
