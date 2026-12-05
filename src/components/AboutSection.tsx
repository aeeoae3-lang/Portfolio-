import React from 'react';
import { BookOpen, Database, ShieldCheck, HeartHandshake } from 'lucide-react';

import type { LegalDocTab } from './LegalModal';
import { BrandLogo } from './BrandLogo';

interface AboutSectionProps {
  isOwner: boolean;
  onOpenFirestoreModal: () => void;
  onOpenLegal?: (tab: LegalDocTab) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  isOwner,
  onOpenFirestoreModal,
  onOpenLegal
}) => {
  return (
    <section
      className="py-12 sm:py-16 bg-agro-bg text-agro-text border-t border-agro-border"
      data-testid="about-section"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="flex justify-center mb-4">
            <BrandLogo size="xl" alt="AgroVya official brand logo" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-agro-gold mb-2">
            About AgroVya · Grow Knowledge. Grow Agriculture.
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-agro-text tracking-tight">
            Where Agriculture Meets Innovation
          </h2>
          <p className="mt-4 text-base sm:text-lg text-agro-muted leading-relaxed">
            AgroVya was engineered as an open, accessible knowledge repository across 12 agricultural crop categories—including Medicinal Plants, Cereals, Pulses, Vegetables, Fruits, and Flowers—for students and farmers alike.
          </p>
        </div>

        {/* 3 Core Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          <div className="p-6 sm:p-8 bg-agro-card rounded-3xl border border-agro-border">
            <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-agro-text mb-2">For Agronomy Students</h3>
            <p className="text-sm text-agro-muted leading-relaxed">
              Provides detailed taxonomic classifications, botanical families, seed morphology (length, breadth, crease, colour), and causal organisms for academic coursework and field exams.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-agro-card rounded-3xl border border-agro-border">
            <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-agro-text mb-2">For Working Farmers</h3>
            <p className="text-sm text-agro-muted leading-relaxed">
              Delivers straightforward field symptom diagnostics, economic threshold levels, eco-friendly biological pest treatments, and water-saving irrigation routines like AWD.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-agro-card rounded-3xl border border-agro-border">
            <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mb-4">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-agro-text mb-2">Role-Protected Knowledge Core</h3>
            <p className="text-sm text-agro-muted leading-relaxed">
              Served through verified backend APIs and Firebase Firestore, with real-time catalog administration accessible exclusively to authenticated AgroVya owners.
            </p>
          </div>
        </div>

        {/* Ownership & Editorial Governance Card */}
        <div
          className="bg-agro-surface rounded-3xl p-6 sm:p-10 text-agro-text border border-agro-border shadow-sm relative overflow-hidden"
          data-testid="about-governance-card"
        >
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-2 text-agro-gold text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Verified Agricultural Standards</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-agro-text mb-3">
              Ownership &amp; Editorial Governance
            </h3>
            <p className="text-agro-muted text-sm sm:text-base leading-relaxed mb-6">
              AgroVya maintains a protected editorial system to ensure the accuracy, reliability, and integrity of agricultural information. Only authorized administrators can add, edit, or modify agricultural records. Farmers, students, and visitors can freely explore, search, filter, and access available agricultural information.
            </p>

            {isOwner && (
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <button
                  type="button"
                  onClick={onOpenFirestoreModal}
                  className="px-5 py-3 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-sm font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Database className="w-4 h-4 text-agro-gold" />
                  <span>Firestore Database Configuration</span>
                </button>
              </div>
            )}

            {onOpenLegal && (
              <div className="mt-6 pt-5 border-t border-agro-border/80 flex flex-wrap items-center gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="text-agro-muted hover:text-agro-gold underline underline-offset-4 cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="text-agro-muted hover:text-agro-gold underline underline-offset-4 cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('agri-disclaimer')}
                  className="text-agro-muted hover:text-agro-gold underline underline-offset-4 cursor-pointer"
                >
                  Agricultural Information Disclaimer
                </button>
                <button
                  type="button"
                  onClick={() => onOpenLegal('ai-disclaimer')}
                  className="text-agro-muted hover:text-agro-gold underline underline-offset-4 cursor-pointer"
                >
                  AI Advice Disclaimer
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Creator Credit */}
        <div
          className="mt-10 sm:mt-12 pt-8 border-t border-agro-border/60 text-center"
          data-testid="about-creator-credit"
        >
          <div
            className="w-14 h-px mx-auto mb-4 bg-gradient-to-r from-transparent via-agro-gold/75 to-transparent"
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm font-medium tracking-[0.04em] text-agro-muted">
            Created &amp; Developed by{' '}
            <span className="font-display font-semibold tracking-normal text-agro-gold text-sm sm:text-base ml-1">
              Atharva Kalkotwar
            </span>
          </p>
        </div>

      </div>
    </section>
  );
};

