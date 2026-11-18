import React, { useState } from 'react';
import {
  X,
  Database,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ShieldCheck,
  CloudUpload,
  Lock
} from 'lucide-react';
import firebaseConfig from '../../firebase-applet-config.json';
import { Crop, Pest, Disease, FarmingTip } from '../types';
import {
  validateFirestoreConnection,
  syncCatalogToFirestore,
  isFirestoreQuotaExhausted,
  FirestoreSyncSummary
} from '../services/firestore';
import { PRIMARY_OWNER_EMAIL, BUSINESS_CONTACT_EMAIL } from '../services/auth';

interface FirestoreSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  isOwner: boolean;
  userEmail?: string | null;
  crops: Crop[];
  pests: Pest[];
  diseases: Disease[];
  tips: FarmingTip[];
}

export const FirestoreSyncModal: React.FC<FirestoreSyncModalProps> = ({
  isOpen,
  onClose,
  isOwner,
  userEmail,
  crops,
  pests,
  diseases,
  tips
}) => {
  const [isTesting, setIsTesting] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [connectionState, setConnectionState] = useState<'idle' | 'ok' | 'degraded'>('idle');
  const [summary, setSummary] = useState<FirestoreSyncSummary | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const projectId = (firebaseConfig as { projectId?: string }).projectId || 'gen-lang-client-0050314201';
  const databaseId =
    (firebaseConfig as { firestoreDatabaseId?: string }).firestoreDatabaseId || '(default)';

  const handleTestConnection = async () => {
    setErrorMsg(null);
    setIsTesting(true);
    try {
      const ok = await validateFirestoreConnection();
      setConnectionState(ok && !isFirestoreQuotaExhausted() ? 'ok' : 'degraded');
    } catch (err: any) {
      setConnectionState('degraded');
      setErrorMsg(err?.message || 'Unable to verify Firestore connectivity right now.');
    } finally {
      setIsTesting(false);
    }
  };

  const handleSyncCatalog = async () => {
    if (!isOwner) return;
    setErrorMsg(null);
    setSummary(null);
    setIsSyncing(true);
    try {
      const result = await syncCatalogToFirestore(crops, pests, diseases, tips);
      setSummary(result);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Failed to synchronize agricultural records to Firestore.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Firebase Firestore Database Administration"
    >
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl border border-stone-200 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#174D35] text-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center">
              <Database className="w-5 h-5 text-[#D9A441]" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold leading-tight">
                Firebase Firestore Administration
              </h2>
              <p className="text-xs text-[#F5F3E8]/80">
                Primary cloud database &amp; owner catalog synchronization
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {!isOwner ? (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3">
              <Lock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div className="text-xs sm:text-sm text-amber-900 space-y-1">
                <p className="font-bold">Owner Authorization Required</p>
                <p>
                  Only verified AgroVya owner accounts ({PRIMARY_OWNER_EMAIL} or {BUSINESS_CONTACT_EMAIL}) can synchronize or modify Firestore catalog records.
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Project & Auth Metadata */}
              <div className="p-4 rounded-2xl bg-[#F5F3E8] border border-[#E5E8DD] space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#174D35]">
                    <ShieldCheck className="w-4 h-4 text-[#72A85B]" />
                    Verified Owner Session
                  </span>
                  <span className="text-xs font-mono text-[#26352D]/80 truncate">{userEmail}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-white border border-[#E5E8DD]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                      GCP / Firebase Project
                    </span>
                    <span className="font-mono font-semibold text-stone-800 break-all">
                      {projectId}
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-[#E5E8DD]">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400 block">
                      Firestore Database ID
                    </span>
                    <span className="font-mono font-semibold text-stone-800 break-all">
                      {databaseId}
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Catalog Counts */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                  <p className="text-xl font-extrabold text-emerald-900">{crops.length}</p>
                  <p className="text-[11px] font-semibold text-emerald-700">Crops</p>
                </div>
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-center">
                  <p className="text-xl font-extrabold text-amber-900">{pests.length}</p>
                  <p className="text-[11px] font-semibold text-amber-700">Pests</p>
                </div>
                <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-center">
                  <p className="text-xl font-extrabold text-rose-900">{diseases.length}</p>
                  <p className="text-[11px] font-semibold text-rose-700">Diseases</p>
                </div>
                <div className="p-3 rounded-2xl bg-sky-50 border border-sky-200 text-center">
                  <p className="text-xl font-extrabold text-sky-900">{tips.length}</p>
                  <p className="text-[11px] font-semibold text-sky-700">Farming Tips</p>
                </div>
              </div>

              {/* Status feedback */}
              {connectionState === 'ok' && (
                <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900 flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Firestore database connection verified and active.</span>
                </div>
              )}

              {connectionState === 'degraded' && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    {isFirestoreQuotaExhausted()
                      ? 'Firestore daily free-tier read quota reached for this session; local server catalog and IndexedDB persistence remain active.'
                      : 'Firestore network check returned a fallback state; changes continue syncing locally and via server catalog.'}
                  </span>
                </div>
              )}

              {summary && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-950 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-emerald-800">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>
                      {summary.stoppedByQuota
                        ? 'Partial Firestore Sync Completed (Quota Cap Reached)'
                        : 'Firestore Catalog Sync Complete'}
                    </span>
                  </div>
                  <p>
                    Upserted {summary.cropsSynced} crops, {summary.pestsSynced} pests,{' '}
                    {summary.diseasesSynced} diseases, and {summary.tipsSynced} farming guides to Firestore.
                  </p>
                </div>
              )}

              {errorMsg && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-800 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={isTesting || isSyncing}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <RefreshCw className={`w-4 h-4 ${isTesting ? 'animate-spin' : ''}`} />
                  <span>{isTesting ? 'Checking Connection...' : 'Verify Firestore Health'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleSyncCatalog}
                  disabled={isSyncing || isTesting}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
                >
                  <CloudUpload className="w-4 h-4 text-[#D9A441]" />
                  <span>{isSyncing ? 'Syncing to Firestore...' : 'Push Full Catalog to Firestore'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
