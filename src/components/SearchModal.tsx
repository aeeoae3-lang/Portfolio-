import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Wheat, Bug, ShieldAlert, Lightbulb, ArrowRight, CornerDownLeft, Tag, BookOpen } from 'lucide-react';
import { Crop, Pest, Disease, FarmingTip, CropCategory, HorticultureCropProfile } from '../types';
import { searchAll } from '../utils/filterAndSearch';
import { CROP_CATEGORIES, resolveCropCategory } from '../utils/cropCategories';
import {
  HORTICULTURE_TO_LIBRARY_CATEGORY,
  filterUnlinkedHorticultureProfilesForAllSearch,
  getCropCategoryDisplayLabel,
  getDeduplicatedLibraryCategoryCount
} from '../utils/horticultureCatalogCore';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  crops: Crop[];
  horticultureProfiles?: readonly HorticultureCropProfile[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
  initialQuery?: string;
  onSelectItem: (type: 'crop' | 'pest' | 'disease' | 'tip', item: any) => void;
  onSelectCategory?: (category: CropCategory) => void;
  onSelectHorticultureCrop?: (profile: HorticultureCropProfile) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  crops,
  horticultureProfiles = [],
  pests,
  diseases,
  tips,
  initialQuery = '',
  onSelectItem,
  onSelectCategory,
  onSelectHorticultureCrop
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [activeFilter, setActiveFilter] = useState<'all' | 'crop' | 'pest' | 'disease' | 'tip'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialQuery) setQuery(initialQuery);
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen, initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const trimmedQuery = query.trim();
  const normalizedQuery = trimmedQuery.toLowerCase();
  const rawResults = trimmedQuery ? searchAll(trimmedQuery, crops, pests, diseases, tips) : [];
  const results = activeFilter === 'all'
    ? rawResults
    : rawResults.filter(r => r.type === activeFilter);

  const matchedDbCrops = rawResults
    .filter((r) => r.type === 'crop')
    .map((r) => r.item as Crop);

  const horticultureResults =
    trimmedQuery && (activeFilter === 'all' || activeFilter === 'crop')
      ? filterUnlinkedHorticultureProfilesForAllSearch(trimmedQuery, matchedDbCrops, horticultureProfiles)
      : [];

  const matchedCategory = normalizedQuery.length >= 3
    ? CROP_CATEGORIES.find(cat => cat.toLowerCase().includes(normalizedQuery) || normalizedQuery.includes(cat.toLowerCase()))
    : undefined;
  const matchedCategoryCount = matchedCategory
    ? matchedCategory === 'Fruits' || matchedCategory === 'Vegetables'
      ? getDeduplicatedLibraryCategoryCount(crops, matchedCategory, horticultureProfiles)
      : crops.filter(c => resolveCropCategory(c) === matchedCategory).length
    : 0;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'crop': return <Wheat className="w-4 h-4 text-agro-gold" />;
      case 'pest': return <Bug className="w-4 h-4 text-red-400" />;
      case 'disease': return <ShieldAlert className="w-4 h-4 text-amber-300" />;
      default: return <Lightbulb className="w-4 h-4 text-agro-gold" />;
    }
  };

  const hasAnyResults = results.length > 0 || horticultureResults.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-3 sm:px-4 bg-black/70 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="w-full max-w-2xl bg-agro-card rounded-3xl shadow-2xl border border-agro-border overflow-hidden flex flex-col max-h-[80vh]"
        role="dialog"
        aria-modal="true"
        aria-labelledby="search-modal-title"
      >
        <h2 id="search-modal-title" className="sr-only">
          Search AgroVya Crops, Pests, Diseases, and Farming Guides
        </h2>

        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-agro-border flex items-center gap-3 bg-agro-surface">
          <Search className="w-5 h-5 sm:w-6 sm:h-6 text-agro-gold shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search crops (Fruits, Vegetables, Mango, Broccoli, Pulses, Tulsi), pests..."
            className="w-full bg-transparent text-sm sm:text-base text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-lg text-agro-muted hover:text-agro-text hover:bg-agro-hover cursor-pointer"
              aria-label="Clear query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-bold text-agro-text hover:text-agro-gold bg-agro-bg border border-agro-border rounded-lg cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Filter Pills */}
        <div className="px-4 py-2.5 border-b border-agro-border flex items-center gap-1.5 overflow-x-auto bg-agro-card">
          <span className="text-xs font-semibold text-agro-muted pr-1 shrink-0">Filter:</span>
          {(['all', 'crop', 'pest', 'disease', 'tip'] as const).map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3 py-1 rounded-lg text-xs font-bold capitalize whitespace-nowrap transition-all cursor-pointer border ${
                activeFilter === filter
                  ? 'bg-agro-gold text-agro-bg border-agro-gold'
                  : 'bg-agro-surface text-agro-text border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover'
              }`}
            >
              {filter === 'all' ? 'All Results' : filter + 's'}
            </button>
          ))}
        </div>

        {/* Category Quick-Jump Banner when query matches a Crop Category */}
        {matchedCategory && onSelectCategory && (activeFilter === 'all' || activeFilter === 'crop') && (
          <div className="px-4 py-2.5 bg-agro-surface border-b border-agro-border flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-agro-text font-semibold">
              <Tag className="w-4 h-4 text-agro-gold shrink-0" />
              <span>
                Category match: <strong className="text-agro-gold">{getCropCategoryDisplayLabel(matchedCategory)}</strong> ({matchedCategoryCount} {matchedCategoryCount === 1 ? 'crop' : 'crops'})
              </span>
            </div>
            <button
              onClick={() => {
                onSelectCategory(matchedCategory);
                onClose();
              }}
              className="px-3 py-1.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              <span>Open in Crop Library</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Results List */}
        <div className="p-2 sm:p-3 overflow-y-auto flex-1 space-y-1 divide-y divide-agro-border/60">
          {query.trim() === '' ? (
            <div className="py-12 text-center text-agro-muted">
              <Search className="w-8 h-8 text-agro-gold/50 mx-auto mb-2" />
              <p className="text-sm font-medium text-agro-text">Type something to search across AgroVya</p>
              <p className="text-xs text-agro-muted mt-1">Try "Fruits", "Vegetables", "Broccoli", "Mosambi", "Pulses", or "Rust"</p>
            </div>
          ) : !hasAnyResults ? (
            <div className="py-12 text-center text-agro-muted">
              <p className="text-sm font-medium text-agro-text">No agricultural records found for "{query}"</p>
              <p className="text-xs text-agro-muted mt-1">Check spelling or choose a different category</p>
            </div>
          ) : (
            <>
              {horticultureResults.map(profile => {
                const libCat = HORTICULTURE_TO_LIBRARY_CATEGORY[profile.primaryCategory];
                return (
                  <button
                    key={`horticulture-${profile.id}`}
                    type="button"
                    onClick={() => {
                      onSelectHorticultureCrop?.(profile);
                      onClose();
                    }}
                    className="w-full text-left group p-3 sm:p-4 rounded-2xl hover:bg-agro-hover transition-all cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-agro-surface border border-agro-border group-hover:border-agro-gold/60 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                        <BookOpen className="w-4 h-4 text-agro-gold" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm sm:text-base font-bold text-agro-text group-hover:text-agro-gold truncate">
                            {profile.commonName}
                          </h4>
                          <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-agro-surface text-agro-gold border border-agro-border shrink-0">
                            {getCropCategoryDisplayLabel(libCat)}
                            {profile.vegetableSubgroup ? ` · ${profile.vegetableSubgroup}` : ''}
                          </span>
                        </div>
                        <p className="text-xs italic font-serif text-agro-muted truncate">
                          {profile.sections.botanicalName}
                        </p>
                        <p className="text-xs text-agro-muted line-clamp-1 mt-0.5">
                          {profile.sections.cropIntroduction}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0 text-agro-muted group-hover:text-agro-gold transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}

              {results.map(res => (
                <button
                  key={`${res.type}-${res.id}`}
                  type="button"
                  onClick={() => {
                    onSelectItem(res.type, res.item);
                    onClose();
                  }}
                  className="w-full text-left group p-3 sm:p-4 rounded-2xl hover:bg-agro-hover transition-all cursor-pointer flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-agro-surface border border-agro-border group-hover:border-agro-gold/60 flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      {getTypeIcon(res.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm sm:text-base font-bold text-agro-text group-hover:text-agro-gold truncate">
                          {res.title}
                        </h4>
                        <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-agro-surface text-agro-gold border border-agro-border shrink-0">
                          {res.badge}
                        </span>
                      </div>
                      {res.subtitle && (
                        <p className="text-xs italic font-serif text-agro-muted truncate">
                          {res.subtitle}
                        </p>
                      )}
                      <p className="text-xs text-agro-muted line-clamp-1 mt-0.5">
                        {res.description}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-agro-muted group-hover:text-agro-gold transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </>
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 bg-agro-surface border-t border-agro-border text-center text-xs text-agro-muted hidden sm:flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1"><CornerDownLeft className="w-3 h-3" /> Select result</span>
            <span>•</span>
            <span>ESC to close</span>
          </div>
          <span>AgroVya Instant Knowledge Index</span>
        </div>

      </div>
    </div>
  );
};
