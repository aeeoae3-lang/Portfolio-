import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Crop, SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import discoverSoybeanImg from '../assets/images/discover_soybean_crop_1794716663927.jpg';
import { useAuthAccess } from '../context/AuthAccessContext';
import {
  ActiveRoleScope,
  getDefaultDashboardForScope,
  getHomepageDirectoryCardsForScope
} from '../utils/roleAccess';

interface FeatureSectionsProps {
  currentSection?: SectionType;
  language: AppLanguage;
  onNavigate: (section: SectionType) => void;
  soybeanCrop: Crop | null;
  onSelectCrop: (crop: Crop) => void;
  cropCount: number;
  isSignedIn?: boolean;
  activeRoleScope?: ActiveRoleScope;
}

export const FeatureSections: React.FC<FeatureSectionsProps> = ({
  language,
  onNavigate,
  soybeanCrop,
  onSelectCrop,
  cropCount,
  isSignedIn = false,
  activeRoleScope
}) => {
  const { openAuthModal, activeRoleScope: ctxScope } = useAuthAccess();
  const effectiveScope = activeRoleScope ?? ctxScope;
  const t = getTranslations(language);

  const sectionDestinations = getHomepageDirectoryCardsForScope(effectiveScope, cropCount);
  const workspaceDashboardTarget = getDefaultDashboardForScope(effectiveScope);
  const workspaceDashboardCta =
    effectiveScope === 'farmer'
      ? 'Open Farmer Dashboard'
      : effectiveScope === 'student'
        ? 'Open Student Dashboard'
        : effectiveScope === 'researcher'
          ? 'Open Researcher Dashboard'
          : 'Open Workspace Dashboard';

  return (
    <>
      {/* 1. Quiet Editorial Directory — Clean Typographic Access to Dedicated Sections */}
      <section
        className="py-14 sm:py-20 bg-agro-bg text-agro-text border-b border-agro-border"
        aria-label="Core AgroVya Sections"
        data-testid="homepage-section-directory"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9AC97E]">
                Explore AgroVya
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-agro-text tracking-tight text-balance">
                {effectiveScope === 'farmer'
                  ? 'Dedicated Tools for Farmers'
                  : effectiveScope === 'student'
                    ? 'Dedicated Study Space for Agriculture Students'
                    : effectiveScope === 'researcher'
                      ? 'Dedicated Research & Data Workspace'
                      : 'Dedicated Spaces for Growers & Scholars'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate(workspaceDashboardTarget)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-agro-gold hover:text-agro-text transition-colors self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>{workspaceDashboardCta}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-agro-border divide-y sm:divide-y-0 sm:divide-x divide-agro-border">
            {sectionDestinations.map((dest) => (
              <button
                key={dest.section}
                type="button"
                onClick={() => onNavigate(dest.section)}
                data-testid={`home-directory-${dest.section}`}
                className="group text-left py-7 sm:py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-5 hover:bg-agro-surface/35 transition-colors duration-200 cursor-pointer"
              >
                <div className="space-y-2.5">
                  <span className="text-xs font-semibold tabular-nums text-[#72A85B]">
                    {dest.index}.
                  </span>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-agro-text group-hover:text-agro-gold transition-colors">
                    {dest.title}
                  </h3>
                  <p className="text-sm text-agro-muted leading-relaxed">
                    {dest.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-agro-gold group-hover:translate-x-0.5 transition-transform">
                  <span>Open Section</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Restrained Featured Crop Editorial Spread */}
      {soybeanCrop && (
        <section
          className="py-14 sm:py-20 bg-agro-surface/40 text-agro-text"
          aria-labelledby="discover-crops-heading"
          data-testid="home-highlights-section"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9AC97E] mb-2">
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-3xl overflow-hidden bg-agro-bg border border-agro-border p-2">
                  <img
                    src={
                      soybeanCrop.imageUrl && !soybeanCrop.imageUrl.includes('unsplash.com')
                        ? soybeanCrop.imageUrl
                        : discoverSoybeanImg
                    }
                    referrerPolicy="no-referrer"
                    alt={`${soybeanCrop.commonName} (${soybeanCrop.scientificName}) growing in farmland`}
                    className="w-full h-64 sm:h-80 lg:h-[360px] object-cover rounded-2xl"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = discoverSoybeanImg;
                    }}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-agro-muted">
                  <span className="italic font-serif text-agro-gold">
                    {soybeanCrop.scientificName}
                  </span>
                  <span className="mx-2 text-agro-muted/50">·</span>
                  <span>{soybeanCrop.family}</span>
                  <span className="mx-2 text-agro-muted/50">·</span>
                  <span>{soybeanCrop.cropCategory}</span>
                </p>

                <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold text-agro-text">
                  {soybeanCrop.commonName}
                </h3>

                <p className="mt-3.5 text-sm sm:text-base text-agro-muted leading-relaxed">
                  {soybeanCrop.description}
                </p>

                <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 pt-6 border-t border-agro-border text-xs sm:text-sm">
                  <div>
                    <dt className="text-agro-muted font-medium">Growing Season</dt>
                    <dd className="font-semibold text-agro-text mt-0.5 tabular-nums">
                      {soybeanCrop.season || 'Kharif / Monsoon'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-agro-muted font-medium">Botanical Family</dt>
                    <dd className="font-semibold text-agro-text mt-0.5">
                      {soybeanCrop.family}
                    </dd>
                  </div>
                  {isSignedIn ? (
                    <>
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
                    </>
                  ) : (
                    <>
                      <div>
                        <dt className="text-agro-muted font-medium">Crop Category</dt>
                        <dd className="font-semibold text-agro-text mt-0.5">
                          {soybeanCrop.cropCategory}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-agro-muted font-medium">Cultivation Guide</dt>
                        <dd className="mt-0.5">
                          <button
                            type="button"
                            onClick={() =>
                              openAuthModal('signin', {
                                type: 'crop',
                                cropId: soybeanCrop.id,
                                title: soybeanCrop.commonName
                              })
                            }
                            className="font-semibold text-agro-gold hover:underline cursor-pointer text-left"
                          >
                            Login to unlock full specs
                          </button>
                        </dd>
                      </div>
                    </>
                  )}
                </dl>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onSelectCrop(soybeanCrop)}
                    data-testid="discover-soybean-details-btn"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-sm font-bold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>{isSignedIn ? t.discover.viewDetails : 'Preview & Unlock'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('crops')}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-transparent hover:bg-agro-surface text-agro-text border border-agro-border hover:border-[#72A85B]/70 text-sm font-semibold transition-colors duration-200 cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.hero.browseCropsBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
};
