import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Upload,
  Stethoscope,
  ArrowLeft,
  Bot,
  AlertTriangle,
  AlertCircle,
  CheckCircle2,
  ShieldAlert,
  Sprout,
  Database,
  Wheat,
  Globe,
  Sparkles,
  X,
  Info
} from 'lucide-react';
import type {
  AiCropDoctorReport,
  AiServiceStatus,
  Crop,
  CropIntelligenceMode,
  SectionType
} from '../types';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslations } from '../utils/i18n';
import { compressImageFile, formatFileSize, validateImageFile } from '../utils/imageUtils';
import { analyzeCropPhotoWithDoctor, fetchAiServiceStatus } from '../services/aiService';
import { BrandLogo } from './BrandLogo';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import type { PendingUnlockTarget } from '../utils/accessControl';

interface AiCropDoctorSectionProps {
  crops: Crop[];
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onSelectCrop: (crop: Crop) => void;
  onNavigate: (section: SectionType) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
}

export const AiCropDoctorSection: React.FC<AiCropDoctorSectionProps> = ({
  crops,
  language,
  onChangeLanguage,
  onSelectCrop,
  onNavigate,
  isSignedIn,
  onRequestUnlock
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? authCtx.isAuthenticated;
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const t = getTranslations(language);
  const [mode, setMode] = useState<CropIntelligenceMode>('disease');
  const [selectedImageUrl, setSelectedImageUrl] = useState<string>('');
  const [selectedMimeType, setSelectedMimeType] = useState<string>('image/jpeg');
  const [imageMetaLabel, setImageMetaLabel] = useState<string>('');
  const [cropHint, setCropHint] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [report, setReport] = useState<AiCropDoctorReport | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [aiStatus, setAiStatus] = useState<AiServiceStatus | null>(null);

  const INTELLIGENCE_MODES: Array<{
    id: CropIntelligenceMode;
    label: string;
    hint: string;
    photoOptional?: boolean;
  }> = [
    {
      id: 'disease',
      label: 'Disease Identifier',
      hint: 'Leaf spots, blights, rusts, wilt or fruit rot photos'
    },
    {
      id: 'pest',
      label: 'Pest Identification',
      hint: 'Insects, caterpillars, aphids, mites or feeding damage'
    },
    {
      id: 'weed',
      label: 'Weed Identification',
      hint: 'Broadleaf, sedge or grassy field weed species'
    },
    {
      id: 'growth_stage',
      label: 'Growth Stage Check',
      hint: 'Identify BBCH / physiological crop growth stage'
    },
    {
      id: 'crop_recommendation',
      label: 'Crop Recommendation',
      hint: 'Enter soil type, season & rainfall notes (photo optional)',
      photoOptional: true
    },
    {
      id: 'crop_health',
      label: 'Crop Health Advisory',
      hint: 'Overall vigour, stress, or yellowing assessment',
      photoOptional: true
    }
  ];

  const activeModeSpec = INTELLIGENCE_MODES.find((m) => m.id === mode) || INTELLIGENCE_MODES[0];
  const canSubmitWithoutPhoto = Boolean(activeModeSpec.photoOptional && (cropHint.trim() || notes.trim()));

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraInputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!effectiveSignedIn) return;
    let mounted = true;
    fetchAiServiceStatus().then((status) => {
      if (mounted && status) setAiStatus(status);
    });
    return () => {
      mounted = false;
      abortControllerRef.current?.abort();
    };
  }, [effectiveSignedIn]);

  const processSelectedFile = async (file: File) => {
    setErrorMsg(null);
    const check = validateImageFile(file);
    if (!check.valid) {
      setErrorMsg(check.error || 'Please choose a valid crop photograph (JPG, PNG, WebP).');
      return;
    }

    try {
      const optimized = await compressImageFile(file, 1024, 1024, 0.82, 480 * 1024);
      setSelectedImageUrl(optimized.dataUrl);
      setSelectedMimeType('image/jpeg');
      setImageMetaLabel(
        `${file.name} • ${optimized.width}×${optimized.height}px • ${formatFileSize(optimized.sizeBytes)}`
      );
      setReport(null);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to prepare the selected photograph.'
      );
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      void processSelectedFile(file);
    }
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      void processSelectedFile(file);
    }
  };

  const handleAnalyzePhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveSignedIn) {
      requestUnlock('signin', {
        type: 'section',
        section: 'crop-doctor',
        title: activeModeSpec.label
      });
      return;
    }
    if ((!selectedImageUrl && !canSubmitWithoutPhoto) || isAnalyzing) return;

    setErrorMsg(null);
    setIsAnalyzing(true);
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const result = await analyzeCropPhotoWithDoctor({
        mode,
        imageData: selectedImageUrl || undefined,
        mimeType: selectedImageUrl ? selectedMimeType : undefined,
        cropName: cropHint.trim(),
        notes: notes.trim(),
        language,
        signal: controller.signal
      });
      setReport(result.report);
      if (result.quota) {
        setAiStatus((prev) => (prev ? { ...prev, quota: result.quota! } : prev));
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to analyze crop photograph right now. Please try again.'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const clearSelectedPhoto = () => {
    if (isAnalyzing) return;
    setSelectedImageUrl('');
    setImageMetaLabel('');
    setReport(null);
    setErrorMsg(null);
  };

  const matchedDbCrops = (report?.groundedRefs?.crops || [])
    .map((ref) => crops.find((c) => c.id === ref.id))
    .filter((c): c is Crop => Boolean(c));

  return (
    <section
      className="py-6 sm:py-10 bg-agro-bg text-agro-text min-h-[78vh]"
      aria-labelledby="crop-doctor-heading"
      data-testid="ai-crop-doctor-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('farmer-dashboard')}
                data-testid="crop-doctor-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-agro-gold" />
                <span>Farmer Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                data-testid="crop-doctor-back-home-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <span>Home</span>
              </button>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 mb-1">
                <BrandLogo size="sm" alt="AgroVya official brand logo" />
                <p className="text-xs font-semibold tracking-wide text-agro-gold">
                  AgroVya · 6-Mode Agricultural Visual Screening &amp; IPM Advisory
                </p>
              </div>
              <h1
                id="crop-doctor-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-agro-text tracking-tight"
              >
                {t.ecosystemHeaders.cropIntelligenceTitle}
              </h1>
              <p className="text-xs sm:text-sm text-agro-muted mt-0.5">
                {t.ecosystemHeaders.cropIntelligenceSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-agro-card border border-agro-border">
              <Globe className="w-4 h-4 text-agro-gold" />
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                aria-label="Diagnostic report language"
                data-testid="crop-doctor-language-select"
                className="bg-agro-card text-xs sm:text-sm font-bold text-agro-text focus:outline-hidden cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((opt) => (
                  <option key={opt.code} value={opt.code} className="bg-agro-card text-agro-text">
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              data-testid="switch-to-ai-assistant-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Bot className="w-4 h-4" />
              <span>Ask AI Assistant</span>
            </button>
          </div>
        </div>

            {/* Always-Visible Scientific Caution Banner */}
            <div
              className="rounded-2xl p-4 bg-agro-gold/15 border border-agro-gold/45 text-agro-text flex items-start gap-3"
              data-testid="crop-doctor-disclaimer-banner"
            >
              <AlertTriangle className="w-5 h-5 text-agro-gold shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm leading-relaxed">
                <p className="font-bold text-agro-text">
                  Preliminary Visual Screening — Not 100% Diagnostic Certainty
                </p>
                <p className="text-agro-muted mt-0.5">
                  Image analysis helps spot visible symptoms, but fungal spots, bacterial blights, viral mosaics, and nutrient deficiencies can look alike in photographs. Always confirm with a local agronomist, Krishi Vigyan Kendra (KVK), or agricultural pathology lab before applying targeted chemical treatments.
                </p>
              </div>
            </div>

            {/* 6-Mode Intelligence Selector */}
            <div
              className="bg-agro-card rounded-2xl p-3 border border-agro-border grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
              role="tablist"
              aria-label="Crop Intelligence Mode"
              data-testid="crop-intelligence-modes"
            >
              {INTELLIGENCE_MODES.map((m) => {
                const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={active}
                disabled={isAnalyzing}
                onClick={() => {
                  setMode(m.id);
                  setErrorMsg(null);
                }}
                data-testid={`crop-intel-mode-${m.id}`}
                className={`px-3 py-2.5 rounded-xl text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-agro-gold text-agro-bg border-agro-gold'
                    : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                }`}
              >
                <span className="text-xs font-bold block leading-snug">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Guest Preview vs Full AI Screening Workspace */}
        {!effectiveSignedIn ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start" data-testid="crop-doctor-guest-preview">
            <div className="lg:col-span-5 bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-6 space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                  Active Screening Mode Preview
                </p>
                <h2 className="font-display text-xl font-bold text-agro-text mt-1">
                  {activeModeSpec.label}
                </h2>
                <p className="text-xs sm:text-sm text-agro-muted mt-1 leading-relaxed">
                  {activeModeSpec.hint}
                </p>
              </div>
              <div className="grid grid-cols-1 gap-2.5 text-xs">
                <div className="p-3 rounded-2xl bg-agro-surface border border-agro-border">
                  <p className="font-bold text-agro-gold">1. Visual &amp; Field Input</p>
                  <p className="text-agro-muted mt-0.5">Upload foliar lesions, insect damage, or weed specimens with optional crop context.</p>
                </div>
                <div className="p-3 rounded-2xl bg-agro-surface border border-agro-border">
                  <p className="font-bold text-agro-gold">2. Grounded AgroVya Matching</p>
                  <p className="text-agro-muted mt-0.5">Cross-references visible symptoms with verified AgroVya pest, disease, and crop profiles.</p>
                </div>
                <div className="p-3 rounded-2xl bg-agro-surface border border-agro-border">
                  <p className="font-bold text-agro-gold">3. IPM &amp; Preventive Guidance</p>
                  <p className="text-agro-muted mt-0.5">Structured causes, management actions, and preventive measures in English, हिंदी, or मराठी.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <UnlockKnowledgePrompt
                contextLabel={`Crop Intelligence · ${activeModeSpec.label}`}
                testId="crop-doctor-unlock-prompt"
                onLoginClick={() =>
                  requestUnlock('signin', {
                    type: 'section',
                    section: 'crop-doctor',
                    title: activeModeSpec.label
                  })
                }
                onCreateAccountClick={() =>
                  requestUnlock('register', {
                    type: 'section',
                    section: 'crop-doctor',
                    title: activeModeSpec.label
                  })
                }
              />
            </div>
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Photo Capture & Context Form */}
          <form
            onSubmit={handleAnalyzePhoto}
            className="lg:col-span-5 bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-6 space-y-5 shadow-2xs"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-agro-text">
                1. {activeModeSpec.label}
              </h2>
              <p className="text-xs text-agro-muted mt-0.5">
                {activeModeSpec.hint}
              </p>
            </div>

            {/* Hidden inputs */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              data-testid="crop-doctor-file-input"
            />
            <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              className="hidden"
              data-testid="crop-doctor-camera-input"
            />

            {!selectedImageUrl ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`rounded-2xl border-2 border-dashed p-6 sm:p-8 text-center transition-colors ${
                  isDragging
                    ? 'border-agro-gold bg-agro-hover/60'
                    : 'border-agro-border bg-agro-surface'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-agro-card border border-agro-border text-agro-gold flex items-center justify-center mx-auto mb-3">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-agro-text">
                  Drag &amp; drop a crop photo here
                </p>
                <p className="text-xs text-agro-muted mt-1 mb-4">
                  Supports JPG, PNG, WebP (auto-compressed securely before analysis)
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    data-testid="crop-doctor-upload-btn"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    data-testid="crop-doctor-camera-btn"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Camera className="w-4 h-4 text-agro-gold" />
                    <span>Capture Camera</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="relative rounded-2xl overflow-hidden bg-agro-surface border border-agro-border">
                  <img
                    src={selectedImageUrl}
                    alt="Uploaded crop specimen for AI screening"
                    className="w-full max-h-72 object-contain mx-auto"
                    data-testid="crop-doctor-preview-img"
                  />
                  <button
                    type="button"
                    onClick={clearSelectedPhoto}
                    disabled={isAnalyzing}
                    aria-label="Remove selected crop photo"
                    className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-agro-bg/90 hover:bg-agro-hover text-agro-text border border-agro-border shadow-xs cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {imageMetaLabel && (
                  <p className="text-[11px] font-medium text-agro-muted truncate px-1">
                    {imageMetaLabel}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isAnalyzing}
                    className="px-3 py-1.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Choose Another Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    disabled={isAnalyzing}
                    className="px-3 py-1.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
                  >
                    Retake Photo
                  </button>
                </div>
              </div>
            )}

            {/* Optional Crop & Symptom Context */}
            <div className="space-y-3 pt-1">
              <div>
                <label
                  htmlFor="crop-doctor-crop-hint"
                  className="block text-xs font-bold text-agro-muted mb-1"
                >
                  Crop Name (Optional — improves database matching)
                </label>
                <input
                  id="crop-doctor-crop-hint"
                  type="text"
                  list="agrovya-crop-names"
                  value={cropHint}
                  onChange={(e) => setCropHint(e.target.value)}
                  maxLength={100}
                  disabled={isAnalyzing}
                  placeholder="e.g., Wheat, Tomato, Soybean, Cotton..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border focus:border-agro-gold text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden"
                />
                <datalist id="agrovya-crop-names">
                  {crops.slice(0, 120).map((c) => (
                    <option key={c.id} value={c.commonName} />
                  ))}
                </datalist>
              </div>

              <div>
                <label
                  htmlFor="crop-doctor-notes"
                  className="block text-xs font-bold text-agro-muted mb-1"
                >
                  Field Symptoms or Growth Stage Notes (Optional)
                </label>
                <textarea
                  id="crop-doctor-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  maxLength={600}
                  disabled={isAnalyzing}
                  placeholder="e.g., Brown lesions on lower leaves appearing after humidity/rain, 40 days after sowing..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-agro-surface border border-agro-border focus:border-agro-gold text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden resize-none"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                data-testid="crop-doctor-error"
                className="rounded-2xl p-3.5 bg-red-950/60 border border-red-400/45 text-red-100 flex items-start gap-2.5 text-xs sm:text-sm"
              >
                <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={(!selectedImageUrl && !canSubmitWithoutPhoto) || isAnalyzing}
              data-testid="crop-doctor-analyze-btn"
              className="w-full py-3 px-5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-50 text-agro-bg text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
              <span>
                {isAnalyzing
                  ? 'Running Crop Intelligence...'
                  : activeModeSpec.photoOptional && !selectedImageUrl
                    ? `Run ${activeModeSpec.label}`
                    : `Analyze (${activeModeSpec.label})`}
              </span>
            </button>

            {aiStatus && (
              <p className="text-[11px] text-center text-agro-muted">
                Images are analyzed transiently in memory and never stored in public logs • {aiStatus.quota.remainingDaily} daily checks remaining
              </p>
            )}
          </form>

          {/* Right: Structured Diagnostic Report */}
          <div className="lg:col-span-7 space-y-5">
            {isAnalyzing ? (
              <div
                className="bg-agro-card rounded-3xl border border-agro-border p-6 sm:p-8 space-y-4"
                data-testid="crop-doctor-loading"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center">
                    <Sparkles className="w-5 h-5 animate-spin" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-agro-text">
                      Inspecting Visible Symptoms...
                    </h2>
                    <p className="text-xs text-agro-muted">
                      Checking foliar patterns against AgroVya pest, disease &amp; crop records.
                    </p>
                  </div>
                </div>
                <div className="space-y-2.5 pt-2">
                  <div className="h-3 bg-agro-border rounded w-3/4 animate-pulse" />
                  <div className="h-3 bg-agro-border rounded w-full animate-pulse" />
                  <div className="h-3 bg-agro-border rounded w-5/6 animate-pulse" />
                </div>
              </div>
            ) : !report ? (
              <div className="bg-agro-card rounded-3xl border border-agro-border p-6 sm:p-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mx-auto">
                  <Sprout className="w-7 h-7" />
                </div>
                <div className="max-w-lg mx-auto space-y-1.5">
                  <h2 className="font-display text-xl font-bold text-agro-text">
                    Upload a Crop Photo to Begin Screening
                  </h2>
                  <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                    Once analyzed, you will see visible symptoms observed, possible diseases, pests, or nutrient deficiencies, likely causes, integrated management steps, preventive advice, and matching AgroVya crop profiles.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left text-xs">
                  <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                    <p className="font-bold text-agro-gold">Sharp Focus</p>
                    <p className="text-agro-muted mt-0.5">Frame the leaf lesions, spots, or insects clearly in natural light.</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                    <p className="font-bold text-agro-gold">Add Crop Hint</p>
                    <p className="text-agro-muted mt-0.5">Selecting your crop links exact AgroVya pest &amp; disease data.</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-agro-surface border border-agro-border">
                    <p className="font-bold text-agro-gold">Field Confirmation</p>
                    <p className="text-agro-muted mt-0.5">Use results alongside an agronomist or KVK verification.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5" data-testid="crop-doctor-report">
                {/* Report Overview Card */}
                <div className="bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-agro-border">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-agro-gold">
                        Visual Screening Assessment
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                        {report.cropIdentified}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-agro-gold/15 border border-agro-gold/40 text-agro-gold text-xs font-bold self-start">
                      <Info className="w-3.5 h-3.5 text-agro-gold" />
                      <span>Screening Aid — Verify with Expert</span>
                    </span>
                  </div>

                  <p className="text-sm text-agro-text/95 leading-relaxed">
                    {report.overallObservation}
                  </p>

                  {report.visibleSymptoms.length > 0 && (
                    <div className="bg-agro-surface rounded-2xl p-4 border border-agro-border space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-agro-gold">
                        Visible Symptoms Observed
                      </h3>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-agro-muted marker:text-agro-gold">
                        {report.visibleSymptoms.map((sym, i) => (
                          <li key={i}>{sym}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Possible Conditions (Diseases / Pests / Nutrient Deficiencies) */}
                {report.possibleConditions.length > 0 && (
                  <div className="bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-6 space-y-3">
                    <h3 className="font-display text-lg font-bold text-agro-text">
                      Possible Diseases, Pests &amp; Nutrient Deficiencies
                    </h3>
                    <div className="space-y-3">
                      {report.possibleConditions.map((cond, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl p-4 bg-agro-surface border border-agro-border space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold text-sm sm:text-base text-agro-gold">
                              {cond.name}
                            </p>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="px-2.5 py-0.5 rounded-lg bg-agro-card border border-agro-border font-bold text-agro-text">
                                {cond.category}
                              </span>
                              <span className="text-agro-muted font-semibold">
                                {cond.likelihood}
                              </span>
                            </div>
                          </div>
                          {cond.reasoning && (
                            <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">
                              {cond.reasoning}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Causes, Management & Prevention */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {report.possibleCauses.length > 0 && (
                    <div className="bg-agro-card rounded-2xl border border-agro-border p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-agro-text flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-agro-gold" />
                        <span>Possible Causes</span>
                      </h3>
                      <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-agro-muted marker:text-agro-gold">
                        {report.possibleCauses.map((cause, idx) => (
                          <li key={idx}>{cause}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {report.managementPractices.length > 0 && (
                    <div className="bg-agro-card rounded-2xl border border-agro-border p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-agro-text flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-agro-gold" />
                        <span>Suggested Management Practices</span>
                      </h3>
                      <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-agro-muted marker:text-agro-gold">
                        {report.managementPractices.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {report.preventiveMeasures.length > 0 && (
                  <div className="bg-agro-card rounded-2xl border border-agro-border p-5 space-y-2.5">
                    <h3 className="text-sm font-bold text-agro-gold">
                      Preventive Measures for Future Crop Cycles
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-agro-muted marker:text-agro-gold">
                      {report.preventiveMeasures.map((prev, idx) => (
                        <li key={idx}>{prev}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Grounded AgroVya DB Matches */}
                {matchedDbCrops.length > 0 && (
                  <div className="bg-agro-card rounded-2xl border border-agro-border p-5 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-agro-gold flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-agro-gold" />
                      <span>Matching AgroVya Crop Records</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchedDbCrops.map((crop) => (
                        <button
                          key={crop.id}
                          type="button"
                          onClick={() => onSelectCrop(crop)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Wheat className="w-4 h-4 text-agro-gold" />
                          <span>Open {crop.commonName} Profile</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Uncertainty & Expert Confirmation Notice */}
                <div className="rounded-2xl p-4 sm:p-5 bg-agro-gold/15 border border-agro-gold/45 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-agro-gold flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Uncertainty &amp; Expert Confirmation Notice</span>
                  </p>
                  <p className="text-xs sm:text-sm text-agro-text/90 leading-relaxed">
                    {report.uncertaintyAndExpertNote}
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('ai-assistant')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5" />
                      <span>Ask Follow-Up Questions in AI Assistant</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
