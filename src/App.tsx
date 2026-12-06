import React, { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import {
  Sprout,
  Wheat,
  Bug,
  ShieldAlert,
  Lightbulb,
  Plus,
  Sparkles,
  Layers,
  ArrowRight,
  Filter,
  CheckCircle2,
  Database,
  AlertCircle,
  X,
  ShieldCheck,
  Search,
  Tag,
  Mail,
  Bookmark
} from 'lucide-react';

import { Crop, CropPhoto, Pest, Disease, FarmingTip, SectionType, CropCategory, UserProfile, UserRole, FarmRecord, SoilReport, StudentRecord, ResearchNote, HorticultureCropProfile, HorticultureVegetableSubgroup } from './types';
import {
  NavigationSnapshot,
  createNavigationSnapshot,
  buildNavigationUrl,
  parseNavigationFromLocation,
  areNavigationSnapshotsEqual,
  getBackButtonLabel,
  isNavigationSnapshot
} from './utils/navigationHistory';
import {
  buildUserProfilePayload,
  isCropBookmarked,
  toggleCropBookmark
} from './utils/userProfile';
import {
  PUBLIC_CROP_PREVIEWS,
  PUBLIC_PEST_PREVIEWS,
  PUBLIC_DISEASE_PREVIEWS,
  PUBLIC_TIP_PREVIEWS,
  PUBLIC_HORTICULTURE_PREVIEWS,
  PUBLIC_ARTICLE_PREVIEWS
} from './data/publicPreviews';
import type { AgroArticle } from './data/agroMeta';
import {
  CatalogAccessTier,
  PendingUnlockTarget,
  toPublicCropPreview
} from './utils/accessControl';
import {
  CROP_CATEGORIES,
  filterCropsByCategory,
  mergeAndNormalizeCrops,
  normalizeCropRecord,
  resolveCropCategory
} from './utils/cropCategories';
import {
  HORTICULTURE_TO_LIBRARY_CATEGORY,
  filterUnlinkedHorticultureProfilesForAllSearch,
  findHorticultureCropById,
  getCropCategoryDisplayLabel,
  getDeduplicatedLibraryCategoryCount,
  getMergedHorticultureView,
  resolveHorticultureLinkedCrop
} from './utils/horticultureCatalogCore';
import {
  getCropGallery,
  addPhotosToCropGallery,
  updateCropGalleryPhoto,
  deleteCropGalleryPhoto,
  filterPhotosByCropId,
  mergeCropPhotosMaps
} from './utils/cropGallery';
import {
  loadPersistentSnapshot,
  savePersistedKey,
  saveCropsToPersistentDb,
  saveCropPhotosMapToPersistentDb,
  saveDeletedIdsToPersistentDb
} from './services/persistentMediaDb';
import {
  persistCropImages,
  persistUploadedImageUrl
} from './services/mediaStorage';
import {
  auth,
  initAuth,
  googleSignIn,
  emailSignIn,
  emailSignUp,
  resetUserPassword,
  logoutUser,
  checkIsOwner,
  PRIMARY_OWNER_EMAIL,
  BUSINESS_CONTACT_EMAIL
} from './services/auth';
import {
  validateFirestoreConnection,
  seedFirestoreIfEmpty,
  subscribeToCrops,
  subscribeToCropPhotos,
  subscribeToPests,
  subscribeToDiseases,
  subscribeToTips,
  subscribeToUserProfile,
  ensureUserProfileInFirestore,
  saveUserBookmarksToFirestore,
  saveUserStudyRoleToFirestore,
  saveCropToFirestore,
  deleteCropFromFirestore,
  saveCropPhotoToFirestore,
  saveCropPhotosBatchToFirestore,
  deleteCropPhotoFromFirestore,
  savePestToFirestore,
  deletePestFromFirestore,
  saveDiseaseToFirestore,
  deleteDiseaseFromFirestore,
  saveTipToFirestore,
  deleteTipFromFirestore,
  isFirestoreQuotaError,
  getCachedUserProfile,
  resetProfileSyncCache
} from './services/firestore';
import {
  fetchServerCatalog,
  fetchHorticultureCatalog,
  fetchAgroArticles,
  fetchServerSession,
  saveCropToApi,
  deleteCropFromApi,
  saveCropPhotoToApi,
  deleteCropPhotoFromApi,
  savePestToApi,
  deletePestFromApi,
  saveDiseaseToApi,
  deleteDiseaseFromApi,
  saveTipToApi,
  deleteTipFromApi,
  updateServerStudyRole
} from './services/catalogApi';

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeatureSections } from './components/FeatureSections';
import type { CalculatorCategoryId } from './utils/farmerCalculatorI18n';
import { CropCard } from './components/CropCard';
import { CropDetailModal } from './components/CropDetailModal';
import { HorticultureCatalogView } from './components/HorticultureCatalogView';
import { HorticultureCropDetailView } from './components/HorticultureCropDetailView';
import { PestDiseaseSection } from './components/PestDiseaseSection';
import { FarmingTipsSection } from './components/FarmingTipsSection';
import { AboutSection } from './components/AboutSection';
import {
  WeatherAdvisorySection,
  GlossarySection,
  ArticlesSection,
  FarmerCornerSection,
  StudentCornerSection,
  KnowledgeHubSection
} from './components/AgroPortalSections';
import { SearchModal } from './components/SearchModal';
import { FirestoreSyncModal } from './components/FirestoreSyncModal';
import { EditModal, EditEntity } from './components/EditModal';
import { ConfirmModal } from './components/ConfirmModal';
import { ImageZoomModal } from './components/ImageZoomModal';
import { AgrovyaAiAssistantSection } from './components/AgrovyaAiAssistantSection';
import { AiCropDoctorSection } from './components/AiCropDoctorSection';
import { FarmerCalculatorHub } from './components/FarmerCalculatorHub';
import { RoleDashboardSection } from './components/RoleDashboardSection';
import { RoleWorkspacePage } from './components/RoleWorkspacePage';
import {
  DashboardFeatureTarget,
  DashboardSectionId,
  getDashboardDefinition,
  isDashboardSection
} from './utils/dashboardConfig';
import {
  ActiveRoleScope,
  OwnerWorkspacePreference,
  getAuthorizedBackDashboard,
  getDefaultDashboardForScope,
  getRoleDisplayLabel,
  isSectionAllowedForScope,
  isSelectableUserRole,
  resolveAuthorizedSection,
  resolveEffectiveRoleScope
} from './utils/roleAccess';
import { SmartFarmingHub } from './components/SmartFarmingHub';
import { SoilHealthHub } from './components/SoilHealthHub';
import { MarketplaceSection } from './components/MarketplaceSection';
import { StudentResearchHub } from './components/StudentResearchHub';
import { LegalModal, LegalDocTab } from './components/LegalModal';
import { BrandLogo } from './components/BrandLogo';
import { AuthModal, AuthModalMode } from './components/AuthModal';
import { AuthAccessProvider } from './context/AuthAccessContext';
import {
  subscribeToFarmRecords,
  saveFarmRecord,
  deleteFarmRecord,
  subscribeToSoilReports,
  saveSoilReport,
  deleteSoilReport,
  subscribeToStudentRecords,
  saveStudentRecord,
  deleteStudentRecord,
  subscribeToResearchNotes,
  saveResearchNote,
  deleteResearchNote
} from './services/ecosystemPersistence';
import {
  AppLanguage,
  loadSavedLanguage,
  saveLanguagePreference,
  getTranslations
} from './utils/i18n';

const DELETED_CROPS_KEY = 'agri_deleted_crop_ids_v1';
const DELETED_PESTS_KEY = 'agri_deleted_pest_ids_v1';
const DELETED_DISEASES_KEY = 'agri_deleted_disease_ids_v1';
const DELETED_TIPS_KEY = 'agri_deleted_tip_ids_v1';
const DEFAULT_CROP_IMAGE =
  'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80';

