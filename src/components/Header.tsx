import React, { useState } from 'react';
import {
  Search,
  Menu,
  X,
  ShieldCheck,
  Database,
  LogOut,
  ChevronDown,
  Bookmark,
  GraduationCap,
  Tractor,
  Globe,
  Microscope
} from 'lucide-react';
import { SectionType, UserProfile, UserRole } from '../types';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslations } from '../utils/i18n';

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
  onSignOut,
  onOpenSavedCrops,
  onChangeStudyRole,
  isSigningIn
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const savedCount = userProfile?.bookmarkedCrops?.length || 0;
  const t = getTranslations(language);

  const isKnowledgeActive = (section: SectionType) =>
    ['knowledge', 'pests', 'diseases', 'tips', 'glossary', 'articles', 'weather'].includes(section);

  const navLinks: { label: string; section: SectionType; matchFn?: (s: SectionType) => boolean }[] = [
    { label: t.nav.home, section: 'home' },
    {
      label: t.nav.dashboard,
      section: 'dashboard',
      matchFn: (s) =>
        ['dashboard', 'smart-farming', 'soil-health', 'marketplace', 'student-research'].includes(s)
    },
    { label: t.nav.cropLibrary, section: 'crops' },
    { label: t.nav.knowledge, section: 'knowledge', matchFn: isKnowledgeActive },
    {
      label: t.nav.farmerCorner,
      section: 'farmer',
      matchFn: (s) => s === 'farmer' || s === 'calculators'
    },
    { label: t.nav.studentCorner, section: 'student' }
  ];

  const handleNavClick = (section: SectionType) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#174D35] text-white border-b border-[#256347] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[70px] gap-3">
          {/* Logo & Brand */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group min-w-0 text-left shrink-0 focus:outline-hidden"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden bg-[#103826] ring-1 ring-[#D9A441]/60 flex items-center justify-center shrink-0 transition-transform group-hover:scale-105">
              <img
                src="/assets/aistudio/Screenshot_20261111-175134_8465347c.png"
                alt="Agrovya Logo"
                className="w-full h-full object-cover scale-105"
              />
            </div>
            <div className="min-w-0">
              <span className="text-xl sm:text-2xl font-display font-bold tracking-tight text-white block leading-none">
                Agro<span className="text-[#D9A441]">vya</span>
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 shrink-0" aria-label="Main navigation">
            {navLinks.map(link => {
              const active = link.matchFn ? link.matchFn(currentSection) : currentSection === link.section;
              return (
                <button
                  key={link.section}
                  type="button"
                  onClick={() => handleNavClick(link.section)}
                  className={`px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D9A441] text-[#174D35] font-bold shadow-2xs'
                      : 'text-[#F5F3E8]/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Action Tools: Search, Language Selector & Auth */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Compact Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-medium text-[#F5F3E8] bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              title="Search crops, pests, diseases (or press /)"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4 text-[#D9A441] shrink-0" />
              <span className="hidden xl:inline text-[#F5F3E8]/90">{t.hero.searchCta}</span>
            </button>

            {/* Language Selector: English, हिंदी, मराठी */}
            <div className="hidden sm:flex items-center gap-1 px-2 py-1 rounded-xl bg-[#103826] border border-white/15 shrink-0">
              <Globe className="w-3.5 h-3.5 text-[#D9A441] shrink-0 ml-0.5" aria-hidden="true" />
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                aria-label="Select Language"
                data-testid="language-selector"
                className="bg-transparent text-xs font-semibold text-white py-1 pr-1 focus:outline-hidden cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map(opt => (
                  <option key={opt.code} value={opt.code} className="bg-[#174D35] text-white">
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            {/* User / Owner Authentication */}
            {!user ? (
              <button
                type="button"
                onClick={onSignIn}
                disabled={isSigningIn}
                data-testid="google-signin-btn"
                className="inline-flex items-center justify-center px-3 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-[#174D35] rounded-xl bg-[#F5F3E8] hover:bg-white border border-white/20 shadow-2xs transition-all cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                  <span className="hidden sm:inline">
                    {isSigningIn ? 'Connecting...' : t.auth.signIn}
                  </span>
                  <span className="sm:hidden">
                    {isSigningIn ? '...' : t.auth.signIn}
                  </span>
                </div>
              </button>
            ) : (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border transition-all text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 ${
                    isOwner
                      ? 'bg-[#D9A441] border-[#D9A441] text-[#174D35]'
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/15'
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
                  <div className="absolute right-0 mt-2 w-72 bg-white text-[#26352D] rounded-2xl shadow-xl border border-[#E5E8DD] py-2 z-50">
                    <div className="px-4 py-2.5 border-b border-[#E5E8DD]">
                      <p className="text-[11px] text-[#26352D]/60 font-medium">Signed in with Google</p>
                      {user.displayName && (
                        <p className="text-sm font-bold text-[#26352D] truncate">{user.displayName}</p>
                      )}
                      <p className="text-xs font-medium text-[#26352D]/75 truncate">{user.email}</p>
                      <div className="mt-1.5">
                        {isOwner ? (
                          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-bold bg-[#174D35]/10 text-[#174D35] rounded-md">
                            Verified Owner (Full Edit Rights)
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 text-[11px] font-semibold bg-[#F5F3E8] text-[#26352D] rounded-md capitalize">
                            {userProfile?.role || 'Farmer'} Profile
                          </span>
                        )}
                      </div>
                    </div>

                    {!isOwner && onChangeStudyRole && (
                      <div className="px-4 py-2 border-b border-[#E5E8DD]">
                        <p className="text-[11px] font-bold text-[#26352D]/60 uppercase tracking-wider mb-1.5">
                          {t.auth.switchRoleLabel}
                        </p>
                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onChangeStudyRole('farmer')}
                            className={`px-2 py-1.5 rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 border cursor-pointer transition-colors ${
                              (userProfile?.role || 'farmer') === 'farmer'
                                ? 'bg-[#174D35] text-white border-[#174D35]'
                                : 'bg-[#F5F3E8] text-[#26352D] border-[#E5E8DD] hover:bg-[#174D35]/10'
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
                                ? 'bg-[#174D35] text-white border-[#174D35]'
                                : 'bg-[#F5F3E8] text-[#26352D] border-[#E5E8DD] hover:bg-[#174D35]/10'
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
                                ? 'bg-[#174D35] text-white border-[#174D35]'
                                : 'bg-[#F5F3E8] text-[#26352D] border-[#E5E8DD] hover:bg-[#174D35]/10'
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
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-[#26352D] hover:bg-[#F5F3E8] flex items-center justify-between cursor-pointer"
                        >
                          <span className="flex items-center gap-2">
                            <Bookmark className="w-4 h-4 text-[#174D35]" />
                            <span>My Saved Crops</span>
                          </span>
                          <span className="px-1.5 py-0.5 rounded-md bg-[#174D35]/10 text-[#174D35] text-[11px] font-bold">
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
                          className="w-full text-left px-4 py-2 text-xs font-semibold text-[#26352D] hover:bg-[#F5F3E8] flex items-center gap-2 cursor-pointer"
                        >
                          <Database className="w-4 h-4 text-[#174D35]" />
                          <span>Firestore Database Admin</span>
                        </button>
                      )}
                    </div>

                    <div className="border-t border-[#E5E8DD] pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setUserDropdownOpen(false);
                          onSignOut();
                        }}
                        className="w-full text-left px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>{t.auth.signOut}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-[#F5F3E8] hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#103826] border-t border-white/15 px-4 pt-3 pb-5 space-y-3">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navLinks.map(link => {
              const active = link.matchFn ? link.matchFn(currentSection) : currentSection === link.section;
              return (
                <button
                  key={link.section}
                  type="button"
                  onClick={() => handleNavClick(link.section)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D9A441] text-[#174D35] font-bold'
                      : 'text-[#F5F3E8] hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            {(
              [
                { id: 'smart-farming', label: t.nav.smartFarming },
                { id: 'soil-health', label: t.nav.soilHealth },
                { id: 'marketplace', label: t.nav.marketplace },
                { id: 'student-research', label: t.nav.studentResearch },
                { id: 'calculators', label: t.explore.calculatorBanner.title },
                { id: 'ai-assistant', label: t.agrovyaAi.assistantCard.title },
                { id: 'crop-intelligence', label: t.nav.cropIntelligence }
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  currentSection === item.id
                    ? 'bg-[#D9A441] text-[#174D35] font-bold'
                    : 'text-[#F5F3E8] hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNavClick('about')}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                currentSection === 'about'
                  ? 'bg-[#D9A441] text-[#174D35] font-bold'
                  : 'text-[#F5F3E8] hover:bg-white/10'
              }`}
            >
              {t.nav.about}
            </button>
          </nav>

          {/* Language Switcher for Mobile */}
          <div className="pt-2 border-t border-white/15">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#F5F3E8]/70 mb-2 px-1">
              Language / भाषा
            </p>
            <div className="grid grid-cols-3 gap-2">
              {SUPPORTED_LANGUAGES.map(opt => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => {
                    onChangeLanguage(opt.code);
                    setMobileMenuOpen(false);
                  }}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    language === opt.code
                      ? 'bg-[#D9A441] text-[#174D35] border-[#D9A441]'
                      : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                  }`}
                >
                  {opt.nativeLabel}
                </button>
              ))}
            </div>
          </div>

          {user && isOwner && (
            <div className="pt-2 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenFirestoreModal();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/15 text-[#F5F3E8] text-xs font-bold rounded-xl border border-white/15 cursor-pointer"
              >
                <Database className="w-4 h-4 text-[#D9A441]" />
                <span>Firestore Database Admin</span>
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
