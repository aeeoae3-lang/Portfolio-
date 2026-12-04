import React, { useState } from 'react';
import {
  Bug,
  ShieldAlert,
  AlertTriangle,
  ShieldCheck,
  Plus,
  Edit3,
  Trash2,
  Search,
  Filter,
  Lock
} from 'lucide-react';
import { Pest, Disease } from '../types';
import { PendingUnlockTarget } from '../utils/accessControl';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';

interface PestDiseaseSectionProps {
  pests: Pest[];
  diseases: Disease[];
  isOwner: boolean;
  isSignedIn?: boolean;
  onAddPest: () => void;
  onEditPest: (pest: Pest) => void;
  onDeletePest: (pest: Pest) => void;
  onAddDisease: () => void;
  onEditDisease: (disease: Disease) => void;
  onDeleteDisease: (disease: Disease) => void;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  initialTab?: 'pests' | 'diseases';
}

export const PestDiseaseSection: React.FC<PestDiseaseSectionProps> = ({
  pests,
  diseases,
  isOwner,
  isSignedIn = false,
  onAddPest,
  onEditPest,
  onDeletePest,
  onAddDisease,
  onEditDisease,
  onDeleteDisease,
  onRequestUnlock,
  initialTab = 'pests'
}) => {
  const [activeTab, setActiveTab] = useState<'pests' | 'diseases'>(initialTab);
  const [filterQuery, setFilterQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'All' | 'High' | 'Moderate' | 'Low'>('All');
  const [pathogenFilter, setPathogenFilter] = useState<'All' | 'Fungal' | 'Bacterial' | 'Viral'>('All');
  const [activeLockedCardId, setActiveLockedCardId] = useState<string | null>(null);

  const filteredPests = pests.filter(p => {
    const matchesQuery =
      p.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.scientificName.toLowerCase().includes(filterQuery.toLowerCase()) ||
      p.affectedCrops.some(c => c.toLowerCase().includes(filterQuery.toLowerCase()));
    const matchesSeverity = severityFilter === 'All' || p.severity === severityFilter;
    return matchesQuery && matchesSeverity;
  });

  const filteredDiseases = diseases.filter(d => {
    const matchesQuery =
      d.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
      d.causalOrganism.toLowerCase().includes(filterQuery.toLowerCase()) ||
      d.affectedCrops.some(c => c.toLowerCase().includes(filterQuery.toLowerCase()));
    const matchesPathogen = pathogenFilter === 'All' || d.pathogenType === pathogenFilter;
    return matchesQuery && matchesPathogen;
  });

  return (
    <section className="py-10 sm:py-14 bg-agro-bg text-agro-text border-t border-agro-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold mb-1.5">
              Crop Protection &amp; Pathology
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-agro-text tracking-tight">
              Pest Guide &amp; Disease Information
            </h2>
            <p className="mt-2 text-sm sm:text-base text-agro-muted max-w-2xl">
              {isSignedIn
                ? 'Scientific identification, biological remedies, and chemical controls to protect harvests from devastating biotic stresses.'
                : 'Preview crop pests, pathogens, host crops, and symptom identifiers. Sign in to unlock treatment protocols and preventative schedules.'}
            </p>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 p-1.5 bg-agro-surface border border-agro-border rounded-2xl self-start md:self-auto">
            <button
              onClick={() => setActiveTab('pests')}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'pests'
                  ? 'bg-agro-gold text-agro-bg shadow-xs'
                  : 'text-agro-muted hover:text-agro-text'
              }`}
            >
              <Bug className="w-4 h-4" />
              <span>Pest Guide ({pests.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('diseases')}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'diseases'
                  ? 'bg-agro-gold text-agro-bg shadow-xs'
                  : 'text-agro-muted hover:text-agro-text'
              }`}
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Diseases ({diseases.length})</span>
            </button>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8 bg-agro-card p-4 rounded-2xl border border-agro-border">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-agro-gold" />
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Filter ${activeTab} by name, crop (e.g. Rice, Wheat)...`}
              className="w-full pl-10 pr-4 py-2 bg-agro-surface rounded-xl border border-agro-border text-xs sm:text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {activeTab === 'pests' ? (
              <>
                <span className="text-xs font-semibold text-agro-muted flex items-center gap-1 shrink-0">
                  <Filter className="w-3.5 h-3.5 text-agro-gold" /> Severity:
                </span>
                {(['All', 'High', 'Moderate', 'Low'] as const).map(sev => (
                  <button
                    key={sev}
                    onClick={() => setSeverityFilter(sev)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                      severityFilter === sev
                        ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-xs'
                        : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                    }`}
                  >
                    {sev}
                  </button>
                ))}
              </>
            ) : (
              <>
                <span className="text-xs font-semibold text-agro-muted flex items-center gap-1 shrink-0">
                  <Filter className="w-3.5 h-3.5 text-agro-gold" /> Pathogen:
                </span>
                {(['All', 'Fungal', 'Bacterial', 'Viral'] as const).map(pathogen => (
                  <button
                    key={pathogen}
                    onClick={() => setPathogenFilter(pathogen)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                      pathogenFilter === pathogen
                        ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-xs'
                        : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                    }`}
                  >
                    {pathogen}
                  </button>
                ))}
              </>
            )}

            {/* Owner Add Button */}
            {isOwner && (
              <button
                onClick={activeTab === 'pests' ? onAddPest : onAddDisease}
                className="ml-auto shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold rounded-xl transition-all shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Add {activeTab === 'pests' ? 'Pest' : 'Disease'}</span>
              </button>
            )}
          </div>
        </div>

        {/* PESTS GRID */}
        {activeTab === 'pests' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPests.map(pest => {
              const hasFullRemediation = isSignedIn && Boolean(pest.controlMethod || pest.prevention);
              const isUnlockOpen = activeLockedCardId === pest.id;
              const unlockTarget: PendingUnlockTarget = {
                type: 'pest',
                pestId: pest.id,
                title: pest.name
              };

              return (
                <div
                  key={pest.id}
                  data-testid={`pest-card-${pest.id}`}
                  className="group bg-agro-card rounded-3xl border border-agro-border hover:border-agro-gold/60 p-6 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                          <Bug className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-agro-text">{pest.name}</h3>
                          <p className="text-xs italic font-serif text-agro-gold/90">{pest.scientificName}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
                            pest.severity === 'High'
                              ? 'bg-red-950/70 text-red-200 border-red-400/40'
                              : pest.severity === 'Moderate'
                              ? 'bg-agro-gold/20 text-agro-gold border-agro-gold/40'
                              : 'bg-agro-surface text-agro-text border-agro-border'
                          }`}
                        >
                          {pest.severity} Threat
                        </span>

                        {isOwner && (
                          <div className="flex items-center gap-1 ml-2">
                            <button
                              onClick={() => onEditPest(pest)}
                              className="p-1.5 text-agro-muted hover:text-agro-gold hover:bg-agro-hover rounded-lg cursor-pointer"
                              title="Edit Pest"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onDeletePest(pest)}
                              className="p-1.5 text-agro-muted hover:text-red-300 hover:bg-red-950/60 rounded-lg cursor-pointer"
                              title="Delete Pest"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Optional Uploaded Photo */}
                    {pest.imageUrl && (
                      <div className="mb-4 rounded-2xl overflow-hidden border border-agro-border h-44 bg-agro-surface">
                        <img
                          src={pest.imageUrl}
                          alt={pest.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Affected Crops */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      <span className="text-xs font-semibold text-agro-muted mr-1">Vulnerable Crops:</span>
                      {pest.affectedCrops.map((c, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-agro-surface border border-agro-border text-agro-text text-xs font-medium"
                        >
                          {c}
                        </span>
                      ))}
                    </div>

                    {/* Symptoms Preview */}
                    <div className="mb-3 p-3.5 bg-agro-surface rounded-2xl border border-red-400/35">
                      <h4 className="text-xs font-bold text-red-200 uppercase tracking-wide flex items-center gap-1 mb-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-300" />
                        Field Symptoms {hasFullRemediation ? '' : 'Preview'}
                      </h4>
                      <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">{pest.symptoms}</p>
                    </div>

                    {/* Prevention & Control (Gated for unauthenticated visitors) */}
                    {hasFullRemediation ? (
                      <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                        <h4 className="text-xs font-bold text-agro-gold uppercase tracking-wide flex items-center gap-1 mb-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-agro-gold" />
                          Control &amp; Bio-Remediation
                        </h4>
                        <p className="text-xs sm:text-sm text-agro-text/95 leading-relaxed">{pest.controlMethod}</p>
                        <p className="text-xs text-agro-muted mt-2">
                          <strong className="text-agro-text">Prevention:</strong> {pest.prevention}
                        </p>
                      </div>
                    ) : isUnlockOpen ? (
                      <UnlockKnowledgePrompt
                        compact
                        contextLabel={`${pest.name} · Control & Prevention`}
                        testId={`pest-unlock-prompt-${pest.id}`}
                        onLoginClick={() => onRequestUnlock?.('signin', unlockTarget)}
                        onCreateAccountClick={() => onRequestUnlock?.('register', unlockTarget)}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveLockedCardId(pest.id)}
                        data-testid={`pest-unlock-btn-${pest.id}`}
                        className="w-full p-3.5 rounded-2xl bg-agro-surface hover:bg-agro-hover border border-agro-gold/35 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div>
                          <span className="text-xs font-bold text-agro-gold block">
                            Control, Bio-Remediation &amp; Prevention
                          </span>
                          <span className="text-xs text-agro-muted">
                            Sign in to unlock complete pest management &amp; field remedies
                          </span>
                        </div>
                        <Lock className="w-4 h-4 text-agro-gold shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* DISEASES GRID */}
        {activeTab === 'diseases' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredDiseases.map(disease => {
              const hasFullTreatment = isSignedIn && Boolean(disease.treatment || disease.prevention);
              const isUnlockOpen = activeLockedCardId === disease.id;
              const unlockTarget: PendingUnlockTarget = {
                type: 'disease',
                diseaseId: disease.id,
                title: disease.name
              };

              return (
                <div
                  key={disease.id}
                  data-testid={`disease-card-${disease.id}`}
                  className="group bg-agro-card rounded-3xl border border-agro-border hover:border-agro-gold/60 p-6 shadow-xs hover:shadow-xl transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                          <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-agro-text">{disease.name}</h3>
                          <p className="text-xs italic font-serif text-agro-gold/90">{disease.causalOrganism}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-agro-surface border border-agro-border text-agro-gold">
                          {disease.pathogenType}
                        </span>

                        {isOwner && (
                          <div className="flex items-center gap-1 ml-2">
                            <button
                              onClick={() => onEditDisease(disease)}
                              className="p-1.5 text-agro-muted hover:text-agro-gold hover:bg-agro-hover rounded-lg cursor-pointer"
                              title="Edit Disease"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onDeleteDisease(disease)}
                              className="p-1.5 text-agro-muted hover:text-red-300 hover:bg-red-950/60 rounded-lg cursor-pointer"
                              title="Delete Disease"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Optional Uploaded Photo */}
                    {disease.imageUrl && (
                      <div className="mb-4 rounded-2xl overflow-hidden border border-agro-border h-44 bg-agro-surface">
                        <img
                          src={disease.imageUrl}
                          alt={disease.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Affected Crops */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      <span className="text-xs font-semibold text-agro-muted mr-1">Host Crops:</span>
                      {disease.affectedCrops.map((c, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded-md bg-agro-surface border border-agro-border text-agro-text text-xs font-medium"
                        >
                          {c}
                        </span>
                      ))}
                    </div>

                    {/* Symptoms Preview */}
                    <div className="mb-3 p-3.5 bg-agro-surface rounded-2xl border border-agro-gold/35">
                      <h4 className="text-xs font-bold text-agro-gold uppercase tracking-wide flex items-center gap-1 mb-1">
                        <AlertTriangle className="w-3.5 h-3.5 text-agro-gold" />
                        Disease Symptoms {hasFullTreatment ? '' : 'Preview'}
                      </h4>
                      <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">{disease.symptoms}</p>
                    </div>

                    {/* Treatment & Prevention (Gated for unauthenticated visitors) */}
                    {hasFullTreatment ? (
                      <div className="p-3.5 bg-agro-surface rounded-2xl border border-agro-border">
                        <h4 className="text-xs font-bold text-agro-gold uppercase tracking-wide flex items-center gap-1 mb-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-agro-gold" />
                          Fungicide / Bactericide Treatment
                        </h4>
                        <p className="text-xs sm:text-sm text-agro-text/95 leading-relaxed">{disease.treatment}</p>
                        <p className="text-xs text-agro-muted mt-2">
                          <strong className="text-agro-text">Preventative Culture:</strong> {disease.prevention}
                        </p>
                      </div>
                    ) : isUnlockOpen ? (
                      <UnlockKnowledgePrompt
                        compact
                        contextLabel={`${disease.name} · Treatment & Prevention`}
                        testId={`disease-unlock-prompt-${disease.id}`}
                        onLoginClick={() => onRequestUnlock?.('signin', unlockTarget)}
                        onCreateAccountClick={() => onRequestUnlock?.('register', unlockTarget)}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveLockedCardId(disease.id)}
                        data-testid={`disease-unlock-btn-${disease.id}`}
                        className="w-full p-3.5 rounded-2xl bg-agro-surface hover:bg-agro-hover border border-agro-gold/35 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                      >
                        <div>
                          <span className="text-xs font-bold text-agro-gold block">
                            Treatment &amp; Preventative Culture
                          </span>
                          <span className="text-xs text-agro-muted">
                            Sign in to unlock disease treatment schedules &amp; field prevention
                          </span>
                        </div>
                        <Lock className="w-4 h-4 text-agro-gold shrink-0" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
