import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Send,
  Plus,
  MessageSquare,
  Trash2,
  ArrowLeft,
  Camera,
  Database,
  Globe,
  AlertCircle,
  RotateCcw,
  Wheat,
  Bug,
  PanelLeftOpen,
  PanelLeftClose,
  Sparkles,
  User
} from 'lucide-react';
import type {
  AiChatMessage,
  AiChatSession,
  AiLanguage,
  AiServiceStatus,
  Crop,
  SectionType
} from '../types';
import { AppLanguage, SUPPORTED_LANGUAGES } from '../utils/i18n';
import {
  appendMessagesToSession,
  createEmptyChatSession,
  loadSavedChatSessions,
  persistChatSessions,
  removeChatSession,
  upsertChatSession
} from '../utils/aiChatHistory';
import { fetchAiServiceStatus, sendAgrovyaAiChat } from '../services/aiService';
import { AiMarkdownContent } from './AiMarkdownContent';
import { BrandLogo } from './BrandLogo';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import { MODULE_PREVIEW_LIMITS, slicePreviewItems } from '../utils/accessControl';
import type { PendingUnlockTarget } from '../utils/accessControl';

interface AgrovyaAiAssistantSectionProps {
  crops: Crop[];
  language: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  onSelectCrop: (crop: Crop) => void;
  onNavigate: (section: SectionType) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
}

const STARTER_PROMPTS: Record<AiLanguage, Array<{ title: string; prompt: string; tag: string }>> = {
  en: [
    {
      title: 'Wheat Agronomy & Fertilizer',
      prompt: 'Give me the verified seed rate, spacing, NPK fertilizer schedule, and critical irrigation stages for Wheat.',
      tag: 'Crop Production'
    },
    {
      title: 'Step-by-Step Fertilizer Math',
      prompt: 'Calculate how many kg and 45-kg bags of Urea, DAP, and MOP are needed for 2 acres of Paddy targeting 120:60:40 kg/ha N:P2O5:K2O.',
      tag: 'Agri Math'
    },
    {
      title: 'Soybean Pest & Disease Control',
      prompt: 'How do farmers manage key Soybean pests and fungal diseases sustainably during Kharif season?',
      tag: 'Crop Protection'
    },
    {
      title: 'Student Exam Note: Genetics & Soil',
      prompt: 'Explain the difference between C3 and C4 crops with examples, and how Rhizobium biofertilizer improves soil nitrogen.',
      tag: 'Agri Study'
    }
  ],
  hi: [
    {
      title: 'गेहूं की खेती और उर्वरक',
      prompt: 'गेहूं के लिए प्रमाणित बीज दर, बुवाई अंतर, NPK खाद और सिंचाई की मुख्य अवस्थाएं बताएं।',
      tag: 'फसल उत्पादन'
    },
    {
      title: 'यूरिया, DAP व MOP गणित',
      prompt: '2 एकड़ धान में 120:60:40 kg/ha NPK लक्ष्य के लिए यूरिया, DAP और MOP की मात्रा और बोरियों की चरणबद्ध गणना करें।',
      tag: 'कृषि गणना'
    },
    {
      title: 'सोयाबीन कीट व रोग नियंत्रण',
      prompt: 'खरीफ सीजन में सोयाबीन के प्रमुख कीटों और फफूंद रोगों की रोकथाम कैसे करें?',
      tag: 'फसल सुरक्षा'
    },
    {
      title: 'छात्र अध्ययन: मृदा और आनुवंशिकी',
      prompt: 'C3 और C4 फसलों में क्या अंतर है और राइजोबियम (Rhizobium) मिट्टी में नाइट्रोजन कैसे बढ़ाता है?',
      tag: 'कृषि अध्ययन'
    }
  ],
  mr: [
    {
      title: 'गहू लागवड व खत व्यवस्थापन',
      prompt: 'गहू पिकासाठी प्रमाणित बियाणे दर, पेरणी अंतर, NPK खत मात्रा आणि सिंचनाच्या महत्त्वाच्या अवस्था सांगा.',
      tag: 'पीक उत्पादन'
    },
    {
      title: 'खत मात्रा व बियाणे गणित',
      prompt: '2 एकर भात पिकासाठी 120:60:40 kg/ha NPK प्रमाणानुसार युरिया, DAP आणि MOP ची गोणी संख्या टप्प्याटप्प्याने मोजा.',
      tag: 'शेती गणित'
    },
    {
      title: 'सोयाबीन कीड व रोग नियंत्रण',
      prompt: 'खरीप हंगामात सोयाबीनवरील प्रमुख किडी आणि बुरशीजन्य रोगांचे व्यवस्थापन कसे करावे?',
      tag: 'पीक संरक्षण'
    },
    {
      title: 'विद्यार्थी अभ्यास: मृदा व आनुवंशिकी',
      prompt: 'C3 आणि C4 पिकांमधील फरक उदाहरणासह समजावून सांगा आणि रायझोबियम (Rhizobium) नत्र कसे स्थिर करते?',
      tag: 'कृषी अभ्यास'
    }
  ]
};

