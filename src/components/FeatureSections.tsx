import React from 'react';
import { ArrowRight, ShieldCheck, Users, Leaf } from 'lucide-react';
import { Crop, SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import discoverSoybeanImg from '../assets/images/discover_soybean_crop_1794716663927.jpg';

interface FeatureSectionsProps {
  currentSection?: SectionType;
  language: AppLanguage;
  onNavigate: (section: SectionType) => void;
  soybeanCrop: Crop | null;
  onSelectCrop: (crop: Crop) => void;
  cropCount: number;
}

export const FeatureSections: React.FC<FeatureSectionsProps> = ({
  language,
  onNavigate,
  soybeanCrop,
  onSelectCrop,
  cropCount
}) => {
  const t = getTranslations(language);

  return (
    <>
      {/* 1. Featured Crop Spotlight */}
      <section
        className="py-12 sm:py-16 bg-agro-surface text-agro-text border-b border-agro-border"
        aria-labelledby="discover-crops-heading"
        data-testid="home-highlights-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-agro-gold mb-1.5">
                {t.discover.featuredLabel}
              </p>
              <h2
                id="discover-crops-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-agro-text tracking-tight"
              >
                {t.discover.heading}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('crops')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-agro-gold hover:text-agro-text transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>
                {t.discover.viewAllCrops} ({cropCount})
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {soybeanCrop && (
            <div className="bg-agro-card rounded-3xl border border-agro-border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-xl shadow-black/20">
              <div className="lg:col-span-6 p-3 sm:p-4 flex">
                <div className="w-full rounded-2xl overflow-hidden bg-agro-bg border border-agro-border">
                  <img
                    src={
                      soybeanCrop.imageUrl && !soybeanCrop.imageUrl.includes('unsplash.com')
                        ? soybeanCrop.imageUrl
                        : discoverSoybeanImg
                    }
                    referrerPolicy="no-referrer"
                    alt={`${soybeanCrop.commonName} (${soybeanCrop.scientificName}) growing in farmland`}
                    className="w-full h-64 sm:h-80 lg:h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = discoverSoybeanImg;
                    }}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-agro-muted">
                  <span className="italic font-serif text-agro-gold">{soybeanCrop.scientificName}</span>
                  <span className="mx-2 text-agro-muted/60">·</span>
                  <span>{soybeanCrop.family}</span>
                  <span className="mx-2 text-agro-muted/60">·</span>
                  <span>{soybeanCrop.cropCategory}</span>
                </p>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text">
                  {soybeanCrop.commonName}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-agro-muted leading-relaxed">
                  {soybeanCrop.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-agro-border text-xs sm:text-sm">
                  <div>
                    <dt className="text-agro-muted font-medium">Sowing Season</dt>
                    <dd className="font-semibold text-agro-text mt-0.5 tabular-nums">
                      {soybeanCrop.season || 'Kharif / Monsoon'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-agro-muted font-medium">Growth Duration</dt>
                    <dd className="font-semibold text-agro-text mt-0.5 tabular-nums">
                      {soybeanCrop.growthDuration || '90 - 110 days'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-agro-muted font-medium">Water Requirement</dt>
                    <dd className="font-semibold text-agro-text mt-0.5 tabular-nums">
                      {soybeanCrop.waterRequirement || '450 - 650 mm'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-agro-muted font-medium">Preferred Soil</dt>
                    <dd className="font-semibold text-agro-text mt-0.5 line-clamp-1">
                      {soybeanCrop.soilType || 'Fertile loams'}
                    </dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCrop(soybeanCrop)}
                    data-testid="discover-soybean-details-btn"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-sm font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.discover.viewDetails}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('crops')}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.hero.browseCropsBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Essential AgroVya Value Pillars */}
      <section
        className="py-12 sm:py-16 bg-agro-bg text-agro-text"
        aria-label="Agrovya Pillars"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="bg-agro-card rounded-2xl p-6 sm:p-7 border border-agro-border flex items-start gap-4 transition-colors duration-200 hover:border-agro-gold/50">
              <div className="w-10 h-10 rounded-xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-agro-text">
                  {t.trust.trustedKnowledgeTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-agro-muted leading-relaxed">
                  {t.trust.trustedKnowledgeDesc}
                </p>
              </div>
            </div>

            <div className="bg-agro-card rounded-2xl p-6 sm:p-7 border border-agro-border flex items-start gap-4 transition-colors duration-200 hover:border-agro-gold/50">
              <div className="w-10 h-10 rounded-xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-agro-text">
                  {t.trust.farmersStudentsTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-agro-muted leading-relaxed">
                  {t.trust.farmersStudentsDesc}
                </p>
              </div>
            </div>

            <div className="bg-agro-card rounded-2xl p-6 sm:p-7 border border-agro-border flex items-start gap-4 transition-colors duration-200 hover:border-agro-gold/50">
              <div className="w-10 h-10 rounded-xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-agro-text">
                  {t.trust.greenerFutureTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-agro-muted leading-relaxed">
                  {t.trust.greenerFutureDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