function loadDeletedIdSet(key: string): Set<string> {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed.filter(id => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

function saveDeletedIdSet(key: string, ids: Set<string>): void {
  try {
    localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  } catch {
    // ignore
  }
}

function mergeEntitiesByTimestamp<T extends { id: string; updatedAt?: string }>(
  incoming: T[],
  local: T[],
  deletedIds: Set<string>
): T[] {
  const byId = new Map<string, T>();
  const parseTs = (iso?: string) => {
    if (!iso) return 0;
    const t = Date.parse(iso);
    return Number.isFinite(t) ? t : 0;
  };

  for (const item of incoming) {
    if (item?.id && !deletedIds.has(item.id)) {
      byId.set(item.id, item);
    }
  }
  for (const item of local) {
    if (!item?.id || deletedIds.has(item.id)) continue;
    const current = byId.get(item.id);
    if (!current || parseTs(item.updatedAt) > parseTs(current.updatedAt)) {
      byId.set(item.id, item);
    }
  }
  return Array.from(byId.values());
}

export default function App() {
  const initialNavRef = React.useRef<NavigationSnapshot | null>(null);
  if (!initialNavRef.current) {
    initialNavRef.current = parseNavigationFromLocation(
      typeof window !== 'undefined' ? window.location.search : '',
      typeof window !== 'undefined' ? window.history.state : undefined
    );
  }
  const initialNav = initialNavRef.current;

  // Navigation State (Hydrated from History / URL)
  const [currentSection, setCurrentSection] = useState<SectionType>(initialNav.section);
  const [activeSubTab, setActiveSubTab] = useState<string | null>(initialNav.tab);
  const [lastDashboardSection, setLastDashboardSection] = useState<SectionType>(
    initialNav.section === 'dashboard' || isDashboardSection(initialNav.section)
      ? initialNav.section
      : 'dashboard'
  );

  const deletedCropIdsRef = React.useRef<Set<string>>(loadDeletedIdSet(DELETED_CROPS_KEY));
  const deletedPestIdsRef = React.useRef<Set<string>>(loadDeletedIdSet(DELETED_PESTS_KEY));
  const deletedDiseaseIdsRef = React.useRef<Set<string>>(loadDeletedIdSet(DELETED_DISEASES_KEY));
  const deletedTipIdsRef = React.useRef<Set<string>>(loadDeletedIdSet(DELETED_TIPS_KEY));

  // Core Data State (Visitors always start strictly with sanitized public previews; full knowledge unlocks only after Firebase authentication)
  const [crops, setCrops] = useState<Crop[]>(() => {
    const deleted = deletedCropIdsRef.current;
    return mergeAndNormalizeCrops([], PUBLIC_CROP_PREVIEWS).filter(c => !deleted.has(c.id));
  });

  const [pests, setPests] = useState<Pest[]>(() => {
    const deleted = deletedPestIdsRef.current;
    return PUBLIC_PEST_PREVIEWS.filter(p => !deleted.has(p.id));
  });

  const [diseases, setDiseases] = useState<Disease[]>(() => {
    const deleted = deletedDiseaseIdsRef.current;
    return PUBLIC_DISEASE_PREVIEWS.filter(d => !deleted.has(d.id));
  });

  const [tips, setTips] = useState<FarmingTip[]>(() => {
    const deleted = deletedTipIdsRef.current;
    return PUBLIC_TIP_PREVIEWS.filter(t => !deleted.has(t.id));
  });

  const [horticultureCrops, setHorticultureCrops] = useState<readonly HorticultureCropProfile[]>(
    PUBLIC_HORTICULTURE_PREVIEWS
  );
  const [agroArticles, setAgroArticles] = useState<readonly AgroArticle[]>(PUBLIC_ARTICLE_PREVIEWS);
  const [catalogAccessTier, setCatalogAccessTier] = useState<CatalogAccessTier>('public');
  const [isCatalogHydrating, setIsCatalogHydrating] = useState<boolean>(false);

  // Auth & Permissions State (Strictly verified via Firebase Auth)
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isOwner, setIsOwner] = useState<boolean>(false);
  const [ownerWorkspacePref, setOwnerWorkspacePref] = useState<OwnerWorkspacePreference>('owner');
  const [isAuthLoading, setIsAuthLoading] = useState<boolean>(true);
  const [isSigningIn, setIsSigningIn] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalMode, setAuthModalMode] = useState<AuthModalMode>('signin');
  const [authModalError, setAuthModalError] = useState<string | null>(null);
  const [unlockModalTitle, setUnlockModalTitle] = useState<string | null>(null);
  const pendingBookmarkCropRef = React.useRef<Crop | null>(null);
  const pendingUnlockTargetRef = React.useRef<PendingUnlockTarget | null>(null);
  const pendingRegistrationRoleRef = React.useRef<UserRole | null>(null);
  const authEpochRef = React.useRef<number>(0);
  const activeAuthUidRef = React.useRef<string | null>(null);
  const catalogAccessTierRef = React.useRef<CatalogAccessTier>('public');
  const fullSeedCropsRef = React.useRef<Crop[] | null>(null);
  const hydrationInFlightRef = React.useRef<{ uid: string; epoch: number; promise: Promise<void> } | null>(null);

  const activeRoleScope = React.useMemo<ActiveRoleScope>(
    () =>
      resolveEffectiveRoleScope({
        isAuthenticated: Boolean(user),
        isOwner,
        profileRole: userProfile?.role,
        ownerWorkspacePreference: ownerWorkspacePref
      }),
    [user, isOwner, userProfile?.role, ownerWorkspacePref]
  );
  const activeRoleScopeRef = React.useRef<ActiveRoleScope>(activeRoleScope);
  activeRoleScopeRef.current = activeRoleScope;

  // User-Scoped Ecosystem Records (Firestore when signed in, empty [] when guest)
  const [farmRecords, setFarmRecords] = useState<FarmRecord[]>([]);
  const [soilReports, setSoilReports] = useState<SoilReport[]>([]);
  const [studentRecords, setStudentRecords] = useState<StudentRecord[]>([]);
  const [researchNotes, setResearchNotes] = useState<ResearchNote[]>([]);

  // Toast Feedback State
  const [toast, setToast] = useState<{
    id: number;
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const showToast = (type: 'success' | 'error' | 'info', message: string) => {
    setToast({ id: Date.now(), type, message });
    setTimeout(() => {
      setToast(prev => (prev?.message === message ? null : prev));
    }, 4500);
  };

  // Owner-only Firebase Firestore administration modal
  const [isFirestoreModalOpen, setIsFirestoreModalOpen] = useState(false);

  // Language Preference (English / हिंदी / मराठी)
  const [language, setLanguage] = useState<AppLanguage>(() => loadSavedLanguage());
  const handleChangeLanguage = (nextLang: AppLanguage) => {
    setLanguage(nextLang);
    saveLanguagePreference(nextLang);
  };

  // Modals & Selections
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [selectedCrop, setSelectedCrop] = useState<Crop | null>(() =>
    initialNav.cropId ? crops.find(c => c.id === initialNav.cropId) || null : null
  );
  const [selectedHorticultureCropId, setSelectedHorticultureCropId] = useState<string | null>(
    initialNav.horticultureCropId
  );
  const [zoomState, setZoomState] = useState<{ crop: Crop; initialIndex: number } | null>(() => {
    if (!initialNav.zoomCropId) return null;
    const found = crops.find(c => c.id === initialNav.zoomCropId);
    return found ? { crop: found, initialIndex: initialNav.zoomIndex } : null;
  });
  const [editEntity, setEditEntity] = useState<EditEntity | null>(null);

  // Per-Crop Photo Gallery State (Hydrated strictly for authenticated sessions; public visitors receive {})
  const [cropPhotosMap, setCropPhotosMap] = useState<Record<string, CropPhoto[]>>({});

  const [deletedCropPhotoIds, setDeletedCropPhotoIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem('agri_deleted_crop_photo_ids_v1');
      const parsed = saved ? JSON.parse(saved) : [];
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  });
  const deletedCropPhotoIdsRef = React.useRef<Set<string>>(deletedCropPhotoIds);
  deletedCropPhotoIdsRef.current = deletedCropPhotoIds;
  const [legalTab, setLegalTab] = useState<LegalDocTab | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    isDestructive?: boolean;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    message: '',
    onConfirm: () => {}
  });

  // Sync browser page title and SEO metadata across all sections and crop views
  useEffect(() => {
    const baseTitle = 'AgroVya – Smart Farming Starts Here!';
    const baseDescription =
      'AgroVya is a smart agriculture platform for farmers and agriculture students, offering crop information, farming guidance, calculators, and agricultural knowledge.';

    const activeHortiCrop =
      currentSection === 'crops'
        ? findHorticultureCropById(selectedHorticultureCropId, horticultureCrops)
        : null;

    const sectionTitles: Record<SectionType, string> = {
      home: baseTitle,
      dashboard: `Role Dashboard | ${baseTitle}`,
      'farmer-dashboard': `Farmer Dashboard | ${baseTitle}`,
      'student-dashboard': `Student Dashboard | ${baseTitle}`,
      'researcher-dashboard': `Researcher Dashboard | ${baseTitle}`,
      'smart-farming': `Smart Farming Hub | ${baseTitle}`,
      'soil-health': `Soil Health Hub | ${baseTitle}`,
      marketplace: `Agri Marketplace | ${baseTitle}`,
      'student-research': `Student & Research Hub | ${baseTitle}`,
      'crop-intelligence': `Crop Intelligence | ${baseTitle}`,
      crops: `Crop Library | ${baseTitle}`,
      knowledge: `Knowledge Hub | ${baseTitle}`,
      farmer: `Farmer Corner | ${baseTitle}`,
      student: `Student Corner | ${baseTitle}`,
      weather: `Weather Advisory | ${baseTitle}`,
      glossary: `Agricultural Glossary | ${baseTitle}`,
      articles: `Latest Articles | ${baseTitle}`,
      pests: `Pest Guide | ${baseTitle}`,
      diseases: `Disease Information | ${baseTitle}`,
      tips: `Farming Guide | ${baseTitle}`,
      about: `About Us | ${baseTitle}`,
      'ai-assistant': `AgroVya AI Assistant | ${baseTitle}`,
      'crop-doctor': `Crop Intelligence | ${baseTitle}`,
      calculators: `Farmer Calculator Hub | ${baseTitle}`
    };

    const sectionDescriptions: Record<SectionType, string> = {
      home: baseDescription,
      dashboard: 'Access personalized AgroVya tools, saved crops, and field intelligence.',
      'farmer-dashboard':
        'Dedicated Farmer Dashboard with AI Crop Doctor, seasonal Kharif/Rabi/Zaid crops, fertilizer and irrigation calculators, weather alerts, and modern practices.',
      'student-dashboard':
        'Dedicated Student Dashboard with Crop Library, agriculture study materials, subject-wise notes, MCQs, practicals, plant identification, terminology, and saved resources.',
      'researcher-dashboard':
        'Dedicated Researcher Dashboard with agricultural research library, institutional papers, field experiment records, crop and soil datasets, and documentation tools.',
      'smart-farming': 'Explore AgroVya smart farming techniques, precision agronomy, and seasonal advisory.',
      'soil-health': 'Analyze soil nutrients, organic matter, pH balance, and fertilizer recommendations on AgroVya.',
      marketplace: 'Discover agricultural inputs, seeds, and smart farming equipment insights on AgroVya.',
      'student-research': 'Explore AgroVya agricultural research notes, taxonomy guides, and study references.',
      'crop-intelligence': 'Diagnose crop stress, nutrient deficiencies, and field health insights with AgroVya Crop Intelligence.',
      crops: 'Browse AgroVya Crop Library for botanical profiles, crop production practices, varieties, and field cultivation guides.',
      knowledge: 'Explore AgroVya Knowledge Hub covering crop production technology, soil health, pests, diseases, and agronomy.',
      farmer: 'AgroVya Farmer Corner provides practical sowing schedules, irrigation tips, fertilizer planning, and crop calculators.',
      student: 'AgroVya Student Corner offers structured botany references, taxonomy, glossary terms, and agronomy study resources.',
      weather: 'Check agricultural weather guidance, seasonal rainfall patterns, and farm advisory on AgroVya.',
      glossary: 'Search key agricultural, botanical, soil science, and crop protection terms in the AgroVya Glossary.',
      articles: 'Read agricultural insights, seasonal crop guides, and sustainable farming articles on AgroVya.',
      pests: 'Identify major crop pests, damage symptoms, and integrated pest management guides on AgroVya.',
      diseases: 'Review plant disease symptoms, causal organisms, prevention, and crop protection measures on AgroVya.',
      tips: 'Follow AgroVya farming best practices for land preparation, seed treatment, irrigation, and harvest planning.',
      about: 'Learn about AgroVya’s mission, verified agricultural editorial standards, and smart farming vision.',
      'ai-assistant': 'Get agricultural guidance and crop knowledge support with AgroVya.',
      'crop-doctor': 'Diagnose crop stress, nutrient deficiencies, and field health insights with AgroVya Crop Intelligence.',
      calculators: 'Calculate seed rate, fertilizer doses, spacing, and crop economics using AgroVya Farmer Calculators.'
    };

    const resolvedTitle = selectedCrop
      ? `${selectedCrop.commonName} | ${baseTitle}`
      : activeHortiCrop
        ? `${activeHortiCrop.commonName} | ${baseTitle}`
        : sectionTitles[currentSection] || baseTitle;

    const resolvedDescription = selectedCrop
      ? `AgroVya Crop Guide for ${selectedCrop.commonName} (${selectedCrop.scientificName}): crop production, soil & climate requirements, varieties, pest & disease management.`
      : activeHortiCrop
        ? `AgroVya Horticulture Guide for ${activeHortiCrop.commonName} (${activeHortiCrop.sections.botanicalName}): cultivation practices, climate, soil, and crop management.`
        : sectionDescriptions[currentSection] || baseDescription;

    document.title = resolvedTitle;

    const syncMeta = (selector: string, content: string) => {
      document.querySelector(selector)?.setAttribute('content', content);
    };
    syncMeta('meta[name="application-name"]', 'AgroVya');
    syncMeta('meta[name="robots"]', 'index, follow');
    syncMeta('meta[property="og:site_name"]', 'AgroVya');
    syncMeta('meta[property="og:title"]', resolvedTitle);
    syncMeta('meta[name="twitter:title"]', resolvedTitle);
    syncMeta('meta[name="description"]', resolvedDescription);
    syncMeta('meta[property="og:description"]', resolvedDescription);
    syncMeta('meta[name="twitter:description"]', resolvedDescription);
    syncMeta('meta[property="og:image:alt"]', resolvedTitle);

    const isHomeView = currentSection === 'home' && !selectedCrop && !activeHortiCrop;
    const resolvedCanonicalUrl = isHomeView
      ? 'https://agrovya.online/'
      : `https://agrovya.online/${window.location.search}`;
    syncMeta('meta[property="og:url"]', resolvedCanonicalUrl);
    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', resolvedCanonicalUrl);
  }, [currentSection, selectedCrop, selectedHorticultureCropId, horticultureCrops]);

  // Crop category, vegetable subcategory, saved filter, and Crop Library search filters
  const [selectedCropCategory, setSelectedCropCategory] = useState<string>(initialNav.category);
  const [selectedVegetableSubcategory, setSelectedVegetableSubcategory] = useState<string>(
    initialNav.vegetableSubcategory
  );
  const [cropSearchQuery, setCropSearchQuery] = useState<string>('');
  const [showSavedOnly, setShowSavedOnly] = useState<boolean>(initialNav.showSavedOnly);
  const [selectedCalculatorCategory, setSelectedCalculatorCategory] = useState<
    CalculatorCategoryId | 'all'
  >('all');

  // History API + Scroll Position Restoration Refs
  const currentNavRef = React.useRef<NavigationSnapshot>(initialNav);
  const pendingScrollRestoreRef = React.useRef<number | null>(
    initialNav.scrollY > 0 ? initialNav.scrollY : null
  );
  const cropsRef = React.useRef(crops);
  cropsRef.current = crops;
  const categoryTabsContainerRef = React.useRef<HTMLDivElement | null>(null);
  const activeCategoryTabRef = React.useRef<HTMLButtonElement | null>(null);

  const applyNavigationSnapshot = React.useCallback((snap: NavigationSnapshot) => {
    const authorizedSection = resolveAuthorizedSection(snap.section, activeRoleScopeRef.current);
    const normalizedSnap =
      authorizedSection === snap.section
        ? snap
        : createNavigationSnapshot({
            ...snap,
            section: authorizedSection,
            tab: null,
            cropId: null,
            horticultureCropId: null,
            zoomCropId: null,
            zoomIndex: 0
          });

    currentNavRef.current = normalizedSnap;
    setCurrentSection(normalizedSnap.section);
    setActiveSubTab(normalizedSnap.tab);
    if (normalizedSnap.section === 'dashboard' || isDashboardSection(normalizedSnap.section)) {
      setLastDashboardSection(normalizedSnap.section);
    }
    setSelectedCropCategory(normalizedSnap.category);
    setSelectedVegetableSubcategory(normalizedSnap.vegetableSubcategory);
    setShowSavedOnly(normalizedSnap.showSavedOnly);
    setSelectedHorticultureCropId(normalizedSnap.horticultureCropId);

    const currentCrops = cropsRef.current;
    if (normalizedSnap.cropId) {
      const found = currentCrops.find(c => c.id === normalizedSnap.cropId) || null;
      setSelectedCrop(found);
    } else {
      setSelectedCrop(null);
    }

    if (normalizedSnap.zoomCropId) {
      const foundZoom = currentCrops.find(c => c.id === normalizedSnap.zoomCropId) || null;
      setZoomState(foundZoom ? { crop: foundZoom, initialIndex: normalizedSnap.zoomIndex } : null);
    } else {
      setZoomState(null);
    }
  }, []);

  const commitNavigation = React.useCallback(
    (
      overrides: Partial<Omit<NavigationSnapshot, 'agrovyaNav' | 'agrovyaDepth'>>,
      options: {
        mode?: 'push' | 'replace';
        scrollBehavior?: 'top' | 'preserve' | 'none';
        resetCropSearch?: boolean;
      } = {}
    ) => {
      const mode = options.mode ?? 'push';
      const scrollBehavior = options.scrollBehavior ?? 'top';
      const currentScrollY = typeof window !== 'undefined' ? Math.round(window.scrollY) : 0;

      const prevSnap = createNavigationSnapshot({
        ...currentNavRef.current,
        scrollY: currentScrollY
      });

      const nextSnap = createNavigationSnapshot({
        ...prevSnap,
        ...overrides,
        agrovyaDepth: mode === 'push' ? prevSnap.agrovyaDepth + 1 : prevSnap.agrovyaDepth,
        scrollY: scrollBehavior === 'top' ? 0 : currentScrollY
      });

      if (options.resetCropSearch) {
        setCropSearchQuery('');
      }

      if (areNavigationSnapshotsEqual(prevSnap, nextSnap)) {
        if (scrollBehavior === 'top' && typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (mode === 'push' && typeof window !== 'undefined') {
        // Persist exact scroll position on outgoing history entry before pushing next view
        window.history.replaceState(prevSnap, '', buildNavigationUrl(prevSnap, window.location));
      }

      applyNavigationSnapshot(nextSnap);

      if (typeof window !== 'undefined') {
        const nextUrl = buildNavigationUrl(nextSnap, window.location);
        if (mode === 'push') {
          window.history.pushState(nextSnap, '', nextUrl);
        } else {
          window.history.replaceState(nextSnap, '', nextUrl);
        }
        if (scrollBehavior === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }
    },
    [applyNavigationSnapshot]
  );

  const navigateToSection = React.useCallback(
    (section: SectionType) => {
      const scope = activeRoleScopeRef.current;
      const authorizedSection = resolveAuthorizedSection(section, scope);
      if (section !== 'dashboard' && authorizedSection !== section) {
        const roleLabel = getRoleDisplayLabel(scope);
        showToast(
          'info',
          `${roleLabel} profiles only have access to ${roleLabel} tools. Redirected to ${roleLabel} Dashboard.`
        );
      }
      if (authorizedSection === 'calculators') {
        setSelectedCalculatorCategory('all');
      }
      commitNavigation(
        {
          section: authorizedSection,
          tab: null,
          cropId: null,
          horticultureCropId: null,
          zoomCropId: null,
          zoomIndex: 0,
          showSavedOnly: false
        },
        { mode: 'push', scrollBehavior: 'top' }
      );
    },
    [commitNavigation]
  );

  const openCalculatorCategory = React.useCallback(
    (category: CalculatorCategoryId) => {
      const scope = activeRoleScopeRef.current;
      const authorizedSection = resolveAuthorizedSection('calculators', scope);
      if (authorizedSection !== 'calculators') {
        navigateToSection(authorizedSection);
        return;
      }
      setSelectedCalculatorCategory(category);
      commitNavigation(
        {
          section: 'calculators',
          tab: null,
          cropId: null,
          horticultureCropId: null,
          zoomCropId: null,
          zoomIndex: 0,
          showSavedOnly: false
        },
        { mode: 'push', scrollBehavior: 'top' }
      );
    },
    [commitNavigation, navigateToSection]
  );

  const handleSubTabChange = React.useCallback(
    (tabId: string) => {
      commitNavigation(
        { tab: tabId },
        { mode: 'replace', scrollBehavior: 'none' }
      );
    },
    [commitNavigation]
  );

  const { backSection: dashboardBackSection, backLabel: dashboardBackLabel } =
    getAuthorizedBackDashboard(lastDashboardSection, activeRoleScope);

  const navigateToCropsFilter = React.useCallback(
    (filters: {
      category?: string;
      vegetableSubcategory?: string;
      showSavedOnly?: boolean;
      horticultureCropId?: string | null;
      resetCropSearch?: boolean;
      scrollBehavior?: 'top' | 'preserve' | 'none';
    }) => {
      commitNavigation(
        {
          section: 'crops',
          category: filters.category ?? currentNavRef.current.category,
          vegetableSubcategory: filters.vegetableSubcategory ?? 'All',
          showSavedOnly: filters.showSavedOnly ?? false,
          cropId: null,
          horticultureCropId: filters.horticultureCropId ?? null,
          zoomCropId: null,
          zoomIndex: 0
        },
        {
          mode: 'push',
          scrollBehavior: filters.scrollBehavior ?? 'none',
          resetCropSearch: filters.resetCropSearch
        }
      );
    },
    [commitNavigation]
  );

  const openHorticultureCrop = React.useCallback(
    (profile: HorticultureCropProfile, targetLibraryCategory?: 'Fruits' | 'Vegetables') => {
      const resolvedCat =
        targetLibraryCategory ?? HORTICULTURE_TO_LIBRARY_CATEGORY[profile.primaryCategory];
      commitNavigation(
        {
          section: 'crops',
          category: resolvedCat,
          horticultureCropId: profile.id,
          cropId: null,
          zoomCropId: null,
          zoomIndex: 0
        },
        { mode: 'push', scrollBehavior: 'top' }
      );
    },
    [commitNavigation]
  );

  const closeHorticultureCrop = React.useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      currentNavRef.current.agrovyaDepth > 0 &&
      currentNavRef.current.horticultureCropId !== null
    ) {
      window.history.back();
      return;
    }
    commitNavigation(
      { horticultureCropId: null },
      { mode: 'replace', scrollBehavior: 'top' }
    );
  }, [commitNavigation]);

  const openCropDetail = React.useCallback(
    (crop: Crop) => {
      commitNavigation(
        {
          cropId: crop.id,
          zoomCropId: null,
          zoomIndex: 0
        },
        { mode: 'push', scrollBehavior: 'preserve' }
      );
    },
    [commitNavigation]
  );

  const closeCropDetail = React.useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      currentNavRef.current.agrovyaDepth > 0 &&
      currentNavRef.current.cropId !== null
    ) {
      window.history.back();
      return;
    }
    // Cold-start / direct deep-link fallback: return cleanly to the current category page, never Home
    commitNavigation(
      { cropId: null, zoomCropId: null, zoomIndex: 0 },
      { mode: 'replace', scrollBehavior: 'preserve' }
    );
  }, [commitNavigation]);

  const openCropZoom = React.useCallback(
    (crop: Crop, initialIndex: number = 0) => {
      commitNavigation(
        {
          zoomCropId: crop.id,
          zoomIndex: initialIndex
        },
        { mode: 'push', scrollBehavior: 'preserve' }
      );
    },
    [commitNavigation]
  );

  const closeCropZoom = React.useCallback(() => {
    if (
      typeof window !== 'undefined' &&
      currentNavRef.current.agrovyaDepth > 0 &&
      currentNavRef.current.zoomCropId !== null
    ) {
      window.history.back();
      return;
    }
    commitNavigation(
      { zoomCropId: null, zoomIndex: 0 },
      { mode: 'replace', scrollBehavior: 'preserve' }
    );
  }, [commitNavigation]);

  // Synchronize Browser Back / Forward buttons (`popstate`) with SPA state & scroll restoration
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    const seedState = createNavigationSnapshot({
      ...currentNavRef.current,
      scrollY: Math.round(window.scrollY)
    });
    window.history.replaceState(seedState, '', buildNavigationUrl(seedState, window.location));

    const handlePopState = (event: PopStateEvent) => {
      const targetSnap = isNavigationSnapshot(event.state)
        ? createNavigationSnapshot(event.state)
        : parseNavigationFromLocation(window.location.search, event.state);
      pendingScrollRestoreRef.current = targetSnap.scrollY;
      applyNavigationSnapshot(targetSnap);
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [applyNavigationSnapshot]);

  // Restore exact scroll position after Back/Forward renders target view
  useEffect(() => {
    if (pendingScrollRestoreRef.current === null) return;
    const targetY = pendingScrollRestoreRef.current;
    pendingScrollRestoreRef.current = null;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      window.scrollTo({ top: targetY, behavior: 'auto' });
      raf2 = requestAnimationFrame(() => {
        window.scrollTo({ top: targetY, behavior: 'auto' });
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [currentSection, selectedCropCategory, selectedVegetableSubcategory, showSavedOnly, selectedCrop, zoomState]);

  // Center the active category button strictly horizontally inside its container without disturbing window.scrollY
  useEffect(() => {
    if (currentSection !== 'crops') return;
    const container = categoryTabsContainerRef.current;
    const activeBtn = activeCategoryTabRef.current;
    if (!container || !activeBtn) return;
    const targetLeft = activeBtn.offsetLeft - container.clientWidth / 2 + activeBtn.clientWidth / 2;
    if (typeof container.scrollTo === 'function') {
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [currentSection, selectedCropCategory]);

  // If a deep-linked crop or zoom crop hydrates later from IndexedDB / Firestore, resolve it cleanly
  useEffect(() => {
    const nav = currentNavRef.current;
    if (nav.cropId && (!selectedCrop || selectedCrop.id !== nav.cropId)) {
      const found = crops.find(c => c.id === nav.cropId);
      if (found) setSelectedCrop(found);
    }
    if (nav.zoomCropId && (!zoomState || zoomState.crop.id !== nav.zoomCropId)) {
      const foundZoom = crops.find(c => c.id === nav.zoomCropId);
      if (foundZoom) setZoomState({ crop: foundZoom, initialIndex: nav.zoomIndex });
    }
  }, [crops, selectedCrop, zoomState]);

  const hasHydratedIdbRef = React.useRef(false);

  // Hydrate full persistent snapshot from IndexedDB strictly for authenticated full-access sessions
  useEffect(() => {
    if (!user?.uid || catalogAccessTier !== 'full') return;
    let active = true;
    hasHydratedIdbRef.current = false;
    loadPersistentSnapshot()
      .then((snapshot) => {
        if (!active) return;

        if (snapshot.deletedCropIds?.length) {
          for (const id of snapshot.deletedCropIds) deletedCropIdsRef.current.add(id);
          saveDeletedIdSet(DELETED_CROPS_KEY, deletedCropIdsRef.current);
        }
        if (snapshot.deletedPestIds?.length) {
          for (const id of snapshot.deletedPestIds) deletedPestIdsRef.current.add(id);
          saveDeletedIdSet(DELETED_PESTS_KEY, deletedPestIdsRef.current);
        }
        if (snapshot.deletedDiseaseIds?.length) {
          for (const id of snapshot.deletedDiseaseIds) deletedDiseaseIdsRef.current.add(id);
          saveDeletedIdSet(DELETED_DISEASES_KEY, deletedDiseaseIdsRef.current);
        }
        if (snapshot.deletedTipIds?.length) {
          for (const id of snapshot.deletedTipIds) deletedTipIdsRef.current.add(id);
          saveDeletedIdSet(DELETED_TIPS_KEY, deletedTipIdsRef.current);
        }

        const mergedDeletedPhotoIds = new Set<string>(deletedCropPhotoIds);
        if (snapshot.deletedCropPhotoIds?.length) {
          for (const id of snapshot.deletedCropPhotoIds) mergedDeletedPhotoIds.add(id);
          setDeletedCropPhotoIds((prev) => {
            const next = new Set(prev);
            for (const id of snapshot.deletedCropPhotoIds!) next.add(id);
            return next;
          });
        }

        if (snapshot.crops && snapshot.crops.length > 0) {
          setCrops((prev) =>
            mergeAndNormalizeCrops(snapshot.crops!, prev).filter(
              (c) => !deletedCropIdsRef.current.has(c.id)
            )
          );
        }
        if (snapshot.cropPhotosMap && Object.keys(snapshot.cropPhotosMap).length > 0) {
          setCropPhotosMap((prev) =>
            mergeCropPhotosMaps(snapshot.cropPhotosMap!, prev, mergedDeletedPhotoIds)
          );
        }
        if (snapshot.pests && snapshot.pests.length > 0) {
          setPests((prev) =>
            mergeEntitiesByTimestamp(snapshot.pests!, prev, deletedPestIdsRef.current)
          );
        }
        if (snapshot.diseases && snapshot.diseases.length > 0) {
          setDiseases((prev) =>
            mergeEntitiesByTimestamp(snapshot.diseases!, prev, deletedDiseaseIdsRef.current)
          );
        }
        if (snapshot.tips && snapshot.tips.length > 0) {
          setTips((prev) =>
            mergeEntitiesByTimestamp(snapshot.tips!, prev, deletedTipIdsRef.current)
          );
        }
      })
      .finally(() => {
        if (active) {
          hasHydratedIdbRef.current = true;
        }
      });

    return () => {
      active = false;
    };
  }, [user?.uid, catalogAccessTier]);

  // Save to localStorage + IndexedDB strictly when signed in with full-access catalog hydrated
  useEffect(() => {
    if (!user?.uid || catalogAccessTier !== 'full') return;
    try {
      localStorage.setItem('agri_crops', JSON.stringify(crops));
      localStorage.setItem('agri_pests', JSON.stringify(pests));
      localStorage.setItem('agri_diseases', JSON.stringify(diseases));
      localStorage.setItem('agri_tips', JSON.stringify(tips));
    } catch {
      // localStorage 5MB cap fallback handled by IndexedDB below
    }
    if (!hasHydratedIdbRef.current) return;
    void saveCropsToPersistentDb(crops);
    void savePersistedKey('pests', pests);
    void savePersistedKey('diseases', diseases);
    void savePersistedKey('tips', tips);
  }, [user?.uid, catalogAccessTier, crops, pests, diseases, tips]);

  useEffect(() => {
    if (!user?.uid || catalogAccessTier !== 'full') return;
    try {
      localStorage.setItem('agri_crop_photos_v1', JSON.stringify(cropPhotosMap));
      localStorage.setItem('agri_deleted_crop_photo_ids_v1', JSON.stringify(Array.from(deletedCropPhotoIds)));
    } catch {
      // localStorage 5MB cap fallback handled by IndexedDB below
    }
    if (!hasHydratedIdbRef.current) return;
    void saveCropPhotosMapToPersistentDb(cropPhotosMap);
    void saveDeletedIdsToPersistentDb('deletedCropPhotoIds', deletedCropPhotoIds);
  }, [user?.uid, catalogAccessTier, cropPhotosMap, deletedCropPhotoIds]);

  // Realtime Firestore subscription for the active crop's isolated `/crops/{cropId}/photos` gallery (authenticated users only; public receives `/api/catalog`)
  const activeGalleryCropId = selectedCrop?.id || zoomState?.crop.id || null;
  useEffect(() => {
    if (!activeGalleryCropId || !user?.uid) return;
    const unsubPhotos = subscribeToCropPhotos(activeGalleryCropId, (firestorePhotos) => {
      if (firestorePhotos.length === 0) return;
      setCropPhotosMap(prev => {
        const localForCrop = filterPhotosByCropId(prev[activeGalleryCropId] || [], activeGalleryCropId);
        const mergedById = new Map<string, CropPhoto>();
        for (const p of localForCrop) mergedById.set(p.id, p);
        for (const p of firestorePhotos) {
          if (!deletedCropPhotoIds.has(p.id)) {
            mergedById.set(p.id, p);
          }
        }
        return {
          ...prev,
          [activeGalleryCropId]: Array.from(mergedById.values())
        };
      });
    });
    return () => unsubPhotos();
  }, [activeGalleryCropId, user?.uid, deletedCropPhotoIds]);

  // Keyboard shortcuts: '/' for search and 'Escape' for history-synced crop detail close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setIsSearchOpen(true);
      } else if (
        e.key === 'Escape' &&
        !isSearchOpen &&
        !editEntity &&
        !confirmDialog.isOpen &&
        !isFirestoreModalOpen &&
        !zoomState &&
        selectedCrop
      ) {
        e.preventDefault();
        closeCropDetail();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, editEntity, confirmDialog.isOpen, isFirestoreModalOpen, zoomState, selectedCrop, closeCropDetail]);

  const clearRestrictedLocalCaches = React.useCallback(() => {
    try {
      localStorage.removeItem('agri_crops');
      localStorage.removeItem('agri_pests');
      localStorage.removeItem('agri_diseases');
      localStorage.removeItem('agri_tips');
      localStorage.removeItem('agri_crop_photos_v1');
    } catch {
      // ignore storage issues
    }
  }, []);

  const resetCatalogToPublicPreviews = React.useCallback(() => {
    clearRestrictedLocalCaches();
    hasHydratedIdbRef.current = false;
    hydrationInFlightRef.current = null;
    catalogAccessTierRef.current = 'public';
    setCatalogAccessTier('public');
    setIsCatalogHydrating(false);
    setCrops(
      mergeAndNormalizeCrops([], PUBLIC_CROP_PREVIEWS).filter(
        (c) => !deletedCropIdsRef.current.has(c.id)
      )
    );
    setPests(PUBLIC_PEST_PREVIEWS.filter((p) => !deletedPestIdsRef.current.has(p.id)));
    setDiseases(PUBLIC_DISEASE_PREVIEWS.filter((d) => !deletedDiseaseIdsRef.current.has(d.id)));
    setTips(PUBLIC_TIP_PREVIEWS.filter((t) => !deletedTipIdsRef.current.has(t.id)));
    setHorticultureCrops(PUBLIC_HORTICULTURE_PREVIEWS);
    setAgroArticles(PUBLIC_ARTICLE_PREVIEWS);
    setCropPhotosMap({});
    setFarmRecords([]);
    setSoilReports([]);
    setStudentRecords([]);
    setResearchNotes([]);
    setSelectedCrop((prev) => (prev ? toPublicCropPreview(prev) : null));
    setZoomState((prev) =>
      prev ? { ...prev, crop: toPublicCropPreview(prev.crop) } : null
    );
  }, [clearRestrictedLocalCaches]);

  const hydrateFullCatalogForUser = React.useCallback(async (targetUser?: User | null) => {
    const activeUser = targetUser ?? auth.currentUser;
    if (!activeUser) return;

    const uid = activeUser.uid;
    const epoch = authEpochRef.current;

    if (
      hydrationInFlightRef.current &&
      hydrationInFlightRef.current.uid === uid &&
      hydrationInFlightRef.current.epoch === epoch
    ) {
      return hydrationInFlightRef.current.promise;
    }

    setIsCatalogHydrating(true);

    const runHydration = async () => {
      const [serverCatalog, hortiRes, articlesRes, seedMod] = await Promise.all([
        fetchServerCatalog(activeUser),
        fetchHorticultureCatalog(activeUser),
        fetchAgroArticles(activeUser),
        import('./data/seedData')
      ]);

      fullSeedCropsRef.current = seedMod.INITIAL_CROPS;

      let resolvedCrops: Crop[] = mergeAndNormalizeCrops([], seedMod.INITIAL_CROPS).filter(
        (c) => !deletedCropIdsRef.current.has(c.id)
      );
      let resolvedPests: Pest[] = seedMod.INITIAL_PESTS.filter(
        (p) => !deletedPestIdsRef.current.has(p.id)
      );
      let resolvedDiseases: Disease[] = seedMod.INITIAL_DISEASES.filter(
        (d) => !deletedDiseaseIdsRef.current.has(d.id)
      );
      let resolvedTips: FarmingTip[] = seedMod.INITIAL_TIPS.filter(
        (t) => !deletedTipIdsRef.current.has(t.id)
      );
      let resolvedPhotos: Record<string, CropPhoto[]> = {};
      let resolvedHorticulture: readonly HorticultureCropProfile[] = PUBLIC_HORTICULTURE_PREVIEWS;
      let resolvedArticles: readonly AgroArticle[] = PUBLIC_ARTICLE_PREVIEWS;

      const needsHortiFallback = !hortiRes || hortiRes.accessTier !== 'full' || hortiRes.profiles.length === 0;
      const needsArticlesFallback = !articlesRes || articlesRes.accessTier !== 'full' || articlesRes.articles.length === 0;

      if (needsHortiFallback || needsArticlesFallback) {
        const [hortiMod, agroMod] = await Promise.all([
          needsHortiFallback ? import('./data/horticulture') : Promise.resolve(null),
          needsArticlesFallback ? import('./data/agroContent') : Promise.resolve(null)
        ]);
        if (hortiMod) {
          resolvedHorticulture = hortiMod.HORTICULTURE_CROPS;
        }
        if (agroMod) {
          resolvedArticles = agroMod.LATEST_AGRO_ARTICLES;
        }
      }

      if (serverCatalog?.accessTier === 'full') {
        resolvedCrops = mergeAndNormalizeCrops(serverCatalog.crops, seedMod.INITIAL_CROPS).filter(
          (c) => !deletedCropIdsRef.current.has(c.id)
        );
        resolvedPests = mergeEntitiesByTimestamp(
          serverCatalog.pests,
          resolvedPests,
          deletedPestIdsRef.current
        );
        resolvedDiseases = mergeEntitiesByTimestamp(
          serverCatalog.diseases,
          resolvedDiseases,
          deletedDiseaseIdsRef.current
        );
        resolvedTips = mergeEntitiesByTimestamp(
          serverCatalog.tips,
          resolvedTips,
          deletedTipIdsRef.current
        );
        resolvedPhotos = serverCatalog.cropPhotos || {};
      }

      if (hortiRes?.accessTier === 'full' && hortiRes.profiles.length > 0) {
        resolvedHorticulture = hortiRes.profiles;
      }
      if (articlesRes?.accessTier === 'full' && articlesRes.articles.length > 0) {
        resolvedArticles = articlesRes.articles;
      }

      // Guard against stale async completion after logout or user switch
      const currentUid = auth.currentUser?.uid ?? activeAuthUidRef.current;
      if (!currentUid || currentUid !== uid || authEpochRef.current !== epoch) {
        return;
      }

      const nextCropsSnapshot = (prev: Crop[]) => {
        const merged =
          catalogAccessTierRef.current === 'full'
            ? mergeAndNormalizeCrops(resolvedCrops, prev)
            : resolvedCrops;
        return merged.filter((c) => !deletedCropIdsRef.current.has(c.id));
      };

      setCrops((prev) => nextCropsSnapshot(prev));
      setPests((prev) => mergeEntitiesByTimestamp(resolvedPests, prev, deletedPestIdsRef.current));
      setDiseases((prev) =>
        mergeEntitiesByTimestamp(resolvedDiseases, prev, deletedDiseaseIdsRef.current)
      );
      setTips((prev) => mergeEntitiesByTimestamp(resolvedTips, prev, deletedTipIdsRef.current));
      setHorticultureCrops(resolvedHorticulture);
      setAgroArticles(resolvedArticles);
      if (Object.keys(resolvedPhotos).length > 0) {
        setCropPhotosMap((prev) =>
          mergeCropPhotosMaps(prev, resolvedPhotos, deletedCropPhotoIdsRef.current)
        );
      }
      catalogAccessTierRef.current = 'full';
      setCatalogAccessTier('full');

      // Always upgrade any currently open crop modal or zoom view so login unlocks immediately
      setSelectedCrop((prev) =>
        prev ? resolvedCrops.find((c) => c.id === prev.id) || prev : null
      );
      setZoomState((prev) =>
        prev
          ? {
              ...prev,
              crop: resolvedCrops.find((c) => c.id === prev.crop.id) || prev.crop
            }
          : null
      );

      // Resolve any crop or module view that triggered sign-in (redirect back & unlock immediately)
      const pendingTarget = pendingUnlockTargetRef.current;
      pendingUnlockTargetRef.current = null;
      setUnlockModalTitle(null);

      if (pendingTarget) {
        if (pendingTarget.type === 'crop') {
          const unlockedCrop = resolvedCrops.find((c) => c.id === pendingTarget.cropId) || null;
          if (unlockedCrop) {
            if (currentNavRef.current.cropId === unlockedCrop.id) {
              setSelectedCrop(unlockedCrop);
            } else {
              openCropDetail(unlockedCrop);
            }
          }
        } else if (pendingTarget.type === 'horticulture') {
          const unlockedProfile = findHorticultureCropById(
            pendingTarget.profileId,
            resolvedHorticulture
          );
          if (unlockedProfile && currentNavRef.current.horticultureCropId !== unlockedProfile.id) {
            openHorticultureCrop(unlockedProfile, pendingTarget.libraryCategory);
          }
        } else if (pendingTarget.type === 'pest') {
          if (currentNavRef.current.section !== 'knowledge' && currentNavRef.current.section !== 'pests') {
            navigateToSection('pests');
          }
        } else if (pendingTarget.type === 'disease') {
          if (currentNavRef.current.section !== 'knowledge' && currentNavRef.current.section !== 'diseases') {
            navigateToSection('diseases');
          }
        } else if (pendingTarget.type === 'tip') {
          if (currentNavRef.current.section !== 'knowledge' && currentNavRef.current.section !== 'tips') {
            navigateToSection('tips');
          }
        } else if (pendingTarget.type === 'article') {
          if (currentNavRef.current.section !== 'knowledge' && currentNavRef.current.section !== 'articles') {
            navigateToSection('articles');
          }
        } else if (pendingTarget.type === 'section') {
          if (currentNavRef.current.section !== pendingTarget.section) {
            navigateToSection(pendingTarget.section);
          }
        }
      }
    };

    const promise = runHydration().finally(() => {
      if (hydrationInFlightRef.current?.promise === promise) {
        hydrationInFlightRef.current = null;
        setIsCatalogHydrating(false);
      }
    });
    hydrationInFlightRef.current = { uid, epoch, promise };
    return promise;
  }, [navigateToSection, openCropDetail, openHorticultureCrop]);

  const hydrateFullCatalogForUserRef = React.useRef(hydrateFullCatalogForUser);
  hydrateFullCatalogForUserRef.current = hydrateFullCatalogForUser;
  const resetCatalogToPublicPreviewsRef = React.useRef(resetCatalogToPublicPreviews);
  resetCatalogToPublicPreviewsRef.current = resetCatalogToPublicPreviews;

  // Initialize Firebase Auth once, confirm Server-Verified Role & Hydrate Full Knowledge for Signed-In Users
  useEffect(() => {
    let mounted = true;
    auth.authStateReady().finally(() => {
      if (mounted) {
        setIsAuthLoading(false);
      }
    });

    const unsubscribe = initAuth(
      async (authUser, _token, clientOwnerCheck) => {
        if (!mounted) return;
        const isNewUid = activeAuthUidRef.current !== authUser.uid;
        if (isNewUid) {
          authEpochRef.current += 1;
          activeAuthUidRef.current = authUser.uid;
        }
        const epoch = authEpochRef.current;
        setIsAuthLoading(false);
        setUser(authUser);
        setIsOwner(clientOwnerCheck);

        void hydrateFullCatalogForUserRef.current(authUser);

        const serverSession = await fetchServerSession(authUser);
        if (!mounted || authEpochRef.current !== epoch) return;
        const verifiedOwner = Boolean(
          clientOwnerCheck && (serverSession ? serverSession.isOwner : clientOwnerCheck)
        );
        setIsOwner(verifiedOwner);
        if (!verifiedOwner) {
          setIsFirestoreModalOpen(false);
          setOwnerWorkspacePref('owner');
        }
      },
      () => {
        if (!mounted) return;
        authEpochRef.current += 1;
        activeAuthUidRef.current = null;
        hydrationInFlightRef.current = null;
        pendingRegistrationRoleRef.current = null;
        resetProfileSyncCache();
        setIsAuthLoading(false);
        setUser(null);
        setUserProfile(null);
        setIsOwner(false);
        setOwnerWorkspacePref('owner');
        setIsFirestoreModalOpen(false);
        setShowSavedOnly(false);
        resetCatalogToPublicPreviewsRef.current();
      }
    );
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!user?.uid || !isOwner) {
      if (!isOwner) setOwnerWorkspacePref('owner');
      return;
    }
    try {
      const savedPref = localStorage.getItem(`agrovya_owner_workspace_${user.uid}`);
      if (isSelectableUserRole(savedPref) || savedPref === 'owner') {
        setOwnerWorkspacePref(savedPref);
      } else {
        setOwnerWorkspacePref('owner');
      }
    } catch {
      setOwnerWorkspacePref('owner');
    }
  }, [user?.uid, isOwner]);

  // Enforce strict role-based dashboard & section visibility whenever role or URL section updates
  useEffect(() => {
    if (!user?.uid) return;
    const authorized = resolveAuthorizedSection(currentSection, activeRoleScope);
    if (authorized !== currentSection) {
      const isCrossRoleAttempt =
        currentSection !== 'dashboard' &&
        !isSectionAllowedForScope(currentSection, activeRoleScope);
      commitNavigation(
        {
          section: authorized,
          tab: null,
          cropId: null,
          horticultureCropId: null,
          zoomCropId: null,
          zoomIndex: 0,
          showSavedOnly: false
        },
        { mode: 'replace', scrollBehavior: 'top' }
      );
      if (isCrossRoleAttempt) {
        const roleLabel = getRoleDisplayLabel(activeRoleScope);
        showToast(
          'info',
          `Showing ${roleLabel} Dashboard — only ${roleLabel.toLowerCase()} tools and resources are enabled for your profile.`
        );
      }
    }
  }, [user?.uid, activeRoleScope, currentSection, commitNavigation]);

  useEffect(() => {
    if (!user?.uid || !auth.currentUser || auth.currentUser.uid !== user.uid) {
      return;
    }
    const currentAuthUser = auth.currentUser;
    const ownerCheck = checkIsOwner(currentAuthUser.email, currentAuthUser.emailVerified);
    const pendingRegRole = !ownerCheck ? pendingRegistrationRoleRef.current ?? undefined : undefined;
    pendingRegistrationRoleRef.current = null;
    let active = true;

    // Seed immediate local profile state from persistent cache, then sync/subscribe to `/users/{uid}` in Firestore
    const cachedProfile = getCachedUserProfile(currentAuthUser.uid);
    setUserProfile(prev =>
      prev && prev.userId === currentAuthUser.uid
        ? prev
        : buildUserProfilePayload(
            currentAuthUser,
            cachedProfile,
            ownerCheck,
            cachedProfile?.role ? undefined : pendingRegRole
          )
    );

    ensureUserProfileInFirestore(currentAuthUser, pendingRegRole)
      .then((syncedProfile) => {
        if (active && syncedProfile) {
          setUserProfile(syncedProfile);
        }
      })
      .catch(err => {
        if (!isFirestoreQuotaError(err)) {
          console.warn('Firestore user profile init note:', err instanceof Error ? err.message : err);
        }
      });

    const unsubProfile = subscribeToUserProfile(
      currentAuthUser.uid,
      (remoteProfile) => {
        if (active && remoteProfile) {
          setUserProfile(remoteProfile);
        }
      },
      (err) => {
        if (!isFirestoreQuotaError(err)) {
          console.warn('Firestore user profile listener note:', err.message);
        }
      }
    );

    return () => {
      active = false;
      unsubProfile();
    };
  }, [user?.uid]);

  // Subscribe to user-scoped Ecosystem Collections strictly when signed in
  const ecosystemUid = user?.uid || '';
  useEffect(() => {
    if (!ecosystemUid) {
      setFarmRecords([]);
      setSoilReports([]);
      setStudentRecords([]);
      setResearchNotes([]);
      return;
    }
    const onSubErr = (label: string) => (err: Error) => {
      if (!isFirestoreQuotaError(err)) {
        console.warn(`Ecosystem ${label} subscription fallback:`, err.message);
      }
    };
    const unsubFarm = subscribeToFarmRecords(ecosystemUid, setFarmRecords, onSubErr('farmRecords'));
    const unsubSoil = subscribeToSoilReports(ecosystemUid, setSoilReports, onSubErr('soilReports'));
    const unsubStudent = subscribeToStudentRecords(ecosystemUid, setStudentRecords, onSubErr('studentRecords'));
    const unsubResearch = subscribeToResearchNotes(ecosystemUid, setResearchNotes, onSubErr('researchNotes'));
    return () => {
      unsubFarm();
      unsubSoil();
      unsubStudent();
      unsubResearch();
    };
  }, [ecosystemUid]);

  const requireSignedInForEcosystem = () => {
    if (!user?.uid) {
      openAuthModal('signin');
      throw new Error('Please sign in to save personal farm, soil, or study records.');
    }
    return user.uid;
  };

  const handleSaveFarmRecord = async (raw: Partial<FarmRecord>) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await saveFarmRecord(activeUid, raw);
    setFarmRecords(prev => [res.item, ...prev.filter(x => x.id !== res.item.id)]);
    return res;
  };

  const handleDeleteFarmRecord = async (recordId: string) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await deleteFarmRecord(activeUid, recordId);
    setFarmRecords(prev => prev.filter(x => x.id !== recordId));
    return res;
  };

  const handleSaveSoilReport = async (raw: Partial<SoilReport>) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await saveSoilReport(activeUid, raw);
    setSoilReports(prev => [res.item, ...prev.filter(x => x.id !== res.item.id)]);
    return res;
  };

  const handleDeleteSoilReport = async (reportId: string) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await deleteSoilReport(activeUid, reportId);
    setSoilReports(prev => prev.filter(x => x.id !== reportId));
    return res;
  };

  const handleSaveStudentRecord = async (raw: Partial<StudentRecord>) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await saveStudentRecord(activeUid, raw);
    setStudentRecords(prev => [res.item, ...prev.filter(x => x.id !== res.item.id)]);
    return res;
  };

  const handleDeleteStudentRecord = async (recordId: string) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await deleteStudentRecord(activeUid, recordId);
    setStudentRecords(prev => prev.filter(x => x.id !== recordId));
    return res;
  };

  const handleSaveResearchNote = async (raw: Partial<ResearchNote>) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await saveResearchNote(activeUid, raw);
    setResearchNotes(prev => [res.item, ...prev.filter(x => x.id !== res.item.id)]);
    return res;
  };

  const handleDeleteResearchNote = async (noteId: string) => {
    const activeUid = requireSignedInForEcosystem();
    const res = await deleteResearchNote(activeUid, noteId);
    setResearchNotes(prev => prev.filter(x => x.id !== noteId));
    return res;
  };

  // Guarantee authenticated sessions never remain stuck in 'public' preview tier
  useEffect(() => {
    if (user?.uid && catalogAccessTier !== 'full' && !isCatalogHydrating) {
      void hydrateFullCatalogForUserRef.current(user);
    }
  }, [user, catalogAccessTier, isCatalogHydrating]);

  // Initialize Firestore Connection & Realtime Subscriptions strictly for signed-in users
  // (Public visitors receive authoritative read-only catalog from `/api/catalog` + IndexedDB without burning Firestore quota)
  useEffect(() => {
    if (!user?.uid) return;
    validateFirestoreConnection();

    const handleListenerFallback = (label: string) => (err: Error) => {
      if (isFirestoreQuotaError(err)) return;
      console.warn(`Firestore ${label} listener fallback to local cache:`, err.message);
    };

    const unsubCrops = subscribeToCrops(
      (firestoreCrops) => {
        if (firestoreCrops.length > 0) {
          const applyFirestoreCrops = (seedFallback: Crop[] | null) => {
            setCrops((currentLocal) => {
              const baseLocal = seedFallback
                ? mergeAndNormalizeCrops(currentLocal, seedFallback)
                : currentLocal;
              return mergeAndNormalizeCrops(firestoreCrops, baseLocal).filter(
                (c) => !deletedCropIdsRef.current.has(c.id)
              );
            });
          };

          if (fullSeedCropsRef.current) {
            applyFirestoreCrops(fullSeedCropsRef.current);
          } else {
            void import('./data/seedData').then((seedMod) => {
              fullSeedCropsRef.current = seedMod.INITIAL_CROPS;
              applyFirestoreCrops(seedMod.INITIAL_CROPS);
            });
          }
        }
      },
      handleListenerFallback('crops')
    );

    const unsubPests = subscribeToPests(
      (firestorePests) => {
        if (firestorePests.length > 0) {
          setPests(currentLocal => mergeEntitiesByTimestamp(firestorePests, currentLocal, deletedPestIdsRef.current));
        }
      },
      handleListenerFallback('pests')
    );

    const unsubDiseases = subscribeToDiseases(
      (firestoreDiseases) => {
        if (firestoreDiseases.length > 0) {
          setDiseases(currentLocal => mergeEntitiesByTimestamp(firestoreDiseases, currentLocal, deletedDiseaseIdsRef.current));
        }
      },
      handleListenerFallback('diseases')
    );

    const unsubTips = subscribeToTips(
      (firestoreTips) => {
        if (firestoreTips.length > 0) {
          setTips(currentLocal => mergeEntitiesByTimestamp(firestoreTips, currentLocal, deletedTipIdsRef.current));
        }
      },
      handleListenerFallback('farmingTips')
    );

    return () => {
      unsubCrops();
      unsubPests();
      unsubDiseases();
      unsubTips();
    };
  }, [user?.uid]);

  // Seed empty Firestore catalog strictly when signed in as verified Owner
  useEffect(() => {
    if (!user?.uid || !isOwner) return;
    let hasAttemptedSeed = false;
    try {
      hasAttemptedSeed = localStorage.getItem('agri_firestore_seeded_v1') === 'true';
    } catch {}
    if (!hasAttemptedSeed) {
      seedFirestoreIfEmpty()
        .then(() => {
          try {
            localStorage.setItem('agri_firestore_seeded_v1', 'true');
          } catch {}
        })
        .catch(() => {});
    }
  }, [user?.uid, isOwner]);

  // Refresh sanitized public previews from backend API only when logged out
  useEffect(() => {
    if (user?.uid || isAuthLoading) return;
    let active = true;
    const epoch = authEpochRef.current;
    Promise.all([fetchServerCatalog(), fetchHorticultureCatalog(), fetchAgroArticles()]).then(
      ([serverData, hortiRes, articlesRes]) => {
        if (!active || auth.currentUser || authEpochRef.current !== epoch) return;
        if (serverData && serverData.accessTier !== 'full') {
          if (Array.isArray(serverData.crops) && serverData.crops.length > 0) {
            setCrops(
              mergeAndNormalizeCrops(serverData.crops, PUBLIC_CROP_PREVIEWS).filter(
                (c) => !deletedCropIdsRef.current.has(c.id)
              )
            );
          }
          if (Array.isArray(serverData.pests) && serverData.pests.length > 0) {
            setPests(serverData.pests.filter((p) => !deletedPestIdsRef.current.has(p.id)));
          }
          if (Array.isArray(serverData.diseases) && serverData.diseases.length > 0) {
            setDiseases(
              serverData.diseases.filter((d) => !deletedDiseaseIdsRef.current.has(d.id))
            );
          }
          if (Array.isArray(serverData.tips) && serverData.tips.length > 0) {
            setTips(serverData.tips.filter((t) => !deletedTipIdsRef.current.has(t.id)));
          }
        }
        if (hortiRes && hortiRes.accessTier !== 'full' && hortiRes.profiles.length > 0) {
          setHorticultureCrops(hortiRes.profiles);
        }
        if (articlesRes && articlesRes.accessTier !== 'full' && articlesRes.articles.length > 0) {
          setAgroArticles(articlesRes.articles);
        }
      }
    );
    return () => {
      active = false;
    };
  }, [user?.uid, isAuthLoading]);

  const openAuthModal = (mode: AuthModalMode = 'signin', target?: PendingUnlockTarget) => {
    pendingUnlockTargetRef.current = target ?? null;
    setUnlockModalTitle(target?.title ?? null);
    setAuthModalMode(mode);
    setAuthModalError(null);
    setIsAuthModalOpen(true);
  };

  const navigateToDashboardTarget = (target: DashboardFeatureTarget) => {
    if (target.savedOnly) {
      if (!user) {
        openAuthModal('signin', {
          type: 'section',
          section: 'crops',
          title: 'Saved Resources'
        });
        return;
      }
      commitNavigation(
        {
          section: 'crops',
          category: 'All',
          vegetableSubcategory: 'All',
          showSavedOnly: true,
          tab: null,
          cropId: null,
          horticultureCropId: null,
          zoomCropId: null,
          zoomIndex: 0
        },
        { mode: 'push', scrollBehavior: 'top', resetCropSearch: true }
      );
      return;
    }

    if (target.calculatorCategory) {
      openCalculatorCategory(target.calculatorCategory);
      return;
    }

    const authorizedTargetSection = resolveAuthorizedSection(
      target.section,
      activeRoleScopeRef.current
    );

    commitNavigation(
      {
        section: authorizedTargetSection,
        tab: authorizedTargetSection === target.section ? (target.tab ?? null) : null,
        cropId: null,
        horticultureCropId: null,
        zoomCropId: null,
        zoomIndex: 0,
        showSavedOnly: false
      },
      { mode: 'push', scrollBehavior: 'top' }
    );
  };

  const completeAuthenticatedSession = async (
    authUser: User,
    clientOwnerCheck: boolean,
    preferredRole?: UserRole,
    customWelcome?: string
  ) => {
    if (activeAuthUidRef.current !== authUser.uid) {
      authEpochRef.current += 1;
      activeAuthUidRef.current = authUser.uid;
    }
    pendingRegistrationRoleRef.current = !clientOwnerCheck && preferredRole ? preferredRole : null;
    setIsAuthLoading(false);
    setUser(authUser);
    setIsOwner(clientOwnerCheck);
    setIsAuthModalOpen(false);

    // Unlock and hydrate full agricultural knowledge immediately
    const catalogPromise = hydrateFullCatalogForUser(authUser);

    let latestProfile: UserProfile | null = null;
    try {
      latestProfile = await ensureUserProfileInFirestore(
        authUser,
        !clientOwnerCheck ? preferredRole : undefined
      );
      setUserProfile(latestProfile);
    } catch (profileErr: any) {
      console.warn('User profile sync note:', profileErr?.message || profileErr);
    }

    if (!clientOwnerCheck && preferredRole && !latestProfile?.role) {
      const safeRole: UserRole =
        preferredRole === 'student' || preferredRole === 'researcher' ? preferredRole : 'farmer';
      try {
        await updateServerStudyRole(safeRole).catch(() => {});
        const updatedRoleProfile = await saveUserStudyRoleToFirestore(
          authUser,
          safeRole,
          latestProfile
        );
        latestProfile = updatedRoleProfile;
        setUserProfile(updatedRoleProfile);
      } catch (roleErr: any) {
        console.warn('Initial role registration sync note:', roleErr?.message || roleErr);
      }
    }

    const pendingCrop = pendingBookmarkCropRef.current;
    if (pendingCrop) {
      pendingBookmarkCropRef.current = null;
      const nextBookmarks = toggleCropBookmark(latestProfile?.bookmarkedCrops || [], pendingCrop.id);
      setUserProfile((prev) =>
        buildUserProfilePayload(
          authUser,
          { ...(latestProfile || prev), bookmarkedCrops: nextBookmarks },
          clientOwnerCheck
        )
      );
      try {
        await saveUserBookmarksToFirestore(authUser, nextBookmarks, latestProfile);
        await catalogPromise;
        showToast(
          'success',
          `Signed in and saved "${pendingCrop.commonName}" to your Saved Crops!`
        );
        return;
      } catch (bmErr: any) {
        console.warn('Bookmark sync after sign-in note:', bmErr?.message || bmErr);
      }
    }

    await catalogPromise;
    showToast(
      'success',
      customWelcome ||
        (clientOwnerCheck
          ? `Signed in as Verified App Owner (${authUser.email})`
          : `Welcome to AgroVya, ${authUser.displayName || authUser.email}! Full knowledge unlocked.`)
    );
  };

  const handleSignIn = async (preferredRole?: UserRole) => {
    setIsSigningIn(true);
    setAuthModalError(null);
    try {
      const res = await googleSignIn();
      if (res) {
        await completeAuthenticatedSession(res.user, res.isOwner, preferredRole);
      }
    } catch (err: any) {
      pendingBookmarkCropRef.current = null;
      console.error('Sign in failed:', err);
      const message = err?.message || 'Sign-in could not be completed';
      setAuthModalError(message);
      showToast('error', `Google Sign-In note: ${message}`);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleEmailSignIn = async (params: { email: string; password: string }) => {
    setIsSigningIn(true);
    setAuthModalError(null);
    try {
      const res = await emailSignIn(params);
      await completeAuthenticatedSession(res.user, res.isOwner);
    } catch (err: any) {
      const message = err?.message || 'Email sign-in failed. Please try again.';
      setAuthModalError(message);
      showToast('error', message);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleEmailRegister = async (params: {
    name: string;
    email: string;
    password: string;
    selectedRole: UserRole;
  }) => {
    setIsSigningIn(true);
    setAuthModalError(null);
    try {
      const res = await emailSignUp({
        name: params.name,
        email: params.email,
        password: params.password
      });
      await completeAuthenticatedSession(
        res.user,
        res.isOwner,
        params.selectedRole,
        res.verificationSent
          ? `Account created for ${params.name}! Full agricultural knowledge is now unlocked (verification email sent).`
          : `Account created for ${params.name}! Full agricultural knowledge is now unlocked.`
      );
    } catch (err: any) {
      const message = err?.message || 'Registration could not be completed.';
      setAuthModalError(message);
      showToast('error', message);
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleResetPassword = async (email: string) => {
    await resetUserPassword(email);
    showToast('info', `Password reset link sent to ${email}.`);
  };

  const handleSignOut = async () => {
    authEpochRef.current += 1;
    activeAuthUidRef.current = null;
    pendingRegistrationRoleRef.current = null;
    resetProfileSyncCache();
    await logoutUser();
    pendingUnlockTargetRef.current = null;
    pendingBookmarkCropRef.current = null;
    setUnlockModalTitle(null);
    setUser(null);
    setUserProfile(null);
    setIsOwner(false);
    setOwnerWorkspacePref('owner');
    setIsFirestoreModalOpen(false);
    setShowSavedOnly(false);
    resetCatalogToPublicPreviews();
    showToast('info', 'Signed out. AgroVya is now in Public Preview mode.');
  };

  const handleToggleBookmark = async (crop: Crop) => {
    if (!user || !auth.currentUser) {
      pendingBookmarkCropRef.current = crop;
      openAuthModal('signin');
      return;
    }

    const currentBookmarks = userProfile?.bookmarkedCrops || [];
    const wasBookmarked = isCropBookmarked(currentBookmarks, crop.id);
    const nextBookmarks = toggleCropBookmark(currentBookmarks, crop.id);

    const optimisticProfile = buildUserProfilePayload(
      auth.currentUser,
      { ...userProfile, bookmarkedCrops: nextBookmarks },
      isOwner
    );
    setUserProfile(optimisticProfile);

    try {
      const saved = await saveUserBookmarksToFirestore(auth.currentUser, nextBookmarks, userProfile);
      setUserProfile(saved);
      showToast(
        wasBookmarked ? 'info' : 'success',
        wasBookmarked
          ? `Removed "${crop.commonName}" from your Saved Crops.`
          : `Saved "${crop.commonName}" to your Saved Crops!`
      );
    } catch (err: any) {
      console.warn('Firestore bookmark save note:', err?.message || err);
      showToast('error', 'Could not sync bookmark to Firestore right now. Please try again.');
    }
  };

  const handleChangeStudyRole = async (preferredRole: UserRole) => {
    if (!auth.currentUser) return;

    if (isOwner) {
      const nextOwnerPref: OwnerWorkspacePreference = isSelectableUserRole(preferredRole)
        ? preferredRole
        : 'owner';
      try {
        localStorage.setItem(`agrovya_owner_workspace_${auth.currentUser.uid}`, nextOwnerPref);
      } catch {}
      setOwnerWorkspacePref(nextOwnerPref);
      activeRoleScopeRef.current = nextOwnerPref;
      const targetDash = getDefaultDashboardForScope(nextOwnerPref);
      commitNavigation(
        {
          section: targetDash,
          tab: null,
          cropId: null,
          horticultureCropId: null,
          zoomCropId: null,
          zoomIndex: 0,
          showSavedOnly: false
        },
        { mode: 'push', scrollBehavior: 'top' }
      );
      showToast(
        'success',
        nextOwnerPref === 'owner'
          ? 'Switched to Owner workspace (all dashboards visible).'
          : `Switched Profile view to ${getRoleDisplayLabel(nextOwnerPref)}. Now showing ${getRoleDisplayLabel(nextOwnerPref)} Dashboard.`
      );
      return;
    }

    const safeRole: UserRole =
      preferredRole === 'student' || preferredRole === 'researcher' ? preferredRole : 'farmer';
    const optimistic = buildUserProfilePayload(
      auth.currentUser,
      userProfile,
      false,
      safeRole
    );
    setUserProfile(optimistic);
    activeRoleScopeRef.current = safeRole;

    const nextDashboard = getDefaultDashboardForScope(safeRole);
    commitNavigation(
      {
        section: nextDashboard,
        tab: null,
        cropId: null,
        horticultureCropId: null,
        zoomCropId: null,
        zoomIndex: 0,
        showSavedOnly: false
      },
      { mode: 'push', scrollBehavior: 'top' }
    );

    try {
      await updateServerStudyRole(safeRole).catch(() => {});
      const saved = await saveUserStudyRoleToFirestore(auth.currentUser, safeRole, userProfile);
      setUserProfile(saved);
      const label = getRoleDisplayLabel(safeRole);
      showToast(
        'success',
        `Saved Profile role as ${label}. Now displaying ${label} Dashboard and ${label.toLowerCase()} resources.`
      );
    } catch (err: any) {
      console.warn('Firestore role update note:', err?.message || err);
      showToast('error', 'Could not update your profile role in Firestore.');
    }
  };

  const requestRoleChange = (targetRole: UserRole) => {
    if (!auth.currentUser) {
      openAuthModal('signin');
      return;
    }
    const normalizedTarget: UserRole =
      targetRole === 'owner' && isOwner
        ? 'owner'
        : targetRole === 'student' || targetRole === 'researcher'
          ? targetRole
          : 'farmer';

    const currentScope = activeRoleScopeRef.current;
    if (normalizedTarget === currentScope) {
      navigateToSection(getDefaultDashboardForScope(currentScope));
      return;
    }

    const currentLabel = getRoleDisplayLabel(currentScope);
    const targetLabel = getRoleDisplayLabel(normalizedTarget);

    setConfirmDialog({
      isOpen: true,
      title: `Change Profile Role to ${targetLabel}?`,
      message:
        normalizedTarget === 'owner'
          ? 'Switch back to full Owner Workspace mode with access to Farmer, Student, and Researcher dashboards?'
          : `Switching your AgroVya Profile role from ${currentLabel} to ${targetLabel} will save ${targetLabel} to your account, show only the ${targetLabel} Dashboard, and update visible tools to ${targetLabel.toLowerCase()} resources.`,
      confirmLabel: `Switch to ${targetLabel}`,
      cancelLabel: `Keep ${currentLabel}`,
      isDestructive: false,
      onConfirm: () => {
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        void handleChangeStudyRole(normalizedTarget);
      }
    });
  };

  // Save handler from EditModal
  const handleSaveEntity = async (entity: EditEntity) => {
    if (!isOwner) {
      showToast('error', `Permission denied: Only verified app owners (${PRIMARY_OWNER_EMAIL} or ${BUSINESS_CONTACT_EMAIL}) can add or modify crop records.`);
      throw new Error(`Permission denied: Only verified app owners (${PRIMARY_OWNER_EMAIL} or ${BUSINESS_CONTACT_EMAIL}) can add or modify records.`);
    }

    if (entity.type === 'crop') {
      const raw = entity.data as Crop;
      const cleanCommonName = (raw.commonName || '').trim();
      if (!cleanCommonName) {
        showToast('error', 'Crop Name is required.');
        throw new Error('Crop Name is required.');
      }

      const nowIso = new Date().toISOString();
      const seedPhoto = (raw.seedImageUrl || '').trim() || undefined;
      const floweringPhoto = (raw.floweringImageUrl || '').trim() || undefined;
      const maturePhoto = (raw.matureImageUrl || '').trim() || undefined;
      const resolvedCover =
        maturePhoto ||
        floweringPhoto ||
        seedPhoto ||
        (raw.imageUrl || '').trim() ||
        DEFAULT_CROP_IMAGE;

      const resolvedCategory = resolveCropCategory(raw);
      const baseCrop = normalizeCropRecord({
        id: raw.id || `crop-${Date.now()}`,
        commonName: cleanCommonName,
        scientificName: (raw.scientificName || '').trim(),
        family: (raw.family || 'Poaceae (Gramineae)').trim(),
        cropCategory: resolvedCategory,
        category: resolvedCategory,
        subcategory: resolvedCategory === 'Vegetables' ? (raw.subcategory || 'Fruiting Vegetables') : undefined,
        colour: (raw.colour || '').trim(),
        shape: (raw.shape || '').trim(),
        size: (raw.size || '').trim(),
        description: (raw.description || '').trim(),
        imageUrl: resolvedCover,
        seedImageUrl: seedPhoto,
        floweringImageUrl: floweringPhoto,
        matureImageUrl: maturePhoto,
        seedName: (raw.seedName || '').trim() || undefined,
        seedCaption: (raw.seedCaption || '').trim() || undefined,
        floweringCaption: (raw.floweringCaption || '').trim() || undefined,
        matureCaption: (raw.matureCaption || '').trim() || undefined,
        season: (raw.season || '').trim(),
        soilType: (raw.soilType || '').trim(),
        waterRequirement: (raw.waterRequirement || raw.irrigation || '').trim(),
        growthDuration: (raw.growthDuration || '').trim(),
        origin: (raw.origin || '').trim() || undefined,
        climate: (raw.climate || '').trim() || undefined,
        seedRate: (raw.seedRate || '').trim() || undefined,
        seedTreatment: (raw.seedTreatment || '').trim() || undefined,
        spacing: (raw.spacing || '').trim() || undefined,
        landPreparation: (raw.landPreparation || '').trim() || undefined,
        sowingTime: (raw.sowingTime || '').trim() || undefined,
        sowingMethod: (raw.sowingMethod || '').trim() || undefined,
        fertilizerRequirements: (raw.fertilizerRequirements || '').trim() || undefined,
        irrigation: (raw.irrigation || '').trim() || undefined,
        weedManagement: (raw.weedManagement || '').trim() || undefined,
        majorPests: (raw.majorPests || '').trim() || undefined,
        majorDiseases: (raw.majorDiseases || '').trim() || undefined,
        harvesting: (raw.harvesting || '').trim() || undefined,
        yield: (raw.yield || '').trim() || undefined,
        uses: (raw.uses || '').trim() || undefined,
        importantVarieties: (raw.importantVarieties || '').trim() || undefined,
        featured: Boolean(raw.featured),
        createdAt: raw.createdAt || nowIso,
        updatedAt: nowIso
      });

      const sanitizedCrop = normalizeCropRecord(await persistCropImages(baseCrop));

      if (deletedCropIdsRef.current.has(sanitizedCrop.id)) {
        deletedCropIdsRef.current.delete(sanitizedCrop.id);
        saveDeletedIdSet(DELETED_CROPS_KEY, deletedCropIdsRef.current);
        void saveDeletedIdsToPersistentDb('deletedCropIds', deletedCropIdsRef.current);
      }

      const isNew = !crops.some(c => c.id === sanitizedCrop.id);
      const updatedCrops = isNew
        ? [sanitizedCrop, ...crops]
        : crops.map(c => (c.id === sanitizedCrop.id ? sanitizedCrop : c));

      // 1. Persist to IndexedDB (high-capacity permanent storage across browser sessions)
      const idbSaved = await saveCropsToPersistentDb(updatedCrops);

      // 2. Persist best-effort to localStorage fast cache
      let localSaved = false;
      try {
        localStorage.setItem('agri_crops', JSON.stringify(updatedCrops));
        localSaved = true;
      } catch (err) {
        console.warn('LocalStorage fast cache skipped (using IndexedDB persistent storage):', err);
      }

      // 3. Enforce Owner authorization on backend API & persist to Firestore
      await saveCropToApi(sanitizedCrop, !isNew);

      let remoteSaved = false;
      if (auth.currentUser) {
        try {
          remoteSaved = await saveCropToFirestore(sanitizedCrop);
        } catch (err: any) {
          console.warn('Firestore crop save note:', err);
        }
      }

      if (!idbSaved && !localSaved && !remoteSaved) {
        const quotaMsg = 'Unable to save crop photos to persistent storage. Please retry or use smaller images.';
        showToast('error', quotaMsg);
        throw new Error(quotaMsg);
      }

      // 4. Commit updated React state
      setCrops(updatedCrops);

      // 4b. If extra gallery photos were attached in EditModal, persist and bind them strictly to sanitizedCrop.id
      if (entity.extraPhotos && entity.extraPhotos.length > 0) {
        const persistedItems = await Promise.all(
          entity.extraPhotos.map(async (item, idx) => ({
            ...item,
            imageUrl:
              (await persistUploadedImageUrl(
                item.imageUrl,
                `crops/${sanitizedCrop.id}/gallery_${Date.now()}_${idx}.jpg`
              )) || item.imageUrl
          }))
        );
        const { nextMap, added } = addPhotosToCropGallery(
          cropPhotosMap,
          sanitizedCrop,
          persistedItems,
          deletedCropPhotoIds
        );
        for (const p of added) {
          await saveCropPhotoToApi(sanitizedCrop.id, p, false).catch(() => {});
        }
        await saveCropPhotosMapToPersistentDb(nextMap);
        try {
          localStorage.setItem('agri_crop_photos_v1', JSON.stringify(nextMap));
        } catch (err) {
          console.warn('LocalStorage gallery fast cache skipped:', err);
        }
        setCropPhotosMap(nextMap);
        if (auth.currentUser) {
          saveCropPhotosBatchToFirestore(sanitizedCrop, added).catch(err =>
            console.warn('Firestore crop extra photos save note:', err)
          );
        }
      }

      // 5. Navigate to crops library and keep/show category cleanly so new crop is immediately visible
      commitNavigation(
        {
          section: 'crops',
          category: isNew ? 'All' : currentNavRef.current.category,
          vegetableSubcategory: isNew ? 'All' : currentNavRef.current.vegetableSubcategory,
          cropId: null,
          zoomCropId: null
        },
        { mode: 'replace', scrollBehavior: isNew ? 'top' : 'preserve', resetCropSearch: isNew }
      );
      showToast(
        'success',
        isNew
          ? `Crop "${sanitizedCrop.commonName}" added successfully to ${sanitizedCrop.cropCategory}!`
          : `Crop "${sanitizedCrop.commonName}" updated successfully!`
      );

      setEditEntity(null);
      return true;
    } else if (entity.type === 'pest') {
      const rawPest = entity.data as Pest;
      const persistedUrl = await persistUploadedImageUrl(
        rawPest.imageUrl,
        `pests/${rawPest.id}_${Date.now()}.jpg`
      );
      const updatedPest: Pest = {
        ...rawPest,
        imageUrl: persistedUrl || rawPest.imageUrl,
        updatedAt: new Date().toISOString()
      };
      if (deletedPestIdsRef.current.has(updatedPest.id)) {
        deletedPestIdsRef.current.delete(updatedPest.id);
        saveDeletedIdSet(DELETED_PESTS_KEY, deletedPestIdsRef.current);
        void saveDeletedIdsToPersistentDb('deletedPestIds', deletedPestIdsRef.current);
      }
      const exists = pests.some(p => p.id === updatedPest.id);
      const newPests = exists
        ? pests.map(p => (p.id === updatedPest.id ? updatedPest : p))
        : [updatedPest, ...pests];
      await savePestToApi(updatedPest, exists);
      const idbSaved = await savePersistedKey('pests', newPests);
      let localSaved = false;
      try {
        localStorage.setItem('agri_pests', JSON.stringify(newPests));
        localSaved = true;
      } catch (err) {
        console.warn('LocalStorage pest save note:', err);
      }
      let remoteSaved = false;
      if (auth.currentUser) {
        try {
          remoteSaved = await savePestToFirestore(updatedPest);
        } catch (e) {
          console.warn('Firestore pest save note:', e);
        }
      }
      if (!idbSaved && !localSaved && !remoteSaved) {
        const msg = 'Unable to save pest record due to storage quota limit.';
        showToast('error', msg);
        throw new Error(msg);
      }
      setPests(newPests);
      showToast('success', `Pest "${updatedPest.name}" saved successfully!`);
      setEditEntity(null);
      return true;
    } else if (entity.type === 'disease') {
      const rawDisease = entity.data as Disease;
      const persistedUrl = await persistUploadedImageUrl(
        rawDisease.imageUrl,
        `diseases/${rawDisease.id}_${Date.now()}.jpg`
      );
      const updatedDisease: Disease = {
        ...rawDisease,
        imageUrl: persistedUrl || rawDisease.imageUrl,
        updatedAt: new Date().toISOString()
      };
      if (deletedDiseaseIdsRef.current.has(updatedDisease.id)) {
        deletedDiseaseIdsRef.current.delete(updatedDisease.id);
        saveDeletedIdSet(DELETED_DISEASES_KEY, deletedDiseaseIdsRef.current);
        void saveDeletedIdsToPersistentDb('deletedDiseaseIds', deletedDiseaseIdsRef.current);
      }
      const exists = diseases.some(d => d.id === updatedDisease.id);
      const newDiseases = exists
        ? diseases.map(d => (d.id === updatedDisease.id ? updatedDisease : d))
        : [updatedDisease, ...diseases];
      await saveDiseaseToApi(updatedDisease, exists);
      const idbSaved = await savePersistedKey('diseases', newDiseases);
      let localSaved = false;
      try {
        localStorage.setItem('agri_diseases', JSON.stringify(newDiseases));
        localSaved = true;
      } catch (err) {
        console.warn('LocalStorage disease save note:', err);
      }
      let remoteSaved = false;
      if (auth.currentUser) {
        try {
          remoteSaved = await saveDiseaseToFirestore(updatedDisease);
        } catch (e) {
          console.warn('Firestore disease save note:', e);
        }
      }
      if (!idbSaved && !localSaved && !remoteSaved) {
        const msg = 'Unable to save disease record due to storage quota limit.';
        showToast('error', msg);
        throw new Error(msg);
      }
      setDiseases(newDiseases);
      showToast('success', `Disease "${updatedDisease.name}" saved successfully!`);
      setEditEntity(null);
      return true;
    } else if (entity.type === 'tip') {
      const rawTip = entity.data as FarmingTip;
      const persistedUrl = await persistUploadedImageUrl(
        rawTip.imageUrl,
        `tips/${rawTip.id}_${Date.now()}.jpg`
      );
      const updatedTip: FarmingTip = {
        ...rawTip,
        imageUrl: persistedUrl || rawTip.imageUrl,
        updatedAt: new Date().toISOString()
      };
      if (deletedTipIdsRef.current.has(updatedTip.id)) {
        deletedTipIdsRef.current.delete(updatedTip.id);
        saveDeletedIdSet(DELETED_TIPS_KEY, deletedTipIdsRef.current);
        void saveDeletedIdsToPersistentDb('deletedTipIds', deletedTipIdsRef.current);
      }
      const exists = tips.some(t => t.id === updatedTip.id);
      const newTips = exists
        ? tips.map(t => (t.id === updatedTip.id ? updatedTip : t))
        : [updatedTip, ...tips];
      await saveTipToApi(updatedTip, exists);
      const idbSaved = await savePersistedKey('tips', newTips);
      let localSaved = false;
      try {
        localStorage.setItem('agri_tips', JSON.stringify(newTips));
        localSaved = true;
      } catch (err) {
        console.warn('LocalStorage tip save note:', err);
      }
      let remoteSaved = false;
      if (auth.currentUser) {
        try {
          remoteSaved = await saveTipToFirestore(updatedTip);
        } catch (e) {
          console.warn('Firestore tip save note:', e);
        }
      }
      if (!idbSaved && !localSaved && !remoteSaved) {
        const msg = 'Unable to save farming tip due to storage quota limit.';
        showToast('error', msg);
        throw new Error(msg);
      }
      setTips(newTips);
      showToast('success', `Farming Guide "${updatedTip.title}" saved successfully!`);
      setEditEntity(null);
      return true;
    }
  };

  // Confirmation before destructive crop deletion
  const handleDeleteCrop = (crop: Crop) => {
    if (!isOwner) return;
    setConfirmDialog({
      isOpen: true,
      title: `Delete Crop: ${crop.commonName}?`,
      message: `Are you sure you want to permanently delete ${crop.commonName} (${crop.scientificName}) from the AgroVya database? This action cannot be undone.`,
      confirmLabel: 'Delete Crop',
      onConfirm: async () => {
        await deleteCropFromApi(crop.id);
        deletedCropIdsRef.current.add(crop.id);
        saveDeletedIdSet(DELETED_CROPS_KEY, deletedCropIdsRef.current);
        const updated = crops.filter(c => c.id !== crop.id);
        setCrops(updated);
        try { localStorage.setItem('agri_crops', JSON.stringify(updated)); } catch {}
        await Promise.all([
          saveCropsToPersistentDb(updated),
          saveDeletedIdsToPersistentDb('deletedCropIds', deletedCropIdsRef.current)
        ]);
        if (auth.currentUser) {
          await deleteCropFromFirestore(crop.id).catch(e => console.warn('Firestore crop delete note:', e));
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        setSelectedCrop(prev => (prev?.id === crop.id ? null : prev));
        setZoomState(prev => (prev?.crop.id === crop.id ? null : prev));
        showToast('info', `Deleted crop "${crop.commonName}".`);
      }
    });
  };

  const handleDeletePest = (pest: Pest) => {
    if (!isOwner) return;
    setConfirmDialog({
      isOpen: true,
      title: `Delete Pest: ${pest.name}?`,
      message: `Are you sure you want to remove ${pest.name} from the pest records?`,
      confirmLabel: 'Delete Pest',
      onConfirm: async () => {
        await deletePestFromApi(pest.id);
        deletedPestIdsRef.current.add(pest.id);
        saveDeletedIdSet(DELETED_PESTS_KEY, deletedPestIdsRef.current);
        const updated = pests.filter(p => p.id !== pest.id);
        setPests(updated);
        try { localStorage.setItem('agri_pests', JSON.stringify(updated)); } catch {}
        await Promise.all([
          savePersistedKey('pests', updated),
          saveDeletedIdsToPersistentDb('deletedPestIds', deletedPestIdsRef.current)
        ]);
        if (auth.currentUser) {
          await deletePestFromFirestore(pest.id).catch(e => console.warn('Firestore pest delete note:', e));
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        showToast('info', `Deleted pest "${pest.name}".`);
      }
    });
  };

  const handleDeleteDisease = (disease: Disease) => {
    if (!isOwner) return;
    setConfirmDialog({
      isOpen: true,
      title: `Delete Disease: ${disease.name}?`,
      message: `Are you sure you want to remove ${disease.name} from the plant pathology records?`,
      confirmLabel: 'Delete Disease',
      onConfirm: async () => {
        await deleteDiseaseFromApi(disease.id);
        deletedDiseaseIdsRef.current.add(disease.id);
        saveDeletedIdSet(DELETED_DISEASES_KEY, deletedDiseaseIdsRef.current);
        const updated = diseases.filter(d => d.id !== disease.id);
        setDiseases(updated);
        try { localStorage.setItem('agri_diseases', JSON.stringify(updated)); } catch {}
        await Promise.all([
          savePersistedKey('diseases', updated),
          saveDeletedIdsToPersistentDb('deletedDiseaseIds', deletedDiseaseIdsRef.current)
        ]);
        if (auth.currentUser) {
          await deleteDiseaseFromFirestore(disease.id).catch(e => console.warn('Firestore disease delete note:', e));
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        showToast('info', `Deleted disease "${disease.name}".`);
      }
    });
  };

  const handleDeleteTip = (tip: FarmingTip) => {
    if (!isOwner) return;
    setConfirmDialog({
      isOpen: true,
      title: `Delete Tip: ${tip.title}?`,
      message: `Are you sure you want to delete this farming guide?`,
      confirmLabel: 'Delete Tip',
      onConfirm: async () => {
        await deleteTipFromApi(tip.id);
        deletedTipIdsRef.current.add(tip.id);
        saveDeletedIdSet(DELETED_TIPS_KEY, deletedTipIdsRef.current);
        const updated = tips.filter(t => t.id !== tip.id);
        setTips(updated);
        try { localStorage.setItem('agri_tips', JSON.stringify(updated)); } catch {}
        await Promise.all([
          savePersistedKey('tips', updated),
          saveDeletedIdsToPersistentDb('deletedTipIds', deletedTipIdsRef.current)
        ]);
        if (auth.currentUser) {
          await deleteTipFromFirestore(tip.id).catch(e => console.warn('Firestore tip delete note:', e));
        }
        setConfirmDialog(prev => ({ ...prev, isOpen: false }));
        showToast('info', `Deleted farming tip "${tip.title}".`);
      }
    });
  };

  // Per-Crop Photo Gallery CRUD Handlers (Admin/Owner Only)
  const handleAddCropPhotos = async (
    crop: Crop,
    items: Array<{ imageUrl: string; caption: string; notes?: string }>
  ) => {
    if (!isOwner) {
      showToast('error', 'Only the verified app owner can add gallery photos.');
      return;
    }
    const persistedItems = await Promise.all(
      items.map(async (item, idx) => ({
        ...item,
        imageUrl:
          (await persistUploadedImageUrl(
            item.imageUrl,
            `crops/${crop.id}/gallery_${Date.now()}_${idx}.jpg`
          )) || item.imageUrl
      }))
    );
    const { nextMap, added } = addPhotosToCropGallery(
      cropPhotosMap,
      crop,
      persistedItems,
      deletedCropPhotoIds
    );
    if (added.length === 0) return;

    for (const p of added) {
      await saveCropPhotoToApi(crop.id, p, false);
    }
    const idbSaved = await saveCropPhotosMapToPersistentDb(nextMap);
    let localSaved = false;
    try {
      localStorage.setItem('agri_crop_photos_v1', JSON.stringify(nextMap));
      localSaved = true;
    } catch (e) {
      console.warn('LocalStorage gallery fast cache skipped (using IndexedDB persistent storage):', e);
    }
    let remoteSaved = false;
    if (auth.currentUser) {
      try {
        remoteSaved = await saveCropPhotosBatchToFirestore(crop, added);
      } catch (e) {
        console.warn('Firestore gallery batch save note:', e);
      }
    }
    if (!idbSaved && !localSaved && !remoteSaved) {
      const errMsg = 'Unable to save photos to persistent storage. Please try again.';
      showToast('error', errMsg);
      throw new Error(errMsg);
    }
    setCropPhotosMap(nextMap);
    showToast(
      'success',
      `Added ${added.length} ${added.length === 1 ? 'photo' : 'photos'} to ${crop.commonName} gallery!`
    );
  };

  const handleUpdateCropPhoto = async (crop: Crop, updatedPhoto: CropPhoto) => {
    if (!isOwner) {
      showToast('error', 'Only the verified app owner can update gallery photos.');
      return;
    }
    const persistedUrl = await persistUploadedImageUrl(
      updatedPhoto.imageUrl,
      `crops/${crop.id}/gallery_${updatedPhoto.id}_${Date.now()}.jpg`
    );
    const { nextMap, saved } = updateCropGalleryPhoto(cropPhotosMap, crop, {
      ...updatedPhoto,
      imageUrl: persistedUrl || updatedPhoto.imageUrl
    });
    await saveCropPhotoToApi(crop.id, saved, true);
    const idbSaved = await saveCropPhotosMapToPersistentDb(nextMap);
    let localSaved = false;
    try {
      localStorage.setItem('agri_crop_photos_v1', JSON.stringify(nextMap));
      localSaved = true;
    } catch {}
    let remoteSaved = false;
    if (auth.currentUser) {
      try {
        remoteSaved = await saveCropPhotoToFirestore(crop, saved);
      } catch (e) {
        console.warn('Firestore gallery photo update note:', e);
      }
    }
    if (!idbSaved && !localSaved && !remoteSaved) {
      showToast('error', 'Unable to update photo in persistent storage.');
      return;
    }
    setCropPhotosMap(nextMap);
    showToast('success', `Updated photo caption "${saved.caption}" for ${crop.commonName}.`);
  };

  const handleDeleteCropPhoto = async (crop: Crop, photo: CropPhoto) => {
    if (!isOwner) {
      showToast('error', 'Only the verified app owner can delete gallery photos.');
      return;
    }
    await deleteCropPhotoFromApi(crop.id, photo.id);
    const { nextMap, nextDeletedIds } = deleteCropGalleryPhoto(
      cropPhotosMap,
      deletedCropPhotoIds,
      crop.id,
      photo.id
    );
    await Promise.all([
      saveCropPhotosMapToPersistentDb(nextMap),
      saveDeletedIdsToPersistentDb('deletedCropPhotoIds', nextDeletedIds)
    ]);
    try {
      localStorage.setItem('agri_crop_photos_v1', JSON.stringify(nextMap));
      localStorage.setItem('agri_deleted_crop_photo_ids_v1', JSON.stringify(Array.from(nextDeletedIds)));
    } catch {}
    setCropPhotosMap(nextMap);
    setDeletedCropPhotoIds(nextDeletedIds);
    if (auth.currentUser) {
      deleteCropPhotoFromFirestore(crop.id, photo.id).catch(e =>
        console.warn('Firestore gallery photo delete note:', e)
      );
    }
    showToast('info', `Removed photo from ${crop.commonName} gallery.`);
  };

  // Search result click handler
  const handleSelectSearchResult = (type: string, item: any) => {
    if (type === 'crop') {
      openCropDetail(item);
    } else if (type === 'pest') {
      navigateToSection('pests');
    } else if (type === 'disease') {
      navigateToSection('diseases');
    } else if (type === 'tip') {
      navigateToSection('tips');
    }
  };

  // Filter crops strictly by Crop Category, optional Vegetable Subcategory, optional Saved Crops filter, and inline Crop Library search
  const categoryFilteredCrops = filterCropsByCategory(
    crops,
    selectedCropCategory,
    selectedVegetableSubcategory,
    cropSearchQuery
  );

  const bookmarkedCropIds = userProfile?.bookmarkedCrops || [];
  const filteredCrops = showSavedOnly
    ? categoryFilteredCrops.filter(c => bookmarkedCropIds.includes(c.id))
    : categoryFilteredCrops;

  const isHorticultureLibraryCategory =
    selectedCropCategory === 'Fruits' || selectedCropCategory === 'Vegetables';

  const activeHorticultureCrop = React.useMemo(
    () =>
      isHorticultureLibraryCategory
        ? findHorticultureCropById(selectedHorticultureCropId, horticultureCrops)
        : null,
    [isHorticultureLibraryCategory, selectedHorticultureCropId, horticultureCrops]
  );

  const activeHorticultureSummary = React.useMemo(() => {
    if (!isHorticultureLibraryCategory) return null;
    return getMergedHorticultureView({
      libraryCategory: selectedCropCategory as 'Fruits' | 'Vegetables',
      dbCrops: crops,
      subgroup:
        selectedCropCategory === 'Vegetables'
          ? (selectedVegetableSubcategory as HorticultureVegetableSubgroup | 'All')
          : 'All',
      query: cropSearchQuery,
      showSavedOnly,
      bookmarkedCropIds,
      profiles: horticultureCrops
    });
  }, [
    isHorticultureLibraryCategory,
    selectedCropCategory,
    crops,
    selectedVegetableSubcategory,
    cropSearchQuery,
    showSavedOnly,
    bookmarkedCropIds,
    horticultureCrops
  ]);

  const extraHorticultureSearchMatches = React.useMemo(() => {
    if (selectedCropCategory !== 'All' || showSavedOnly || !cropSearchQuery.trim()) {
      return [];
    }
    return filterUnlinkedHorticultureProfilesForAllSearch(
      cropSearchQuery,
      filteredCrops,
      horticultureCrops
    );
  }, [selectedCropCategory, showSavedOnly, cropSearchQuery, filteredCrops, horticultureCrops]);

  const displayedLibraryCount = activeHorticultureSummary
    ? activeHorticultureSummary.entries.length + activeHorticultureSummary.unlinkedDbCrops.length
    : filteredCrops.length + extraHorticultureSearchMatches.length;

  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CROP_CATEGORIES) {
      counts[cat] = 0;
    }
    let nonHorticultureTotal = 0;
    for (const crop of crops) {
      const cat = resolveCropCategory(crop);
      if (cat !== 'Fruits' && cat !== 'Vegetables') {
        counts[cat] = (counts[cat] || 0) + 1;
        nonHorticultureTotal += 1;
      }
    }
    counts.Fruits = getDeduplicatedLibraryCategoryCount(crops, 'Fruits', horticultureCrops);
    counts.Vegetables = getDeduplicatedLibraryCategoryCount(crops, 'Vegetables', horticultureCrops);
    counts.All = nonHorticultureTotal + counts.Fruits + counts.Vegetables;
    return counts;
  }, [crops, horticultureCrops]);

  const soybeanCrop =
    crops.find(c => c.id === 'crop-soybean' || /^soybean\b/i.test(c.commonName)) || crops[0] || null;
  const t = getTranslations(language);

  return (
    <AuthAccessProvider
      value={{
        user,
        userProfile,
        isAuthenticated: Boolean(user),
        isOwner,
        isAuthLoading,
        isSigningIn,
        catalogAccessTier,
        activeRoleScope,
        openAuthModal,
        signOut: handleSignOut,
        changeStudyRole: handleChangeStudyRole,
        requestRoleChange
      }}
    >
      <div className="min-h-screen flex flex-col overflow-x-hidden bg-agro-bg text-agro-text font-sans antialiased selection:bg-agro-gold/25 selection:text-agro-text">
        {/* 1. Header with Deep Forest Green Bar, Agrovya Brand, Navigation, Language & Auth */}
        <Header
          currentSection={currentSection}
          language={language}
          onChangeLanguage={handleChangeLanguage}
          onNavigate={navigateToSection}
          onOpenSearch={() => {
            setSearchInitialQuery('');
            setIsSearchOpen(true);
          }}
          onOpenFirestoreModal={() => setIsFirestoreModalOpen(true)}
          user={user}
          userProfile={userProfile}
          isOwner={isOwner}
          activeRoleScope={activeRoleScope}
          onSignIn={() => openAuthModal('signin')}
          onCreateAccount={() => openAuthModal('register')}
          onSignOut={handleSignOut}
          onOpenSavedCrops={() => {
            navigateToCropsFilter({
              category: 'All',
              vegetableSubcategory: 'All',
              showSavedOnly: true,
              resetCropSearch: true,
              scrollBehavior: 'top'
            });
          }}
          onChangeStudyRole={requestRoleChange}
          isSigningIn={isSigningIn}
        />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* HOME VIEW */}
        {currentSection === 'home' && (
          <div>
            {/* 2. Minimal Hero Section with Personalized Time-Aware Greeting */}
            <Hero
              language={language}
              userName={userProfile?.displayName || user?.displayName}
              onSearchOpen={(query = '') => {
                setSearchInitialQuery(query);
                setIsSearchOpen(true);
              }}
              onNavigate={navigateToSection}
              onSelectCategory={(cat) => {
                navigateToCropsFilter({
                  category: cat,
                  vegetableSubcategory: 'All',
                  showSavedOnly: false,
                  resetCropSearch: true,
                  scrollBehavior: 'top'
                });
              }}
              onSelectSoybean={() => {
                if (soybeanCrop) openCropDetail(soybeanCrop);
                else navigateToSection('crops');
              }}
            />

            {/* 3. Quiet Editorial Directory & Featured Crop Spread */}
            <FeatureSections
              language={language}
              onNavigate={navigateToSection}
              soybeanCrop={soybeanCrop}
              onSelectCrop={(c) => openCropDetail(c)}
              cropCount={crops.length}
              isSignedIn={Boolean(user)}
              activeRoleScope={activeRoleScope}
            />
          </div>
        )}

        {/* CROPS LIBRARY VIEW */}
        {currentSection === 'crops' && (
          <div className="py-10 sm:py-14 bg-agro-bg text-agro-text">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
                <div>
                  <div className="inline-flex items-center gap-2 mb-1.5">
                    <BrandLogo size="sm" alt="AgroVya official brand logo" />
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                      AgroVya · Botanical &amp; Agronomic Archive
                    </p>
                  </div>
                  <h1 className="font-display text-3xl sm:text-5xl font-bold text-agro-text tracking-tight">
                    Crop Library
                  </h1>
                  <p className="mt-2 text-sm sm:text-base text-agro-muted max-w-2xl">
                    Browse comprehensive agronomic profiles organized into 12 agricultural crop categories—including Cereals, Pulses, Oilseeds, Spices and Condiments, 🍎 Fruits, 🥦 Vegetables, Flowers, and Medicinal Plants.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
                  {isDashboardSection(dashboardBackSection) && (
                    <button
                      type="button"
                      onClick={() => navigateToSection(dashboardBackSection)}
                      data-testid="crops-back-dashboard-btn"
                      className="flex items-center gap-1.5 px-3.5 py-2.5 bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer"
                    >
                      <span>Back to {dashboardBackLabel}</span>
                    </button>
                  )}
                  {user && (
                    <button
                      type="button"
                      onClick={() =>
                        navigateToCropsFilter({
                          showSavedOnly: !showSavedOnly,
                          scrollBehavior: 'none'
                        })
                      }
                      aria-pressed={showSavedOnly}
                      data-testid="saved-crops-filter-btn"
                      className={`flex items-center gap-2 px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-xl border transition-all cursor-pointer ${
                        showSavedOnly
                          ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-xs'
                          : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${showSavedOnly ? 'fill-current' : 'text-agro-gold'}`} />
                      <span>Saved Crops ({bookmarkedCropIds.length})</span>
                    </button>
                  )}

                  {isOwner ? (
                    <button
                      onClick={() => setEditEntity({ type: 'crop', data: {} })}
                      className="flex items-center gap-2 px-4 py-2.5 bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold rounded-xl transition-all shadow-xs cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add New Crop</span>
                    </button>
                  ) : (
                    !user && (
                      <button
                        type="button"
                        onClick={() => openAuthModal('signin')}
                        disabled={isSigningIn}
                        className="flex items-center gap-2 px-4 py-2.5 bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold rounded-xl transition-all shadow-2xs cursor-pointer"
                        title={`Sign in with a verified owner Google account (${PRIMARY_OWNER_EMAIL} or ${BUSINESS_CONTACT_EMAIL}) to manage crops, or sign in as a visitor to save crops.`}
                      >
                        <ShieldCheck className="w-4 h-4 text-agro-gold" />
                        <span>{isSigningIn ? 'Signing in...' : 'Sign in to Manage / Save'}</span>
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* Inline Search + 12 Agricultural Crop Category Filter Bar */}
              {!activeHorticultureCrop && (
                <div className="space-y-4 mb-8">
                  {/* Search Bar inside Crop Library (works together with category filter) */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-agro-card p-3 sm:p-3.5 rounded-2xl border border-agro-border shadow-xs">
                    <div className="relative flex-1 flex items-center">
                      <Search className="w-4 h-4 sm:w-5 sm:h-5 text-agro-gold absolute left-3 pointer-events-none" />
                      <input
                        type="text"
                        value={cropSearchQuery}
                        onChange={(e) => setCropSearchQuery(e.target.value)}
                        data-testid="crop-library-search-input"
                        placeholder="Search crops by name, botanical name, local name, or variety (e.g. Mango, Broccoli, Mosambi, Pulses, Tulsi)..."
                        aria-label="Search crops in Crop Library"
                        className="w-full pl-10 pr-9 py-2 bg-agro-surface border border-agro-border rounded-xl text-xs sm:text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold transition-colors"
                      />
                      {cropSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setCropSearchQuery('')}
                          className="absolute right-2.5 p-1 rounded-lg text-agro-muted hover:text-agro-text hover:bg-agro-hover cursor-pointer"
                          aria-label="Clear crop search"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-2 text-xs font-semibold text-agro-muted shrink-0 px-1">
                      <span>
                        Showing <strong className="text-agro-gold tabular-nums">{displayedLibraryCount}</strong>{' '}
                        {displayedLibraryCount === 1 ? 'crop' : 'crops'}
                        {showSavedOnly ? ' saved' : ''}
                        {selectedCropCategory !== 'All'
                          ? ` in ${getCropCategoryDisplayLabel(selectedCropCategory)}`
                          : ''}
                      </span>
                      {(selectedCropCategory !== 'All' || cropSearchQuery.trim() !== '' || showSavedOnly) && (
                        <button
                          type="button"
                          onClick={() => {
                            navigateToCropsFilter({
                              category: 'All',
                              vegetableSubcategory: 'All',
                              showSavedOnly: false,
                              resetCropSearch: true,
                              scrollBehavior: 'none'
                            });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-agro-surface hover:bg-agro-hover text-agro-gold font-bold border border-agro-border transition-colors cursor-pointer"
                        >
                          Reset
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Horizontally Scrollable Crop Category Filter Buttons */}
                  <div
                    ref={categoryTabsContainerRef}
                    className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar"
                    role="tablist"
                    aria-label="Crop Categories"
                  >
                    <span className="text-xs font-bold text-agro-muted flex items-center gap-1.5 shrink-0 pr-1">
                      <Filter className="w-3.5 h-3.5 text-agro-gold" />
                      <span>Category:</span>
                    </span>

                    <button
                      type="button"
                      role="tab"
                      aria-selected={selectedCropCategory === 'All'}
                      data-testid="crop-category-tab-all"
                      ref={selectedCropCategory === 'All' ? activeCategoryTabRef : undefined}
                      onClick={() => {
                        navigateToCropsFilter({
                          category: 'All',
                          vegetableSubcategory: 'All',
                          showSavedOnly,
                          scrollBehavior: 'none'
                        });
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                        selectedCropCategory === 'All'
                          ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-sm'
                          : 'bg-agro-card text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                      }`}
                    >
                      <span>All Categories</span>
                      <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                        selectedCropCategory === 'All' ? 'bg-agro-bg/20 text-agro-bg' : 'bg-agro-surface text-agro-muted'
                      }`}>
                        {categoryCounts.All}
                      </span>
                    </button>

                    {CROP_CATEGORIES.map(category => {
                      const isActive = selectedCropCategory === category;
                      const count = categoryCounts[category] || 0;
                      const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
                      return (
                        <button
                          key={category}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          data-testid={`crop-category-tab-${slug}`}
                          ref={isActive ? activeCategoryTabRef : undefined}
                          onClick={() => {
                            navigateToCropsFilter({
                              category,
                              vegetableSubcategory: 'All',
                              showSavedOnly,
                              scrollBehavior: 'none'
                            });
                          }}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 cursor-pointer border ${
                            isActive
                              ? 'bg-agro-gold text-agro-bg border-agro-gold shadow-sm'
                              : 'bg-agro-card text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                          }`}
                        >
                          <span>{getCropCategoryDisplayLabel(category)}</span>
                          <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tabular-nums ${
                            isActive ? 'bg-agro-bg/20 text-agro-bg' : 'bg-agro-surface text-agro-muted'
                          }`}>
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Dedicated 23-Section Crop View, Horticulture Category View, or Standard Crop Grid */}
              {isHorticultureLibraryCategory && activeHorticultureCrop ? (
                (() => {
                  const linkedDbCrop = resolveHorticultureLinkedCrop(activeHorticultureCrop, crops);
                  return (
                      <HorticultureCropDetailView
                      crop={activeHorticultureCrop}
                      libraryCategoryContext={selectedCropCategory as 'Fruits' | 'Vegetables'}
                      linkedLibraryCrop={linkedDbCrop}
                      isSignedIn={Boolean(user)}
                      isHydrating={isCatalogHydrating}
                      isBookmarked={
                        linkedDbCrop ? isCropBookmarked(bookmarkedCropIds, linkedDbCrop.id) : false
                      }
                      onBackToCatalog={closeHorticultureCrop}
                      onBackToAllLibrary={() =>
                        navigateToCropsFilter({
                          category: 'All',
                          vegetableSubcategory: 'All',
                          showSavedOnly: false,
                          horticultureCropId: null,
                          resetCropSearch: true,
                          scrollBehavior: 'top'
                        })
                      }
                      onBreadcrumbNavigate={(hCat, withSubgroup) => {
                        const targetLibCat = HORTICULTURE_TO_LIBRARY_CATEGORY[hCat];
                        navigateToCropsFilter({
                          category: targetLibCat,
                          vegetableSubcategory:
                            targetLibCat === 'Vegetables' &&
                            withSubgroup &&
                            activeHorticultureCrop.vegetableSubgroup
                              ? activeHorticultureCrop.vegetableSubgroup
                              : 'All',
                          showSavedOnly,
                          horticultureCropId: null,
                          scrollBehavior: 'top'
                        });
                      }}
                      onOpenLibraryCrop={(c) => openCropDetail(c)}
                      onToggleBookmark={handleToggleBookmark}
                      onRequestUnlock={openAuthModal}
                    />
                  );
                })()
              ) : isHorticultureLibraryCategory ? (
                <HorticultureCatalogView
                  libraryCategory={selectedCropCategory as 'Fruits' | 'Vegetables'}
                  activeSubgroup={selectedVegetableSubcategory}
                  searchQuery={cropSearchQuery}
                  horticultureProfiles={horticultureCrops}
                  dbCrops={crops}
                  cropPhotosMap={cropPhotosMap}
                  deletedCropPhotoIds={deletedCropPhotoIds}
                  bookmarkedCropIds={bookmarkedCropIds}
                  showSavedOnly={showSavedOnly}
                  isOwner={isOwner}
                  isSignedIn={Boolean(user)}
                  onChangeSubgroup={(sub) =>
                    navigateToCropsFilter({
                      category: 'Vegetables',
                      vegetableSubcategory: sub,
                      showSavedOnly,
                      scrollBehavior: 'none'
                    })
                  }
                  onSelectHorticultureCrop={(profile) =>
                    openHorticultureCrop(
                      profile,
                      selectedCropCategory as 'Fruits' | 'Vegetables'
                    )
                  }
                  onSelectDbCrop={(c) => openCropDetail(c)}
                  onZoomDbCrop={(c) => openCropZoom(c, 0)}
                  onToggleBookmark={handleToggleBookmark}
                  onEditDbCrop={(c) => setEditEntity({ type: 'crop', data: c })}
                  onDeleteDbCrop={(c) => handleDeleteCrop(c)}
                  onResetFilters={() => {
                    navigateToCropsFilter({
                      category: selectedCropCategory,
                      vegetableSubcategory: 'All',
                      showSavedOnly: false,
                      resetCropSearch: true,
                      scrollBehavior: 'none'
                    });
                  }}
                />
              ) : filteredCrops.length === 0 && extraHorticultureSearchMatches.length === 0 ? (
                <div className="bg-agro-card rounded-3xl border border-agro-border p-10 sm:p-14 text-center max-w-xl mx-auto">
                  <Wheat className="w-10 h-10 text-agro-gold mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-agro-text">No crops match your current filter</h3>
                  <p className="text-xs sm:text-sm text-agro-muted mt-1.5">
                    {cropSearchQuery
                      ? `No crops matched "${cropSearchQuery}"${selectedCropCategory !== 'All' ? ` inside ${selectedCropCategory}` : ''}.`
                      : `No crops are currently listed in ${selectedCropCategory}.`}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      navigateToCropsFilter({
                        category: 'All',
                        vegetableSubcategory: 'All',
                        showSavedOnly: false,
                        resetCropSearch: true,
                        scrollBehavior: 'none'
                      });
                    }}
                    className="mt-4 px-5 py-2.5 bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Show All Crops
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {filteredCrops.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredCrops.map(crop => (
                        <CropCard
                          key={crop.id}
                          crop={crop}
                          galleryCount={getCropGallery(crop, cropPhotosMap, deletedCropPhotoIds).length}
                          onSelect={(c) => openCropDetail(c)}
                          onZoom={(c) => openCropZoom(c, 0)}
                          isOwner={isOwner}
                          isSignedIn={Boolean(user)}
                          isBookmarked={isCropBookmarked(bookmarkedCropIds, crop.id)}
                          onToggleBookmark={handleToggleBookmark}
                          onEdit={(c) => setEditEntity({ type: 'crop', data: c })}
                          onDelete={(c) => handleDeleteCrop(c)}
                        />
                      ))}
                    </div>
                  )}

                  {extraHorticultureSearchMatches.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 px-1 border-t border-agro-border pt-6">
                        <h2 className="text-sm font-bold text-agro-gold">
                          🍎 Fruits &amp; 🥦 Vegetables 23-Section Guides matching &ldquo;{cropSearchQuery}&rdquo; ({extraHorticultureSearchMatches.length})
                        </h2>
                        <span className="text-xs text-agro-muted">
                          Click any crop to open its complete 23-section cultivation guide
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                        {extraHorticultureSearchMatches.map((profile) => {
                          const libCat = HORTICULTURE_TO_LIBRARY_CATEGORY[profile.primaryCategory];
                          return (
                            <article
                              key={profile.id}
                              data-testid={`all-search-horticulture-${profile.id}`}
                              className="bg-agro-card rounded-2xl border border-agro-border hover:border-agro-gold/70 p-5 flex flex-col justify-between space-y-4 transition-colors"
                            >
                              <div className="space-y-2">
                                <div className="text-xs font-semibold text-agro-gold">
                                  {getCropCategoryDisplayLabel(libCat)}
                                  {profile.vegetableSubgroup ? ` · ${profile.vegetableSubgroup}` : ''}
                                </div>
                                <h3 className="font-display text-xl font-bold text-agro-text">
                                  {profile.commonName}
                                </h3>
                                <p className="text-xs italic font-serif text-agro-gold/90">
                                  {profile.sections.botanicalName}
                                </p>
                                <p className="text-xs text-agro-muted line-clamp-3">
                                  <span className="text-agro-text font-medium">{profile.localNames}</span> — {profile.sections.cropIntroduction}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => openHorticultureCrop(profile, libCat)}
                                className="w-full py-2.5 px-4 rounded-xl bg-agro-surface hover:bg-agro-gold text-agro-text hover:text-agro-bg border border-agro-border hover:border-agro-gold text-xs sm:text-sm font-bold transition-colors flex items-center justify-between cursor-pointer"
                              >
                                <span>Open 23-Section Crop Guide</span>
                                <ArrowRight className="w-4 h-4 shrink-0" />
                              </button>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>
        )}

        {/* KNOWLEDGE HUB VIEW */}
        {currentSection === 'knowledge' && (
          <KnowledgeHubSection
            pests={pests}
            diseases={diseases}
            tips={tips}
            crops={crops}
            articles={[...agroArticles]}
            isOwner={isOwner}
            isSignedIn={Boolean(user)}
            onAddPest={() => setEditEntity({ type: 'pest', data: {} })}
            onEditPest={(pest) => setEditEntity({ type: 'pest', data: pest })}
            onDeletePest={handleDeletePest}
            onAddDisease={() => setEditEntity({ type: 'disease', data: {} })}
            onEditDisease={(disease) => setEditEntity({ type: 'disease', data: disease })}
            onDeleteDisease={handleDeleteDisease}
            onAddTip={() => setEditEntity({ type: 'tip', data: {} })}
            onEditTip={(tip) => setEditEntity({ type: 'tip', data: tip })}
            onDeleteTip={handleDeleteTip}
            onSelectCrop={(c) => openCropDetail(c)}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* FARMER CORNER VIEW */}
        {currentSection === 'farmer' && isSectionAllowedForScope('farmer', activeRoleScope) && (
          <FarmerCornerSection
            crops={crops}
            bookmarkedIds={bookmarkedCropIds}
            isSignedIn={Boolean(user)}
            onSelectCrop={(c) => openCropDetail(c)}
            onNavigate={navigateToSection}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* STUDENT CORNER VIEW */}
        {currentSection === 'student' && isSectionAllowedForScope('student', activeRoleScope) && (
          <StudentCornerSection
            crops={crops}
            bookmarkedIds={bookmarkedCropIds}
            isSignedIn={Boolean(user)}
            onSelectCrop={(c) => openCropDetail(c)}
            onNavigate={navigateToSection}
            onRequestUnlock={openAuthModal}
            backSection={isDashboardSection(dashboardBackSection) ? dashboardBackSection : 'student-dashboard'}
            backLabel={isDashboardSection(dashboardBackSection) ? dashboardBackLabel : 'Student Dashboard'}
          />
        )}

        {/* WEATHER ADVISORY VIEW */}
        {currentSection === 'weather' && (
          <WeatherAdvisorySection
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            onNavigate={navigateToSection}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
          />
        )}

        {/* AGRICULTURAL GLOSSARY VIEW */}
        {currentSection === 'glossary' && (
          <GlossarySection
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            onNavigate={navigateToSection}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
          />
        )}

        {/* LATEST ARTICLES VIEW */}
        {currentSection === 'articles' && (
          <ArticlesSection
            crops={crops}
            articles={[...agroArticles]}
            isSignedIn={Boolean(user)}
            onSelectCrop={(c) => openCropDetail(c)}
            onOpenTips={() => navigateToSection('tips')}
            onRequestUnlock={openAuthModal}
            onNavigate={navigateToSection}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
          />
        )}

        {/* PESTS VIEW */}
        {currentSection === 'pests' && (
          <PestDiseaseSection
            pests={pests}
            diseases={diseases}
            initialTab="pests"
            isOwner={isOwner}
            isSignedIn={Boolean(user)}
            onAddPest={() => setEditEntity({ type: 'pest', data: {} })}
            onEditPest={(pest) => setEditEntity({ type: 'pest', data: pest })}
            onDeletePest={handleDeletePest}
            onAddDisease={() => setEditEntity({ type: 'disease', data: {} })}
            onEditDisease={(disease) => setEditEntity({ type: 'disease', data: disease })}
            onDeleteDisease={handleDeleteDisease}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* DISEASES VIEW */}
        {currentSection === 'diseases' && (
          <PestDiseaseSection
            pests={pests}
            diseases={diseases}
            initialTab="diseases"
            isOwner={isOwner}
            isSignedIn={Boolean(user)}
            onAddPest={() => setEditEntity({ type: 'pest', data: {} })}
            onEditPest={(pest) => setEditEntity({ type: 'pest', data: pest })}
            onDeletePest={handleDeletePest}
            onAddDisease={() => setEditEntity({ type: 'disease', data: {} })}
            onEditDisease={(disease) => setEditEntity({ type: 'disease', data: disease })}
            onDeleteDisease={handleDeleteDisease}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* FARMING TIPS / GUIDE VIEW */}
        {currentSection === 'tips' && (
          <FarmingTipsSection
            tips={tips}
            isOwner={isOwner}
            isSignedIn={Boolean(user)}
            onAddTip={() => setEditEntity({ type: 'tip', data: {} })}
            onEditTip={(tip) => setEditEntity({ type: 'tip', data: tip })}
            onDeleteTip={handleDeleteTip}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* ABOUT VIEW */}
        {currentSection === 'about' && (
          <AboutSection
            isOwner={isOwner}
            onOpenFirestoreModal={() => setIsFirestoreModalOpen(true)}
            onOpenLegal={(tab) => setLegalTab(tab)}
          />
        )}

        {/* ROLE DASHBOARD VIEW (Guest / Owner overview only; locked role users route directly to their dedicated dashboard) */}
        {currentSection === 'dashboard' && (activeRoleScope === 'guest' || activeRoleScope === 'owner') && (
          <RoleDashboardSection
            language={language}
            user={user}
            userProfile={userProfile}
            isOwner={isOwner}
            crops={crops}
            farmRecords={farmRecords}
            soilReports={soilReports}
            studentRecords={studentRecords}
            researchNotes={researchNotes}
            onNavigate={navigateToSection}
            onSelectCrop={(c) => openCropDetail(c)}
            onChangeStudyRole={requestRoleChange}
            onOpenCalculatorCategory={openCalculatorCategory}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* DEDICATED ROLE WORKSPACE PAGES (FARMER / STUDENT / RESEARCHER) */}
        {isDashboardSection(currentSection) && isSectionAllowedForScope(currentSection, activeRoleScope) && (
          <RoleWorkspacePage
            dashboardId={currentSection}
            language={language}
            user={user}
            userProfile={userProfile}
            isOwner={isOwner}
            activeRoleScope={activeRoleScope}
            crops={crops}
            farmRecords={farmRecords}
            soilReports={soilReports}
            studentRecords={studentRecords}
            researchNotes={researchNotes}
            onNavigate={navigateToSection}
            onNavigateTarget={navigateToDashboardTarget}
            onSelectCrop={(c) => openCropDetail(c)}
            onRequestRoleChange={requestRoleChange}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* SMART FARMING HUB VIEW */}
        {currentSection === 'smart-farming' && isSectionAllowedForScope('smart-farming', activeRoleScope) && (
          <SmartFarmingHub
            language={language}
            crops={crops}
            farmRecords={farmRecords}
            onSaveRecord={handleSaveFarmRecord}
            onDeleteRecord={handleDeleteFarmRecord}
            onNavigate={navigateToSection}
            onToast={showToast}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            initialTab={activeSubTab}
            onTabChange={handleSubTabChange}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
          />
        )}

        {/* SOIL HEALTH HUB VIEW */}
        {currentSection === 'soil-health' && isSectionAllowedForScope('soil-health', activeRoleScope) && (
          <SoilHealthHub
            language={language}
            soilReports={soilReports}
            onSaveSoilReport={handleSaveSoilReport}
            onDeleteSoilReport={handleDeleteSoilReport}
            onNavigate={navigateToSection}
            onToast={showToast}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            initialTab={activeSubTab}
            onTabChange={handleSubTabChange}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
          />
        )}

        {/* AGRICULTURAL MARKETPLACE VIEW */}
        {currentSection === 'marketplace' && isSectionAllowedForScope('marketplace', activeRoleScope) && (
          <MarketplaceSection
            language={language}
            farmRecords={farmRecords}
            onSaveRecord={handleSaveFarmRecord}
            onDeleteRecord={handleDeleteFarmRecord}
            onNavigate={navigateToSection}
            onToast={showToast}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
          />
        )}

        {/* STUDENT & RESEARCH HUB VIEW */}
        {currentSection === 'student-research' && isSectionAllowedForScope('student-research', activeRoleScope) && (
          <StudentResearchHub
            language={language}
            studentRecords={studentRecords}
            researchNotes={researchNotes}
            onSaveStudentRecord={handleSaveStudentRecord}
            onDeleteStudentRecord={handleDeleteStudentRecord}
            onSaveResearchNote={handleSaveResearchNote}
            onDeleteResearchNote={handleDeleteResearchNote}
            onNavigate={navigateToSection}
            onToast={showToast}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            initialTab={activeSubTab}
            onTabChange={handleSubTabChange}
            backSection={dashboardBackSection}
            backLabel={dashboardBackLabel}
            activeRoleScope={activeRoleScope}
          />
        )}

        {/* AGROVYA AI ASSISTANT VIEW */}
        {currentSection === 'ai-assistant' && (
          <AgrovyaAiAssistantSection
            crops={crops}
            language={language}
            onChangeLanguage={handleChangeLanguage}
            onSelectCrop={(c) => openCropDetail(c)}
            onNavigate={navigateToSection}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* AI CROP DOCTOR & CROP INTELLIGENCE VIEW */}
        {(currentSection === 'crop-doctor' || currentSection === 'crop-intelligence') &&
          isSectionAllowedForScope(currentSection, activeRoleScope) && (
          <AiCropDoctorSection
            crops={crops}
            language={language}
            onChangeLanguage={handleChangeLanguage}
            onSelectCrop={(c) => openCropDetail(c)}
            onNavigate={navigateToSection}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
          />
        )}

        {/* FARMER CALCULATOR HUB VIEW */}
        {currentSection === 'calculators' && isSectionAllowedForScope('calculators', activeRoleScope) && (
          <FarmerCalculatorHub
            crops={crops}
            language={language}
            onChangeLanguage={handleChangeLanguage}
            onNavigate={navigateToSection}
            initialCategory={selectedCalculatorCategory}
            isSignedIn={Boolean(user)}
            onRequestUnlock={openAuthModal}
            backSection={lastDashboardSection === 'farmer-dashboard' ? 'farmer-dashboard' : 'farmer'}
            backLabel={lastDashboardSection === 'farmer-dashboard' ? 'Farmer Dashboard' : undefined}
          />
        )}

      </main>

      {/* Unified Botanical Green Footer */}
      <footer className="bg-agro-surface text-agro-text border-t border-agro-border mt-auto py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center gap-3">
                <BrandLogo size="md" alt="AgroVya official brand logo" />
                <div>
                  <span className="font-display text-2xl font-bold text-agro-text block leading-none">
                    Agro<span className="text-agro-gold">Vya</span>
                  </span>
                  <span className="text-xs font-medium text-agro-gold">
                    {t.footer.tagline}
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-agro-muted max-w-xl leading-relaxed">
                {t.footer.subtagline} Precision agricultural intelligence, verified crop agronomy, soil diagnostics, and educational study archives.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-agro-muted">
                <button
                  type="button"
                  onClick={() => navigateToSection('dashboard')}
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  {t.nav.dashboard}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('crops')}
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  {t.nav.cropLibrary}
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('weather')}
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  Weather Advisory
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('about')}
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  {t.nav.about}
                </button>
                <button
                  type="button"
                  onClick={() => setLegalTab('privacy')}
                  data-testid="footer-privacy-btn"
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
                <button
                  type="button"
                  onClick={() => setLegalTab('terms')}
                  data-testid="footer-terms-btn"
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  Terms
                </button>
                <button
                  type="button"
                  onClick={() => setLegalTab('agri-disclaimer')}
                  data-testid="footer-agri-disclaimer-btn"
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  Agri Disclaimer
                </button>
                <button
                  type="button"
                  onClick={() => setLegalTab('ai-disclaimer')}
                  data-testid="footer-ai-disclaimer-btn"
                  className="hover:text-agro-gold transition-colors cursor-pointer"
                >
                  AI Disclaimer
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-agro-gold mb-3">
                {t.footer.contactTitle}
              </h4>
              <div className="mb-3" data-testid="footer-official-email">
                <a
                  href={`mailto:${BUSINESS_CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-agro-gold hover:text-agro-text underline underline-offset-2 transition-colors break-all"
                  data-testid="footer-contact-link"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span>{BUSINESS_CONTACT_EMAIL}</span>
                </a>
              </div>
              {isOwner ? (
                <>
                  <p className="text-xs text-agro-muted leading-relaxed mb-3">
                    Owner Firebase Firestore administration. Manage and sync agricultural catalog records securely.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsFirestoreModalOpen(true)}
                    className="px-3.5 py-2 bg-agro-card hover:bg-agro-hover text-agro-text text-xs font-semibold rounded-xl border border-agro-border hover:border-agro-gold/60 flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Database className="w-3.5 h-3.5 text-agro-gold" />
                    <span>{t.footer.databaseSyncBtn}</span>
                  </button>
                </>
              ) : (
                <p className="text-xs text-agro-muted leading-relaxed">
                  Open agricultural knowledge base for farmers and agriculture students. Database modifications and administrative tools are restricted to verified owners.
                </p>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-agro-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-agro-muted">
            <p>© {new Date().getFullYear()} AgroVya — {t.footer.tagline}</p>
            <p>{t.footer.subtagline}</p>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      {/* 1. Instant Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => {
          setIsSearchOpen(false);
          setSearchInitialQuery('');
        }}
        initialQuery={searchInitialQuery}
        crops={crops}
        horticultureProfiles={horticultureCrops}
        pests={pests}
        diseases={diseases}
        tips={tips}
        onSelectItem={handleSelectSearchResult}
        onSelectCategory={(cat: CropCategory) => {
          navigateToCropsFilter({
            category: cat,
            vegetableSubcategory: 'All',
            showSavedOnly: false,
            resetCropSearch: true,
            scrollBehavior: 'top'
          });
        }}
        onSelectHorticultureCrop={(profile) => openHorticultureCrop(profile)}
      />

      {/* 2. Detailed Crop Profile Modal with 3 Stage Photo Sections & Per-Crop Multi-Photo Gallery */}
      {(() => {
        const activeSelectedCrop = selectedCrop
          ? crops.find(c => c.id === selectedCrop.id) ?? selectedCrop
          : null;
        const activeZoomCrop = zoomState
          ? crops.find(c => c.id === zoomState.crop.id) ?? zoomState.crop
          : null;
        const backLabel = getBackButtonLabel({
          section: currentSection,
          category: selectedCropCategory,
          showSavedOnly
        });

        return (
          <>
            <CropDetailModal
              crop={activeSelectedCrop}
              galleryPhotos={
                activeSelectedCrop
                  ? getCropGallery(activeSelectedCrop, cropPhotosMap, deletedCropPhotoIds)
                  : []
              }
              horticultureProfiles={horticultureCrops}
              onClose={closeCropDetail}
              backLabel={backLabel}
              onZoom={(c, idx = 0) => openCropZoom(c, idx)}
              isOwner={isOwner}
              isSignedIn={Boolean(user)}
              isHydrating={isCatalogHydrating}
              catalogAccessTier={catalogAccessTier}
              isBookmarked={
                activeSelectedCrop
                  ? isCropBookmarked(bookmarkedCropIds, activeSelectedCrop.id)
                  : false
              }
              onToggleBookmark={handleToggleBookmark}
              onOpenHorticultureGuide={(profile) => openHorticultureCrop(profile)}
              onEdit={(c) => {
                commitNavigation(
                  { cropId: null, zoomCropId: null, zoomIndex: 0 },
                  { mode: 'replace', scrollBehavior: 'preserve' }
                );
                setEditEntity({ type: 'crop', data: c });
              }}
              onDelete={(c) => {
                commitNavigation(
                  { cropId: null, zoomCropId: null, zoomIndex: 0 },
                  { mode: 'replace', scrollBehavior: 'preserve' }
                );
                handleDeleteCrop(c);
              }}
              onAddPhotos={handleAddCropPhotos}
              onUpdatePhoto={handleUpdateCropPhoto}
              onDeletePhoto={handleDeleteCropPhoto}
              onRequestUnlock={openAuthModal}
            />

            {/* 2b. Full-Screen Uncropped Crop Photo Zoom & Swipe Carousel Modal */}
            <ImageZoomModal
              isOpen={!!activeZoomCrop}
              imageUrl={activeZoomCrop?.imageUrl || ''}
              title={activeZoomCrop?.commonName || ''}
              subtitle={activeZoomCrop?.scientificName}
              badge={activeZoomCrop ? resolveCropCategory(activeZoomCrop) : undefined}
              photos={
                activeZoomCrop
                  ? getCropGallery(activeZoomCrop, cropPhotosMap, deletedCropPhotoIds).map(p => ({
                      id: p.id,
                      imageUrl: p.imageUrl,
                      caption: p.caption,
                      notes: p.notes
                    }))
                  : []
              }
              initialIndex={zoomState?.initialIndex ?? 0}
              onClose={closeCropZoom}
              onOpenDetails={
                activeZoomCrop && (!activeSelectedCrop || activeSelectedCrop.id !== activeZoomCrop.id)
                  ? () => {
                      const target = activeZoomCrop;
                      commitNavigation(
                        { cropId: target.id, zoomCropId: null, zoomIndex: 0 },
                        { mode: 'replace', scrollBehavior: 'preserve' }
                      );
                    }
                  : undefined
              }
            />
          </>
        );
      })()}

      {/* 3. Owner-Only Firebase Firestore Admin Modal */}
      {isOwner && (
        <FirestoreSyncModal
          isOpen={isFirestoreModalOpen}
          onClose={() => setIsFirestoreModalOpen(false)}
          isOwner={isOwner}
          userEmail={user?.email}
          crops={crops}
          pests={pests}
          diseases={diseases}
          tips={tips}
        />
      )}

      {/* 4. Owner Edit / Add Modal */}
      <EditModal
        isOpen={!!editEntity}
        onClose={() => setEditEntity(null)}
        entity={editEntity}
        onSave={handleSaveEntity}
      />

      {/* 5. User Confirmation Dialog for Destructive Operations & Profile Role Changes */}
      <ConfirmModal
        isOpen={confirmDialog.isOpen}
        title={confirmDialog.title}
        message={confirmDialog.message}
        confirmLabel={confirmDialog.confirmLabel}
        cancelLabel={confirmDialog.cancelLabel}
        isDestructive={confirmDialog.isDestructive}
        onConfirm={confirmDialog.onConfirm}
        onCancel={() => setConfirmDialog(prev => ({ ...prev, isOpen: false }))}
      />

      {/* 5b. Legal, Privacy, Terms & Agricultural/AI Disclaimers Modal */}
      <LegalModal
        activeTab={legalTab}
        onChangeTab={setLegalTab}
        onClose={() => setLegalTab(null)}
      />

      {/* 5c. Branded Login & Registration Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        isSubmitting={isSigningIn}
        errorMessage={authModalError}
        pendingCropName={pendingBookmarkCropRef.current?.commonName || null}
        unlockTitle={unlockModalTitle}
        onClose={() => {
          pendingBookmarkCropRef.current = null;
          pendingUnlockTargetRef.current = null;
          setUnlockModalTitle(null);
          setAuthModalError(null);
          setIsAuthModalOpen(false);
        }}
        onContinueWithGoogle={(role) => void handleSignIn(role)}
        onEmailSignIn={handleEmailSignIn}
        onEmailRegister={handleEmailRegister}
        onResetPassword={handleResetPassword}
      />

      {/* 6. Floating Feedback Toast */}
      {toast && (
        <div 
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 max-w-md animate-in slide-in-from-bottom-5 duration-300 pointer-events-auto"
          role="status"
          aria-live="polite"
        >
          <div className={`p-4 rounded-2xl shadow-xl border flex items-start gap-3 ${
            toast.type === 'success' 
              ? 'bg-agro-card text-agro-text border-agro-gold/60 shadow-black/30' 
              : toast.type === 'error'
              ? 'bg-red-950 text-red-100 border-red-400/50 shadow-black/30'
              : 'bg-agro-surface text-agro-text border-agro-border shadow-black/30'
          }`}>
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />}
            {toast.type === 'info' && <Sparkles className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />}
            <div className="flex-1 text-xs sm:text-sm font-medium leading-snug">
              {toast.message}
            </div>
            <button
              onClick={() => setToast(null)}
              className="p-1 rounded-lg text-agro-muted hover:text-agro-text hover:bg-agro-hover shrink-0 transition-colors cursor-pointer"
              aria-label="Close notification"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      </div>
    </AuthAccessProvider>
  );
}
