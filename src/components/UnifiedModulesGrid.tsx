import React from 'react';
import {
  ArrowRight,
  BookOpenText,
  Bot,
  Calculator,
  Compass,
  FlaskConical,
  GraduationCap,
  Home,
  LayoutDashboard,
  Microscope,
  NotebookPen,
  Store,
  Tractor,
  Wheat
} from 'lucide-react';
import type { SectionType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import { useAuthAccess } from '../context/AuthAccessContext';
import {
  ActiveRoleScope,
  getDefaultDashboardForScope,
  isSectionAllowedForScope
} from '../utils/roleAccess';

export interface AgrovyaModuleItem {
  id: string;
  section: SectionType;
  label: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  matchSections?: SectionType[];
}

export function getCanonicalModules(language: AppLanguage): AgrovyaModuleItem[] {
  const t = getTranslations(language);
  const useLocalized = language !== 'en';

  return [
    {
      id: 'home',
      section: 'home',
      label: useLocalized ? t.nav.home : 'Home',
      subtitle:
        language === 'hi'
          ? 'मुख्य कृषि अवलोकन और त्वरित खोज'
          : language === 'mr'
            ? 'मुख्य कृषी आढावा आणि जलद शोध'
            : 'Platform overview, search & daily field spotlights',
      icon: Home
    },
    {
      id: 'dashboard',
      section: 'dashboard',
      label: useLocalized ? t.nav.dashboard : 'Dashboard',
      subtitle:
        language === 'hi'
          ? 'किसान, छात्र व शोधकर्ता कार्यक्षेत्र'
          : language === 'mr'
            ? 'शेतकरी, विद्यार्थी व संशोधक कार्यक्षेत्र'
            : 'Personalized Farmer, Student & Researcher workspace',
      icon: LayoutDashboard,
      matchSections: ['dashboard', 'farmer-dashboard', 'student-dashboard', 'researcher-dashboard']
    },
    {
      id: 'crops',
      section: 'crops',
      label: useLocalized ? t.nav.cropLibrary : 'Crop Library',
      subtitle:
        language === 'hi'
          ? '🍎 फल, 🥦 सब्ज़ियाँ व 12 कृषि श्रेणियाँ'
          : language === 'mr'
            ? '🍎 फळे, 🥦 भाज्या व १२ कृषी प्रवर्ग'
            : '12 categories incl. 🍎 Fruits & 🥦 Vegetables',
      icon: Wheat
    },
    {
      id: 'knowledge',
      section: 'knowledge',
      label: useLocalized ? t.nav.knowledge : 'Knowledge',
      subtitle:
        language === 'hi'
          ? 'कीट, रोग, शब्दावली, मौसम व खेती गाइड'
          : language === 'mr'
            ? 'कीड, रोग, शब्दसंग्रह, हवामान व शेती मार्गदर्शक'
            : 'Pests, diseases, farming tips, weather & articles',
      icon: BookOpenText,
      matchSections: ['knowledge', 'pests', 'diseases', 'tips', 'glossary', 'articles', 'weather']
    },
    {
      id: 'farmer',
      section: 'farmer',
      label: useLocalized ? t.nav.farmerCorner : 'Farmer Corner',
      subtitle:
        language === 'hi'
          ? 'खरीफ, रबी व जायद मौसम फसल कैलेंडर'
          : language === 'mr'
            ? 'खरीप, रब्बी व उन्हाळी हंगाम पीक वेळापत्रक'
            : 'Kharif, Rabi & Zaid sowing calendars and guides',
      icon: Tractor
    },
    {
      id: 'student',
      section: 'student',
      label: useLocalized ? t.nav.studentCorner : 'Student Corner',
      subtitle:
        language === 'hi'
          ? '13-कॉलम वनस्पति विज्ञान व सस्य सारणी'
          : language === 'mr'
            ? '13-स्तंभी वनस्पतीशास्त्र व कृषी संदर्भ सारणी'
            : '13-column botanical taxonomy & agronomy reference',
      icon: GraduationCap
    },
    {
      id: 'smart-farming',
      section: 'smart-farming',
      label: useLocalized ? t.nav.smartFarming : 'Smart Farming',
      subtitle:
        language === 'hi'
          ? 'फार्म डायरी, खर्च, लाभ और फसल चक्र'
          : language === 'mr'
            ? 'शेत डायरी, खर्च, नफा व पीक फेरपालट नियोजन'
            : 'Farm diary, expenses, profit math & crop rotation',
      icon: NotebookPen
    },
    {
      id: 'soil-health',
      section: 'soil-health',
      label: useLocalized ? t.nav.soilHealth : 'Soil Health',
      subtitle:
        language === 'hi'
          ? 'pH, EC, NPK जांच व मृदा स्वास्थ्य कार्ड'
          : language === 'mr'
            ? 'pH, EC, NPK अहवाल व मृदा आरोग्य पत्रिका'
            : 'Plot soil reports, pH/EC/NPK analysis & SHC guide',
      icon: FlaskConical
    },
    {
      id: 'marketplace',
      section: 'marketplace',
      label: useLocalized ? t.nav.marketplace : 'Marketplace',
      subtitle:
        language === 'hi'
          ? 'सरकारी योजनाएँ, MSP और मंडी भाव लॉग'
          : language === 'mr'
            ? 'सरकारी योजना, हमीभाव (MSP) आणि बाजारभाव नोंद'
            : 'Verified Govt schemes, CACP MSP & mandi comparison',
      icon: Store
    },
    {
      id: 'student-research',
      section: 'student-research',
      label: useLocalized ? t.nav.studentResearch : 'Research Hub',
      subtitle:
        language === 'hi'
          ? 'ICAR नोट्स, प्रैक्टिकल, क्विज़ व शोध पत्र'
          : language === 'mr'
            ? 'ICAR नोट्स, प्रात्यक्षिके, प्रश्नमंजुषा व संशोधन'
            : 'ICAR notes, lab logs, quiz zone, papers & RAWE',
      icon: Microscope
    },
    {
      id: 'calculators',
      section: 'calculators',
      label: useLocalized ? t.explore.calculatorBanner.title : 'Farmer Calculator Hub',
      subtitle:
        language === 'hi'
          ? 'बीज दर, NPK खाद, स्प्रे व सिंचाई गणना'
          : language === 'mr'
            ? 'बियाणे प्रमाण, NPK खत, फवारणी व सिंचन गणित'
            : '19 field calculators for seeds, NPK, spray & water',
      icon: Calculator
    },
    {
      id: 'ai-assistant',
      section: 'ai-assistant',
      label: useLocalized ? t.agrovyaAi.assistantCard.title : 'Agrovya AI Assistant',
      subtitle:
        language === 'hi'
          ? 'हिंदी, मराठी व अंग्रेजी में कृषि व गणना सहायक'
          : language === 'mr'
            ? 'मराठी, हिंदी व इंग्रजीत कृषी व गणित सहाय्यक'
            : 'Multilingual agronomy, math & pest Q&A assistant',
      icon: Bot
    },
    {
      id: 'crop-intelligence',
      section: 'crop-intelligence',
      label: useLocalized ? t.nav.cropIntelligence : 'Crop Intelligence',
      subtitle:
        language === 'hi'
          ? '6-मोड AI रोग, कीट, खरपतवार व वृद्धि जांच'
          : language === 'mr'
            ? '६-मोड AI रोग, कीड, तण व वाढ तपासणी'
            : '6-mode AI disease, pest, weed & growth screening',
      icon: Compass,
      matchSections: ['crop-intelligence', 'crop-doctor']
    }
  ];
}

export function getVisibleModulesForRole(
  language: AppLanguage,
  scope: ActiveRoleScope
): AgrovyaModuleItem[] {
  const base = getCanonicalModules(language);
  if (scope === 'guest' || scope === 'owner') {
    return base;
  }

  return base
    .filter((mod) => mod.section === 'dashboard' || isSectionAllowedForScope(mod.section, scope))
    .map((mod) => {
      if (mod.section === 'dashboard') {
        const dashSection = getDefaultDashboardForScope(scope);
        return {
          ...mod,
          section: dashSection,
          label:
            scope === 'farmer'
              ? 'Farmer Dashboard'
              : scope === 'student'
                ? 'Student Dashboard'
                : 'Researcher Dashboard',
          subtitle:
            scope === 'farmer'
              ? 'AI Crop Doctor, Kharif/Rabi/Zaid, calculators & modern practices'
              : scope === 'student'
                ? 'Study materials, notes, MCQs, practicals & saved resources'
                : 'Research papers, field trials, datasets & documentation'
        };
      }
      if (scope === 'researcher' && mod.section === 'student') {
        return {
          ...mod,
          label: 'Crop Research Matrix',
          subtitle: '13-column botanical taxonomy & agronomy dataset'
        };
      }
      if (scope === 'researcher' && mod.section === 'marketplace') {
        return {
          ...mod,
          label: 'Agri Data & MSP Stats',
          subtitle: 'Official CACP MSP benchmarks & APMC market data'
        };
      }
      if (scope === 'researcher' && mod.section === 'student-research') {
        return {
          ...mod,
          label: 'Research Papers & Logs',
          subtitle: 'Institutional ICAR papers, field trials & research notes'
        };
      }
      if (scope === 'student' && mod.section === 'student-research') {
        return {
          ...mod,
          label: 'Study & Research Hub',
          subtitle: 'ICAR notes, MCQs, lab practicals & student research'
        };
      }
      return mod;
    });
}

export function isModuleSelected(mod: AgrovyaModuleItem, currentSection: SectionType): boolean {
  if (mod.section === currentSection) return true;
  return Boolean(mod.matchSections?.includes(currentSection));
}

interface UnifiedModulesGridProps {
  currentSection: SectionType;
  language: AppLanguage;
  onNavigate: (section: SectionType) => void;
  variant?: 'dashboard' | 'drawer' | 'compact';
  testIdPrefix?: string;
  activeRoleScope?: ActiveRoleScope;
}

export const UnifiedModulesGrid: React.FC<UnifiedModulesGridProps> = ({
  currentSection,
  language,
  onNavigate,
  variant = 'dashboard',
  testIdPrefix = 'explore-card',
  activeRoleScope
}) => {
  const authCtx = useAuthAccess();
  const effectiveScope = activeRoleScope ?? authCtx.activeRoleScope;
  const modules = getVisibleModulesForRole(language, effectiveScope);

  if (variant === 'compact') {
    return (
      <nav aria-label="Footer Agrovya Modules" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
        {modules.map((mod) => {
          const Icon = mod.icon;
          const active = isModuleSelected(mod, currentSection);
          const isCropLibrary = mod.section === 'crops';

          return (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigate(mod.section)}
              data-testid={`${testIdPrefix}-${mod.section}`}
              aria-current={active ? 'page' : undefined}
              className={`group flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-left transition-all duration-150 cursor-pointer border ${
                active
                  ? isCropLibrary
                    ? 'bg-agro-hover border-agro-gold text-agro-text shadow-md ring-2 ring-agro-gold/45'
                    : 'bg-agro-hover border-agro-gold text-agro-text shadow-md ring-1 ring-agro-gold/45'
                  : 'bg-agro-card hover:bg-agro-hover border-agro-border hover:border-agro-gold/60 text-agro-text/90 hover:text-agro-text'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                  active
                    ? 'bg-agro-gold text-agro-bg'
                    : 'bg-agro-surface text-agro-gold border border-agro-border group-hover:border-agro-gold/50'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs font-semibold leading-tight flex-1">{mod.label}</span>
            </button>
          );
        })}
      </nav>
    );
  }

  const gridColsClass =
    variant === 'drawer'
      ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'
      : 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4';

  return (
    <div className={`grid ${gridColsClass}`}>
      {modules.map((mod) => {
        const Icon = mod.icon;
        const active = isModuleSelected(mod, currentSection);
        const isCropLibrary = mod.section === 'crops';

        return (
          <button
            key={mod.id}
            type="button"
            onClick={() => onNavigate(mod.section)}
            data-testid={`${testIdPrefix}-${mod.section}`}
            data-selected={active ? 'true' : 'false'}
            aria-current={active ? 'page' : undefined}
            className={`group h-full text-left rounded-2xl transition-all duration-200 flex flex-col justify-between cursor-pointer ${
              variant === 'drawer' ? 'p-4' : 'p-5'
            } ${
              active
                ? isCropLibrary
                  ? 'bg-agro-hover border border-agro-gold ring-2 ring-agro-gold/45 shadow-lg shadow-black/30'
                  : 'bg-agro-hover border border-agro-gold ring-1 ring-agro-gold/35 shadow-lg shadow-black/25'
                : 'bg-agro-card hover:bg-agro-hover border border-agro-border hover:border-agro-gold/70 shadow-md shadow-black/15 hover:shadow-lg'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3 mb-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${
                    active
                      ? 'bg-agro-gold text-agro-bg shadow-xs'
                      : 'bg-agro-surface text-agro-gold border border-agro-border group-hover:border-agro-gold/60'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {active && (
                    <span className="text-[11px] font-bold uppercase tracking-wider text-agro-gold">
                      Selected
                    </span>
                  )}
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 ${
                      active ? 'text-agro-gold' : 'text-agro-muted group-hover:text-agro-gold'
                    }`}
                  />
                </div>
              </div>

              <h3 className="text-base font-bold tracking-tight text-agro-text transition-colors">
                {mod.label}
              </h3>

              <p className="mt-1.5 text-xs text-agro-muted leading-relaxed line-clamp-2">
                {mod.subtitle}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
};
