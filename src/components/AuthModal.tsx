import React, { useEffect, useState } from 'react';
import {
  X,
  Tractor,
  GraduationCap,
  Microscope,
  ShieldCheck,
  AlertCircle,
  Loader2
} from 'lucide-react';
import type { UserRole } from '../types';
import { BrandLogo } from './BrandLogo';

export type AuthModalMode = 'signin' | 'register';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  isSubmitting: boolean;
  errorMessage?: string | null;
  pendingCropName?: string | null;
  onClose: () => void;
  onContinueWithGoogle: (selectedRole?: UserRole) => void;
}

const REGISTRATION_ROLES: Array<{
  id: UserRole;
  label: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 'farmer',
    label: 'Farmer',
    description: 'Farm diary, soil logs & calculators',
    icon: Tractor
  },
  {
    id: 'student',
    label: 'Student',
    description: 'Agronomy tables, quizzes & study notes',
    icon: GraduationCap
  },
  {
    id: 'researcher',
    label: 'Researcher',
    description: 'Trials, soil chemistry & crop references',
    icon: Microscope
  }
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'signin',
  isSubmitting,
  errorMessage,
  pendingCropName,
  onClose,
  onContinueWithGoogle
}) => {
  const [mode, setMode] = useState<AuthModalMode>(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-heading"
      data-testid="auth-modal"
    >
      <div className="w-full max-w-md bg-agro-card text-agro-text rounded-3xl border border-agro-border shadow-2xl overflow-hidden my-auto">
        {/* Top Branded Header */}
        <div className="relative px-6 pt-6 pb-5 bg-agro-surface border-b border-agro-border text-center">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            aria-label="Close sign in dialog"
            data-testid="auth-modal-close-btn"
            className="absolute right-4 top-4 p-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-muted hover:text-agro-text border border-agro-border transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center gap-2.5">
            <BrandLogo size="xl" alt="AgroVya official brand logo" />
            <div>
              <span className="font-display text-2xl font-bold tracking-tight text-agro-text leading-none block">
                Agro<span className="text-agro-gold">vya</span>
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-agro-gold mt-1">
                Grow Knowledge. Grow Agriculture.
              </p>
            </div>
          </div>

          {/* Login / Registration Mode Switcher */}
          <div
            className="mt-5 grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-agro-bg border border-agro-border"
            role="tablist"
            aria-label="Account access mode"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'signin'}
              data-testid="auth-tab-signin"
              onClick={() => setMode('signin')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                mode === 'signin'
                  ? 'bg-agro-gold text-agro-bg'
                  : 'text-agro-muted hover:text-agro-text'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'register'}
              data-testid="auth-tab-register"
              onClick={() => setMode('register')}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-agro-gold text-agro-bg'
                  : 'text-agro-muted hover:text-agro-text'
              }`}
            >
              Register Profile
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="text-center space-y-1">
            <h2
              id="auth-modal-heading"
              className="font-display text-xl font-bold text-agro-text"
            >
              {mode === 'signin' ? 'Sign in to AgroVya' : 'Create your AgroVya profile'}
            </h2>
            <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
              {pendingCropName
                ? `Sign in with Google to save "${pendingCropName}" to your synced Crop Library bookmarks.`
                : mode === 'signin'
                  ? 'Access saved crop bookmarks, synced farm diaries, soil reports, and student notes across devices.'
                  : 'Choose your agricultural role below and complete instant verification using your Google account.'}
            </p>
          </div>

          {mode === 'register' && (
            <div className="space-y-2" data-testid="auth-role-picker">
              <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                Select Primary Role
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {REGISTRATION_ROLES.map((role) => {
                  const Icon = role.icon;
                  const active = selectedRole === role.id;
                  return (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      aria-pressed={active}
                      data-testid={`auth-role-${role.id}`}
                      className={`p-3 rounded-xl border text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                        active
                          ? 'bg-agro-surface border-agro-gold text-agro-text'
                          : 'bg-agro-bg/60 border-agro-border text-agro-muted hover:border-agro-gold/60 hover:text-agro-text'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${active ? 'text-agro-gold' : 'text-agro-muted'}`} />
                      <span className="text-xs font-bold text-agro-text">{role.label}</span>
                      <span className="text-[11px] leading-snug text-agro-muted">
                        {role.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {errorMessage && (
            <div
              className="p-3 rounded-xl bg-red-950/60 border border-red-400/40 text-red-100 text-xs flex items-start gap-2"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => onContinueWithGoogle(mode === 'register' ? selectedRole : undefined)}
            data-testid="auth-continue-google-btn"
            className="w-full py-3 px-4 rounded-xl bg-agro-text hover:bg-agro-gold text-agro-bg font-bold text-sm border border-agro-border transition-colors cursor-pointer flex items-center justify-center gap-2.5 disabled:opacity-60"
          >
            {isSubmitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
              </svg>
            )}
            <span>
              {isSubmitting
                ? 'Connecting to Google...'
                : mode === 'register'
                  ? `Register with Google as ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}`
                  : 'Continue with Google'}
            </span>
          </button>

          <div className="p-3 rounded-xl bg-agro-surface border border-agro-border flex items-start gap-2.5 text-xs text-agro-muted">
            <ShieldCheck className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
            <span>
              Secured with Firebase Google Authentication. Catalog editing remains reserved exclusively for verified AgroVya owners.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
