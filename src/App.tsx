import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Grid,
  Home,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { MODULES, QUESTIONS_BY_MODULE, ALL_QUESTIONS } from './data';
import { DesmosBounds, DesmosExpression, ModuleId, Question } from './types';
import { MathText } from './components/MathText';
import { QuestionVisual } from './components/QuestionVisual';
import { DesmosPanel, DesmosWalkthrough } from './components/DesmosPanel';
import { ReferenceSheetModal } from './components/ReferenceSheetModal';
import { DesmosGuideModal } from './components/DesmosGuideModal';

type ViewMode = 'home' | 'module' | 'report';
type StudyMode = 'practice' | 'exam';

const STORAGE_KEY = 'sat-pt11-progress-v1';

interface SavedState {
  answers: Record<string, string>;
  checked: Record<string, boolean>;
  flagged: Record<string, boolean>;
  eliminated: Record<string, string[]>;
}

function normalizeSpr(raw: string): string {
  return raw.trim().replace(/,/g, '').replace(/\s+/g, '');
}

function isSprCorrect(userVal: string, q: Question): boolean {
  const cleaned = normalizeSpr(userVal);
  if (!cleaned) return false;
  const accepted = (q.acceptedAnswers ?? [q.correctAnswer]).map(normalizeSpr);
  if (accepted.includes(cleaned)) return true;

  // Numeric equivalence check (e.g., 8.6 == 43/5, .5062 == 0.5062)
  const parseNum = (s: string): number | null => {
    if (s.includes('/')) {
      const [numStr, denStr] = s.split('/');
      const num = Number(numStr);
      const den = Number(denStr);
      if (!Number.isNaN(num) && !Number.isNaN(den) && den !== 0) return num / den;
      return null;
    }
    const n = Number(s);
    return Number.isNaN(n) ? null : n;
  };

  const userNum = parseNum(cleaned);
  if (userNum === null) return false;
  return accepted.some((acc) => {
    const accNum = parseNum(acc);
    return accNum !== null && Math.abs(userNum - accNum) < 1e-4;
  });
}

