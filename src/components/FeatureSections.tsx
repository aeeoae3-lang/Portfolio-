import React from 'react';
import {
  Wheat,
  Sprout,
  Bug,
  CloudSun,
  GraduationCap,
  Tractor,
  BookOpenText,
  Newspaper,
  ArrowRight,
  ShieldCheck,
  Users,
  Leaf,
  Bot,
  Camera,
  CheckCircle2,
  Calculator,
  LayoutDashboard,
  NotebookPen,
  FlaskConical,
  Store,
  Microscope,
  Compass
} from 'lucide-react';
import { Crop, SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import { WeatherAdvisorySection } from './AgroPortalSections';
import discoverSoybeanImg from '../assets/images/discover_soybean_crop_1794716663927.jpg';

interface FeatureSectionsProps {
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

  const exploreCards: {
    id: SectionType;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    accentBg: string;
  }[] = [
    {
      id: 'crops',
      title: t.explore.cards.cropLibrary.title,
      desc: t.explore.cards.cropLibrary.desc,
      icon: Wheat,
      accentBg: 'bg-[#174D35]/10 text-[#174D35]'
    },
    {
      id: 'tips',
      title: t.explore.cards.farmingGuide.title,
      desc: t.explore.cards.farmingGuide.desc,
      icon: Sprout,
      accentBg: 'bg-[#72A85B]/15 text-[#174D35]'
    },
    {
      id: 'pests',
      title: t.explore.cards.pestDisease.title,
      desc: t.explore.cards.pestDisease.desc,
      icon: Bug,
      accentBg: 'bg-[#D9A441]/20 text-[#26352D]'
    },
    {
      id: 'weather',
      title: t.explore.cards.weather.title,
      desc: t.explore.cards.weather.desc,
      icon: CloudSun,
      accentBg: 'bg-[#D9A441]/20 text-[#26352D]'
    },
    {
      id: 'student',
      title: t.explore.cards.studentCorner.title,
      desc: t.explore.cards.studentCorner.desc,
      icon: GraduationCap,
      accentBg: 'bg-[#174D35]/10 text-[#174D35]'
    },
    {
      id: 'farmer',
      title: t.explore.cards.farmerCorner.title,
      desc: t.explore.cards.farmerCorner.desc,
      icon: Tractor,
      accentBg: 'bg-[#72A85B]/15 text-[#174D35]'
    },
    {
      id: 'glossary',
      title: t.explore.cards.glossary.title,
      desc: t.explore.cards.glossary.desc,
      icon: BookOpenText,
      accentBg: 'bg-[#174D35]/10 text-[#174D35]'
    },
    {
      id: 'articles',
      title: t.explore.cards.articles.title,
      desc: t.explore.cards.articles.desc,
      icon: Newspaper,
      accentBg: 'bg-[#72A85B]/15 text-[#174D35]'
    }
  ];

  const ecosystemCards: {
    id: SectionType;
    title: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
    accentBg: string;
  }[] = [
    {
      id: 'dashboard',
      title: t.explore.cards.dashboard.title,
      desc: t.explore.cards.dashboard.desc,
      icon: LayoutDashboard,
      accentBg: 'bg-[#174D35] text-[#D9A441]'
    },
    {
      id: 'smart-farming',
      title: t.explore.cards.smartFarming.title,
      desc: t.explore.cards.smartFarming.desc,
      icon: NotebookPen,
      accentBg: 'bg-[#72A85B]/15 text-[#174D35]'
    },
    {
      id: 'soil-health',
      title: t.explore.cards.soilHealth.title,
      desc: t.explore.cards.soilHealth.desc,
      icon: FlaskConical,
      accentBg: 'bg-[#D9A441]/20 text-[#26352D]'
    },
    {
      id: 'crop-intelligence',
      title: t.explore.cards.cropIntelligence.title,
      desc: t.explore.cards.cropIntelligence.desc,
      icon: Compass,
      accentBg: 'bg-[#174D35]/10 text-[#174D35]'
    },
    {
      id: 'marketplace',
      title: t.explore.cards.marketplace.title,
      desc: t.explore.cards.marketplace.desc,
      icon: Store,
      accentBg: 'bg-[#D9A441]/20 text-[#26352D]'
    },
    {
      id: 'student-research',
      title: t.explore.cards.studentResearch.title,
      desc: t.explore.cards.studentResearch.desc,
      icon: Microscope,
      accentBg: 'bg-[#72A85B]/15 text-[#174D35]'
    }
  ];

  return (
    <>
      {/* 1. Explore Agrovya Ecosystem */}
      <section className="py-12 sm:py-16 bg-[#F5F3E8]" aria-labelledby="explore-agrovya-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
            <div>
              <h2
                id="explore-agrovya-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-[#26352D] tracking-tight"
              >
                {t.explore.heading}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#26352D]/75 max-w-2xl">
                {t.explore.subheading}
              </p>
            </div>
          </div>

          {/* 6 Upgraded Ecosystem Workspaces */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-5">
            {ecosystemCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  data-testid={`explore-card-${card.id}`}
                  className="group text-left bg-white hover:bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E8DD] hover:border-[#174D35] shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl ${card.accentBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#26352D]/35 group-hover:text-[#174D35] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#26352D] group-hover:text-[#174D35] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#26352D]/70 leading-relaxed line-clamp-3">
                      {card.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 8 Core Library & Field Reference Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {exploreCards.map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => onNavigate(card.id)}
                  data-testid={`explore-card-${card.id}`}
                  className="group text-left bg-white hover:bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E8DD] hover:border-[#72A85B] shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div
                        className={`w-11 h-11 rounded-xl ${card.accentBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#26352D]/35 group-hover:text-[#174D35] group-hover:translate-x-0.5 transition-all shrink-0" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#26352D] group-hover:text-[#174D35] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#26352D]/70 leading-relaxed line-clamp-3">
                      {card.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Farmer Calculator Hub Highlight Strip */}
          <div className="mt-6 bg-white rounded-3xl p-5 sm:p-7 border border-[#E5E8DD] shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#174D35] text-[#D9A441] flex items-center justify-center shrink-0">
                <Calculator className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#72A85B]">
                  {t.explore.calculatorBanner.kicker}
                </p>
                <h3 className="font-display text-lg sm:text-2xl font-bold text-[#26352D] mt-0.5">
                  {t.explore.calculatorBanner.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#26352D]/75 max-w-2xl leading-relaxed">
                  {t.explore.calculatorBanner.desc}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calculators')}
              data-testid="homepage-open-calculators-btn"
              className="px-6 py-3 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
            >
              <span>{t.explore.calculatorBanner.cta}</span>
              <ArrowRight className="w-4 h-4 text-[#D9A441]" />
            </button>
          </div>
        </div>
      </section>

      {/* 1a. AGROVYA AI Section (AI Assistant & AI Crop Doctor) */}
      <section
        className="py-12 sm:py-16 bg-white border-t border-[#E5E8DD]"
        aria-labelledby="agrovya-ai-heading"
        data-testid="homepage-agrovya-ai-section"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1.5">
              {t.agrovyaAi.kicker}
            </p>
            <h2
              id="agrovya-ai-heading"
              className="font-display text-2xl sm:text-4xl font-bold text-[#26352D] tracking-tight"
            >
              {t.agrovyaAi.heading}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#26352D]/75">
              {t.agrovyaAi.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Agrovya AI Assistant */}
            <div
              className="bg-[#F5F3E8] rounded-3xl p-6 sm:p-8 border border-[#E5E8DD] hover:border-[#72A85B] transition-all flex flex-col justify-between shadow-2xs"
              data-testid="agrovya-ai-assistant-card"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#174D35] text-[#D9A441] flex items-center justify-center shrink-0">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#174D35]">
                    English · हिंदी · मराठी
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#26352D]">
                    {t.agrovyaAi.assistantCard.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#26352D]/80 leading-relaxed">
                    {t.agrovyaAi.assistantCard.desc}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {t.agrovyaAi.assistantCard.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#26352D]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#72A85B] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('ai-assistant')}
                  data-testid="homepage-open-ai-assistant-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.agrovyaAi.assistantCard.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Card 2: AI Crop Doctor */}
            <div
              className="bg-[#F5F3E8] rounded-3xl p-6 sm:p-8 border border-[#E5E8DD] hover:border-[#D9A441] transition-all flex flex-col justify-between shadow-2xs"
              data-testid="agrovya-ai-doctor-card"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#D9A441]/25 text-[#174D35] flex items-center justify-center shrink-0">
                    <Camera className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9a6b15]">
                    Photo Symptom Screening
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#26352D]">
                    {t.agrovyaAi.doctorCard.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#26352D]/80 leading-relaxed">
                    {t.agrovyaAi.doctorCard.desc}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {t.agrovyaAi.doctorCard.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#26352D]/85">
                      <CheckCircle2 className="w-4 h-4 text-[#D9A441] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('crop-intelligence')}
                  data-testid="homepage-open-crop-doctor-btn"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#D9A441] hover:bg-[#c89434] text-[#174D35] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{t.agrovyaAi.doctorCard.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1b. Live Weather According to Current Location on Homepage */}
      <WeatherAdvisorySection embedded />

      {/* 2. Discover Top Crops — Soybean Featured Spotlight */}
      <section className="py-12 sm:py-16 bg-[#F5F3E8] border-b border-[#E5E8DD]" aria-labelledby="discover-crops-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B] mb-1.5">
                {t.discover.featuredLabel}
              </p>
              <h2
                id="discover-crops-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-[#26352D] tracking-tight"
              >
                {t.discover.heading}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('crops')}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#174D35] hover:text-[#103826] self-start sm:self-auto cursor-pointer whitespace-nowrap"
            >
              <span>{t.discover.viewAllCrops} ({cropCount})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {soybeanCrop && (
            <div className="bg-white rounded-3xl border border-[#E5E8DD] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch shadow-2xs">
              <div className="lg:col-span-6 p-3 sm:p-4 flex">
                <div className="w-full rounded-2xl overflow-hidden bg-[#F5F3E8] border border-[#E5E8DD]">
                  <img
                    src={
                      soybeanCrop.imageUrl && !soybeanCrop.imageUrl.includes('unsplash.com')
                        ? soybeanCrop.imageUrl
                        : discoverSoybeanImg
                    }
                    alt={`${soybeanCrop.commonName} (${soybeanCrop.scientificName}) growing in farmland`}
                    className="w-full h-64 sm:h-80 lg:h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = discoverSoybeanImg;
                    }}
                  />
                </div>
              </div>

              <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-semibold text-[#174D35]/85">
                  <span className="italic font-serif">{soybeanCrop.scientificName}</span>
                  <span className="mx-2 text-[#26352D]/35">·</span>
                  <span>{soybeanCrop.family}</span>
                  <span className="mx-2 text-[#26352D]/35">·</span>
                  <span>{soybeanCrop.cropCategory}</span>
                </p>

                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#26352D]">
                  {soybeanCrop.commonName}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-[#26352D]/80 leading-relaxed">
                  {soybeanCrop.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-3 text-xs sm:text-sm">
                  <div className="bg-[#F5F3E8] rounded-xl p-3 border border-[#E5E8DD]">
                    <dt className="text-[#26352D]/60 font-semibold">Sowing Season</dt>
                    <dd className="font-bold text-[#26352D] mt-0.5">{soybeanCrop.season || 'Kharif / Monsoon'}</dd>
                  </div>
                  <div className="bg-[#F5F3E8] rounded-xl p-3 border border-[#E5E8DD]">
                    <dt className="text-[#26352D]/60 font-semibold">Growth Duration</dt>
                    <dd className="font-bold text-[#26352D] mt-0.5">{soybeanCrop.growthDuration || '90 - 110 days'}</dd>
                  </div>
                  <div className="bg-[#F5F3E8] rounded-xl p-3 border border-[#E5E8DD]">
                    <dt className="text-[#26352D]/60 font-semibold">Water Requirement</dt>
                    <dd className="font-bold text-[#26352D] mt-0.5">{soybeanCrop.waterRequirement || '450 - 650 mm'}</dd>
                  </div>
                  <div className="bg-[#F5F3E8] rounded-xl p-3 border border-[#E5E8DD]">
                    <dt className="text-[#26352D]/60 font-semibold">Preferred Soil</dt>
                    <dd className="font-bold text-[#26352D] mt-0.5 line-clamp-1">{soybeanCrop.soilType || 'Fertile loams'}</dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectCrop(soybeanCrop)}
                    data-testid="discover-soybean-details-btn"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-sm font-bold transition-colors shadow-xs cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.discover.viewDetails}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('crops')}
                    className="inline-flex items-center gap-1.5 px-5 py-3 rounded-xl bg-[#F5F3E8] hover:bg-[#E5E8DD]/60 text-[#174D35] border border-[#E5E8DD] text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.hero.browseCropsBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Trust Strip: Trusted Knowledge / For Farmers & Students / Building a Greener Future */}
      <section className="py-12 sm:py-16 bg-[#F5F3E8]" aria-label="Agrovya Pillars">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E8DD] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#174D35]/10 text-[#174D35] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#26352D]">
                  {t.trust.trustedKnowledgeTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#26352D]/75 leading-relaxed">
                  {t.trust.trustedKnowledgeDesc}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E8DD] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#D9A441]/20 text-[#26352D] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#26352D]">
                  {t.trust.farmersStudentsTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#26352D]/75 leading-relaxed">
                  {t.trust.farmersStudentsDesc}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E8DD] flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-[#72A85B]/20 text-[#174D35] flex items-center justify-center shrink-0">
                <Leaf className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#26352D]">
                  {t.trust.greenerFutureTitle}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-[#26352D]/75 leading-relaxed">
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
