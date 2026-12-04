import React, { useEffect, useState } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import { buildHomepageGreeting } from '../utils/homepageGreeting';
import heroYoungCropsImg from '../assets/images/hero_young_crops_1794716663417.jpg';
import { BrandLogo } from './BrandLogo';

interface HeroProps {
  language: AppLanguage;
  userName?: string | null;
  onSearchOpen: (initialQuery?: string) => void;
  onNavigate: (section: SectionType) => void;
  onSelectCategory?: (category: string) => void;
  onSelectSoybean?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  language,
  userName,
  onSearchOpen,
  onNavigate,
  onSelectCategory,
  onSelectSoybean
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [currentHour, setCurrentHour] = useState<number>(() => new Date().getHours());
  const t = getTranslations(language);

  useEffect(() => {
    const syncHour = () => setCurrentHour(new Date().getHours());
    syncHour();
    const intervalId = window.setInterval(syncHour, 60_000);
    window.addEventListener('focus', syncHour);
    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', syncHour);
    };
  }, []);

  const greeting = buildHomepageGreeting(currentHour, userName, language);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchOpen(heroQuery.trim());
  };

  return (
    <section
      className="relative overflow-hidden bg-agro-bg text-agro-text pt-12 sm:pt-16 lg:pt-24 pb-14 sm:pb-20 lg:pb-24 border-b border-agro-border"
      aria-labelledby="hero-welcome-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Minimal Personalized Greeting, Brand Motto & Quiet Search */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-3" data-testid="homepage-greeting-banner">
              <p
                data-testid="homepage-time-greeting"
                className="text-base sm:text-lg font-medium text-[#9AC97E] tracking-tight"
              >
                {greeting.userName ? (
                  <>
                    {greeting.baseGreeting},{' '}
                    <span
                      data-testid="homepage-greeting-name"
                      className="font-greeting-name"
                    >
                      {greeting.userName}
                    </span>{' '}
                    {greeting.emoji}
                  </>
                ) : (
                  greeting.greetingLine
                )}
              </p>

              <div className="flex items-center gap-2.5">
                <BrandLogo size="sm" alt="AgroVya official brand logo" />
                <p
                  data-testid="homepage-welcome-title"
                  className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-agro-gold"
                >
                  {greeting.welcomeLine}
                </p>
              </div>
            </div>

            <h1
              id="hero-welcome-heading"
              className="mt-4 font-display text-3xl sm:text-5xl lg:text-[3.55rem] font-bold text-agro-text tracking-tight leading-[1.08] text-balance max-w-2xl"
            >
              {t.hero.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-agro-muted max-w-xl leading-relaxed">
              {t.hero.subtitle}
            </p>

            {/* Restrained Unified Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="mt-8 sm:mt-10 max-w-xl"
              role="search"
              aria-label="Search crops and agricultural information"
            >
              <div className="flex items-center bg-agro-surface/75 border border-agro-border rounded-2xl focus-within:border-[#72A85B] transition-colors duration-200 p-1.5 sm:p-2 gap-2">
                <div className="pl-2.5 sm:pl-3 text-[#72A85B] shrink-0">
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
                  className="shrink-0 bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>{t.hero.searchCta}</span>
                  <ArrowRight className="w-4 h-4 hidden sm:inline" />
                </button>
              </div>

              {/* Quiet Text Quick-Search Links */}
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-agro-muted">
                <span className="font-medium text-agro-muted">{t.hero.quickLabel}</span>
                <button
                  type="button"
                  onClick={() => (onSelectSoybean ? onSelectSoybean() : onNavigate('crops'))}
                  className="font-medium text-agro-text/90 hover:text-agro-gold hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Soybean
                </button>
                <button
                  type="button"
                  onClick={() => (onSelectCategory ? onSelectCategory('Cereals') : onNavigate('crops'))}
                  className="font-medium text-agro-text/90 hover:text-agro-gold hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Cereals
                </button>
                <button
                  type="button"
                  onClick={() => (onSelectCategory ? onSelectCategory('Medicinal Plants') : onNavigate('crops'))}
                  className="font-medium text-agro-text/90 hover:text-agro-gold hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Medicinal Plants
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('weather')}
                  className="font-medium text-agro-text/90 hover:text-agro-gold hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                >
                  Weather Advisory
                </button>
              </div>

              {/* Focused Primary & Secondary Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  data-testid="hero-open-dashboard-btn"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.openDashboardBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('crops')}
                  data-testid="hero-browse-crops-btn"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-transparent hover:bg-agro-surface text-agro-text border border-agro-border hover:border-[#72A85B]/70 text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span>{t.hero.browseCropsBtn}</span>
                </button>
              </div>
            </form>
          </div>

          {/* Right Column: Serene Botanical Photography Frame */}
          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-3xl bg-agro-surface/40 border border-agro-border p-2.5 flex">
              <img
                src={heroYoungCropsImg}
                referrerPolicy="no-referrer"
                alt="Healthy young green crop seedlings growing in rich agricultural soil"
                className="w-full h-full min-h-[260px] sm:min-h-[340px] lg:min-h-[400px] object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