function isQuestionCorrect(q: Question, answer: string | undefined): boolean {
  if (!answer) return false;
  if (q.type === 'mcq') return answer === q.correctAnswer;
  return isSprCorrect(answer, q);
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function App() {
  const [view, setView] = useState<ViewMode>('home');
  const [studyMode, setStudyMode] = useState<StudyMode>('practice');
  const [activeModule, setActiveModule] = useState<ModuleId>('rw1');
  const [questionIndex, setQuestionIndex] = useState<number>(0);

  // Persisted progress
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return (JSON.parse(raw) as SavedState).answers ?? {};
    } catch {
      // ignore storage errors
    }
    return {};
  });
  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return (JSON.parse(raw) as SavedState).checked ?? {};
    } catch {
      // ignore
    }
    return {};
  });
  const [flagged, setFlagged] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return (JSON.parse(raw) as SavedState).flagged ?? {};
    } catch {
      // ignore
    }
    return {};
  });
  const [eliminated, setEliminated] = useState<Record<string, string[]>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return (JSON.parse(raw) as SavedState).eliminated ?? {};
    } catch {
      // ignore
    }
    return {};
  });

  // UI toggles
  const [showDesmos, setShowDesmos] = useState<boolean>(true);
  const [showSolutionTab, setShowSolutionTab] = useState<'desmos' | 'algebra'>('desmos');
  const [showReference, setShowReference] = useState<boolean>(false);
  const [showBeginnerGuide, setShowBeginnerGuide] = useState<boolean>(false);
  const [showJumpGrid, setShowJumpGrid] = useState<boolean>(false);
  const [showTimer, setShowTimer] = useState<boolean>(true);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(39 * 60);

  // Desmos interactive step state
  const [activeStepIndex, setActiveStepIndex] = useState<number | null>(null);
  const [desmosPayload, setDesmosPayload] = useState<{
    nonce: number;
    expressions: DesmosExpression[];
    bounds?: DesmosBounds;
    degreeMode?: boolean;
  } | null>(null);

  useEffect(() => {
    try {
      const state: SavedState = { answers, checked, flagged, eliminated };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [answers, checked, flagged, eliminated]);

  useEffect(() => {
    if (!timerRunning || view !== 'module') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, view]);

  const currentModuleMeta = useMemo(
    () => MODULES.find((m) => m.id === activeModule)!,
    [activeModule]
  );
  const currentQuestions = QUESTIONS_BY_MODULE[activeModule];
  const currentQuestion = currentQuestions[questionIndex];

  const openModule = (modId: ModuleId, startIdx = 0) => {
    const meta = MODULES.find((m) => m.id === modId)!;
    setActiveModule(modId);
    setQuestionIndex(startIdx);
    setSecondsLeft(meta.minutes * 60);
    setTimerRunning(studyMode === 'exam');
    setActiveStepIndex(null);
    setDesmosPayload(null);
    setShowJumpGrid(false);
    setView('module');
  };

  const goToQuestion = (idx: number) => {
    setQuestionIndex(idx);
    setActiveStepIndex(null);
    setDesmosPayload(null);
    setShowJumpGrid(false);
  };

  const setAnswer = (qId: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const toggleEliminate = (qId: string, letter: string) => {
    setEliminated((prev) => {
      const list = prev[qId] ?? [];
      const next = list.includes(letter) ? list.filter((l) => l !== letter) : [...list, letter];
      return { ...prev, [qId]: next };
    });
  };

  const revealAnswer = (qId: string) => {
    setChecked((prev) => ({ ...prev, [qId]: true }));
  };

  const handleLoadFullDesmos = () => {
    if (!currentQuestion?.desmos) return;
    setShowDesmos(true);
    setActiveStepIndex(currentQuestion.desmos.steps.length - 1);
    setDesmosPayload({
      nonce: Date.now(),
      expressions: currentQuestion.desmos.fullExpressions,
      bounds: currentQuestion.desmos.bounds,
      degreeMode: currentQuestion.desmos.degreeMode,
    });
  };

  const handleRunDesmosStep = (stepIdx: number) => {
    if (!currentQuestion?.desmos) return;
    const step = currentQuestion.desmos.steps[stepIdx];
    setShowDesmos(true);
    setActiveStepIndex(stepIdx);
    setDesmosPayload({
      nonce: Date.now(),
      expressions: step.expressions ?? currentQuestion.desmos.fullExpressions,
      bounds: currentQuestion.desmos.bounds,
      degreeMode: currentQuestion.desmos.degreeMode,
    });
  };

  const handleResetDesmos = () => {
    setActiveStepIndex(null);
    setDesmosPayload({
      nonce: Date.now(),
      expressions: [],
      bounds: { left: -10, right: 10, bottom: -7, top: 7 },
      degreeMode: Boolean(currentQuestion?.desmos?.degreeMode),
    });
  };

  const clearAllProgress = () => {
    if (!window.confirm('Reset all saved answers and flags across SAT Practice Test #11?')) return;
    setAnswers({});
    setChecked({});
    setFlagged({});
    setEliminated({});
  };

  const totalAnswered = Object.keys(answers).filter((k) => answers[k]?.trim()).length;
  const totalCorrect = ALL_QUESTIONS.filter((q) => isQuestionCorrect(q, answers[q.id])).length;

  /* ============================ HOME VIEW ============================ */
  if (view === 'home') {
    return (
      <div className="app-shell">
        <header className="home-topbar">
          <div className="brand-mark">
            <span className="brand-badge">SAT</span>
            <span className="brand-name">Practice Test #11</span>
          </div>
          <div className="home-topbar-actions">
            <button
              type="button"
              className="btn-teal-outline"
              onClick={() => setShowBeginnerGuide(true)}
            >
              <BookOpen size={16} />
              <span>Desmos Beginner Guide</span>
            </button>
            <button
              type="button"
              className="btn-outline"
              onClick={() => setShowReference(true)}
            >
              <FileSpreadsheet size={16} />
              <span>Math Reference Sheet</span>
            </button>
            {totalAnswered > 0 && (
              <button
                type="button"
                className="btn-primary"
                onClick={() => setView('report')}
              >
                Score Report ({totalAnswered}/120)
              </button>
            )}
          </div>
        </header>

        <main className="home-main">
          <section className="hero-cover">
            <div className="hero-text">
              <div className="hero-kicker">Official Form 6XSL01 · Digital SAT Study Edition</div>
              <h1>The SAT Practice Test #11</h1>
              <p className="hero-lead">
                Every Reading &amp; Writing passage, graph, table, and Math question from the full
                120-question test—paired with a live Desmos graphing calculator and click-by-click
                beginner walkthroughs on all 54 Math problems.
              </p>

              <div className="mode-selector" role="group" aria-label="Study mode">
                <button
                  type="button"
                  className={`mode-choice ${studyMode === 'practice' ? 'is-active' : ''}`}
                  onClick={() => setStudyMode('practice')}
                >
                  <strong>Guided Practice Mode</strong>
                  <span>Check answers immediately, step through Desmos solutions, and read explanations.</span>
                </button>
                <button
                  type="button"
                  className={`mode-choice ${studyMode === 'exam' ? 'is-active' : ''}`}
                  onClick={() => setStudyMode('exam')}
                >
                  <strong>Timed Exam Mode</strong>
                  <span>Simulates official test timing; solutions stay hidden until you open your score report.</span>
                </button>
              </div>
            </div>

            <div className="hero-desmos-callout">
              <div className="callout-icon-wrap">
                <Calculator size={22} />
              </div>
              <h2>New to Desmos on the Digital SAT?</h2>
              <p>
                Every single Math question includes a live embedded Desmos calculator with one-click
                solution steps, exact keystrokes to type, and beginner tips (tables, regression{' '}
                <code>~</code>, intersections, fractions, and Degrees mode).
              </p>
              <div className="callout-actions">
                <button
                  type="button"
                  className="btn-teal"
                  onClick={() => setShowBeginnerGuide(true)}
                >
                  <Sparkles size={16} />
                  <span>Open Interactive Desmos Guide</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost-dark"
                  onClick={() => openModule('math1', 0)}
                >
                  <span>Jump to Math Module 1</span>
                </button>
              </div>
            </div>
          </section>

          <section className="modules-section" aria-label="Test Modules">
            <div className="section-head">
              <h2>Select a Module</h2>
              <div className="section-head-right">
                <span className="progress-summary">
                  {totalAnswered} of 120 answered
                </span>
                {totalAnswered > 0 && (
                  <button type="button" className="btn-text-danger" onClick={clearAllProgress}>
                    Reset progress
                  </button>
                )}
              </div>
            </div>

            <div className="module-grid">
              {MODULES.map((mod) => {
                const qs = QUESTIONS_BY_MODULE[mod.id];
                const answeredCount = qs.filter((q) => Boolean(answers[q.id]?.trim())).length;
                const correctCount = qs.filter(
                  (q) => checked[q.id] && isQuestionCorrect(q, answers[q.id])
                ).length;
                const pct = Math.round((answeredCount / mod.questionCount) * 100);

                return (
                  <article key={mod.id} className={`module-card section-${mod.section}`}>
                    <div className="module-card-top">
                      <span className={`section-tag tag-${mod.section}`}>
                        {mod.section === 'rw' ? 'Section 1 · Reading & Writing' : 'Section 2 · Math + Desmos'}
                      </span>
                      <span className="module-time">
                        <Clock size={14} /> {mod.minutes} min
                      </span>
                    </div>

                    <h3>{mod.title}</h3>
                    <p className="module-desc">{mod.description}</p>

                    <div className="module-progress-bar" aria-hidden="true">
                      <div className="module-progress-fill" style={{ width: `${pct}%` }} />
                    </div>

                    <div className="module-card-footer">
                      <span className="module-meta-count">
                        {answeredCount}/{mod.questionCount} answered
                        {correctCount > 0 && ` · ${correctCount} checked right`}
                      </span>
                      <button
                        type="button"
                        className={mod.section === 'math' ? 'btn-teal-sm' : 'btn-primary-sm'}
                        onClick={() => openModule(mod.id, 0)}
                      >
                        {answeredCount > 0 ? 'Continue' : 'Start Module'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </main>

        <ReferenceSheetModal open={showReference} onClose={() => setShowReference(false)} />
        <DesmosGuideModal open={showBeginnerGuide} onClose={() => setShowBeginnerGuide(false)} />
      </div>
    );
  }

  /* ============================ SCORE REPORT VIEW ============================ */
  if (view === 'report') {
    const rwQs = [...QUESTIONS_BY_MODULE.rw1, ...QUESTIONS_BY_MODULE.rw2];
    const mathQs = [...QUESTIONS_BY_MODULE.math1, ...QUESTIONS_BY_MODULE.math2];
    const rwCorrect = rwQs.filter((q) => isQuestionCorrect(q, answers[q.id])).length;
    const mathCorrect = mathQs.filter((q) => isQuestionCorrect(q, answers[q.id])).length;

    return (
      <div className="app-shell">
        <header className="exam-topbar">
          <button type="button" className="btn-ghost-sm" onClick={() => setView('home')}>
            <Home size={16} />
            <span>Overview</span>
          </button>
          <div className="topbar-center-title">Practice Test #11 — Score &amp; Review Report</div>
          <button type="button" className="btn-teal-sm" onClick={() => setShowBeginnerGuide(true)}>
            <BookOpen size={15} />
            <span>Desmos Guide</span>
          </button>
        </header>

        <main className="report-main">
          <section className="report-summary-band">
            <div className="score-block">
              <span className="score-label">Total Correct</span>
              <strong className="score-value">{totalCorrect} / 120</strong>
              <span className="score-sub">{totalAnswered} answered</span>
            </div>
            <div className="score-block">
              <span className="score-label">Reading &amp; Writing</span>
              <strong className="score-value">{rwCorrect} / 66</strong>
              <span className="score-sub">Modules 1 &amp; 2</span>
            </div>
            <div className="score-block score-block-teal">
              <span className="score-label">Math</span>
              <strong className="score-value">{mathCorrect} / 54</strong>
              <span className="score-sub">Modules 1 &amp; 2</span>
            </div>
          </section>

          {MODULES.map((mod) => {
            const qs = QUESTIONS_BY_MODULE[mod.id];
            const modCorrect = qs.filter((q) => isQuestionCorrect(q, answers[q.id])).length;
            return (
              <section key={mod.id} className="report-module-section">
                <div className="report-module-head">
                  <h2>{mod.title}</h2>
                  <span>
                    {modCorrect} / {mod.questionCount} correct
                  </span>
                </div>
                <div className="report-grid">
                  {qs.map((q, idx) => {
                    const userAns = answers[q.id];
                    const correct = isQuestionCorrect(q, userAns);
                    const stateClass = !userAns
                      ? 'is-blank'
                      : correct
                      ? 'is-correct'
                      : 'is-wrong';
                    return (
                      <button
                        key={q.id}
                        type="button"
                        className={`report-q-cell ${stateClass}`}
                        onClick={() => {
                          setStudyMode('practice');
                          setChecked((prev) => ({ ...prev, [q.id]: true }));
                          openModule(mod.id, idx);
                        }}
                        title={`Review Q${q.number}: Your answer ${userAns || '—'}, Correct ${q.correctAnswer}`}
                      >
                        <span className="rq-num">Q{q.number}</span>
                        <span className="rq-ans">{userAns || '—'}</span>
                        {!correct && <span className="rq-key">Key: {q.correctAnswer}</span>}
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </main>

        <DesmosGuideModal open={showBeginnerGuide} onClose={() => setShowBeginnerGuide(false)} />
      </div>
    );
  }

  /* ============================ ACTIVE MODULE WORKSPACE ============================ */
  const userAns = answers[currentQuestion.id] ?? '';
  const isChecked = studyMode === 'practice' && Boolean(checked[currentQuestion.id]);
  const isCorrect = isQuestionCorrect(currentQuestion, userAns);
  const isFlagged = Boolean(flagged[currentQuestion.id]);
  const elimList = eliminated[currentQuestion.id] ?? [];
  const isMath = currentQuestion.section === 'math';
  const hasPassage = Boolean(
    currentQuestion.passage || currentQuestion.notes || (currentQuestion.figureId && !isMath)
  );

  return (
    <div className="exam-shell">
      {/* Sticky Top Exam Header */}
      <header className="exam-topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={() => {
              setTimerRunning(false);
              setView('home');
            }}
          >
            <Home size={16} />
            <span className="hide-sm">Modules</span>
          </button>

          <select
            aria-label="Switch module"
            className="module-select"
            value={activeModule}
            onChange={(e) => openModule(e.target.value as ModuleId, 0)}
          >
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.title}
              </option>
            ))}
          </select>
        </div>

        <div className="topbar-center">
          {showTimer ? (
            <div className="timer-pill">
              <Clock size={14} />
              <span className="timer-digits">{formatClock(secondsLeft)}</span>
              <button
                type="button"
                className="timer-icon-btn"
                onClick={() => setTimerRunning((r) => !r)}
                title={timerRunning ? 'Pause timer' : 'Start timer'}
              >
                {timerRunning ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <button
                type="button"
                className="timer-icon-btn"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(currentModuleMeta.minutes * 60);
                }}
                title="Reset timer"
              >
                <RotateCcw size={13} />
              </button>
              <button
                type="button"
                className="timer-icon-btn"
                onClick={() => setShowTimer(false)}
                title="Hide timer"
              >
                <EyeOff size={13} />
              </button>
            </div>
          ) : (
            <button type="button" className="btn-ghost-sm" onClick={() => setShowTimer(true)}>
              <Eye size={14} />
              <span>Show Timer</span>
            </button>
          )}
        </div>

        <div className="topbar-right">
          {isMath && (
            <>
              <button
                type="button"
                className={`btn-tool ${showDesmos ? 'is-active-teal' : ''}`}
                onClick={() => setShowDesmos((s) => !s)}
              >
                <Calculator size={15} />
                <span>{showDesmos ? 'Hide Desmos' : 'Desmos'}</span>
              </button>
              <button
                type="button"
                className="btn-tool"
                onClick={() => setShowReference(true)}
              >
                <FileSpreadsheet size={15} />
                <span className="hide-md">Reference</span>
              </button>
            </>
          )}
          <button
            type="button"
            className="btn-tool"
            onClick={() => setStudyMode((m) => (m === 'practice' ? 'exam' : 'practice'))}
            title="Switch between Guided Practice Mode and Timed Exam Mode"
          >
            <span>{studyMode === 'practice' ? 'Practice Mode' : 'Exam Mode'}</span>
          </button>
          <button
            type="button"
            className="btn-primary-sm"
            onClick={() => setView('report')}
          >
            Score Report
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <main
        className={`workspace-body ${
          isMath
            ? showDesmos
              ? 'layout-math-desmos'
              : 'layout-math-solo'
            : hasPassage
            ? 'layout-rw-split'
            : 'layout-rw-solo'
        }`}
      >
        {/* Reading & Writing Left Passage Pane */}
        {!isMath && hasPassage && (
          <section className="pane-passage" aria-label="Reading passage">
            {currentQuestion.figureId && <QuestionVisual figureId={currentQuestion.figureId} />}

            {currentQuestion.passage2 ? (
              <div className="paired-texts">
                <div className="text-block">
                  <div className="text-label">Text 1</div>
                  <div className="passage-prose">
                    <MathText text={currentQuestion.passage ?? ''} />
                  </div>
                </div>
                <div className="text-block">
                  <div className="text-label">Text 2</div>
                  <div className="passage-prose">
                    <MathText text={currentQuestion.passage2} />
                  </div>
                </div>
              </div>
            ) : (
              <>
                {currentQuestion.passage && (
                  <div className="passage-prose">
                    <MathText text={currentQuestion.passage} />
                  </div>
                )}
                {currentQuestion.notes && (
                  <ul className="student-notes-list">
                    {currentQuestion.notes.map((note, idx) => (
                      <li key={idx}>
                        <MathText text={note} />
                      </li>
                    ))}
                  </ul>
                )}
                {currentQuestion.attribution && (
                  <p className="passage-attribution">{currentQuestion.attribution}</p>
                )}
              </>
            )}
          </section>
        )}

        {/* Question + Choices + Guided Solution Pane */}
        <section className="pane-question" aria-label={`Question ${currentQuestion.number}`}>
          <div className="question-header-bar">
            <div className="q-num-group">
              <span className="q-number-badge">{currentQuestion.number}</span>
              <span className="q-domain-tag">{currentQuestion.domain}</span>
              {currentQuestion.type === 'spr' && (
                <span className="spr-tag">Student-Produced Response</span>
              )}
            </div>
            <button
              type="button"
              className={`flag-btn ${isFlagged ? 'is-flagged' : ''}`}
              onClick={() => toggleFlag(currentQuestion.id)}
            >
              <Bookmark size={15} fill={isFlagged ? 'currentColor' : 'none'} />
              <span>{isFlagged ? 'Marked for Review' : 'Mark for Review'}</span>
            </button>
          </div>

          {/* Math Visual / Passage Setup */}
          {isMath && currentQuestion.figureId && (
            <QuestionVisual figureId={currentQuestion.figureId} />
          )}
          {isMath && currentQuestion.passage && (
            <div className="math-setup-text">
              <MathText text={currentQuestion.passage} />
            </div>
          )}

          <div className="question-prompt">
            <MathText text={currentQuestion.prompt} />
          </div>

          {/* Multiple Choice Options */}
          {currentQuestion.type === 'mcq' && currentQuestion.choices && (
            <div
              className={`choices-list ${
                currentQuestion.choices.some((c) => c.figureId) ? 'choices-grid-2x2' : ''
              }`}
              role="radiogroup"
              aria-label="Answer choices"
            >
              {currentQuestion.choices.map((choice) => {
                const selected = userAns === choice.letter;
                const isElim = elimList.includes(choice.letter);
                const showCorrect = isChecked && choice.letter === currentQuestion.correctAnswer;
                const showWrong = isChecked && selected && choice.letter !== currentQuestion.correctAnswer;

                return (
                  <div
                    key={choice.letter}
                    className={`choice-row ${selected ? 'is-selected' : ''} ${
                      isElim ? 'is-eliminated' : ''
                    } ${showCorrect ? 'is-correct' : ''} ${showWrong ? 'is-wrong' : ''}`}
                  >
                    <button
                      type="button"
                      className="choice-main-btn"
                      onClick={() => setAnswer(currentQuestion.id, choice.letter)}
                      aria-pressed={selected}
                    >
                      <span className="choice-letter">{choice.letter}</span>
                      <span className="choice-content">
                        {choice.figureId ? (
                          <QuestionVisual figureId={choice.figureId} />
                        ) : (
                          <MathText text={choice.text} />
                        )}
                      </span>
                    </button>
                    <button
                      type="button"
                      className="elim-btn"
                      onClick={() => toggleEliminate(currentQuestion.id, choice.letter)}
                      title={isElim ? 'Restore choice' : 'Cross out choice'}
                      aria-label={isElim ? `Restore choice ${choice.letter}` : `Cross out choice ${choice.letter}`}
                    >
                      {choice.letter}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {/* Student-Produced Response Input */}
          {currentQuestion.type === 'spr' && (
            <div className="spr-box">
              <label htmlFor="spr-input" className="spr-label">
                Enter your answer (up to 5 characters for positive, 6 for negative; fractions like{' '}
                <code>41/81</code> or decimals like <code>8.6</code> accepted; no commas or symbols):
              </label>
              <div className="spr-input-row">
                <input
                  id="spr-input"
                  type="text"
                  className={`spr-input ${
                    isChecked ? (isCorrect ? 'is-correct' : 'is-wrong') : ''
                  }`}
                  placeholder="e.g., 75 or 41/81"
                  value={userAns}
                  onChange={(e) => setAnswer(currentQuestion.id, e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && studyMode === 'practice') {
                      revealAnswer(currentQuestion.id);
                    }
                  }}
                />
                {userAns && (
                  <span className="spr-preview">
                    Preview: <strong>{userAns}</strong>
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Practice Mode Action Strip */}
          {studyMode === 'practice' && (
            <div className="practice-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => revealAnswer(currentQuestion.id)}
              >
                {isChecked ? 'Solution Shown' : 'Check Answer & Show Solution'}
              </button>

              {isMath && currentQuestion.desmos && (
                <button
                  type="button"
                  className="btn-teal-outline"
                  onClick={() => {
                    revealAnswer(currentQuestion.id);
                    setShowSolutionTab('desmos');
                    handleLoadFullDesmos();
                  }}
                >
                  <Sparkles size={15} />
                  <span>Solve with Desmos</span>
                </button>
              )}
            </div>
          )}

          {/* Feedback + Desmos / Algebra Walkthrough */}
          {isChecked && (
            <div className={`solution-panel ${userAns ? (isCorrect ? 'tone-correct' : 'tone-wrong') : 'tone-neutral'}`}>
              <div className="solution-banner">
                {userAns ? (
                  isCorrect ? (
                    <>
                      <CheckCircle2 size={18} />
                      <span>
                        Correct! Answer: <strong>{currentQuestion.correctAnswer}</strong>
                      </span>
                    </>
                  ) : (
                    <>
                      <XCircle size={18} />
                      <span>
                        Not quite — your answer was <strong>{userAns}</strong>. Correct answer:{' '}
                        <strong>{currentQuestion.correctAnswer}</strong>
                      </span>
                    </>
                  )
                ) : (
                  <>
                    <Sparkles size={18} />
                    <span>
                      Correct Answer: <strong>{currentQuestion.correctAnswer}</strong>
                    </span>
                  </>
                )}
              </div>

              {isMath && currentQuestion.desmos ? (
                <div className="solution-tabs-wrap">
                  <div className="solution-tabs" role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={showSolutionTab === 'desmos'}
                      className={`sol-tab ${showSolutionTab === 'desmos' ? 'is-active' : ''}`}
                      onClick={() => setShowSolutionTab('desmos')}
                    >
                      <Calculator size={14} />
                      <span>Desmos Beginner Solution</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={showSolutionTab === 'algebra'}
                      className={`sol-tab ${showSolutionTab === 'algebra' ? 'is-active' : ''}`}
                      onClick={() => setShowSolutionTab('algebra')}
                    >
                      <BookOpen size={14} />
                      <span>Algebraic / Concept Check</span>
                    </button>
                  </div>

                  {showSolutionTab === 'desmos' ? (
                    <DesmosWalkthrough
                      solution={currentQuestion.desmos}
                      activeStepIndex={activeStepIndex}
                      onRunStep={handleRunDesmosStep}
                      onLoadFull={handleLoadFullDesmos}
                    />
                  ) : (
                    <div className="algebra-explanation">
                      <MathText text={currentQuestion.explanation} />
                    </div>
                  )}
                </div>
              ) : (
                <div className="algebra-explanation">
                  <MathText text={currentQuestion.explanation} />
                </div>
              )}
            </div>
          )}

          {/* Always-visible quick Desmos walkthrough teaser for Math even before checking */}
          {isMath && studyMode === 'practice' && !isChecked && currentQuestion.desmos && (
            <div className="desmos-hint-bar">
              <div>
                <strong>Desmos Strategy:</strong> {currentQuestion.desmos.strategy} —{' '}
                <MathText text={currentQuestion.desmos.overview} />
              </div>
              <button
                type="button"
                className="btn-link-teal"
                onClick={() => {
                  revealAnswer(currentQuestion.id);
                  setShowSolutionTab('desmos');
                  handleRunDesmosStep(0);
                }}
              >
                Show Step 1 in Desmos
              </button>
            </div>
          )}
        </section>

        {/* Live Desmos Calculator Side Panel on Math Modules */}
        {isMath && showDesmos && (
          <DesmosPanel
            questionId={currentQuestion.id}
            solution={currentQuestion.desmos}
            activeStepIndex={activeStepIndex}
            onSelectStep={setActiveStepIndex}
            onOpenBeginnerGuide={() => setShowBeginnerGuide(true)}
            loadPayload={desmosPayload}
            onLoadFull={handleLoadFullDesmos}
            onResetCalc={handleResetDesmos}
          />
        )}
      </main>

      {/* Sticky Bottom Question Navigation Bar */}
      <footer className="exam-bottombar">
        <div className="bottombar-left">
          <span className="module-footer-label">{currentModuleMeta.shortTitle}</span>
        </div>

        <div className="bottombar-center">
          <button
            type="button"
            className="jump-trigger"
            onClick={() => setShowJumpGrid((v) => !v)}
          >
            <Grid size={15} />
            <span>
              Question {currentQuestion.number} of {currentQuestions.length}
            </span>
          </button>

          {showJumpGrid && (
            <div className="jump-popover" role="dialog" aria-label="Question navigator">
              <div className="jump-popover-head">
                <strong>{currentModuleMeta.title}</strong>
                <div className="jump-legend">
                  <span className="leg-dot leg-answered" /> Answered
                  <span className="leg-dot leg-flagged" /> Flagged
                </div>
              </div>
              <div className="jump-grid">
                {currentQuestions.map((q, idx) => {
                  const hasAns = Boolean(answers[q.id]?.trim());
                  const isFlg = Boolean(flagged[q.id]);
                  const isCurr = idx === questionIndex;
                  const isChk = studyMode === 'practice' && Boolean(checked[q.id]);
                  const ok = isChk && isQuestionCorrect(q, answers[q.id]);
                  const bad = isChk && hasAns && !ok;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      className={`jump-cell ${isCurr ? 'is-current' : ''} ${
                        hasAns ? 'is-answered' : ''
                      } ${isFlg ? 'is-flagged' : ''} ${ok ? 'is-ok' : ''} ${bad ? 'is-bad' : ''}`}
                      onClick={() => goToQuestion(idx)}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="bottombar-right">
          <button
            type="button"
            className="btn-outline-sm"
            disabled={questionIndex === 0}
            onClick={() => goToQuestion(questionIndex - 1)}
          >
            <ArrowLeft size={15} />
            <span>Back</span>
          </button>

          {questionIndex < currentQuestions.length - 1 ? (
            <button
              type="button"
              className="btn-primary-sm"
              onClick={() => goToQuestion(questionIndex + 1)}
            >
              <span>Next</span>
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              className="btn-teal-sm"
              onClick={() => setView('report')}
            >
              <span>Finish &amp; Score</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </footer>

      <ReferenceSheetModal open={showReference} onClose={() => setShowReference(false)} />
      <DesmosGuideModal open={showBeginnerGuide} onClose={() => setShowBeginnerGuide(false)} />
    </div>
  );
}
