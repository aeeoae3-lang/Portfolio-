import React, { useState } from 'react';
import { Camera, Edit3, Sprout, ZoomIn } from 'lucide-react';
import type { CropGrowthStageEntry } from '../types';

interface HorticultureGrowthStagesSectionProps {
  cropName: string;
  stages: readonly [CropGrowthStageEntry, CropGrowthStageEntry, CropGrowthStageEntry];
  onZoomStage?: (stageIndex: number) => void;
  onEditStages?: () => void;
  canEdit?: boolean;
  compact?: boolean;
}

export const HorticultureGrowthStagesSection: React.FC<HorticultureGrowthStagesSectionProps> = ({
  cropName,
  stages,
  onZoomStage,
  onEditStages,
  canEdit = false,
  compact = false
}) => {
  const [failedKeys, setFailedKeys] = useState<Record<string, boolean>>({});

  return (
    <section
      aria-labelledby="horticulture-3stage-heading"
      data-testid="horticulture-growth-stages-section"
      className="bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-agro-border/80 pb-3.5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-agro-gold">
            <Sprout className="w-4 h-4 shrink-0" />
            <span>Chronological Crop Growth Stages (1 → 2 → 3)</span>
          </div>
          <h3
            id="horticulture-3stage-heading"
            className="font-display text-lg sm:text-xl font-bold text-agro-text"
          >
            {cropName} — Seed, Flowering &amp; Mature Crop Stages
          </h3>
        </div>

        {canEdit && onEditStages && (
          <button
            type="button"
            onClick={onEditStages}
            data-testid="edit-3stage-photos-btn"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Edit Stage Photos</span>
          </button>
        )}
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-3 ${compact ? 'gap-3.5' : 'gap-4 sm:gap-5'}`}
        data-testid="growth-stages-grid"
      >
        {stages.map((stage, idx) => {
          const hasImage = Boolean(stage.imageUrl && stage.imageUrl.trim() && !failedKeys[stage.stageKey]);

          return (
            <article
              key={stage.stageKey}
              data-testid={`growth-stage-card-${stage.stageKey}`}
              className="group bg-agro-surface rounded-2xl border border-agro-border hover:border-agro-gold/70 overflow-hidden flex flex-col justify-between transition-colors shadow-xs"
            >
              <div>
                {/* Stage Chronological Header */}
                <div className="px-4 py-2.5 bg-agro-bg/70 border-b border-agro-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      aria-hidden="true"
                      className="text-base leading-none shrink-0"
                    >
                      {stage.emoji}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-agro-text truncate">
                      {stage.stageNumber}. {stage.stageTitle}
                    </h4>
                  </div>
                  <span className="text-[11px] font-bold text-agro-gold tabular-nums shrink-0">
                    Stage {stage.stageNumber}/3
                  </span>
                </div>

                {/* Consistent 4:3 Crop-Specific Photograph Container */}
                <div className="relative aspect-[4/3] w-full bg-agro-bg overflow-hidden border-b border-agro-border/80">
                  {hasImage ? (
                    <button
                      type="button"
                      onClick={() => onZoomStage?.(idx)}
                      disabled={!onZoomStage}
                      aria-label={`View ${cropName} ${stage.stageTitle} photograph`}
                      className={`relative w-full h-full block text-left focus:outline-hidden focus-visible:ring-2 focus-visible:ring-agro-gold ${
                        onZoomStage ? 'cursor-zoom-in' : 'cursor-default'
                      }`}
                    >
                      <img
                        src={stage.imageUrl}
                        alt={`${cropName} — ${stage.stageTitle}${stage.seedName ? ` (${stage.seedName})` : ''}`}
                        loading="lazy"
                        onError={() =>
                          setFailedKeys((prev) => ({ ...prev, [stage.stageKey]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      {onZoomStage && (
                        <span className="absolute bottom-2.5 right-2.5 p-1.5 rounded-lg bg-agro-bg/85 text-agro-gold border border-agro-border/80 group-hover:bg-agro-gold group-hover:text-agro-bg transition-colors shadow-xs">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </button>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-agro-muted">
                      <Camera className="w-7 h-7 text-agro-gold/70 mb-1.5" />
                      <p className="text-xs font-semibold text-agro-text">
                        {stage.stageTitle} Photo
                      </p>
                      <p className="text-[11px] text-agro-muted mt-0.5">
                        Upload a crop-specific photo in Edit Crop
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Short Caption + Seed Name (Stage 1) Below Photograph */}
              <div className="p-4 space-y-2 flex-1 flex flex-col justify-between bg-agro-surface">
                {stage.stageKey === 'seed' && stage.seedName && (
                  <div
                    data-testid="seed-stage-name"
                    className="rounded-xl bg-agro-card border border-agro-gold/40 px-3 py-2"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-agro-gold">
                      Seed / Planting Name
                    </span>
                    <span className="block text-xs sm:text-sm font-bold text-agro-text leading-snug mt-0.5">
                      {stage.seedName}
                    </span>
                  </div>
                )}

                <p
                  data-testid={`growth-stage-caption-${stage.stageKey}`}
                  className="text-xs sm:text-sm text-agro-muted leading-relaxed"
                >
                  {stage.caption}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
