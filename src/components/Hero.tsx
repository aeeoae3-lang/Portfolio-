import React, { useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import heroYoungCropsImg from '../assets/images/hero_young_crops_1794716663417.jpg';
import { BrandLogo } from './BrandLogo';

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
    <section
      className="relative overflow-hidden bg-agro-bg text-agro-text pt-10 sm:pt-14 lg:pt-16 pb-12 sm:pb-16 border-b border-agro-border"
      aria-labelledby="hero-welcome-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Welcome Copy, Prominent Search & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2.5 mb-3">
              <BrandLogo size="sm" alt="AgroVya official brand logo" />
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-agro-gold">
                AgroVya · {t.hero.kicker}
              </p>
            </div>

            <h1
              id="hero-welcome-heading"
              className="font-display text-3xl sm:text-5xl lg:text-[3.45rem] font-bold text-agro-text tracking-tight leading-[1.08] text-balance max-w-2xl"
            >
              {t.hero.headline}
            </h1>

            <p className="mt-4 sm:mt-5 text-base sm:text-lg text-agro-muted max-w-xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Prominent Unified Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-7 sm:mt-8 max-w-2xl"
              role="search"
              aria-label="Search crops and agricultural information"
            >
              <div className="flex items-center bg-agro-surface rounded-2xl border border-agro-border focus-within:border-agro-gold shadow-lg shadow-black/20 transition-colors duration-200 p-1.5 sm:p-2 gap-2">
                <div className="pl-2.5 sm:pl-3 text-agro-gold shrink-0">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder={t.hero.searchPlaceholder}
                  aria-label="Search crops and agricultural guides"
                  data-testid="hero-search-input"
                  className="w-full bg-transparent text-sm sm:text-base text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden py-2"
                />
                <button
                  type="submit"
                  className="shrink-0 bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.hero.searchCta}</span>
                  <ArrowRight className="w-4 h-4 hidden sm:inline" />
                </button>
              </div>

              {/* Clean Text Quick-Search Links */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-xs sm:text-sm text-agro-muted">
                <span className="font-semibold text-agro-text">{t.hero.quickLabel}</span>
                <button
                  type="button"
                  onClick={() => (onSelectSoybean ? onSelectSoybean() : onNavigate('crops'))}
                  className="font-medium text-agro-gold hover:text-agro-text hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Soybean
                </button>
                <button
                  type="button"
                  onClick={() => (onSelectCategory ? onSelectCategory('Cereals') : onNavigate('crops'))}
                  className="font-medium text-agro-gold hover:text-agro-text hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cereals
                </button>
                <button
                  type="button"
                  onClick={() => (onSelectCategory ? onSelectCategory('Medicinal Plants') : onNavigate('crops'))}
                  className="font-medium text-agro-gold hover:text-agro-text hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Medicinal Plants
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('weather')}
                  className="font-medium text-agro-gold hover:text-agro-text hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Weather Advisory
                </button>
              </div>

              {/* Focused Primary & Secondary Actions */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  data-testid="hero-open-dashboard-btn"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold shadow-md shadow-black/20 transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.openDashboardBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('crops')}
                  data-testid="hero-browse-crops-btn"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.browseCropsBtn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Editorial Seedling Photography Frame */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl bg-agro-card p-2 border border-agro-border shadow-2xl shadow-black/30 flex">
              <img
                src={heroYoungCropsImg}
                referrerPolicy="no-referrer"
                alt="Healthy young green crop seedlings growing in rich agricultural soil"
                className="w-full h-full min-h-[260px] sm:min-h-[330px] lg:min-h-[370px] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
