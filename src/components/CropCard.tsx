import React from 'react';
import { Sparkles, Calendar, Layers, Eye, Edit3, Trash2, Tag, ZoomIn, Bookmark } from 'lucide-react';
import { Crop } from '../types';
import { resolveCropCategory, resolveVegetableSubcategory } from '../utils/cropCategories';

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

  return (
    <div className={`group relative bg-white rounded-3xl border overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between ${
      crop.featured ? 'border-[#D9A441] ring-1 ring-[#D9A441]/30' : 'border-[#E5E8DD] hover:border-[#72A85B]'
    }`}>
      
      {/* Media Container (Overlays stay siblings outside the photo button for valid accessible HTML) */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#F5F3E8]">
        {/* Featured Ribbon */}
        {crop.featured && (
          <div className="absolute top-3 left-3 z-10 pointer-events-none flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D9A441] text-[#174D35] text-xs font-bold shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Staple</span>
          </div>
        )}

        {/* Owner Quick Action Buttons */}
        {isOwner && (
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 bg-white/95 backdrop-blur-md p-1 rounded-xl shadow-md border border-[#E5E8DD]">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit?.(crop);
              }}
              className="p-1.5 text-[#26352D]/70 hover:text-[#174D35] hover:bg-[#F5F3E8] rounded-lg transition-colors cursor-pointer"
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
              className="p-1.5 text-[#26352D]/70 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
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
          className="relative w-full h-full block text-left cursor-zoom-in focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#174D35]"
        >
          <img
            src={crop.imageUrl || crop.matureImageUrl || crop.floweringImageUrl || crop.seedImageUrl}
            alt={crop.commonName}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/images/hero_young_crops_1794716663417.jpg';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#10291D]/90 via-[#10291D]/30 to-transparent" />
          
          {/* Title overlay + Zoom badge on bottom of image */}
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 text-white">
            <div className="min-w-0">
              <h3 className="text-lg sm:text-xl font-bold tracking-tight leading-snug drop-shadow-xs line-clamp-2">
                {crop.commonName}
              </h3>
              <p className="text-xs sm:text-sm italic font-serif text-[#F5F3E8]/90 drop-shadow-xs truncate">
                {crop.scientificName}
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/55 group-hover:bg-[#174D35] text-white text-[11px] font-bold backdrop-blur-xs border border-white/25 transition-colors">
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
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#174D35] text-white text-xs font-bold">
              <Tag className="w-3 h-3 text-[#D9A441]" />
              {category}
            </span>

            {vegetableSubcategory && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#72A85B]/15 text-[#174D35] text-[11px] font-semibold border border-[#72A85B]/30">
                {vegetableSubcategory}
              </span>
            )}

            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5F3E8] text-[#26352D] text-[11px] font-medium border border-[#E5E8DD]">
              <Layers className="w-3 h-3 text-[#72A85B]" />
              {crop.family}
            </span>

            {crop.season && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F5F3E8]/70 text-[#26352D]/80 text-[11px] font-medium">
                <Calendar className="w-3 h-3 text-[#72A85B]" />
                {crop.season}
              </span>
            )}
          </div>

          {/* Key Traits: Colour, Shape, Size */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[#26352D]/80">
            <div className="bg-[#F5F3E8]/70 p-2.5 rounded-xl border border-[#E5E8DD]">
              <span className="font-bold text-[#26352D] block mb-0.5">Colour</span>
              <span className="line-clamp-1">{crop.colour}</span>
            </div>
            <div className="bg-[#F5F3E8]/70 p-2.5 rounded-xl border border-[#E5E8DD]">
              <span className="font-bold text-[#26352D] block mb-0.5">Grain Size</span>
              <span className="line-clamp-1">{crop.size}</span>
            </div>
          </div>

          <div className="bg-[#F5F3E8]/70 p-2.5 rounded-xl border border-[#E5E8DD] text-xs text-[#26352D]/80">
            <span className="font-bold text-[#26352D] block mb-0.5">Shape</span>
            <span className="line-clamp-2">{crop.shape}</span>
          </div>

          {/* Description snippet */}
          <p className="text-xs sm:text-sm text-[#26352D]/75 line-clamp-2 leading-relaxed">
            {crop.description}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-5 pt-4 border-t border-[#E5E8DD] flex items-center gap-2">
          <button
            onClick={() => onSelect(crop)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35] text-[#174D35] hover:text-white border border-[#E5E8DD] hover:border-[#174D35] text-xs sm:text-sm font-bold transition-all cursor-pointer"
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
                  ? 'bg-[#174D35] text-white border-[#174D35] hover:bg-[#103826] shadow-2xs'
                  : 'bg-[#F5F3E8] text-[#26352D]/70 border-[#E5E8DD] hover:bg-[#174D35]/10 hover:text-[#174D35]'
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
