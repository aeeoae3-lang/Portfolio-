import React, { useEffect, useState } from 'react';
import {
  X,
  Database,
  ExternalLink,
  RefreshCw,
  PlusCircle,
  CheckCircle,
  AlertCircle,
  FileSpreadsheet,
  Lock,
  ShieldCheck
} from 'lucide-react';
import { Crop, Pest, Disease, FarmingTip } from '../types';
import {
  connectAgroVyaSpreadsheet,
  createAgroVyaSpreadsheet,
  fetchAllSheetData,
  getServerSheetsStatus,
  pushFullDataToSheet
} from '../services/sheets';
import { requestOwnerSheetsAccessToken } from '../services/auth';

interface GoogleSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  accessToken: string | null;
  onAccessTokenUpdated?: (token: string) => void;
  spreadsheetId: string | null;
  onSpreadsheetConnected: (id: string) => void;
  onDataLoadedFromSheet: (data: { crops: Crop[]; pests: Pest[]; diseases: Disease[]; tips: FarmingTip[] }) => void;
  isOwner: boolean;
  userEmail?: string | null;
}

export const GoogleSheetModal: React.FC<GoogleSheetModalProps> = ({
  isOpen,
  onClose,
  accessToken,
  onAccessTokenUpdated,
  spreadsheetId,
  onSpreadsheetConnected,
  onDataLoadedFromSheet,
  isOwner,
  userEmail
}) => {
  const [inputSheetId, setInputSheetId] = useState(spreadsheetId || '');
  const [hasServerServiceAccount, setHasServerServiceAccount] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!isOpen || !isOwner) return;
    let active = true;
    getServerSheetsStatus()
      .then(status => {
        if (!active) return;
        setHasServerServiceAccount(Boolean(status.hasServerServiceAccount));
        if (status.spreadsheetId) {
          setInputSheetId(status.spreadsheetId);
          onSpreadsheetConnected(status.spreadsheetId);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [isOpen, isOwner]);

  // Strict Owner-only gate: never render private Google Sheets controls for Farmers, Students, or public visitors
  if (!isOpen || !isOwner) return null;

  const ensureOwnerGoogleToken = async (): Promise<string | null> => {
    if (hasServerServiceAccount) {
      return accessToken;
    }
    if (accessToken && accessToken.trim()) {
      return accessToken;
    }
    const freshToken = await requestOwnerSheetsAccessToken();
    if (onAccessTokenUpdated) {
      onAccessTokenUpdated(freshToken);
    }
    return freshToken;
  };

  const handleCreateNewSheet = async () => {
    setIsLoading(true);
    setStatusMessage(null);
    try {
      const token = await ensureOwnerGoogleToken();
      const res = await createAgroVyaSpreadsheet(token);
      onSpreadsheetConnected(res.spreadsheetId);
      setInputSheetId(res.spreadsheetId);
      setStatusMessage({
        type: 'success',
        text: 'Successfully created private "AgroVya Agriculture Database" via secure backend proxy!'
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err.message || 'Failed to create private spreadsheet.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleConnectExisting = async () => {
    if (!inputSheetId.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter a valid Google Spreadsheet ID or URL.' });
      return;
    }

    setIsLoading(true);
    setStatusMessage(null);
    try {
      const token = await ensureOwnerGoogleToken();
      const result = await connectAgroVyaSpreadsheet(token, inputSheetId.trim());
      onSpreadsheetConnected(result.spreadsheetId);
      setInputSheetId(result.spreadsheetId);
      if (result.data.crops.length > 0 || result.data.pests.length > 0) {
        onDataLoadedFromSheet(result.data);
      }
      setStatusMessage({
        type: 'success',
        text: `Connected privately on server! Synced ${result.data.crops.length} crops, ${result.data.pests.length} pests, and ${result.data.diseases.length} diseases.`
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err.message || 'Could not connect to private sheet.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncFromSheet = async () => {
    if (!spreadsheetId) return;
    setIsLoading(true);
    setStatusMessage(null);
    try {
      const token = await ensureOwnerGoogleToken();
      const loaded = await fetchAllSheetData(token, spreadsheetId);
      onDataLoadedFromSheet(loaded);
      setStatusMessage({
        type: 'success',
        text: `Pulled latest records from private Google Sheet (${loaded.crops.length} crops synced).`
      });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: `Sync failed: ${err.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  const handlePushToSheet = async () => {
    if (!spreadsheetId) return;
    setIsLoading(true);
    setStatusMessage(null);
    try {
      const token = await ensureOwnerGoogleToken();
      await pushFullDataToSheet(token, spreadsheetId);
      setStatusMessage({
        type: 'success',
        text: 'Successfully pushed latest server catalog edits to your private Google Sheet!'
      });
    } catch (err: any) {
      setStatusMessage({ type: 'error', text: `Failed to update sheet: ${err.message}` });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200">
      <div
        className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-[#E5E8DD] overflow-hidden my-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheets-modal-title"
      >
        <div className="p-6 bg-[#174D35] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
              <FileSpreadsheet className="w-6 h-6 text-[#D9A441]" />
            </div>
            <div>
              <h3 id="sheets-modal-title" className="text-xl font-bold">
                Private Google Sheets Admin Proxy
              </h3>
              <p className="text-xs text-[#F5F3E8]/80">
                Server-enforced Owner-only spreadsheet storage & sync
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Google Sheets modal"
            className="p-2 rounded-xl text-[#F5F3E8]/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {statusMessage && (
            <div
              className={`p-4 rounded-2xl flex items-start gap-3 text-xs sm:text-sm font-medium ${
                statusMessage.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-red-50 text-red-800 border border-red-200'
              }`}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
              )}
              <span className="flex-1">{statusMessage.text}</span>
            </div>
          )}

          <div className="p-3.5 bg-[#F5F3E8] rounded-2xl border border-[#E5E8DD] text-xs text-[#26352D] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-semibold">
              <Lock className="w-4 h-4 text-[#174D35]" />
              <span>Private Backend Enforcement:</span>
            </div>
            <span className="font-bold text-[#174D35] bg-white px-2.5 py-1 rounded-lg border border-[#E5E8DD] flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#72A85B]" />
              Verified Owner ({userEmail})
            </span>
          </div>

          <div className="p-5 bg-[#F5F3E8]/60 rounded-2xl border border-[#E5E8DD]">
            <h4 className="text-sm font-bold text-[#26352D]">
              Create Private AgroVya Spreadsheet
            </h4>
            <p className="text-xs text-[#26352D]/75 mt-1">
              Initializes a private spreadsheet via the secure backend API. Farmers, Students, and visitors never receive direct sheet links or spreadsheet IDs.
            </p>
            <button
              type="button"
              onClick={handleCreateNewSheet}
              disabled={isLoading}
              className="mt-3 w-full sm:w-auto px-4 py-2.5 rounded-xl bg-[#174D35] hover:bg-[#103826] text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
            >
              <PlusCircle className="w-4 h-4 text-[#D9A441]" />
              <span>{isLoading ? 'Creating Private Sheet...' : 'Create & Link Private Sheet'}</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#26352D] uppercase tracking-wide mb-2">
              Connect Existing Private Spreadsheet (ID or URL)
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={inputSheetId}
                onChange={e => setInputSheetId(e.target.value)}
                placeholder="Paste Spreadsheet ID or Google Sheets URL..."
                className="flex-1 px-4 py-2.5 bg-[#F5F3E8]/50 border border-[#E5E8DD] rounded-xl text-xs sm:text-sm text-[#26352D] focus:outline-hidden focus:border-[#174D35]"
              />
              <button
                type="button"
                onClick={handleConnectExisting}
                disabled={isLoading}
                className="px-4 py-2.5 bg-[#26352D] hover:bg-[#174D35] text-white text-xs font-bold rounded-xl transition-all cursor-pointer disabled:opacity-60 shrink-0"
              >
                {isLoading ? 'Connecting...' : 'Connect Private Sheet'}
              </button>
            </div>
          </div>

          {spreadsheetId && (
            <div className="p-4 bg-[#F5F3E8]/70 rounded-2xl border border-[#E5E8DD] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#26352D] flex items-center gap-1.5">
                  <Database className="w-4 h-4 text-[#174D35]" /> Server-Linked Private Sheet:
                </span>
                <a
                  href={`https://docs.google.com/spreadsheets/d/${spreadsheetId}/edit`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#174D35] hover:underline flex items-center gap-1"
                >
                  <span>Open in Google Sheets</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleSyncFromSheet}
                  disabled={isLoading}
                  className="px-3 py-2 bg-white border border-[#E5E8DD] hover:border-[#174D35] rounded-xl text-xs font-bold text-[#26352D] flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Pull Latest from Sheet</span>
                </button>

                <button
                  type="button"
                  onClick={handlePushToSheet}
                  disabled={isLoading}
                  className="px-3 py-2 bg-[#174D35] hover:bg-[#103826] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Push Catalog to Sheet</span>
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 bg-[#F5F3E8]/50 border-t border-[#E5E8DD] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white border border-[#E5E8DD] hover:bg-[#F5F3E8] text-[#26352D] text-xs font-bold transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
