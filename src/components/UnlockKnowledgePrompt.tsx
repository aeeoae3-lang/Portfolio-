import React from 'react';
import { Lock, LogIn, UserPlus } from 'lucide-react';

interface UnlockKnowledgePromptProps {
  onLoginClick: () => void;
  onCreateAccountClick: () => void;
  contextLabel?: string;
  compact?: boolean;
  testId?: string;
}

export const UnlockKnowledgePrompt: React.FC<UnlockKnowledgePromptProps> = ({
  onLoginClick,
  onCreateAccountClick,
  contextLabel,
  compact = false,
  testId = 'unlock-knowledge-prompt'
}) => {
  return (
    <div
      data-testid={testId}
      className={`rounded-2xl bg-gradient-to-br from-agro-surface via-agro-card to-agro-surface border border-agro-gold/30 shadow-lg text-center ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
    >
      <div className="max-w-lg mx-auto flex flex-col items-center space-y-3.5">
        <div
          className="w-12 h-12 rounded-2xl bg-agro-gold/15 border border-agro-gold/35 flex items-center justify-center text-agro-gold shadow-inner"
          aria-hidden="true"
        >
          <Lock className="w-5 h-5" />
        </div>

        {contextLabel && (
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-agro-gold">
            {contextLabel}
          </p>
        )}

        <h3 className="font-display text-lg sm:text-xl font-bold text-agro-text leading-snug">
          Unlock Complete Agricultural Knowledge
        </h3>

        <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
          Create your free AgroVya account to explore detailed crop information, cultivation
          practices and agricultural insights.
        </p>

        <div className="pt-1.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full sm:w-auto">
          <button
            type="button"
            onClick={onLoginClick}
            data-testid={`${testId}-login-btn`}
            className="px-5 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg font-bold text-xs sm:text-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <LogIn className="w-4 h-4 shrink-0" />
            <span>Login to Continue</span>
          </button>
          <button
            type="button"
            onClick={onCreateAccountClick}
            data-testid={`${testId}-register-btn`}
            className="px-5 py-2.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 font-semibold text-xs sm:text-sm transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4 text-agro-gold shrink-0" />
            <span>Create Free Account</span>
          </button>
        </div>
      </div>
    </div>
  );
};
