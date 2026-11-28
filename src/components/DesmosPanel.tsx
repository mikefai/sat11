import React, { useEffect, useRef, useState } from 'react';
import { Calculator, Play, RotateCcw, Sparkles, Lightbulb, HelpCircle } from 'lucide-react';
import { DesmosBounds, DesmosExpression, DesmosSolution } from '../types';
import { MathText } from './MathText';

declare global {
  interface Window {
    Desmos?: {
      GraphingCalculator: (
        elt: HTMLElement,
        options?: Record<string, unknown>
      ) => DesmosCalculatorInstance;
    };
  }
}

export interface DesmosCalculatorInstance {
  setBlank: (options?: Record<string, unknown>) => void;
  setExpression: (expr: Record<string, unknown>) => void;
  setExpressions: (exprs: Array<Record<string, unknown>>) => void;
  setMathBounds: (bounds: DesmosBounds) => void;
  updateSettings: (settings: Record<string, unknown>) => void;
  resize: () => void;
  destroy: () => void;
}

interface DesmosPanelProps {
  questionId: string;
  solution?: DesmosSolution;
  activeStepIndex: number | null;
  onSelectStep: (idx: number | null) => void;
  onOpenBeginnerGuide: () => void;
  /** Optional external payload trigger (e.g., when clicking Load Solution or Step) */
  loadPayload: {
    nonce: number;
    expressions: DesmosExpression[];
    bounds?: DesmosBounds;
    degreeMode?: boolean;
  } | null;
  onLoadFull: () => void;
  onResetCalc: () => void;
}

export const DesmosPanel: React.FC<DesmosPanelProps> = ({
  questionId,
  solution,
  activeStepIndex,
  onOpenBeginnerGuide,
  loadPayload,
  onLoadFull,
  onResetCalc,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const calcRef = useRef<DesmosCalculatorInstance | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let cancelled = false;
    let attempts = 0;

    const tryInit = () => {
      if (cancelled) return;
      if (window.Desmos && containerRef.current) {
        if (!calcRef.current) {
          calcRef.current = window.Desmos.GraphingCalculator(containerRef.current, {
            expressions: true,
            keypad: true,
            settingsMenu: true,
            zoomButtons: true,
            expressionsTopbar: true,
            border: false,
            autosize: true,
          });
        }
        setStatus('ready');
        return;
      }
      attempts += 1;
      if (attempts > 60) {
        setStatus('error');
        return;
      }
      window.setTimeout(tryInit, 150);
    };

    tryInit();
    return () => {
      cancelled = true;
    };
  }, []);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (calcRef.current) {
        calcRef.current.destroy();
        calcRef.current = null;
      }
    };
  }, []);

  // Clear calculator cleanly when switching to a new question
  useEffect(() => {
    if (status === 'ready' && calcRef.current) {
      calcRef.current.setBlank();
      calcRef.current.updateSettings({ degreeMode: Boolean(solution?.degreeMode) });
      calcRef.current.setMathBounds({ left: -10, right: 10, bottom: -7, top: 7 });
    }
  }, [questionId, status, solution?.degreeMode]);

  // Apply expressions whenever the user clicks "Load Full Solution" or a step
  useEffect(() => {
    if (status !== 'ready' || !calcRef.current || !loadPayload) return;
    const calc = calcRef.current;
    calc.setBlank();
    calc.updateSettings({ degreeMode: Boolean(loadPayload.degreeMode) });
    if (loadPayload.expressions.length > 0) {
      calc.setExpressions(loadPayload.expressions as Array<Record<string, unknown>>);
    }
    if (loadPayload.bounds) {
      calc.setMathBounds(loadPayload.bounds);
    }
    calc.resize();
  }, [loadPayload, status]);

  return (
    <aside className="desmos-studio" aria-label="Desmos Graphing Calculator">
      <div className="desmos-topbar">
        <div className="desmos-title-group">
          <Calculator size={17} />
          <span className="desmos-title">Desmos Graphing Calculator</span>
          {solution?.degreeMode && <span className="mode-pill">Degrees mode</span>}
        </div>
        <div className="desmos-actions">
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={onOpenBeginnerGuide}
            title="Learn the 6 core Digital SAT Desmos techniques"
          >
            <HelpCircle size={15} />
            <span>Beginner Guide</span>
          </button>
          <button
            type="button"
            className="btn-ghost-sm"
            onClick={onResetCalc}
            title="Clear all lines in Desmos"
          >
            <RotateCcw size={14} />
            <span>Clear</span>
          </button>
          {solution && (
            <button
              type="button"
              className="btn-teal-sm"
              onClick={onLoadFull}
              title="Load all expressions for this question directly into Desmos"
            >
              <Play size={14} />
              <span>Load Solution</span>
            </button>
          )}
        </div>
      </div>

      <div className="desmos-canvas-wrap">
        <div ref={containerRef} className="desmos-mount" />
        {status === 'loading' && (
          <div className="desmos-overlay">
            <div className="desmos-spinner" />
            <p>Loading Desmos Graphing Calculator...</p>
          </div>
        )}
        {status === 'error' && (
          <div className="desmos-overlay">
            <p className="desmos-error-title">Desmos could not load</p>
            <p className="desmos-error-copy">
              An internet connection is required to load the official Desmos calculator script. You can still follow the step-by-step Desmos keystrokes below or open desmos.com/testing/cb-digital-sat/graphing.
            </p>
          </div>
        )}
      </div>

      {solution && (
        <div className="desmos-status-strip">
          <Sparkles size={14} />
          <span>
            {activeStepIndex !== null
              ? `Showing Step ${activeStepIndex + 1} of ${solution.steps.length} — edit or explore freely above!`
              : 'Try solving it yourself in Desmos above, or click "Load Solution" / any step to see it live.'}
          </span>
        </div>
      )}
    </aside>
  );
};

