import React, { useEffect, useState } from 'react';
import {
  X,
  Tractor,
  GraduationCap,
  Microscope,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';
import type { UserRole } from '../types';
import { BrandLogo } from './BrandLogo';

export type AuthModalMode = 'signin' | 'register';
type AuthPanelView = AuthModalMode | 'reset';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: AuthModalMode;
  isSubmitting: boolean;
  errorMessage?: string | null;
  pendingCropName?: string | null;
  unlockTitle?: string | null;
  onClose: () => void;
  onContinueWithGoogle: (selectedRole?: UserRole) => void;
  onEmailSignIn: (params: { email: string; password: string }) => Promise<void> | void;
  onEmailRegister: (params: {
    name: string;
    email: string;
    password: string;
    selectedRole: UserRole;
  }) => Promise<void> | void;
  onResetPassword: (email: string) => Promise<void>;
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
    description: 'Cultivation guides, soil logs & tools',
    icon: Tractor
  },
  {
    id: 'student',
    label: 'Student',
    description: 'Agronomy tables, quizzes & notes',
    icon: GraduationCap
  },
  {
    id: 'researcher',
    label: 'Researcher',
    description: 'Crop profiles, pests & references',
    icon: Microscope
  }
];

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  initialMode = 'signin',
  isSubmitting,
  errorMessage,
  pendingCropName,
  unlockTitle,
  onClose,
  onContinueWithGoogle,
  onEmailSignIn,
  onEmailRegister,
  onResetPassword
}) => {
  const [view, setView] = useState<AuthPanelView>(initialMode);
  const [selectedRole, setSelectedRole] = useState<UserRole>('farmer');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setView(initialMode);
      setLocalError(null);
      setResetMessage(null);
      setPassword('');
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting && !isResetting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isSubmitting, isResetting, onClose]);

  if (!isOpen) return null;

  const displayedError = localError || errorMessage;
  const activeBusy = isSubmitting || isResetting;

  const switchView = (nextView: AuthPanelView) => {
    setView(nextView);
    setLocalError(null);
    setResetMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    setResetMessage(null);

    if (view === 'reset') {
      const cleanEmail = email.trim();
      if (!cleanEmail) {
        setLocalError('Please enter the email address registered with AgroVya.');
        return;
      }
      setIsResetting(true);
      try {
        await onResetPassword(cleanEmail);
        setResetMessage(
          `Password reset link sent to ${cleanEmail}. Check your inbox and spam folder, then sign in with your new password.`
        );
      } catch (err: unknown) {
        setLocalError(err instanceof Error ? err.message : 'Unable to send reset link.');
      } finally {
        setIsResetting(false);
      }
      return;
    }

    if (view === 'register') {
      if (!fullName.trim()) {
        setLocalError('Please enter your full name.');
        return;
      }
      if (!email.trim()) {
        setLocalError('Please enter your email address.');
        return;
      }
      if (password.length < 6) {
        setLocalError('Password must be at least 6 characters.');
        return;
      }
      await onEmailRegister({
        name: fullName.trim(),
        email: email.trim(),
        password,
        selectedRole
      });
      return;
    }

    if (!email.trim() || !password) {
      setLocalError('Please enter both your email address and password.');
      return;
    }
    await onEmailSignIn({ email: email.trim(), password });
  };

  const subtitleCopy = (() => {
    if (view === 'reset') {
      return 'Enter your AgroVya account email and we will send you a secure password reset link.';
    }
    if (pendingCropName) {
      return `Sign in or create a free account to save "${pendingCropName}" to your Crop Library bookmarks.`;
    }
    if (unlockTitle) {
      return `Sign in or create a free account to unlock full details for ${unlockTitle} and return right back to this page.`;
    }
    if (view === 'register') {
      return 'Create your free AgroVya account to unlock complete crop guides, cultivation practices, and agronomy insights.';
    }
    return 'Access complete crop cultivation practices, horticulture guides, pest remedies, and synced study notes.';
  })();

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs overflow-y-auto"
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
            disabled={activeBusy}
            aria-label="Close sign in dialog"
            data-testid="auth-modal-close-btn"
            className="absolute right-4 top-4 p-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-muted hover:text-agro-text border border-agro-border transition-colors cursor-pointer disabled:opacity-50"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex flex-col items-center gap-2">
            <BrandLogo size="lg" alt="AgroVya official brand logo" />
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-agro-text leading-none block">
                Agro<span className="text-agro-gold">Vya</span>
              </span>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-agro-gold mt-1">
                Grow Knowledge. Grow Agriculture.
              </p>
            </div>
          </div>

          {view !== 'reset' && (
            <div
              className="mt-4 grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-agro-bg border border-agro-border"
              role="tablist"
              aria-label="Account access mode"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === 'signin'}
                data-testid="auth-tab-signin"
                onClick={() => switchView('signin')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  view === 'signin'
                    ? 'bg-agro-gold text-agro-bg'
                    : 'text-agro-muted hover:text-agro-text'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'register'}
                data-testid="auth-tab-register"
                onClick={() => switchView('register')}
                className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  view === 'register'
                    ? 'bg-agro-gold text-agro-bg'
                    : 'text-agro-muted hover:text-agro-text'
                }`}
              >
                Create Free Account
              </button>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="text-center space-y-1">
            <h2
              id="auth-modal-heading"
              className="font-display text-lg sm:text-xl font-bold text-agro-text"
            >
              {view === 'reset'
                ? 'Reset Your Password'
                : view === 'register'
                  ? 'Create Free Account'
                  : 'Sign in to AgroVya'}
            </h2>
            <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">{subtitleCopy}</p>
          </div>

          {displayedError && (
            <div
              className="p-3 rounded-xl bg-red-950/60 border border-red-400/40 text-red-100 text-xs flex items-start gap-2"
              role="alert"
            >
              <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
              <span>{displayedError}</span>
            </div>
          )}

          {resetMessage && (
            <div
              className="p-3 rounded-xl bg-agro-surface border border-agro-gold/50 text-agro-text text-xs flex items-start gap-2"
              role="status"
            >
              <CheckCircle2 className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
              <span>{resetMessage}</span>
            </div>
          )}

          {/* Email & Password Form */}
          <form onSubmit={handleSubmit} className="space-y-3" noValidate>
            {view === 'register' && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="block text-xs font-semibold text-agro-text mb-1"
                >
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-agro-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-fullname"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Aarav Deshmukh"
                    data-testid="auth-input-name"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-agro-bg border border-agro-border focus:border-agro-gold text-sm text-agro-text placeholder:text-agro-muted/60 focus:outline-hidden"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-agro-text mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-agro-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  data-testid="auth-input-email"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-agro-bg border border-agro-border focus:border-agro-gold text-sm text-agro-text placeholder:text-agro-muted/60 focus:outline-hidden"
                />
              </div>
            </div>

            {view !== 'reset' && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label htmlFor="auth-password" className="text-xs font-semibold text-agro-text">
                    Password
                  </label>
                  {view === 'signin' && (
                    <button
                      type="button"
                      onClick={() => switchView('reset')}
                      data-testid="auth-forgot-password-btn"
                      className="text-[11px] font-semibold text-agro-gold hover:underline cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-agro-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={view === 'register' ? 'new-password' : 'current-password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={view === 'register' ? 'Minimum 6 characters' : 'Enter your password'}
                    data-testid="auth-input-password"
                    className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-agro-bg border border-agro-border focus:border-agro-gold text-sm text-agro-text placeholder:text-agro-muted/60 focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-agro-muted hover:text-agro-text cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {view === 'register' && (
              <div className="space-y-1.5 pt-1" data-testid="auth-role-picker">
                <p className="text-[11px] font-bold uppercase tracking-wider text-agro-gold">
                  Select Agricultural Role
                </p>
                <div className="grid grid-cols-3 gap-2">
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
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col gap-1 ${
                          active
                            ? 'bg-agro-surface border-agro-gold text-agro-text'
                            : 'bg-agro-bg/60 border-agro-border text-agro-muted hover:border-agro-gold/60 hover:text-agro-text'
                        }`}
                      >
                        <Icon className={`w-4 h-4 ${active ? 'text-agro-gold' : 'text-agro-muted'}`} />
                        <span className="text-xs font-bold text-agro-text">{role.label}</span>
                        <span className="text-[10px] leading-snug text-agro-muted">
                          {role.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={activeBusy}
              data-testid="auth-email-submit-btn"
              className="w-full py-2.5 px-4 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg font-bold text-sm transition-colors cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {activeBusy && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>
                {view === 'reset'
                  ? isResetting
                    ? 'Sending Reset Link...'
                    : 'Send Reset Link'
                  : view === 'register'
                    ? isSubmitting
                      ? 'Creating Account...'
                      : 'Create Free Account'
                    : isSubmitting
                      ? 'Signing In...'
                      : 'Login to Continue'}
              </span>
            </button>
          </form>

          {view === 'reset' ? (
            <button
              type="button"
              onClick={() => switchView('signin')}
              data-testid="auth-back-signin-btn"
              className="w-full py-2 text-xs font-semibold text-agro-gold hover:underline inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </button>
          ) : (
            <>
              <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-agro-border" />
                <span className="px-3 text-[11px] font-semibold uppercase tracking-wider text-agro-muted">
                  or
                </span>
                <div className="flex-grow border-t border-agro-border" />
              </div>

              <button
                type="button"
                disabled={activeBusy}
                onClick={() => onContinueWithGoogle(view === 'register' ? selectedRole : undefined)}
                data-testid="auth-continue-google-btn"
                className="w-full py-2.5 px-4 rounded-xl bg-agro-text hover:bg-agro-gold text-agro-bg font-bold text-sm border border-agro-border transition-colors cursor-pointer flex items-center justify-center gap-2.5 disabled:opacity-60"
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
                    : view === 'register'
                      ? `Continue with Google (${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)})`
                      : 'Continue with Google'}
                </span>
              </button>
            </>
          )}

          <div className="p-2.5 rounded-xl bg-agro-surface border border-agro-border flex items-start gap-2 text-[11px] text-agro-muted">
            <ShieldCheck className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
            <span>
              Secured with Firebase Authentication. Your session stays active across visits on this device.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
