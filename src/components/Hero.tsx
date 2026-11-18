import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import heroYoungCropsImg from '../assets/images/hero_young_crops_1794716663417.jpg';

interface HeroProps {
  language: AppLanguage;
  onSearchOpen: (initialQuery?: string) => void;
  onNavigate: (section: SectionType) => void;
  onSelectCategory?: (category: string) => void;
  onSelectSoybean?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  language,
  onSearchOpen,
  onNavigate,
  onSelectCategory,
  onSelectSoybean
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const t = getTranslations(language);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchOpen(heroQuery.trim());
  };

  return (
    <section className="bg-[#F5F3E8] pt-8 sm:pt-12 lg:pt-16 pb-10 sm:pb-14 border-b border-[#E5E8DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Brand Headline, Supporting Text & Search */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#174D35] mb-3">
              {t.hero.kicker}
            </p>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#26352D] tracking-tight leading-[1.08]">
              {t.hero.headline}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-[#26352D]/80 max-w-2xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Prominent Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-7 sm:mt-8 max-w-2xl"
              role="search"
              aria-label="Search crops and agricultural information"
            >
              <div className="flex items-center bg-white rounded-2xl border border-[#E5E8DD] focus-within:border-[#174D35] shadow-sm transition-colors p-1.5 sm:p-2 gap-2">
                <div className="pl-2.5 sm:pl-3 text-[#72A85B] shrink-0">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  onFocus={() => {
                    if (heroQuery.trim()) onSearchOpen(heroQuery.trim());
                  }}
                  placeholder={t.hero.searchPlaceholder}
                  aria-label="Search crops and agricultural guides"
                  data-testid="hero-search-input"
                  className="w-full bg-transparent text-sm sm:text-base text-[#26352D] placeholder-[#26352D]/45 focus:outline-hidden py-2"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.hero.searchCta}</span>
                  <ArrowRight className="w-4 h-4 hidden sm:inline" />
                </button>
              </div>

              {/* Clean Text Quick Links (Zero pill clutter) */}
              <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#26352D]/70">
                <span className="font-semibold text-[#26352D]">{t.hero.quickLabel}</span>
                <button
                  type="button"
                  onClick={() => (onSelectSoybean ? onSelectSoybean() : onNavigate('crops'))}
                  className="font-semibold text-[#174D35] hover:underline cursor-pointer"
                >
                  Soybean
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => (onSelectCategory ? onSelectCategory('Cereals') : onNavigate('crops'))}
                  className="font-semibold text-[#174D35] hover:underline cursor-pointer"
                >
                  Cereals
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => (onSelectCategory ? onSelectCategory('Medicinal Plants') : onNavigate('crops'))}
                  className="font-semibold text-[#174D35] hover:underline cursor-pointer"
                >
                  Medicinal Plants
                </button>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('weather')}
                  className="font-semibold text-[#174D35] hover:underline cursor-pointer"
                >
                  Weather Advisory
                </button>
              </div>
              {/* Primary Ecosystem Shortcuts */}
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  data-testid="hero-open-dashboard-btn"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.openDashboardBtn}</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A441]" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('crops')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#E5E8DD]/40 text-[#174D35] border border-[#E5E8DD] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.browseCropsBtn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Editorial Seedling Photography */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl bg-white p-2 border border-[#E5E8DD] shadow-sm flex">
              <img
                src={heroYoungCropsImg}
                alt="Healthy young green crop seedlings growing in rich agricultural soil"
                className="w-full h-full min-h-[250px] sm:min-h-[320px] lg:min-h-[360px] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