export const AgrovyaAiAssistantSection: React.FC<AgrovyaAiAssistantSectionProps> = ({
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
  const [sessions, setSessions] = useState<AiChatSession[]>(() => {
    const saved = loadSavedChatSessions();
    if (saved.length > 0) return saved;
    return [createEmptyChatSession(language)];
  });
  const [activeSessionId, setActiveSessionId] = useState<string>(() => {
    const saved = loadSavedChatSessions();
    return saved[0]?.id || '';
  });
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [mobileHistoryOpen, setMobileHistoryOpen] = useState(false);
  const [aiStatus, setAiStatus] = useState<AiServiceStatus | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Sync activeSessionId fallback on first mount
  const activeSession = useMemo(() => {
    return sessions.find((s) => s.id === activeSessionId) || sessions[0] || null;
  }, [sessions, activeSessionId]);

  useEffect(() => {
    if (!activeSession && sessions.length > 0) {
      setActiveSessionId(sessions[0].id);
    }
  }, [activeSession, sessions]);

  useEffect(() => {
    persistChatSessions(sessions);
  }, [sessions]);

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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [activeSession?.messages.length, isSending]);

  const handleStartNewChat = () => {
    if (isSending) return;
    const emptyExisting = sessions.find((s) => s.messages.length === 0);
    if (emptyExisting) {
      setActiveSessionId(emptyExisting.id);
      setErrorMessage(null);
      setLastFailedPrompt(null);
      setMobileHistoryOpen(false);
      return;
    }
    const fresh = createEmptyChatSession(language);
    setSessions((prev) => upsertChatSession(prev, fresh));
    setActiveSessionId(fresh.id);
    setInputText('');
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setMobileHistoryOpen(false);
  };

  const handleDeleteSession = (sessionId: string) => {
    if (isSending) return;
    setSessions((prev) => {
      const remaining = removeChatSession(prev, sessionId);
      if (remaining.length === 0) {
        const fresh = createEmptyChatSession(language);
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (activeSessionId === sessionId) {
        setActiveSessionId(remaining[0].id);
      }
      return remaining;
    });
  };

  const handleSendMessage = async (overridePrompt?: string) => {
    if (!effectiveSignedIn) {
      requestUnlock('signin', {
        type: 'section',
        section: 'ai-assistant',
        title: 'AgroVya AI Assistant'
      });
      return;
    }
    const prompt = (overridePrompt ?? inputText).trim();
    if (!prompt || isSending) return;

    const current = activeSession || createEmptyChatSession(language);
    const userMsg: AiChatMessage = {
      id: `msg-${Date.now()}-u`,
      role: 'user',
      content: prompt,
      createdAt: new Date().toISOString()
    };

    const withUserSession = appendMessagesToSession(current, [userMsg], language);
    setSessions((prev) => upsertChatSession(prev, withUserSession));
    setActiveSessionId(withUserSession.id);
    if (!overridePrompt) setInputText('');
    setErrorMessage(null);
    setLastFailedPrompt(null);
    setIsSending(true);

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await sendAgrovyaAiChat({
        messages: withUserSession.messages.map((m) => ({
          role: m.role,
          content: m.content
        })),
        language,
        signal: controller.signal
      });

      const assistantMsg: AiChatMessage = {
        id: `msg-${Date.now()}-a`,
        role: 'assistant',
        content: response.reply,
        createdAt: new Date().toISOString(),
        groundedRefs: response.groundedRefs,
        usedDatabase: response.usedDatabase
      };

      const completed = appendMessagesToSession(withUserSession, [assistantMsg], language);
      setSessions((prev) => upsertChatSession(prev, completed));
      if (response.quota) {
        setAiStatus((prev) => (prev ? { ...prev, quota: response.quota! } : prev));
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Unable to get a response from Agrovya AI Assistant right now.'
      );
      setLastFailedPrompt(prompt);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void handleSendMessage();
    }
  };

  const handleRetryLast = () => {
    if (!lastFailedPrompt || isSending || !activeSession) return;
    const msgs = activeSession.messages;
    const last = msgs[msgs.length - 1];
    // Resend existing conversation without duplicating the user prompt
    if (last && last.role === 'user' && last.content === lastFailedPrompt) {
      setErrorMessage(null);
      setIsSending(true);
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      sendAgrovyaAiChat({
        messages: msgs.map((m) => ({ role: m.role, content: m.content })),
        language,
        signal: controller.signal
      })
        .then((response) => {
          const assistantMsg: AiChatMessage = {
            id: `msg-${Date.now()}-a`,
            role: 'assistant',
            content: response.reply,
            createdAt: new Date().toISOString(),
            groundedRefs: response.groundedRefs,
            usedDatabase: response.usedDatabase
          };
          const completed = appendMessagesToSession(activeSession, [assistantMsg], language);
          setSessions((prev) => upsertChatSession(prev, completed));
          setLastFailedPrompt(null);
          if (response.quota) {
            setAiStatus((prev) => (prev ? { ...prev, quota: response.quota! } : prev));
          }
        })
        .catch((err: any) => {
          if (err?.name === 'AbortError') return;
          setErrorMessage(
            err instanceof Error ? err.message : 'Retry failed. Please try again.'
          );
        })
        .finally(() => {
          setIsSending(false);
        });
    } else {
      void handleSendMessage(lastFailedPrompt);
    }
  };

  const prompts = STARTER_PROMPTS[language] || STARTER_PROMPTS.en;

  return (
    <section
      className="py-6 sm:py-10 bg-agro-bg text-agro-text min-h-[78vh]"
      aria-labelledby="ai-assistant-heading"
      data-testid="agrovya-ai-assistant-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Top Action & Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="mt-0.5 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4 text-agro-gold" />
              <span>Home</span>
            </button>
            <div>
              <div className="inline-flex items-center gap-2 mb-1">
                <BrandLogo size="sm" alt="AgroVya official brand logo" />
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                  Agrovya AI Workspace
                </p>
              </div>
              <h1
                id="ai-assistant-heading"
                className="font-display text-2xl sm:text-3xl font-bold text-agro-text tracking-tight"
              >
                Agrovya AI Assistant
              </h1>
              <p className="text-xs sm:text-sm text-agro-muted mt-0.5">
                Grounded in verified AgroVya crop, pest, disease &amp; agronomy records ({crops.length} crops indexed).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Response Language Selector */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-agro-card border border-agro-border">
              <Globe className="w-4 h-4 text-agro-gold" />
              <select
                value={language}
                onChange={(e) => onChangeLanguage(e.target.value as AppLanguage)}
                aria-label="AI response language"
                data-testid="ai-assistant-language-select"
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
              onClick={() => onNavigate('crop-doctor')}
              data-testid="switch-to-crop-doctor-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Camera className="w-4 h-4" />
              <span>Open AI Crop Doctor</span>
            </button>
          </div>
        </div>

        {/* Guest Preview vs Full Interactive AI Workspace */}
        {!effectiveSignedIn ? (
          <div className="space-y-6" data-testid="ai-assistant-guest-preview">
            <div className="bg-agro-card rounded-3xl border border-agro-border p-5 sm:p-7 space-y-4">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mx-auto">
                  <Bot className="w-6 h-6" />
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                  Sample Agronomy Assistant Topics
                </h2>
                <p className="text-xs sm:text-sm text-agro-muted">
                  Sign in to start grounded conversations in English, हिंदी, or मराठी with verified AgroVya crop, fertilizer, and pest records.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
                {slicePreviewItems(prompts, false, MODULE_PREVIEW_LIMITS.starterPrompts).map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      requestUnlock('signin', {
                        type: 'section',
                        section: 'ai-assistant',
                        title: item.title
                      })
                    }
                    className="text-left p-4 rounded-2xl bg-agro-surface hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 transition-all cursor-pointer"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-agro-gold mb-1">
                      {item.tag}
                    </p>
                    <p className="text-sm font-bold text-agro-text">{item.title}</p>
                    <p className="text-xs text-agro-muted mt-1 line-clamp-2">{item.prompt}</p>
                  </button>
                ))}
              </div>
            </div>
            <UnlockKnowledgePrompt
              contextLabel="AgroVya AI Agronomy Assistant"
              testId="ai-assistant-unlock-prompt"
              onLoginClick={() =>
                requestUnlock('signin', {
                  type: 'section',
                  section: 'ai-assistant',
                  title: 'AgroVya AI Assistant'
                })
              }
              onCreateAccountClick={() =>
                requestUnlock('register', {
                  type: 'section',
                  section: 'ai-assistant',
                  title: 'AgroVya AI Assistant'
                })
              }
            />
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Mobile History Toggle */}
          <div className="lg:hidden flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setMobileHistoryOpen((v) => !v)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-agro-card border border-agro-border text-xs font-bold text-agro-text cursor-pointer"
            >
              {mobileHistoryOpen ? <PanelLeftClose className="w-4 h-4 text-agro-gold" /> : <PanelLeftOpen className="w-4 h-4 text-agro-gold" />}
              <span>Chat History ({sessions.length})</span>
            </button>
            <button
              type="button"
              onClick={handleStartNewChat}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Left Sidebar: Chat History & New Chat */}
          <aside
            className={`lg:col-span-3 bg-agro-card rounded-3xl border border-agro-border p-4 flex flex-col justify-between ${
              mobileHistoryOpen ? 'block' : 'hidden lg:flex'
            }`}
            aria-label="Chat history"
          >
            <div className="space-y-4">
              <button
                type="button"
                onClick={handleStartNewChat}
                disabled={isSending}
                data-testid="ai-new-chat-btn"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New Chat</span>
              </button>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-agro-muted px-1 mb-2">
                  Conversation History
                </p>
                <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1" data-testid="ai-history-list">
                  {sessions.map((session) => {
                    const isSelected = activeSession?.id === session.id;
                    return (
                      <div
                        key={session.id}
                        className={`group flex items-center gap-1.5 rounded-xl border transition-colors ${
                          isSelected
                            ? 'bg-agro-hover border-agro-gold text-agro-text'
                            : 'bg-agro-surface border-agro-border/60 hover:border-agro-gold/50 text-agro-muted hover:text-agro-text'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            if (isSending) return;
                            setActiveSessionId(session.id);
                            setErrorMessage(null);
                            setMobileHistoryOpen(false);
                          }}
                          className="flex-1 min-w-0 text-left px-3 py-2.5 flex items-center gap-2 cursor-pointer"
                        >
                          <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-agro-gold' : 'opacity-75'}`} />
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold truncate text-agro-text">{session.title}</p>
                            <p className="text-[11px] text-agro-muted truncate">
                              {session.messages.length === 0
                                ? 'Empty chat'
                                : `${session.messages.length} messages`}
                            </p>
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSession(session.id)}
                          aria-label={`Delete chat ${session.title}`}
                          className="p-2 mr-1 rounded-lg text-agro-muted hover:text-red-300 hover:bg-red-950/60 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Grounded DB & Quota Footer Info */}
            <div className="pt-4 mt-4 border-t border-agro-border space-y-2 text-xs text-agro-muted">
              <div className="flex items-center gap-2 font-semibold text-agro-gold">
                <Database className="w-3.5 h-3.5 shrink-0" />
                <span>AgroVya DB Connected</span>
              </div>
              {aiStatus && (
                <p className="text-[11px] text-agro-muted">
                  Daily allowance remaining: <strong className="text-agro-text">{aiStatus.quota.remainingDaily}</strong> / {aiStatus.quota.dailyLimit}
                </p>
              )}
            </div>
          </aside>

          {/* Right Main Chat Area */}
          <div className="lg:col-span-9 bg-agro-card rounded-3xl border border-agro-border flex flex-col min-h-[560px] max-h-[78vh] overflow-hidden shadow-2xs">
            {/* Scrollable Messages Pane */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5" data-testid="ai-chat-messages">
              {(!activeSession || activeSession.messages.length === 0) ? (
                <div className="py-4 sm:py-8 max-w-3xl mx-auto space-y-6">
                  <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center mx-auto">
                      <Bot className="w-6 h-6" />
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-agro-text">
                      Ask Agrovya AI Anything About Farming &amp; Agronomy
                    </h2>
                    <p className="text-xs sm:text-sm text-agro-muted max-w-xl mx-auto">
                      Ask about crop production, soil fertility, irrigation scheduling, NPK fertilizers, pest &amp; disease control, modern ag-tech, horticulture, or agricultural science concepts in English, हिंदी, or मराठी.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" data-testid="ai-starter-prompts">
                    {prompts.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => void handleSendMessage(item.prompt)}
                        disabled={isSending}
                        className="text-left p-4 rounded-2xl bg-agro-surface hover:bg-agro-hover border border-agro-border hover:border-agro-gold/60 transition-all cursor-pointer group"
                      >
                        <p className="text-[11px] font-bold uppercase tracking-wider text-agro-gold mb-1">
                          {item.tag}
                        </p>
                        <p className="text-sm font-bold text-agro-text group-hover:text-agro-gold transition-colors">
                          {item.title}
                        </p>
                        <p className="text-xs text-agro-muted mt-1 line-clamp-2">
                          {item.prompt}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                activeSession.messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const matchedCrops = (msg.groundedRefs?.crops || [])
                    .map((ref) => crops.find((c) => c.id === ref.id))
                    .filter((c): c is Crop => Boolean(c));

                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                      data-testid={isUser ? 'ai-msg-user' : 'ai-msg-assistant'}
                    >
                      {!isUser && (
                        <div className="w-8 h-8 rounded-xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0 mt-0.5">
                          <Bot className="w-4 h-4" />
                        </div>
                      )}

                      <div
                        className={`max-w-[90%] sm:max-w-[82%] rounded-2xl p-4 ${
                          isUser
                            ? 'bg-agro-gold text-agro-bg font-medium'
                            : 'bg-agro-surface border border-agro-border text-agro-text'
                        }`}
                      >
                        {isUser ? (
                          <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                        ) : (
                          <div className="space-y-3">
                            <AiMarkdownContent content={msg.content} />

                            {/* Verified Database Citation Links */}
                            {(matchedCrops.length > 0 || (msg.groundedRefs?.diseases?.length || 0) > 0 || (msg.groundedRefs?.pests?.length || 0) > 0) && (
                              <div className="pt-3 border-t border-agro-border space-y-2">
                                <p className="text-[11px] font-bold uppercase tracking-wider text-agro-gold flex items-center gap-1.5">
                                  <Database className="w-3.5 h-3.5 text-agro-gold" />
                                  <span>Verified AgroVya Database References</span>
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {matchedCrops.map((crop) => (
                                    <button
                                      key={crop.id}
                                      type="button"
                                      onClick={() => onSelectCrop(crop)}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer"
                                    >
                                      <Wheat className="w-3.5 h-3.5 text-agro-gold" />
                                      <span>{crop.commonName} Profile</span>
                                    </button>
                                  ))}
                                  {(msg.groundedRefs?.pests || []).slice(0, 2).map((pest) => (
                                    <button
                                      key={pest.id}
                                      type="button"
                                      onClick={() => onNavigate('pests')}
                                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-semibold transition-colors cursor-pointer"
                                    >
                                      <Bug className="w-3.5 h-3.5 text-agro-gold" />
                                      <span>Pest: {pest.name}</span>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {isUser && (
                        <div className="w-8 h-8 rounded-xl bg-agro-gold/20 border border-agro-gold/40 text-agro-gold flex items-center justify-center shrink-0 mt-0.5">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {/* Loading Indicator */}
              {isSending && (
                <div className="flex gap-3 justify-start" data-testid="ai-loading-indicator">
                  <div className="w-8 h-8 rounded-xl bg-agro-surface border border-agro-border text-agro-gold flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="rounded-2xl p-4 bg-agro-surface border border-agro-border max-w-md w-full space-y-2">
                    <p className="text-xs font-bold text-agro-gold">
                      Consulting AgroVya database &amp; Gemini AI...
                    </p>
                    <div className="h-2.5 bg-agro-border rounded w-3/4 animate-pulse" />
                    <div className="h-2.5 bg-agro-border rounded w-1/2 animate-pulse" />
                  </div>
                </div>
              )}

              {/* Graceful Error Banner */}
              {errorMessage && (
                <div
                  role="alert"
                  data-testid="ai-chat-error"
                  className="rounded-2xl p-4 bg-red-950/60 border border-red-400/45 text-red-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-red-300 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm">
                      <p className="font-bold">Could not complete AI response</p>
                      <p className="text-red-200/90 mt-0.5">{errorMessage}</p>
                    </div>
                  </div>
                  {lastFailedPrompt && (
                    <button
                      type="button"
                      onClick={handleRetryLast}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-800 hover:bg-red-700 text-white text-xs font-bold shrink-0 cursor-pointer self-start sm:self-auto"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Retry</span>
                    </button>
                  )}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Prompt Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void handleSendMessage();
              }}
              className="p-3 sm:p-4 bg-agro-surface border-t border-agro-border"
            >
              <div className="flex items-end gap-2 bg-agro-bg rounded-2xl border border-agro-border focus-within:border-agro-gold p-2 transition-colors">
                <textarea
                  rows={2}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  maxLength={2000}
                  disabled={isSending}
                  data-testid="ai-chat-input"
                  placeholder={
                    language === 'hi'
                      ? 'फसल, मिट्टी, सिंचाई, खाद, कीट या कृषि विज्ञान से जुड़ा कोई भी प्रश्न पूछें...'
                      : language === 'mr'
                        ? 'पीक, माती, सिंचन, खते, कीड किंवा कृषी विज्ञानासंबंधी कोणताही प्रश्न विचारा...'
                        : 'Ask a question about crops, soil, irrigation, fertilizers, pests, ag-tech, or agronomy...'
                  }
                  aria-label="Ask Agrovya AI Assistant"
                  className="flex-1 resize-none bg-transparent px-2.5 py-1.5 text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isSending || !inputText.trim()}
                  data-testid="ai-chat-send-btn"
                  aria-label="Send question"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-50 text-agro-bg text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Ask AI</span>
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px] text-agro-muted px-1 pt-1.5">
                <span>Press Enter to ask • Shift + Enter for new line</span>
                <span>{inputText.length}/2000</span>
              </div>
            </form>
          </div>
        </div>
        )}
      </div>
    </section>
  );
};
