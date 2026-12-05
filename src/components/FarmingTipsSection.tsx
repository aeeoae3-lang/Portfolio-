import React, { useState } from 'react';
import { Clock, Users, ChevronDown, ChevronUp, Plus, Edit3, Trash2, Check, Lock } from 'lucide-react';
import { FarmingTip } from '../types';
import { PendingUnlockTarget } from '../utils/accessControl';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';

interface FarmingTipsSectionProps {
  tips: FarmingTip[];
  isOwner: boolean;
  isSignedIn?: boolean;
  onAddTip: () => void;
  onEditTip: (tip: FarmingTip) => void;
  onDeleteTip: (tip: FarmingTip) => void;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
}

export const FarmingTipsSection: React.FC<FarmingTipsSectionProps> = ({
  tips,
  isOwner,
  isSignedIn,
  onAddTip,
  onEditTip,
  onDeleteTip,
  onRequestUnlock
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? authCtx.isAuthenticated;
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const [expandedId, setExpandedId] = useState<string | null>(() => (effectiveSignedIn ? tips[0]?.id || null : null));
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedAudience, setSelectedAudience] = useState<'All' | 'Farmers' | 'Students'>('All');

  const categories = ['All', 'Soil Health', 'Irrigation', 'Crop Rotation', 'Pest Management'];

  const filteredTips = tips.filter(t => {
    const matchesCat = selectedCategory === 'All' || t.category === selectedCategory;
    const matchesAud =
      selectedAudience === 'All' || t.targetAudience === 'All' || t.targetAudience === selectedAudience;
    return matchesCat && matchesAud;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="py-10 sm:py-14 bg-agro-bg text-agro-text border-t border-agro-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold mb-1.5">
              Agronomic Practices &amp; Field Science
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-agro-text tracking-tight">
              Farming Guide &amp; Field Practices
            </h2>
            <p className="mt-2 text-sm sm:text-base text-agro-muted max-w-2xl">
              Practical guides bridging soil chemistry, water conservation methods like AWD, and eco-friendly integrated pest management.
            </p>
          </div>

          {isOwner && (
            <button
              onClick={onAddTip}
              className="flex items-center gap-2 px-4 py-2.5 bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold rounded-xl transition-all shadow-xs cursor-pointer self-start md:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Farming Tip</span>
            </button>
          )}
        </div>

        {/* Category & Audience Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-2xs'
                    : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Audience Filter */}
          <div className="flex items-center gap-1.5 bg-agro-card p-1 rounded-xl border border-agro-border self-start sm:self-auto">
            <span className="text-xs font-semibold text-agro-muted pl-2 pr-1 flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-agro-gold" /> Audience:
            </span>
            {(['All', 'Farmers', 'Students'] as const).map(aud => (
              <button
                key={aud}
                onClick={() => setSelectedAudience(aud)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedAudience === aud
                    ? 'bg-agro-gold text-agro-bg'
                    : 'text-agro-muted hover:text-agro-text'
                }`}
              >
                {aud}
              </button>
            ))}
          </div>
        </div>

        {/* Tips Accordion List */}
        <div className="space-y-4">
          {filteredTips.map(tip => {
            const isExpanded = expandedId === tip.id;
            const hasFullGuide = effectiveSignedIn && Boolean(tip.fullGuide);
            const unlockTarget: PendingUnlockTarget = {
              type: 'tip',
              tipId: tip.id,
              title: tip.title
            };

            return (
              <div
                key={tip.id}
                data-testid={`tip-card-${tip.id}`}
                className={`bg-agro-card rounded-2xl sm:rounded-3xl border transition-all overflow-hidden ${
                  isExpanded
                    ? 'border-agro-gold shadow-md ring-1 ring-agro-gold/30'
                    : 'border-agro-border hover:border-agro-gold/50'
                }`}
              >
                {/* Header row */}
                <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => toggleExpand(tip.id)}
                    aria-expanded={isExpanded}
                    data-testid={`tip-toggle-${tip.id}`}
                    className="flex-1 text-left cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-agro-gold rounded-xl flex items-start justify-between gap-4"
                  >
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-md bg-agro-surface text-agro-gold text-xs font-bold border border-agro-border">
                          {tip.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-agro-muted font-medium">
                          <Clock className="w-3 h-3" />
                          {tip.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-agro-muted font-medium">
                          <Users className="w-3 h-3" />
                          Target: {tip.targetAudience}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-xl font-bold text-agro-text">{tip.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-agro-muted leading-relaxed">
                        {tip.summary}
                      </p>
                    </div>

                    <div className="p-2 rounded-xl bg-agro-surface border border-agro-border text-agro-muted shrink-0 flex items-center gap-1.5">
                      {!effectiveSignedIn && <Lock className="w-3.5 h-3.5 text-agro-gold" />}
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-agro-gold" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {isOwner && (
                    <div className="flex items-center gap-1 shrink-0 pt-0.5">
                      <button
                        type="button"
                        onClick={() => onEditTip(tip)}
                        className="p-1.5 text-agro-muted hover:text-agro-gold hover:bg-agro-hover rounded-lg cursor-pointer"
                        title="Edit Tip"
                        aria-label={`Edit ${tip.title}`}
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteTip(tip)}
                        className="p-1.5 text-agro-muted hover:text-red-300 hover:bg-red-950/60 rounded-lg cursor-pointer"
                        title="Delete Tip"
                        aria-label={`Delete ${tip.title}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Expanded Content (Full Guide when signed in, Unlock prompt when logged out) */}
                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-agro-border bg-agro-surface/60 animate-in fade-in space-y-4">
                    {hasFullGuide ? (
                      <>
                        {tip.imageUrl && (
                          <div className="rounded-2xl overflow-hidden border border-agro-border max-h-64 bg-agro-surface">
                            <img
                              src={tip.imageUrl}
                              alt={tip.title}
                              className="w-full h-full max-h-64 object-cover"
                              loading="lazy"
                            />
                          </div>
                        )}

                        <div className="max-w-none text-xs sm:text-sm leading-relaxed text-agro-text whitespace-pre-line bg-agro-surface p-5 rounded-2xl border border-agro-border">
                          {tip.fullGuide}
                        </div>

                        <div className="mt-4 flex items-center justify-between text-xs text-agro-muted">
                          <span className="flex items-center gap-1 text-agro-gold font-semibold">
                            <Check className="w-4 h-4 text-agro-gold" /> Verified Agricultural Extension Advice
                          </span>
                          <button
                            onClick={() => toggleExpand(tip.id)}
                            className="text-agro-muted hover:text-agro-text font-semibold underline cursor-pointer"
                          >
                            Collapse guide
                          </button>
                        </div>
                      </>
                    ) : (
                      <UnlockKnowledgePrompt
                        compact
                        contextLabel={tip.title}
                        testId={`tip-unlock-prompt-${tip.id}`}
                        onLoginClick={() => requestUnlock('signin', unlockTarget)}
                        onCreateAccountClick={() => requestUnlock('register', unlockTarget)}
                      />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {!effectiveSignedIn && (
          <div className="mt-6">
            <UnlockKnowledgePrompt
              compact
              contextLabel="Complete Step-by-Step Farming Guides"
              testId="tips-unlock-prompt"
              onLoginClick={() =>
                requestUnlock('signin', {
                  type: 'section',
                  section: 'tips',
                  title: 'Farming Guide & Field Practices'
                })
              }
              onCreateAccountClick={() =>
                requestUnlock('register', {
                  type: 'section',
                  section: 'tips',
                  title: 'Farming Guide & Field Practices'
                })
              }
            />
          </div>
        )}
      </div>
    </section>
  );
};
