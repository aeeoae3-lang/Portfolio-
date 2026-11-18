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

interface AiCropDoctorSectionProps {
  crops: Crop[];
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onSelectCrop: (crop: Crop) => void;
  onNavigate: (section: SectionType) => void;
}

export const AiCropDoctorSection: React.FC<AiCropDoctorSectionProps> = ({
  crops,
  language,
  onChangeLanguage,
  onSelectCrop,
  onNavigate
}) => {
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
    let mounted = true;
    fetchAiServiceStatus().then((status) => {
      if (mounted && status) setAiStatus(status);
    });
    return () => {
      mounted = false;
      abortControllerRef.current?.abort();
    };
  }, []);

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
      className="py-6 sm:py-10 bg-[#F5F3E8] min-h-[78vh]"
      aria-labelledby="crop-doctor-heading"
      data-testid="ai-crop-doctor-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mt-0.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-[#174D35] text-[#174D35] hover:text-white border border-[#E5E8DD] text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Home</span>
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#72A85B]">
                6-Mode Crop Intelligence &amp; Visual Screening
              </p>
              <h1
                id="crop-doctor-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-[#26352D] tracking-tight"
              >
                {t.ecosystemHeaders.cropIntelligenceTitle}
              </h1>
              <p className="text-xs sm:text-sm text-[#26352D]/75 mt-0.5">
                {t.ecosystemHeaders.cropIntelligenceSubtitle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E5E8DD]">
              <Globe className="w-4 h-4 text-[#174D35]" />
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                aria-label="Diagnostic report language"
                data-testid="crop-doctor-language-select"
                className="bg-transparent text-xs sm:text-sm font-bold text-[#26352D] focus:outline-hidden cursor-pointer"
              >
                {SUPPORTED_LANGUAGES.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.nativeLabel}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('ai-assistant')}
              data-testid="switch-to-ai-assistant-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Bot className="w-4 h-4 text-[#D9A441]" />
              <span>Ask AI Assistant</span>
            </button>
          </div>
        </div>

        {/* Always-Visible Scientific Caution Banner */}
        <div
          className="rounded-2xl p-4 bg-[#D9A441]/15 border border-[#D9A441]/50 text-[#26352D] flex items-start gap-3"
          data-testid="crop-doctor-disclaimer-banner"
        >
          <AlertTriangle className="w-5 h-5 text-[#9a6b15] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <p className="font-bold text-[#26352D]">
              Preliminary Visual Screening — Not 100% Diagnostic Certainty
            </p>
            <p className="text-[#26352D]/85 mt-0.5">
              Image analysis helps spot visible symptoms, but fungal spots, bacterial blights, viral mosaics, and nutrient deficiencies can look alike in photographs. Always confirm with a local agronomist, Krishi Vigyan Kendra (KVK), or agricultural pathology lab before applying targeted chemical treatments.
            </p>
          </div>
        </div>

        {/* 6-Mode Intelligence Selector */}
        <div
          className="bg-white rounded-2xl p-3 border border-[#E5E8DD] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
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
                    ? 'bg-[#174D35] text-white border-[#174D35]'
                    : 'bg-[#F5F3E8]/70 text-[#26352D] border-[#E5E8DD] hover:border-[#72A85B]'
                }`}
              >
                <span className="text-xs font-bold block leading-snug">{m.label}</span>
              </button>
            );
          })}
        </div>

        {/* Two-Column Workspace: Left Upload/Capture Form + Right Structured Report */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Photo Capture & Context Form */}
          <form
            onSubmit={handleAnalyzePhoto}
            className="lg:col-span-5 bg-white rounded-3xl border border-[#E5E8DD] p-5 sm:p-6 space-y-5 shadow-2xs"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-[#26352D]">
                1. {activeModeSpec.label}
              </h2>
              <p className="text-xs text-[#26352D]/70 mt-0.5">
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
                    ? 'border-[#174D35] bg-[#174D35]/5'
                    : 'border-[#E5E8DD] bg-[#F5F3E8]/70'
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-[#174D35]/10 text-[#174D35] flex items-center justify-center mx-auto mb-3">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <p className="text-sm font-bold text-[#26352D]">
                  Drag &amp; drop a crop photo here
                </p>
                <p className="text-xs text-[#26352D]/65 mt-1 mb-4">
                  Supports JPG, PNG, WebP (auto-compressed securely before analysis)
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    data-testid="crop-doctor-upload-btn"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Upload Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    data-testid="crop-doctor-camera-btn"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white hover:bg-[#E5E8DD]/50 text-[#174D35] border border-[#E5E8DD] text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Camera</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="relative rounded-2xl overflow-hidden bg-[#F5F3E8] border border-[#E5E8DD]">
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
                    className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-white/95 hover:bg-white text-[#26352D] border border-[#E5E8DD] shadow-xs cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                {imageMetaLabel && (
                  <p className="text-[11px] font-medium text-[#26352D]/65 truncate px-1">
                    {imageMetaLabel}
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isAnalyzing}
                    className="px-3 py-1.5 rounded-xl bg-[#F5F3E8] hover:bg-[#E5E8DD]/60 text-[#174D35] border border-[#E5E8DD] text-xs font-bold cursor-pointer"
                  >
                    Choose Another Photo
                  </button>
                  <button
                    type="button"
                    onClick={() => cameraInputRef.current?.click()}
                    disabled={isAnalyzing}
                    className="px-3 py-1.5 rounded-xl bg-[#F5F3E8] hover:bg-[#E5E8DD]/60 text-[#174D35] border border-[#E5E8DD] text-xs font-bold cursor-pointer"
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
                  className="block text-xs font-bold text-[#26352D] mb-1"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] focus:border-[#174D35] focus:bg-white text-sm text-[#26352D] focus:outline-hidden"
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
                  className="block text-xs font-bold text-[#26352D] mb-1"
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
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F3E8]/70 border border-[#E5E8DD] focus:border-[#174D35] focus:bg-white text-sm text-[#26352D] focus:outline-hidden resize-none"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                data-testid="crop-doctor-error"
                className="rounded-2xl p-3.5 bg-red-50 border border-red-200 text-red-900 flex items-start gap-2.5 text-xs sm:text-sm"
              >
                <AlertCircle className="w-4 h-4 text-red-700 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={(!selectedImageUrl && !canSubmitWithoutPhoto) || isAnalyzing}
              data-testid="crop-doctor-analyze-btn"
              className="w-full py-3 px-5 rounded-xl bg-[#174D35] hover:bg-[#103826] disabled:opacity-50 text-white text-sm font-bold transition-colors flex items-center justify-center gap-2 cursor-pointer"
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
              <p className="text-[11px] text-center text-[#26352D]/60">
                Images are analyzed transiently in memory and never stored in public logs • {aiStatus.quota.remainingDaily} daily checks remaining
              </p>
            )}
          </form>

          {/* Right: Structured Diagnostic Report */}
          <div className="lg:col-span-7 space-y-5">
            {isAnalyzing ? (
              <div
                className="bg-white rounded-3xl border border-[#E5E8DD] p-6 sm:p-8 space-y-4"
                data-testid="crop-doctor-loading"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#174D35] text-[#D9A441] flex items-center justify-center">
                    <Sparkles className="w-5 h-5 animate-spin" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-[#26352D]">
                      Inspecting Visible Symptoms...
                    </h2>
                    <p className="text-xs text-[#26352D]/70">
                      Checking foliar patterns against AgroVya pest, disease &amp; crop records.
                    </p>
                  </div>
                </div>
                <div className="space-y-2.5 pt-2">
                  <div className="h-3 bg-[#E5E8DD] rounded w-3/4 animate-pulse" />
                  <div className="h-3 bg-[#E5E8DD] rounded w-full animate-pulse" />
                  <div className="h-3 bg-[#E5E8DD] rounded w-5/6 animate-pulse" />
                </div>
              </div>
            ) : !report ? (
              <div className="bg-white rounded-3xl border border-[#E5E8DD] p-6 sm:p-10 text-center space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#72A85B]/15 text-[#174D35] flex items-center justify-center mx-auto">
                  <Sprout className="w-7 h-7" />
                </div>
                <div className="max-w-lg mx-auto space-y-1.5">
                  <h2 className="font-display text-xl font-bold text-[#26352D]">
                    Upload a Crop Photo to Begin Screening
                  </h2>
                  <p className="text-xs sm:text-sm text-[#26352D]/75 leading-relaxed">
                    Once analyzed, you will see visible symptoms observed, possible diseases, pests, or nutrient deficiencies, likely causes, integrated management steps, preventive advice, and matching AgroVya crop profiles.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-left text-xs">
                  <div className="p-3.5 rounded-2xl bg-[#F5F3E8] border border-[#E5E8DD]">
                    <p className="font-bold text-[#174D35]">Sharp Focus</p>
                    <p className="text-[#26352D]/70 mt-0.5">Frame the leaf lesions, spots, or insects clearly in natural light.</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F5F3E8] border border-[#E5E8DD]">
                    <p className="font-bold text-[#174D35]">Add Crop Hint</p>
                    <p className="text-[#26352D]/70 mt-0.5">Selecting your crop links exact AgroVya pest &amp; disease data.</p>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-[#F5F3E8] border border-[#E5E8DD]">
                    <p className="font-bold text-[#174D35]">Field Confirmation</p>
                    <p className="text-[#26352D]/70 mt-0.5">Use results alongside an agronomist or KVK verification.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5" data-testid="crop-doctor-report">
                {/* Report Overview Card */}
                <div className="bg-white rounded-3xl border border-[#E5E8DD] p-5 sm:p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#E5E8DD]">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#72A85B]">
                        Visual Screening Assessment
                      </p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#26352D]">
                        {report.cropIdentified}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#D9A441]/20 text-[#26352D] text-xs font-bold self-start">
                      <Info className="w-3.5 h-3.5 text-[#9a6b15]" />
                      <span>Screening Aid — Verify with Expert</span>
                    </span>
                  </div>

                  <p className="text-sm text-[#26352D]/90 leading-relaxed">
                    {report.overallObservation}
                  </p>

                  {report.visibleSymptoms.length > 0 && (
                    <div className="bg-[#F5F3E8] rounded-2xl p-4 border border-[#E5E8DD] space-y-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#174D35]">
                        Visible Symptoms Observed
                      </h3>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#26352D]/85 marker:text-[#72A85B]">
                        {report.visibleSymptoms.map((sym, i) => (
                          <li key={i}>{sym}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Possible Conditions (Diseases / Pests / Nutrient Deficiencies) */}
                {report.possibleConditions.length > 0 && (
                  <div className="bg-white rounded-3xl border border-[#E5E8DD] p-5 sm:p-6 space-y-3">
                    <h3 className="font-display text-lg font-bold text-[#26352D]">
                      Possible Diseases, Pests &amp; Nutrient Deficiencies
                    </h3>
                    <div className="space-y-3">
                      {report.possibleConditions.map((cond, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl p-4 bg-[#F5F3E8]/80 border border-[#E5E8DD] space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-bold text-sm sm:text-base text-[#174D35]">
                              {cond.name}
                            </p>
                            <div className="flex items-center gap-2 text-xs">
                              <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#E5E8DD] font-bold text-[#26352D]">
                                {cond.category}
                              </span>
                              <span className="text-[#26352D]/75 font-semibold">
                                {cond.likelihood}
                              </span>
                            </div>
                          </div>
                          {cond.reasoning && (
                            <p className="text-xs sm:text-sm text-[#26352D]/85 leading-relaxed">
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
                    <div className="bg-white rounded-2xl border border-[#E5E8DD] p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-[#174D35] flex items-center gap-2">
                        <ShieldAlert className="w-4 h-4 text-[#D9A441]" />
                        <span>Possible Causes</span>
                      </h3>
                      <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[#26352D]/85 marker:text-[#D9A441]">
                        {report.possibleCauses.map((cause, idx) => (
                          <li key={idx}>{cause}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {report.managementPractices.length > 0 && (
                    <div className="bg-white rounded-2xl border border-[#E5E8DD] p-5 space-y-2.5">
                      <h3 className="text-sm font-bold text-[#174D35] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#72A85B]" />
                        <span>Suggested Management Practices</span>
                      </h3>
                      <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[#26352D]/85 marker:text-[#72A85B]">
                        {report.managementPractices.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {report.preventiveMeasures.length > 0 && (
                  <div className="bg-white rounded-2xl border border-[#E5E8DD] p-5 space-y-2.5">
                    <h3 className="text-sm font-bold text-[#174D35]">
                      Preventive Measures for Future Crop Cycles
                    </h3>
                    <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#26352D]/85 marker:text-[#72A85B]">
                      {report.preventiveMeasures.map((prev, idx) => (
                        <li key={idx}>{prev}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Grounded AgroVya DB Matches */}
                {matchedDbCrops.length > 0 && (
                  <div className="bg-white rounded-2xl border border-[#E5E8DD] p-5 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#174D35] flex items-center gap-1.5">
                      <Database className="w-4 h-4 text-[#72A85B]" />
                      <span>Matching AgroVya Crop Records</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {matchedDbCrops.map((crop) => (
                        <button
                          key={crop.id}
                          type="button"
                          onClick={() => onSelectCrop(crop)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F3E8] hover:bg-[#174D35] text-[#174D35] hover:text-white border border-[#E5E8DD] text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Wheat className="w-4 h-4" />
                          <span>Open {crop.commonName} Profile</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Uncertainty & Expert Confirmation Notice */}
                <div className="rounded-2xl p-4 sm:p-5 bg-[#D9A441]/15 border border-[#D9A441]/55 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8c5f0f] flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Uncertainty &amp; Expert Confirmation Notice</span>
                  </p>
                  <p className="text-xs sm:text-sm text-[#26352D]/90 leading-relaxed">
                    {report.uncertaintyAndExpertNote}
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onNavigate('ai-assistant')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5 text-[#D9A441]" />
                      <span>Ask Follow-Up Questions in AI Assistant</span>
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
