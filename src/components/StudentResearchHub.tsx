import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpenText,
  Briefcase,
  CheckCircle2,
  ClipboardList,
  Edit3,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  Home,
  Microscope,
  Plus,
  Sprout,
  Trash2,
  Trophy,
  XCircle
} from 'lucide-react';
import type { ResearchNote, SectionType, StudentRecord, StudentRecordType } from '../types';
import { AppLanguage, getTranslations } from '../utils/i18n';
import {
  AGRICULTURE_STUDY_NOTES,
  AGRONOMY_QUIZ_BANK,
  CROP_ID_KEYS,
  PRACTICAL_TEMPLATES,
  SCIENTIFIC_TERMS_EXTENDED,
  VERIFIED_INTERNSHIP_PROGRAMS,
  VERIFIED_RESEARCH_PAPERS
} from '../data/studentResearchData';
import { UnlockKnowledgePrompt } from './UnlockKnowledgePrompt';
import { useAuthAccess } from '../context/AuthAccessContext';
import { MODULE_PREVIEW_LIMITS, PendingUnlockTarget, slicePreviewItems } from '../utils/accessControl';
import {
  ActiveRoleScope,
  getAllowedStudentResearchTabsForScope,
  resolveAuthorizedStudentResearchTab
} from '../utils/roleAccess';

export type HubTab = 'notes' | 'practicals' | 'quiz' | 'research' | 'terminology' | 'internships';

interface StudentResearchHubProps {
  language: AppLanguage;
  studentRecords: StudentRecord[];
  researchNotes: ResearchNote[];
  onSaveStudentRecord: (raw: Partial<StudentRecord>) => Promise<{ item: StudentRecord; savedRemote: boolean }>;
  onDeleteStudentRecord: (recordId: string) => Promise<{ deletedRemote: boolean }>;
  onSaveResearchNote: (raw: Partial<ResearchNote>) => Promise<{ item: ResearchNote; savedRemote: boolean }>;
  onDeleteResearchNote: (noteId: string) => Promise<{ deletedRemote: boolean }>;
  onNavigate: (section: SectionType) => void;
  onToast: (type: 'success' | 'error' | 'info', message: string) => void;
  isSignedIn?: boolean;
  onRequestUnlock?: (mode: 'signin' | 'register', target?: PendingUnlockTarget) => void;
  initialTab?: string | null;
  onTabChange?: (tab: HubTab) => void;
  backSection?: SectionType;
  backLabel?: string;
  activeRoleScope?: ActiveRoleScope;
}

