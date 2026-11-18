import React from 'react';
import { BookOpen, Database, ShieldCheck, HeartHandshake, Mail } from 'lucide-react';
import { PRIMARY_OWNER_EMAIL, BUSINESS_CONTACT_EMAIL } from '../services/auth';

interface AboutSectionProps {
  isOwner: boolean;
  currentUserEmail?: string | null;
  onOpenFirestoreModal: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  isOwner,
  currentUserEmail,
  onOpenFirestoreModal
}) => {
  return (
    <section className="py-12 sm:py-16 bg-[#F5F3E8] border-t border-[#E5E8DD]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#72A85B] mb-2">
            About Agrovya · Grow Knowledge. Grow Agriculture.
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#26352D] tracking-tight">
            Where Agriculture Meets Innovation
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#26352D]/80 leading-relaxed">
            Agrovya was engineered as an open, accessible knowledge repository across 12 agricultural crop categories—including Medicinal Plants, Cereals, Pulses, Vegetables, Fruits, and Flowers—for students and farmers alike.
          </p>
        </div>

        {/* 3 Core Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#E5E8DD]">
            <div className="w-12 h-12 rounded-2xl bg-[#174D35]/10 text-[#174D35] flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#26352D] mb-2">For Agronomy Students</h3>
            <p className="text-sm text-[#26352D]/75 leading-relaxed">
              Provides detailed taxonomic classifications, botanical families, seed morphology (length, breadth, crease, colour), and causal organisms for academic coursework and field exams.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#E5E8DD]">
            <div className="w-12 h-12 rounded-2xl bg-[#D9A441]/20 text-[#26352D] flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#26352D] mb-2">For Working Farmers</h3>
            <p className="text-sm text-[#26352D]/75 leading-relaxed">
              Delivers straightforward field symptom diagnostics, economic threshold levels, eco-friendly biological pest treatments, and water-saving irrigation routines like AWD.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-white rounded-3xl border border-[#E5E8DD]">
            <div className="w-12 h-12 rounded-2xl bg-[#72A85B]/20 text-[#174D35] flex items-center justify-center mb-4">
              <Database className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#26352D] mb-2">Role-Protected Knowledge Core</h3>
            <p className="text-sm text-[#26352D]/75 leading-relaxed">
              Served through verified backend APIs and Firebase Firestore, with real-time catalog administration accessible exclusively to authenticated Agrovya owners.
            </p>
          </div>
        </div>

        {/* Database & Ownership Status Card */}
        <div className="bg-[#174D35] rounded-3xl p-6 sm:p-10 text-white shadow-sm relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <div className="flex items-center gap-2 text-[#D9A441] text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldCheck className="w-4 h-4" />
              Ownership & Editorial Governance
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
              Protected Editorial Control
            </h3>
            <p className="text-[#F5F3E8]/90 text-sm sm:text-base leading-relaxed mb-6">
              To ensure data integrity and prevent unauthorized modifications, editing and adding agricultural records is strictly restricted to the verified project owners (<span className="text-[#D9A441] font-mono font-semibold">{PRIMARY_OWNER_EMAIL}</span> and <span className="text-[#D9A441] font-mono font-semibold">{BUSINESS_CONTACT_EMAIL}</span>). All public visitors, students, and farmers enjoy unlimited search, filtering, and study access.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${BUSINESS_CONTACT_EMAIL}`}
                className="px-5 py-3 rounded-xl bg-white hover:bg-[#F5F3E8] text-[#174D35] text-sm font-bold transition-all shadow-xs flex items-center gap-2"
                data-testid="about-contact-link"
              >
                <Mail className="w-4 h-4 text-[#174D35]" />
                <span>Contact Us: {BUSINESS_CONTACT_EMAIL}</span>
              </a>

              {isOwner && (
                <button
                  type="button"
                  onClick={onOpenFirestoreModal}
                  className="px-5 py-3 rounded-xl bg-[#D9A441] hover:bg-[#c89535] text-[#174D35] text-sm font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Database className="w-4 h-4" />
                  <span>Firestore Database Configuration</span>
                </button>
              )}
              
              <div className="px-4 py-3 rounded-xl bg-white/10 text-xs sm:text-sm font-medium text-[#F5F3E8] border border-white/15">
                {currentUserEmail ? (
                  <span>Signed in as: <strong className="text-white">{currentUserEmail}</strong> {isOwner ? '✓ (Verified Owner)' : '(Read-Only Member)'}</span>
                ) : (
                  <span>Visitor status: Public Read-Only Access</span>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
