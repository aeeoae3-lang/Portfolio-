import React, { useState } from 'react';
import {
  Search,
  LayoutGrid,
  X,
  ShieldCheck,
  Database,
  LogOut,
  ChevronDown,
  Bookmark,
  GraduationCap,
  Tractor,
  Globe,
  Microscope,
  LogIn,
  UserPlus
} from 'lucide-react';
import { SectionType, UserProfile, UserRole } from '../types';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslations } from '../utils/i18n';
import { UnifiedModulesGrid } from './UnifiedModulesGrid';
import { BrandLogo } from './BrandLogo';
import { useAuthAccess } from '../context/AuthAccessContext';

interface HeaderProps {
  currentSection: SectionType;
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onNavigate: (section: SectionType) => void;
  onOpenSearch: () => void;
  onOpenFirestoreModal: () => void;
  user: any | null;
  userProfile?: UserProfile | null;
  isOwner: boolean;
  onSignIn: () => void;
  onCreateAccount?: () => void;
  onSignOut: () => void;
  onOpenSavedCrops?: () => void;
  onChangeStudyRole?: (role: UserRole) => void;
  isSigningIn: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentSection,
  language,
  onChangeLanguage,
  onNavigate,
  onOpenSearch,
  onOpenFirestoreModal,
  user,
  userProfile,
  isOwner,
  onSignIn,
  onCreateAccount,
  onSignOut,
  onOpenSavedCrops,
  onChangeStudyRole,
  isSigningIn
}) => {
  const authCtx = useAuthAccess();
  const handleCreateAccount = onCreateAccount ?? (() => authCtx.openAuthModal('register'));
  const [modulesDrawerOpen, setModulesDrawerOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const savedCount = userProfile?.bookmarkedCrops?.length || 0;
  const t = getTranslations(language);

  const isKnowledgeActive = (section: SectionType) =>
    ['knowledge', 'pests', 'diseases', 'tips', 'glossary', 'articles', 'weather'].includes(section);

  const isDashboardActive = (section: SectionType) =>
    ['dashboard', 'farmer-dashboard', 'student-dashboard', 'researcher-dashboard'].includes(section);

  const primaryBarLinks: { label: string; section: SectionType; matchFn?: (s: SectionType) => boolean }[] = [
    { label: t.nav.home, section: 'home' },
    { label: t.nav.dashboard, section: 'dashboard', matchFn: isDashboardActive },
    { label: t.nav.cropLibrary, section: 'crops' },
    { label: t.nav.knowledge, section: 'knowledge', matchFn: isKnowledgeActive },
    { label: t.nav.farmerCorner, section: 'farmer' },
    { label: t.nav.studentCorner, section: 'student' }
  ];

  const handleNavClick = (section: SectionType) => {
    onNavigate(section);
    setModulesDrawerOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-agro-surface/85 backdrop-blur-xl text-agro-text border-b border-white/10 shadow-md">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-5 lg:px-6">
        <div className="flex items-center justify-between h-[68px] sm:h-[74px] xl:h-[78px] gap-2 lg:gap-3">
          {/* Zone 1: Prominent AgroVya Brand Logo & Wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            data-testid="header-brand-btn"
            className="inline-flex items-center gap-2.5 sm:gap-3 xl:gap-3.5 cursor-pointer group min-w-0 text-left shrink-0 focus:outline-hidden rounded-xl py-1"
          >
            <BrandLogo
              size="header"
              alt="AgroVya official brand logo"
              className="transition-transform group-hover:scale-105 shadow-xs"
            />
            <span
              data-testid="header-brand-wordmark"
              className="text-[22px] sm:text-[26px] xl:text-[30px] min-[1360px]:text-[32px] font-display font-bold tracking-[-0.015em] text-agro-text whitespace-nowrap shrink-0 leading-none"
            >
              Agro<span className="text-agro-gold">Vya</span>
            </span>
          </button>

          {/* Zone 2: Clean Desktop Primary Links */}
          <nav className="hidden xl:flex items-center gap-0.5 2xl:gap-1 shrink-0" aria-label="Main navigation">
            {primaryBarLinks.map((link) => {
              const active = link.matchFn ? link.matchFn(currentSection) : currentSection === link.section;
              const isCropLibrary = link.section === 'crops';

              return (
                <button
                  key={link.section}
                  type="button"
                  onClick={() => handleNavClick(link.section)}
                  aria-current={active ? 'page' : undefined}
                  className={`px-2.5 2xl:px-3 py-1.5 2xl:py-2 rounded-xl text-[13px] 2xl:text-sm whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? isCropLibrary
                        ? 'bg-agro-gold text-agro-bg font-bold shadow-sm ring-2 ring-agro-gold/50'
                        : 'bg-agro-gold text-agro-bg font-bold shadow-2xs'
                      : 'text-agro-text/90 hover:text-agro-text hover:bg-agro-card font-semibold'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Unified Modules Launcher, Search, Language & Account */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Unified All-Modules Dashboard Launcher */}
            <button
              type="button"
              onClick={() => setModulesDrawerOpen((prev) => !prev)}
              data-testid="header-modules-toggle-btn"
              aria-expanded={modulesDrawerOpen}
              aria-label="Open All Agrovya Modules Navigation Dashboard"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-bold rounded-xl border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                modulesDrawerOpen
                  ? 'bg-agro-gold text-agro-bg border-agro-gold'
                  : 'bg-agro-card hover:bg-agro-hover text-agro-text border-agro-border hover:border-agro-gold/70'
              }`}
            >
              {modulesDrawerOpen ? (
                <X className="w-4 h-4 shrink-0" />
              ) : (
                <LayoutGrid className="w-4 h-4 text-agro-gold shrink-0" />
              )}
              <span className="hidden 2xl:inline">All Modules</span>
              <span className="2xl:hidden">Modules</span>
            </button>

            {/* Compact Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 px-2.5 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-medium text-agro-text bg-agro-card hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              title="Search crops, pests, diseases (or press /)"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4 text-agro-gold shrink-0" />
              <span className="hidden 2xl:inline text-agro-text/90">{t.hero.searchCta}</span>
            </button>

            {/* Language Selector: English, हिंदी, मराठी */}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-xl bg-agro-bg border border-agro-border shrink-0">
              <Globe className="w-3.5 h-3.5 text-agro-gold shrink-0 ml-0.5" aria-hidden="true" />
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                aria-label="Select Language"
                data-testid="language-selector"
                className="bg-transparent text-xs font-semibold text-agro-text py-1 pr-1 focus:outline-hidden cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map(opt => (
                  <option key={opt.code} value={opt.code} className="bg-agro-surface text-agro-text">
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* User / Owner Authentication */}
            {!user ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={onSignIn}
                  disabled={isSigningIn}
                  data-testid="header-login-btn"
                  className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-semibold text-agro-text rounded-xl bg-agro-card hover:bg-agro-hover border border-agro-border hover:border-agro-gold/70 shadow-2xs transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <LogIn className="w-3.5 h-3.5 text-agro-gold shrink-0" />
                  <span>{isSigningIn ? 'Connecting...' : 'Login'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCreateAccount}
                  disabled={isSigningIn}
                  data-testid="header-register-btn"
                  className="hidden sm:inline-flex items-center justify-center gap-1.5 px-2.5 2xl:px-3 py-1.5 2xl:py-2 text-xs 2xl:text-sm font-bold text-agro-bg rounded-xl bg-agro-gold hover:bg-agro-gold-hover shadow-2xs transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                >
                  <UserPlus className="w-3.5 h-3.5 shrink-0" />
                  <span>Create Account</span>
                </button>
              </div>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  data-testid="header-user-menu-btn"
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border transition-all text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                    isOwner
                      ? 'bg-agro-gold border-agro-gold text-agro-bg'
                      : 'bg-agro-card border-agro-border text-agro-text hover:bg-agro-hover'
                  }`}
                  aria-expanded={userDropdownOpen}
                >
                  {isOwner ? (
                    <span className="flex items-center gap-1 font-bold">
                      <ShieldCheck className="w-4 h-4 shrink-0" />
                      <span>{t.auth.ownerRole}</span>
                    </span>
                  ) : (
                    <span className="capitalize">{userProfile?.role || 'Account'}</span>
                  )}
                  <ChevronDown className="w-3.5 h-3.5 shrink-0 opacity-80" />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-agro-card text-agro-text rounded-2xl shadow-xl border border-agro-border py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-agro-border">
                      <div className="flex items-center gap-2 mb-1">
                        <BrandLogo size="xs" alt="AgroVya official brand logo" />
                        <p className="text-[11px] text-agro-muted font-medium">Signed in to AgroVya</p>
                      </div>
                      {user.displayName && (
                        <p className="text-sm font-bold text-agro-text truncate">{user.displayName}</p>
                      )}
                      <p className="text-xs font-medium text-agro-muted truncate">{user.email}</p>
                      <div className="mt-1.5">
                        {isOwner ? (
                          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-bold bg-agro-gold/15 text-agro-gold border border-agro-gold/30 rounded-md">
                            Verified Owner (Full Edit Rights)
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold bg-agro-surface text-agro-text border border-agro-border rounded-md capitalize">
                            {userProfile?.role || 'Farmer'} Profile
                          </span>
                        )}
                      </div>
                    </div>

                    {!isOwner && onChangeStudyRole && (
                      <div className="px-4 py-2 border-b border-agro-border">
                        <p className="text-[11px] font-bold text-agro-muted uppercase tracking-wider mb-1.5">
                          {t.auth.switchRoleLabel}
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onChangeStudyRole('farmer')}
                            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border cursor-pointer transition-colors ${
                              (userProfile?.role || 'farmer') === 'farmer'
                                ? 'bg-agro-gold text-agro-bg border-agro-gold'
                                : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                            }`}
                          >
                            <Tractor className="w-3 h-3" />
                            <span>{t.auth.farmerRole}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onChangeStudyRole('student')}
                            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border cursor-pointer transition-colors ${
                              userProfile?.role === 'student'
                                ? 'bg-agro-gold text-agro-bg border-agro-gold'
                                : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                            }`}
                          >
                            <GraduationCap className="w-3 h-3" />
                            <span>{t.auth.studentRole}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onChangeStudyRole('researcher')}
                            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border cursor-pointer transition-colors ${
                              userProfile?.role === 'researcher'
                                ? 'bg-agro-gold text-agro-bg border-agro-gold'
                                : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover'
                            }`}
                          >
                            <Microscope className="w-3 h-3" />
                            <span>{t.auth.researcherRole}</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="py-1">
                      {onOpenSavedCrops && (
                        <button
                          type="button"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onOpenSavedCrops();
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-agro-text hover:bg-agro-hover flex items-center justify-between cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <Bookmark className="w-4 h-4 text-agro-gold" />
                            <span>My Saved Crops</span>
                          </span>
                          <span className="px-1.5 py-0.5 rounded-md bg-agro-gold/15 text-agro-gold text-[11px] font-bold">
                            {savedCount}
                          </span>
                        </button>
                      )}
                      {isOwner && (
                        <button
                          type="button"
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onOpenFirestoreModal();
                          }}
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-agro-text hover:bg-agro-hover flex items-center gap-2 cursor-pointer"
                        >
                          <Database className="w-4 h-4 text-agro-gold" />
                          <span>Firestore Database Admin</span>
                        </button>
                      )}
                    </div>

                    <div className="border-t border-agro-border pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onSignOut();
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-red-300 hover:bg-red-950/50 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t.auth.signOut}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Dark Botanical Navigation Menu Overlay (All 13 Modules Across Viewports) */}
      {modulesDrawerOpen && (
        <div
          className="bg-agro-bg border-t border-agro-border shadow-2xl max-h-[82vh] overflow-y-auto"
          data-testid="unified-nav-panel"
          role="dialog"
          aria-label="Agrovya Navigation Menu"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <BrandLogo size="md" alt="AgroVya official brand logo" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                    Agrovya Navigation Menu · All 13 Modules
                  </p>
                  <p className="text-xs text-agro-muted mt-0.5">
                    Access any Agrovya workspace, knowledge archive, field calculator, or AI intelligence module.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleNavClick('about')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                    currentSection === 'about'
                      ? 'bg-agro-gold text-agro-bg border-agro-gold'
                      : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60'
                  }`}
                >
                  {t.nav.about}
                </button>
                <button
                  type="button"
                  onClick={() => setModulesDrawerOpen(false)}
                  aria-label="Close Modules Dashboard"
                  className="p-1.5 rounded-lg bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <UnifiedModulesGrid
              currentSection={currentSection}
              language={language}
              onNavigate={handleNavClick}
              variant="drawer"
              testIdPrefix="header-nav-card"
            />

            {/* Responsive Language & Owner Controls Row */}
            <div className="pt-3 border-t border-agro-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex sm:hidden items-center gap-2">
                <span className="text-xs font-semibold text-agro-muted">Language:</span>
                <div className="grid grid-cols-3 gap-1.5 flex-1">
                  {SUPPORTED_LANGUAGES.map(opt => (
                    <button
                      key={opt.code}
                      type="button"
                      onClick={() => {
                        onChangeLanguage(opt.code);
                        setModulesDrawerOpen(false);
                      }}
                      className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        language === opt.code
                          ? 'bg-agro-gold text-agro-bg border-agro-gold'
                          : 'bg-agro-card text-agro-text border-agro-border'
                      }`}
                    >
                      {opt.nativeLabel}
                    </button>
                  ))}
                </div>
              </div>

              {!user && (
                <div className="flex sm:hidden items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setModulesDrawerOpen(false);
                      onSignIn();
                    }}
                    className="flex-1 py-2 px-3 rounded-xl bg-agro-card border border-agro-border text-agro-text text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <LogIn className="w-3.5 h-3.5 text-agro-gold" />
                    <span>Login</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setModulesDrawerOpen(false);
                      handleCreateAccount();
                    }}
                    className="flex-1 py-2 px-3 rounded-xl bg-agro-gold text-agro-bg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>Create Account</span>
                  </button>
                </div>
              )}

              {user && isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    setModulesDrawerOpen(false);
                    onOpenFirestoreModal();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-agro-card hover:bg-agro-hover text-agro-text text-xs font-bold rounded-xl border border-agro-border hover:border-agro-gold/60 cursor-pointer"
                >
                  <Database className="w-4 h-4 text-agro-gold" />
                  <span>Firestore Database Admin</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
