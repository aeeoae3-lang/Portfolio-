import React from 'react';
import { BookOpen, Database, ShieldCheck, HeartHandshake, Mail } from 'lucide-react';
import { PRIMARY_OWNER_EMAIL, BUSINESS_CONTACT_EMAIL } from '../services/auth';

import type { LegalDocTab } from './LegalModal';
import { BrandLogo } from './BrandLogo';

interface AboutSectionProps {
  isOwner: boolean;
  currentUserEmail?: string | null;
  onOpenFirestoreModal: () => void;
  onOpenLegal?: (tab: LegalDocTab) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  isOwner,
  currentUserEmail,
  onOpenFirestoreModal,
  onOpenLegal
}) => {
  return (
    <section className="py-12 sm:py-16 bg-agro-bg text-agro-text border-t border-agro-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="flex justify-center mb-4">
            <BrandLogo size="xl" alt="AgroVya official brand logo" />
          </div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-agro-gold mb-2">
            About Agrovya · Grow Knowledge. Grow Agriculture.
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-agro-text tracking-tight">
            Where Agriculture Meets Innovation
          </h2>
          <p className="mt-4 text-base sm:text-lg text-agro-muted leading-relaxed">
            Agrovya was engineered as an open, accessible knowledge repository across 12 agricultural crop categories—including Medicinal Plants, Cereals, Pulses, Vegetables, Fruits, and Flowers—for students and farmers alike.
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
              Served through verified backend APIs and Firebase Firestore, with real-time catalog administration accessible exclusively to authenticated Agrovya owners.
            </p>
          </div>
        </div>

        {/* Database & Ownership Status Card */}
        <div className="bg-agro-surface rounded-3xl p-6 sm:p-10 text-agro-text border border-agro-border shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-2 text-agro-gold text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              Ownership &amp; Editorial Governance
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-agro-text mb-3">
              Protected Editorial Control
            </h3>
            <p className="text-agro-muted text-sm sm:text-base leading-relaxed mb-6">
              To ensure data integrity and prevent unauthorized modifications, editing and adding agricultural records is strictly restricted to the verified project owners (<span className="text-agro-gold font-mono font-semibold">{PRIMARY_OWNER_EMAIL}</span> and <span className="text-agro-gold font-mono font-semibold">{BUSINESS_CONTACT_EMAIL}</span>). All public visitors, students, and farmers enjoy unlimited search, filtering, and study access.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${BUSINESS_CONTACT_EMAIL}`}
                className="px-5 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-sm font-bold transition-all shadow-xs flex items-center gap-2"
                data-testid="about-contact-link"
              >
                <Mail className="w-4 h-4 text-agro-bg" />
                <span>Contact Us: {BUSINESS_CONTACT_EMAIL}</span>
              </a>

              {isOwner && (
                <button
                  type="button"
                  onClick={onOpenFirestoreModal}
                  className="px-5 py-3 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-sm font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Database className="w-4 h-4 text-agro-gold" />
                  <span>Firestore Database Configuration</span>
                </button>
              )}
              
              <div className="px-4 py-3 rounded-xl bg-agro-card text-xs sm:text-sm font-medium text-agro-text border border-agro-border">
                {currentUserEmail ? (
                  <span>Signed in as: <strong className="text-agro-gold">{currentUserEmail}</strong> {isOwner ? '✓ (Verified Owner)' : '(Read-Only Member)'}</span>
                ) : (
                  <span>Visitor status: Public Read-Only Access</span>
                )}
              </div>
            </div>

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

      </div>
    </section>
  );
};