interface DesmosWalkthroughProps {
  solution: DesmosSolution;
  activeStepIndex: number | null;
  onRunStep: (stepIdx: number) => void;
  onLoadFull: () => void;
}

export const DesmosWalkthrough: React.FC<DesmosWalkthroughProps> = ({
  solution,
  activeStepIndex,
  onRunStep,
  onLoadFull,
}) => {
  return (
    <div className="desmos-guide-card">
      <div className="desmos-guide-header">
        <div>
          <div className="desmos-strategy-row">
            <span className="strategy-pill">{solution.strategy}</span>
            {solution.degreeMode && <span className="degree-pill">Set Wrench → Degrees</span>}
          </div>
          <p className="desmos-overview">
            <MathText text={solution.overview} />
          </p>
        </div>
        <button type="button" className="btn-teal-sm" onClick={onLoadFull}>
          <Play size={14} />
          <span>Load Full Solution</span>
        </button>
      </div>

      <ol className="desmos-steps-list">
        {solution.steps.map((step, idx) => {
          const isActive = activeStepIndex === idx;
          return (
            <li key={idx} className={`desmos-step-item ${isActive ? 'is-active' : ''}`}>
              <div className="desmos-step-head">
                <div className="desmos-step-num-title">
                  <span className="step-badge">{idx + 1}</span>
                  <h4>{step.title}</h4>
                </div>
                {step.expressions && step.expressions.length > 0 && (
                  <button
                    type="button"
                    className={`btn-step-run ${isActive ? 'is-active' : ''}`}
                    onClick={() => onRunStep(idx)}
                  >
                    <Play size={12} />
                    <span>{isActive ? 'Loaded' : `Show Step ${idx + 1}`}</span>
                  </button>
                )}
              </div>

              {step.typeInDesmos && (
                <div className="desmos-type-box">
                  <span className="desmos-type-label">Type in Desmos:</span>
                  <code className="desmos-code">{step.typeInDesmos}</code>
                </div>
              )}

              <p className="desmos-step-text">
                <MathText text={step.instruction} />
              </p>

              {step.beginnerTip && (
                <div className="beginner-tip-box">
                  <Lightbulb size={15} className="tip-icon" />
                  <div>
                    <strong>Beginner tip:</strong> <MathText text={step.beginnerTip} />
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
};
