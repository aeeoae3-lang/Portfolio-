import React, { useEffect } from 'react';
import { X, Shield, FileText, Sprout, Bot, Mail } from 'lucide-react';
import { BUSINESS_CONTACT_EMAIL, PRIMARY_OWNER_EMAIL } from '../services/auth';
import { BrandLogo } from './BrandLogo';

export type LegalDocTab = 'privacy' | 'terms' | 'agri-disclaimer' | 'ai-disclaimer';

interface LegalModalProps {
  activeTab: LegalDocTab | null;
  onChangeTab: (tab: LegalDocTab) => void;
  onClose: () => void;
}

const TABS: { id: LegalDocTab; label: string; icon: React.ReactNode }[] = [
  { id: 'privacy', label: 'Privacy Policy', icon: <Shield className="w-3.5 h-3.5" /> },
  { id: 'terms', label: 'Terms & Conditions', icon: <FileText className="w-3.5 h-3.5" /> },
  { id: 'agri-disclaimer', label: 'Agricultural Disclaimer', icon: <Sprout className="w-3.5 h-3.5" /> },
  { id: 'ai-disclaimer', label: 'AI Advice Disclaimer', icon: <Bot className="w-3.5 h-3.5" /> }
];

export const LegalModal: React.FC<LegalModalProps> = ({ activeTab, onChangeTab, onClose }) => {
  useEffect(() => {
    if (!activeTab) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeTab, onClose]);

  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      data-testid="legal-modal"
    >
      <div className="w-full max-w-3xl bg-agro-card text-agro-text rounded-3xl shadow-2xl border border-agro-border overflow-hidden my-auto">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 bg-agro-surface border-b border-agro-border flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <BrandLogo size="md" alt="AgroVya official brand logo" />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-agro-gold">
                Agrovya Platform Governance &amp; Disclosures
              </p>
              <h2 id="legal-modal-title" className="font-display text-lg sm:text-xl font-bold text-agro-text">
                {TABS.find((t) => t.id === activeTab)?.label}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            data-testid="legal-modal-close"
            className="p-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-muted hover:text-agro-text border border-agro-border transition-colors cursor-pointer"
            aria-label="Close legal disclosures"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          className="px-4 sm:px-6 py-3 bg-agro-bg/60 border-b border-agro-border flex flex-wrap gap-2"
          role="tablist"
          aria-label="Legal and disclaimer documents"
        >
          {TABS.map((tab) => {
            const isSelected = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                data-testid={`legal-tab-${tab.id}`}
                onClick={() => onChangeTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                  isSelected
                    ? 'bg-agro-gold text-agro-bg border-agro-gold'
                    : 'bg-agro-surface text-agro-muted hover:text-agro-text border-agro-border hover:border-agro-gold/60'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 max-h-[65vh] overflow-y-auto space-y-4 text-xs sm:text-sm text-agro-muted leading-relaxed">
          {activeTab === 'privacy' && (
            <div className="space-y-4" data-testid="legal-content-privacy">
              <p className="text-agro-text font-medium">
                Agrovya respects your privacy and minimizes personal data collection to only what is needed to run interactive workspaces and secure editorial access.
              </p>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">1. Public Access &amp; Optional Sign-In</h3>
                <p>
                  You can browse the entire Crop Library, Student Corner, Farmer Corner, Weather Advisory, and Farmer Calculator Hub without signing in. If you choose to sign in with Google via Firebase Authentication, Agrovya receives your name, email address, and profile UID solely to sync saved crop bookmarks, study role preferences, and user-scoped workspace records (Farm Diary, Soil Reports, Student Logs, Research Notes).
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">2. Local Browser Storage &amp; Data Scope</h3>
                <p>
                  For guest sessions and fast offline resilience, your selected language preference and local workspace notes are stored locally in your browser (localStorage / IndexedDB). Signed-in user workspace records are isolated per account UID using Firebase security rules and are never visible to other visitors.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">3. Location &amp; AI Media Handling</h3>
                <p>
                  Weather Advisory geolocation only uses your browser coordinates when location permission is granted or manually triggered by you, or when you search a town/hub via Open-Meteo geocoding. Uploaded photos or prompts sent to Agrovya AI features are transmitted over encrypted HTTPS solely to generate your on-screen response and are not published to public feeds.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">4. No Data Brokerage &amp; Contact</h3>
                <p>
                  Agrovya does not sell or rent user personal information. For privacy or data deletion inquiries, contact{' '}
                  <a href={`mailto:${BUSINESS_CONTACT_EMAIL}`} className="text-agro-gold underline font-semibold">
                    {BUSINESS_CONTACT_EMAIL}
                  </a>.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="space-y-4" data-testid="legal-content-terms">
              <p className="text-agro-text font-medium">
                By accessing and using Agrovya, you agree to use the platform responsibly for agricultural learning, crop planning, and research reference.
              </p>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">1. Educational &amp; Reference Purpose</h3>
                <p>
                  Agrovya provides structured crop morphology, botanical classifications, agronomic schedules, farm calculators, soil guidance, and AI-assisted study/screening tools. Content is provided &ldquo;as is&rdquo; without express or implied commercial warranties.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">2. Editorial Integrity &amp; Access Controls</h3>
                <p>
                  Adding, editing, or deleting core Crop Library, Pest, Disease, or Farming Guide records is strictly limited to verified Agrovya project owners ({PRIMARY_OWNER_EMAIL} and {BUSINESS_CONTACT_EMAIL}). Automated scraping, rate-limit circumvention, or unauthorized mutation attempts are prohibited.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">3. External Links &amp; Service Limits</h3>
                <p>
                  Marketplace scheme links and weather forecasts rely on third-party public portals (such as Open-Meteo and official Government of India agricultural portals). Agrovya is not responsible for external portal downtime, and AI usage is subject to fair per-user/IP rate limits.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'agri-disclaimer' && (
            <div className="space-y-4" data-testid="legal-content-agri-disclaimer">
              <div className="p-4 rounded-2xl bg-agro-surface border border-agro-gold/40 text-agro-text">
                <strong className="text-agro-gold block mb-1">Important Agricultural &amp; Field Safety Notice</strong>
                Reference agronomy values, fertilizer conversions, seed rates, and pest/disease notes are educational guidelines and cannot substitute site-specific soil testing or licensed extension advice.
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">1. Regional &amp; Soil Variability</h3>
                <p>
                  Optimal sowing dates, spacing, fertilizer NPK dosages, and irrigation intervals depend strongly on local soil health tests, variety/hybrid selection, microclimate, and rainfall. Always adapt calculations to your latest soil test report and State Agricultural University (SAU) or Krishi Vigyan Kendra (KVK) package of practices.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">2. Chemical &amp; Pesticide Safety</h3>
                <p>
                  Crop Protection calculator results strictly scale values that you enter against your tank volume or plot area. Always verify approved active ingredients, CIB&amp;RC/local label doses, waiting periods (PHI), and protective gear instructions on the physical product label before mixing or spraying.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">3. Market &amp; Weather Benchmarks</h3>
                <p>
                  MSP tables and mandi comparisons are reference guides; confirm current procurement rates, APMC auctions, and weather warnings through official government bulletins before making financial or harvest commitments.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'ai-disclaimer' && (
            <div className="space-y-4" data-testid="legal-content-ai-disclaimer">
              <div className="p-4 rounded-2xl bg-agro-surface border border-agro-gold/40 text-agro-text">
                <strong className="text-agro-gold block mb-1">Preliminary AI Screening — Not a Certified Laboratory Diagnosis</strong>
                Agrovya AI Assistant and Crop Intelligence / AI Crop Doctor generate probabilistic guidance from user inputs and photographs and are NOT 100% accurate.
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">1. Visual &amp; Diagnostic Limitations</h3>
                <p>
                  Fungal lesions, bacterial blights, viral mosaics, nutrient deficiencies, insect injury, and heat or moisture stress frequently exhibit overlapping leaf symptoms. Image lighting, focus, and camera angle further affect visual interpretation.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">2. Verification Requirement</h3>
                <p>
                  Treat all AI crop identifications, disease/pest possibilities, and management steps as preliminary educational clues only. Before purchasing or applying chemical fungicides, insecticides, herbicides, or concentrated nutrient sprays, confirm the condition in person with a qualified agronomist, plant pathologist, or your local Krishi Vigyan Kendra (KVK).
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-bold text-agro-gold">3. Agricultural Scope Only</h3>
                <p>
                  Agrovya AI is designed exclusively for agricultural science, crop production, soil health, weather planning, and ag-student coursework, and does not provide medical, legal, or non-agricultural advice.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-4 bg-agro-surface border-t border-agro-border flex flex-wrap items-center justify-between gap-3">
          <a
            href={`mailto:${BUSINESS_CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-agro-gold hover:underline"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Questions? {BUSINESS_CONTACT_EMAIL}</span>
          </a>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