export const StudentResearchHub: React.FC<StudentResearchHubProps> = ({
  language,
  studentRecords,
  researchNotes,
  onSaveStudentRecord,
  onDeleteStudentRecord,
  onSaveResearchNote,
  onDeleteResearchNote,
  onNavigate,
  onToast,
  isSignedIn,
  onRequestUnlock,
  initialTab,
  onTabChange,
  backSection = 'dashboard',
  backLabel = 'Dashboard',
  activeRoleScope
}) => {
  const authCtx = useAuthAccess();
  const effectiveSignedIn = isSignedIn ?? authCtx.isAuthenticated;
  const requestUnlock = onRequestUnlock ?? authCtx.openAuthModal;
  const effectiveScope = activeRoleScope ?? authCtx.activeRoleScope;
  const allowedTabs = useMemo(
    () => getAllowedStudentResearchTabsForScope(effectiveScope),
    [effectiveScope]
  );
  const t = getTranslations(language);
  const resolvedInitialTab: HubTab = resolveAuthorizedStudentResearchTab(initialTab, effectiveScope);
  const [activeTab, setActiveTab] = useState<HubTab>(resolvedInitialTab);
  const [noteSubjectFilter, setNoteSubjectFilter] = useState<string>('All');

  useEffect(() => {
    setActiveTab(resolveAuthorizedStudentResearchTab(initialTab, effectiveScope));
  }, [initialTab, effectiveScope]);

  const handleSelectTab = (tab: HubTab) => {
    const safeTab = resolveAuthorizedStudentResearchTab(tab, effectiveScope);
    setActiveTab(safeTab);
    onTabChange?.(safeTab);
  };

  const openStudentUnlock = (mode: 'signin' | 'register' = 'signin') => {
    requestUnlock(mode, {
      type: 'section',
      section: 'student-research',
      title: 'Student & Research Hub'
    });
  };

  // Study Note / Practical CRUD State
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [studentType, setStudentType] = useState<StudentRecordType>('practical_record');
  const [studentTitle, setStudentTitle] = useState('');
  const [studentSubject, setStudentSubject] = useState('Agronomy');
  const [studentContent, setStudentContent] = useState('');
  const [studentObservation, setStudentObservation] = useState('');
  const [savingStudent, setSavingStudent] = useState(false);

  // Quiz Zone State
  const [quizTopicFilter, setQuizTopicFilter] = useState<string>('All');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [savingQuiz, setSavingQuiz] = useState(false);

  // Research Note CRUD State
  const [editingResearchId, setEditingResearchId] = useState<string | null>(null);
  const [resTitle, setResTitle] = useState('');
  const [resDomain, setResDomain] = useState('Agronomy & Crop Science');
  const [resCitation, setResCitation] = useState('');
  const [resHypothesis, setResHypothesis] = useState('');
  const [resStatus, setResStatus] = useState<'draft' | 'review' | 'archived'>('draft');
  const [savingResearch, setSavingResearch] = useState(false);

  // Terminology Filter
  const [termQuery, setTermQuery] = useState('');

  const personalStudyLogs = useMemo(
    () => studentRecords.filter((r) => r.recordType !== 'quiz_attempt'),
    [studentRecords]
  );

  const quizHistory = useMemo(
    () => studentRecords.filter((r) => r.recordType === 'quiz_attempt'),
    [studentRecords]
  );

  const quizTopics = useMemo(
    () => ['All', ...Array.from(new Set(AGRONOMY_QUIZ_BANK.map((q) => q.topic)))],
    []
  );

  const visibleQuestions = useMemo(
    () =>
      quizTopicFilter === 'All'
        ? AGRONOMY_QUIZ_BANK
        : AGRONOMY_QUIZ_BANK.filter((q) => q.topic === quizTopicFilter),
    [quizTopicFilter]
  );

  const currentQuizCorrectCount = useMemo(
    () =>
      visibleQuestions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length,
    [visibleQuestions, selectedAnswers]
  );

  const filteredTerms = useMemo(() => {
    const q = termQuery.trim().toLowerCase();
    if (!q) return SCIENTIFIC_TERMS_EXTENDED;
    return SCIENTIFIC_TERMS_EXTENDED.filter(
      (item) =>
        item.term.toLowerCase().includes(q) ||
        item.discipline.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
    );
  }, [termQuery]);

  const resetStudentForm = () => {
    setEditingStudentId(null);
    setStudentTitle('');
    setStudentContent('');
    setStudentObservation('');
  };

  const handleSaveStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveSignedIn) {
      openStudentUnlock('signin');
      return;
    }
    if (!studentTitle.trim()) {
      onToast('error', 'Please enter a title for your practical or study note.');
      return;
    }
    setSavingStudent(true);
    try {
      const existing = editingStudentId
        ? studentRecords.find((r) => r.id === editingStudentId)
        : undefined;
      const res = await onSaveStudentRecord({
        id: editingStudentId || undefined,
        createdAt: existing?.createdAt,
        recordType: studentType,
        title: studentTitle.trim(),
        subject: studentSubject,
        content: studentContent.trim(),
        observationData: studentObservation.trim(),
        completedAt: new Date().toISOString().slice(0, 10)
      });
      onToast('success', `Saved "${res.item.title}" to your academic logs.`);
      resetStudentForm();
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save study log.');
    } finally {
      setSavingStudent(false);
    }
  };

  const handleSubmitQuiz = async () => {
    if (!effectiveSignedIn) {
      openStudentUnlock('signin');
      return;
    }
    if (visibleQuestions.length === 0) return;
    setQuizSubmitted(true);
    const scorePct = Math.round((currentQuizCorrectCount / visibleQuestions.length) * 100);
    setSavingQuiz(true);
    try {
      await onSaveStudentRecord({
        recordType: 'quiz_attempt',
        title: `${quizTopicFilter} Agronomy Quiz (${currentQuizCorrectCount}/${visibleQuestions.length})`,
        subject: quizTopicFilter,
        topic: quizTopicFilter,
        scorePct,
        completedAt: new Date().toISOString().slice(0, 10)
      });
      onToast('success', `Quiz recorded: ${scorePct}% (${currentQuizCorrectCount}/${visibleQuestions.length})`);
    } catch {
      // Score still shown cleanly in UI
    } finally {
      setSavingQuiz(false);
    }
  };

  const resetResearchForm = () => {
    setEditingResearchId(null);
    setResTitle('');
    setResCitation('');
    setResHypothesis('');
    setResStatus('draft');
  };

  const handleSaveResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!effectiveSignedIn) {
      openStudentUnlock('signin');
      return;
    }
    if (!resTitle.trim()) {
      onToast('error', 'Please enter a research note title.');
      return;
    }
    setSavingResearch(true);
    try {
      const existing = editingResearchId
        ? researchNotes.find((r) => r.id === editingResearchId)
        : undefined;
      const res = await onSaveResearchNote({
        id: editingResearchId || undefined,
        createdAt: existing?.createdAt,
        title: resTitle.trim(),
        domain: resDomain,
        citationRef: resCitation.trim(),
        hypothesisOrSummary: resHypothesis.trim(),
        status: resStatus,
        tags: [resDomain.split('&')[0].trim()]
      });
      onToast('success', `Saved research note "${res.item.title}".`);
      resetResearchForm();
    } catch (err) {
      onToast('error', err instanceof Error ? err.message : 'Unable to save research note.');
    } finally {
      setSavingResearch(false);
    }
  };

  return (
    <section
      className="py-8 sm:py-12 bg-agro-bg text-agro-text min-h-[78vh]"
      aria-labelledby="student-research-heading"
      data-testid="student-research-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate(backSection)}
                data-testid="sr-back-dashboard-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-4 h-4 text-agro-gold" />
                <span>Back to {backLabel}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                data-testid="sr-back-home-btn"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs font-bold transition-colors cursor-pointer shrink-0"
              >
                <Home className="w-4 h-4 text-agro-gold" />
                <span>Home</span>
              </button>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-agro-gold">
                {effectiveScope === 'researcher'
                  ? 'Agricultural Research Library, Field Trials & Technical Reference'
                  : effectiveScope === 'student'
                    ? 'Agriculture Study Materials, Practicals & Practice Hub'
                    : 'Academic Study, Lab Practicals & Research Workbench'}
              </p>
              <h1
                id="student-research-heading"
                className="font-display text-2xl sm:text-4xl font-bold text-agro-text"
              >
                {effectiveScope === 'researcher'
                  ? 'Agricultural Research & Documentation Hub'
                  : effectiveScope === 'student'
                    ? 'Student Study & Practical Knowledge Hub'
                    : t.ecosystemHeaders.studentResearchTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-agro-muted max-w-2xl">
                {effectiveScope === 'researcher'
                  ? 'Peer-reviewed research logs, field experiment documentation, and scientific terminology references.'
                  : effectiveScope === 'student'
                    ? 'Subject-wise agriculture notes, MCQ practice quizzes, practical records, and plant identification keys.'
                    : t.ecosystemHeaders.studentResearchSubtitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('student')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-xs sm:text-sm font-bold transition-colors cursor-pointer self-start md:self-auto shrink-0"
          >
            <GraduationCap className="w-4 h-4 text-agro-gold" />
            <span>
              {effectiveScope === 'researcher'
                ? 'Open 13-Col Botanical Crop Research Matrix'
                : 'Open 13-Col Student Taxonomy Table'}
            </span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar" role="tablist">
          {(
            [
              { id: 'notes', label: 'Agriculture Notes', icon: BookOpenText },
              {
                id: 'practicals',
                label:
                  effectiveScope === 'researcher'
                    ? 'Field Experiment Records'
                    : 'Practical Records & Logs',
                icon: FlaskConical
              },
              { id: 'quiz', label: 'Agriculture Quiz', icon: Trophy },
              { id: 'research', label: 'Research Papers & Notes', icon: Microscope },
              { id: 'terminology', label: 'Terminology & Crop ID Keys', icon: Sprout },
              { id: 'internships', label: 'Internships & RAWE', icon: Briefcase }
            ] as const
          )
            .filter((tab) => allowedTabs.includes(tab.id))
            .map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTab(tab.id)}
                data-testid={`sr-tab-${tab.id}`}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-agro-gold text-agro-bg border-agro-gold'
                    : 'bg-agro-card text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-agro-bg' : 'text-agro-gold'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* ============================================================ */}
        {/* TAB 1: AGRICULTURE STUDY NOTES                               */}
        {/* ============================================================ */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter notes by subject">
              {['All', ...Array.from(new Set(AGRICULTURE_STUDY_NOTES.map((n) => n.subject)))].map((subj) => {
                const active = noteSubjectFilter === subj;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => setNoteSubjectFilter(subj)}
                    data-testid={`sr-note-subject-${subj.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-agro-gold text-agro-bg border-agro-gold'
                        : 'bg-agro-card text-agro-text border-agro-border hover:border-agro-gold/60 hover:bg-agro-hover'
                    }`}
                  >
                    {subj === 'All' ? 'All Subjects' : subj}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {slicePreviewItems(
                noteSubjectFilter === 'All'
                  ? AGRICULTURE_STUDY_NOTES
                  : AGRICULTURE_STUDY_NOTES.filter((n) => n.subject === noteSubjectFilter),
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.studyNotes
              ).map((note) => (
                <article
                  key={note.id}
                  className="bg-agro-card rounded-3xl p-6 border border-agro-border space-y-3"
                >
                  <p className="text-xs font-semibold text-agro-gold">
                    {note.subject} · {note.level}
                  </p>
                  <h2 className="font-display text-xl font-bold text-agro-text">{note.title}</h2>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-agro-muted list-disc pl-4 marker:text-agro-gold">
                    {(effectiveSignedIn ? note.keyPoints : note.keyPoints.slice(0, 1)).map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                  {effectiveSignedIn && (
                    <p className="p-3.5 rounded-xl bg-agro-surface border border-agro-border text-xs font-semibold text-agro-text">
                      {note.examFormulaOrTakeaway}
                    </p>
                  )}
                </article>
              ))}
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                contextLabel={`Complete B.Sc. Agriculture Notes & Exam Takeaways (${AGRICULTURE_STUDY_NOTES.length} Modules)`}
                testId="student-notes-unlock-prompt"
                onLoginClick={() => openStudentUnlock('signin')}
                onCreateAccountClick={() => openStudentUnlock('register')}
              />
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 2: PRACTICAL RECORDS & USER STUDY/LAB LOGS CRUD          */}
        {/* ============================================================ */}
        {activeTab === 'practicals' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {slicePreviewItems(
                PRACTICAL_TEMPLATES,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.practicals
              ).map((prac) => (
                <div
                  key={prac.id}
                  className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-2"
                >
                  <p className="text-xs font-semibold text-agro-gold">
                    {prac.code} · {prac.subject}
                  </p>
                  <h2 className="font-bold text-base text-agro-text">{prac.title}</h2>
                  <p className="text-xs text-agro-muted">
                    <strong className="text-agro-text">Aim:</strong> {prac.aim}
                  </p>
                  {effectiveSignedIn && (
                    <>
                      <p className="text-xs text-agro-muted">
                        <strong className="text-agro-text">Method:</strong> {prac.apparatusOrMethod}
                      </p>
                      <p className="text-xs font-semibold text-agro-gold bg-agro-surface border border-agro-border p-2.5 rounded-xl">
                        {prac.formulaOrObservationGuide}
                      </p>
                    </>
                  )}
                </div>
              ))}
            </div>

            {!effectiveSignedIn ? (
              <UnlockKnowledgePrompt
                contextLabel={`Full Lab Manuals & Personal Practical Logbook (${PRACTICAL_TEMPLATES.length} Templates)`}
                testId="student-practicals-unlock-prompt"
                onLoginClick={() => openStudentUnlock('signin')}
                onCreateAccountClick={() => openStudentUnlock('register')}
              />
            ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={(e) => void handleSaveStudent(e)}
                className="lg:col-span-5 bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-agro-text">
                    {editingStudentId ? 'Edit Practical / Study Log' : 'Save Practical Record or Study Note'}
                  </h3>
                  {editingStudentId && (
                    <button
                      type="button"
                      onClick={resetStudentForm}
                      className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="st-type" className="block text-xs font-bold text-agro-muted mb-1">
                      Entry Type
                    </label>
                    <select
                      id="st-type"
                      value={studentType}
                      onChange={(e) => setStudentType(e.target.value as StudentRecordType)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    >
                      <option value="practical_record">Practical Lab Record</option>
                      <option value="study_note">Personal Study Note</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="st-subject" className="block text-xs font-bold text-agro-muted mb-1">
                      Subject
                    </label>
                    <input
                      id="st-subject"
                      type="text"
                      value={studentSubject}
                      onChange={(e) => setStudentSubject(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="st-title" className="block text-xs font-bold text-agro-muted mb-1">
                    Practical / Note Title
                  </label>
                  <input
                    id="st-title"
                    type="text"
                    required
                    value={studentTitle}
                    onChange={(e) => setStudentTitle(e.target.value)}
                    placeholder="e.g., SST-101 Wheat Seed Germination Lab Trial"
                    data-testid="student-log-title-input"
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                  />
                </div>

                <div>
                  <label htmlFor="st-obs" className="block text-xs font-bold text-agro-muted mb-1">
                    Lab Readings / Formula Result
                  </label>
                  <input
                    id="st-obs"
                    type="text"
                    value={studentObservation}
                    onChange={(e) => setStudentObservation(e.target.value)}
                    placeholder="e.g., 376/400 normal seedlings = 94% germination"
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                  />
                </div>

                <div>
                  <label htmlFor="st-content" className="block text-xs font-bold text-agro-muted mb-1">
                    Procedure &amp; Inference Notes
                  </label>
                  <textarea
                    id="st-content"
                    rows={3}
                    value={studentContent}
                    onChange={(e) => setStudentContent(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingStudent}
                  data-testid="student-log-save-btn"
                  className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>{savingStudent ? 'Saving...' : editingStudentId ? 'Update Log' : 'Save Academic Log'}</span>
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3" data-testid="student-logs-list">
                <h3 className="font-display text-lg font-bold text-agro-text">
                  My Practical &amp; Study Logs ({personalStudyLogs.length})
                </h3>
                {personalStudyLogs.length === 0 ? (
                  <div className="bg-agro-card rounded-2xl p-8 text-center border border-agro-border text-sm text-agro-muted">
                    No personal lab logs saved yet. Record your practical observations on the left.
                  </div>
                ) : (
                  personalStudyLogs.map((rec) => (
                    <div
                      key={rec.id}
                      className="bg-agro-card rounded-2xl p-4 sm:p-5 border border-agro-border flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-agro-gold font-semibold">
                          {rec.recordType === 'practical_record' ? 'Practical Record' : 'Study Note'} · {rec.subject} · {rec.completedAt}
                        </p>
                        <h4 className="font-bold text-base text-agro-text">{rec.title}</h4>
                        {rec.observationData && (
                          <p className="text-xs font-semibold text-agro-text">{rec.observationData}</p>
                        )}
                        {rec.content && <p className="text-xs text-agro-muted">{rec.content}</p>}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingStudentId(rec.id);
                            setStudentType(rec.recordType);
                            setStudentTitle(rec.title);
                            setStudentSubject(rec.subject);
                            setStudentObservation(rec.observationData);
                            setStudentContent(rec.content);
                          }}
                          aria-label={`Edit ${rec.title}`}
                          className="p-2 rounded-lg bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border hover:border-agro-gold/60 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void onDeleteStudentRecord(rec.id).then(() =>
                              onToast('info', `Deleted "${rec.title}".`)
                            )
                          }
                          aria-label={`Delete ${rec.title}`}
                          data-testid={`delete-student-log-${rec.id}`}
                          className="p-2 rounded-lg bg-agro-surface hover:bg-red-900 text-red-300 hover:text-white border border-agro-border transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 3: INTERACTIVE AGRICULTURE QUIZ ZONE                     */}
        {/* ============================================================ */}
        {activeTab === 'quiz' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className={effectiveSignedIn ? 'lg:col-span-8 space-y-4' : 'lg:col-span-12 space-y-4'}>
              <div className="bg-agro-card rounded-2xl p-4 border border-agro-border flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {quizTopics.map((topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => {
                        setQuizTopicFilter(topic);
                        setQuizSubmitted(false);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        quizTopicFilter === topic
                          ? 'bg-agro-gold text-agro-bg border-agro-gold'
                          : 'bg-agro-surface text-agro-text border-agro-border hover:bg-agro-hover hover:border-agro-gold/60'
                      }`}
                    >
                      {topic}
                    </button>
                  ))}
                </div>
                {effectiveSignedIn && quizSubmitted && (
                  <span className="text-sm font-bold text-agro-gold tabular-nums" data-testid="quiz-score-banner">
                    Score: {currentQuizCorrectCount}/{visibleQuestions.length} (
                    {Math.round((currentQuizCorrectCount / Math.max(1, visibleQuestions.length)) * 100)}%)
                  </span>
                )}
              </div>

              {slicePreviewItems(
                visibleQuestions,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.quizQuestions
              ).map((q, idx) => {
                const chosen = selectedAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-3"
                  >
                    <p className="text-xs font-semibold text-agro-gold">
                      Question {idx + 1} · {q.topic}
                    </p>
                    <h3 className="text-sm sm:text-base font-bold text-agro-text">{q.question}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = effectiveSignedIn && chosen === optIdx;
                        const isCorrect = optIdx === q.correctIndex;
                        let cls = 'bg-agro-surface border-agro-border text-agro-text hover:bg-agro-hover hover:border-agro-gold/60';
                        if (effectiveSignedIn && quizSubmitted) {
                          if (isCorrect) cls = 'bg-agro-gold text-agro-bg border-agro-gold font-bold';
                          else if (isSelected) cls = 'bg-red-950/70 border-red-400 text-red-100';
                        } else if (isSelected) {
                          cls = 'bg-agro-gold text-agro-bg border-agro-gold font-bold';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={effectiveSignedIn && quizSubmitted}
                            onClick={() => {
                              if (!effectiveSignedIn) {
                                openStudentUnlock('signin');
                                return;
                              }
                              setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }}
                            data-testid={`quiz-opt-${q.id}-${optIdx}`}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {effectiveSignedIn && quizSubmitted && (
                      <div className="p-3 rounded-xl bg-agro-surface border border-agro-border text-xs text-agro-muted flex items-start gap-2">
                        {chosen === q.correctIndex ? (
                          <CheckCircle2 className="w-4 h-4 text-agro-gold shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              {effectiveSignedIn ? (
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={savingQuiz || quizSubmitted}
                    onClick={() => void handleSubmitQuiz()}
                    data-testid="submit-quiz-btn"
                    className="px-6 py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-sm font-bold transition-colors cursor-pointer"
                  >
                    {savingQuiz ? 'Recording Score...' : 'Submit Quiz & Save Progress'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-5 py-3 rounded-xl bg-agro-card hover:bg-agro-hover text-agro-text border border-agro-border hover:border-agro-gold/60 text-sm font-bold transition-colors cursor-pointer"
                  >
                    Reset Answers
                  </button>
                </div>
              ) : (
                <UnlockKnowledgePrompt
                  contextLabel={`Interactive Agronomy MCQ Quiz Bank (${visibleQuestions.length} Questions & Explanations)`}
                  testId="student-quiz-unlock-prompt"
                  onLoginClick={() => openStudentUnlock('signin')}
                  onCreateAccountClick={() => openStudentUnlock('register')}
                />
              )}
            </div>

            {effectiveSignedIn && (
              <div className="lg:col-span-4 bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4">
                <h3 className="font-display text-lg font-bold text-agro-text flex items-center gap-2">
                  <ClipboardList className="w-5 h-5 text-agro-gold" />
                  <span>Learning Progress History</span>
                </h3>
                {quizHistory.length === 0 ? (
                  <p className="text-xs text-agro-muted">
                    Complete any agronomy quiz to record your score history here.
                  </p>
                ) : (
                  <div className="space-y-2.5" data-testid="quiz-history-list">
                    {quizHistory.slice(0, 6).map((attempt) => (
                      <div
                        key={attempt.id}
                        className="rounded-xl p-3 bg-agro-surface border border-agro-border flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <p className="font-bold text-agro-text">{attempt.title}</p>
                          <p className="text-agro-muted">{attempt.completedAt}</p>
                        </div>
                        <span className="font-bold text-sm text-agro-gold tabular-nums">
                          {attempt.scorePct}%
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 4: RESEARCH PAPERS & USER RESEARCH NOTES CRUD            */}
        {/* ============================================================ */}
        {activeTab === 'research' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {slicePreviewItems(
                VERIFIED_RESEARCH_PAPERS,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.researchPapers
              ).map((paper) => (
                <article
                  key={paper.id}
                  className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-2"
                >
                  <p className="text-xs font-semibold text-agro-gold">
                    {paper.journalOrBody} · {paper.publishedYear}
                  </p>
                  <h2 className="font-display text-lg font-bold text-agro-text">{paper.title}</h2>
                  <p className="text-xs font-semibold text-agro-gold/90">{paper.authorsAndInstitution}</p>
                  {effectiveSignedIn && (
                    <>
                      <p className="text-xs text-agro-muted leading-relaxed">{paper.summary}</p>
                      <p className="text-xs text-agro-muted pt-1">
                        <strong className="text-agro-text">Field Implication:</strong> {paper.fieldImplication}
                      </p>
                      <a
                        href={paper.doiOrUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-agro-gold hover:underline pt-1"
                      >
                        <span>Open Institutional Archive</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </>
                  )}
                </article>
              ))}
            </div>

            {!effectiveSignedIn ? (
              <UnlockKnowledgePrompt
                contextLabel="Institutional Research Digests & Personal Literature Review Workspace"
                testId="student-research-unlock-prompt"
                onLoginClick={() => openStudentUnlock('signin')}
                onCreateAccountClick={() => openStudentUnlock('register')}
              />
            ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <form
                onSubmit={(e) => void handleSaveResearch(e)}
                className="lg:col-span-5 bg-agro-card rounded-3xl p-5 sm:p-6 border border-agro-border space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-agro-text">
                    {editingResearchId ? 'Edit Research Note' : 'Save Research Note / Literature Review'}
                  </h3>
                  {editingResearchId && (
                    <button
                      type="button"
                      onClick={resetResearchForm}
                      className="text-xs font-bold text-agro-gold hover:underline cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>

                <div>
                  <label htmlFor="res-title" className="block text-xs font-bold text-agro-muted mb-1">
                    Research Topic / Paper Title
                  </label>
                  <input
                    id="res-title"
                    type="text"
                    required
                    value={resTitle}
                    onChange={(e) => setResTitle(e.target.value)}
                    data-testid="research-note-title-input"
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="res-domain" className="block text-xs font-bold text-agro-muted mb-1">
                      Discipline
                    </label>
                    <input
                      id="res-domain"
                      type="text"
                      value={resDomain}
                      onChange={(e) => setResDomain(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    />
                  </div>
                  <div>
                    <label htmlFor="res-status" className="block text-xs font-bold text-agro-muted mb-1">
                      Note Status
                    </label>
                    <select
                      id="res-status"
                      value={resStatus}
                      onChange={(e) => setResStatus(e.target.value as 'draft' | 'review' | 'archived')}
                      className="w-full px-3 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold"
                    >
                      <option value="draft">Draft</option>
                      <option value="review">Under Review</option>
                      <option value="archived">Archived</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="res-citation" className="block text-xs font-bold text-agro-muted mb-1">
                    Citation / DOI Reference
                  </label>
                  <input
                    id="res-citation"
                    type="text"
                    value={resCitation}
                    onChange={(e) => setResCitation(e.target.value)}
                    placeholder="e.g., ICAR-IIWBR Technical Bulletin 2024"
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
                  />
                </div>

                <div>
                  <label htmlFor="res-hypothesis" className="block text-xs font-bold text-agro-muted mb-1">
                    Hypothesis / Abstract Summary
                  </label>
                  <textarea
                    id="res-hypothesis"
                    rows={3}
                    value={resHypothesis}
                    onChange={(e) => setResHypothesis(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text focus:outline-hidden focus:border-agro-gold resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={savingResearch}
                  data-testid="research-note-save-btn"
                  className="w-full py-3 rounded-xl bg-agro-gold hover:bg-agro-gold-hover disabled:opacity-60 text-agro-bg text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {savingResearch ? 'Saving...' : editingResearchId ? 'Update Research Note' : 'Save Research Note'}
                  </span>
                </button>
              </form>

              <div className="lg:col-span-7 space-y-3" data-testid="research-notes-list">
                <h3 className="font-display text-lg font-bold text-agro-text">
                  My Research Notes ({researchNotes.length})
                </h3>
                {researchNotes.length === 0 ? (
                  <div className="bg-agro-card rounded-2xl p-8 text-center border border-agro-border text-sm text-agro-muted">
                    No research notes saved yet. Log literature citations, experimental notes, or trial hypotheses on the left.
                  </div>
                ) : (
                  researchNotes.map((note) => (
                    <div
                      key={note.id}
                      className="bg-agro-card rounded-2xl p-4 sm:p-5 border border-agro-border flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <p className="text-xs text-agro-gold font-semibold capitalize">
                          {note.domain} · {note.status}
                        </p>
                        <h4 className="font-bold text-base text-agro-text">{note.title}</h4>
                        {note.citationRef && (
                          <p className="text-xs font-semibold text-agro-text">{note.citationRef}</p>
                        )}
                        {note.hypothesisOrSummary && (
                          <p className="text-xs text-agro-muted leading-relaxed">{note.hypothesisOrSummary}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingResearchId(note.id);
                            setResTitle(note.title);
                            setResDomain(note.domain);
                            setResCitation(note.citationRef);
                            setResHypothesis(note.hypothesisOrSummary);
                            setResStatus(note.status);
                          }}
                          aria-label={`Edit ${note.title}`}
                          className="p-2 rounded-lg bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border hover:border-agro-gold/60 transition-colors cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            void onDeleteResearchNote(note.id).then(() =>
                              onToast('info', `Deleted "${note.title}".`)
                            )
                          }
                          aria-label={`Delete ${note.title}`}
                          data-testid={`delete-research-note-${note.id}`}
                          className="p-2 rounded-lg bg-agro-surface hover:bg-red-900 text-red-300 hover:text-white border border-agro-border transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 5: SCIENTIFIC TERMINOLOGY & CROP ID KEYS                 */}
        {/* ============================================================ */}
        {activeTab === 'terminology' && (
          <div className="space-y-6">
            <div className="bg-agro-card rounded-2xl p-4 border border-agro-border">
              <label htmlFor="sr-term-search" className="block text-xs font-bold text-agro-gold mb-1.5">
                Filter Scientific Terms
              </label>
              <input
                id="sr-term-search"
                type="text"
                value={termQuery}
                onChange={(e) => setTermQuery(e.target.value)}
                placeholder="Search e.g. Allelopathy, CEC, Heterosis, LAI..."
                className="w-full px-3.5 py-2 rounded-xl bg-agro-surface border border-agro-border text-sm text-agro-text placeholder:text-agro-muted/65 focus:outline-hidden focus:border-agro-gold"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {slicePreviewItems(
                filteredTerms,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.terminology
              ).map((item) => (
                <article
                  key={item.term}
                  className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-2"
                >
                  <p className="text-xs font-semibold text-agro-gold">{item.discipline}</p>
                  <h2 className="font-bold text-base text-agro-text">{item.term}</h2>
                  <p className="text-xs text-agro-muted leading-relaxed">{item.definition}</p>
                </article>
              ))}
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-agro-text">
                Botanical Crop Identification Resources
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {slicePreviewItems(
                  CROP_ID_KEYS,
                  effectiveSignedIn,
                  MODULE_PREVIEW_LIMITS.cropIdKeys
                ).map((keyItem) => (
                  <div
                    key={keyItem.id}
                    className="bg-agro-card rounded-2xl p-5 border border-agro-border space-y-1.5"
                  >
                    <p className="text-xs font-semibold text-agro-gold">{keyItem.cotyledonOrVenation}</p>
                    <h3 className="font-bold text-base text-agro-text">{keyItem.groupName}</h3>
                    <p className="text-xs text-agro-muted leading-relaxed">{keyItem.diagnosticMorphology}</p>
                    <p className="text-xs font-semibold text-agro-gold">Examples: {keyItem.keyExamples}</p>
                  </div>
                ))}
              </div>
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                contextLabel={`Complete Scientific Terminology (${SCIENTIFIC_TERMS_EXTENDED.length} Terms) & Botanical ID Keys`}
                testId="student-terminology-unlock-prompt"
                onLoginClick={() => openStudentUnlock('signin')}
                onCreateAccountClick={() => openStudentUnlock('register')}
              />
            )}
          </div>
        )}

        {/* ============================================================ */}
        {/* TAB 6: OFFICIAL INTERNSHIPS & RAWE OPPORTUNITIES             */}
        {/* ============================================================ */}
        {activeTab === 'internships' && (
          <div className="space-y-6" data-testid="internships-panel">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {slicePreviewItems(
                VERIFIED_INTERNSHIP_PROGRAMS,
                effectiveSignedIn,
                MODULE_PREVIEW_LIMITS.internships
              ).map((prog) => (
                <article
                  key={prog.id}
                  className="bg-agro-card rounded-3xl p-6 border border-agro-border flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-agro-gold">{prog.organization}</p>
                    <h2 className="font-display text-xl font-bold text-agro-text">{prog.title}</h2>
                    <p className="text-xs font-semibold text-agro-gold/90">Eligible: {prog.targetStudents}</p>
                    {effectiveSignedIn && (
                      <>
                        <p className="text-xs sm:text-sm text-agro-muted leading-relaxed">{prog.focusAreas}</p>
                        <p className="text-xs text-agro-muted/90 pt-2 border-t border-agro-border">
                          {prog.verificationNote}
                        </p>
                      </>
                    )}
                  </div>
                  {effectiveSignedIn ? (
                    <a
                      href={prog.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-agro-gold hover:bg-agro-gold-hover text-agro-bg text-xs font-bold self-start transition-colors"
                    >
                      <span>Visit Official Organization Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openStudentUnlock('signin')}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-agro-surface hover:bg-agro-hover text-agro-gold border border-agro-border hover:border-agro-gold/60 text-xs font-bold self-start transition-colors cursor-pointer"
                    >
                      <span>Login to View Program Details</span>
                    </button>
                  )}
                </article>
              ))}
            </div>

            {!effectiveSignedIn && (
              <UnlockKnowledgePrompt
                contextLabel="Verified ICAR / SAUs / RAWE Internship Directory"
                testId="student-internships-unlock-prompt"
                onLoginClick={() => openStudentUnlock('signin')}
                onCreateAccountClick={() => openStudentUnlock('register')}
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
};
