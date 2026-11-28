import React, { useEffect, useRef, useState } from 'react';
import { X, Play, AlertCircle, BookOpen } from 'lucide-react';
import { DESMOS_BEGINNER_LESSONS, BeginnerLesson } from '../data';
import { DesmosCalculatorInstance } from './DesmosPanel';

interface DesmosGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const DesmosGuideModal: React.FC<DesmosGuideModalProps> = ({ open, onClose }) => {
  const [selected, setSelected] = useState<BeginnerLesson>(DESMOS_BEGINNER_LESSONS[0]);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const calcRef = useRef<DesmosCalculatorInstance | null>(null);

  useEffect(() => {
    if (!open) {
      if (calcRef.current) {
        calcRef.current.destroy();
        calcRef.current = null;
      }
      return;
    }

    let cancelled = false;
    const init = () => {
      if (cancelled) return;
      if (window.Desmos && mountRef.current) {
        if (!calcRef.current) {
          calcRef.current = window.Desmos.GraphingCalculator(mountRef.current, {
            expressions: true,
            keypad: false,
            settingsMenu: true,
            zoomButtons: true,
            border: false,
          });
        }
        loadLesson(selected);
      } else {
        window.setTimeout(init, 150);
      }
    };
    init();
    return () => {
      cancelled = true;
    };
  }, [open]);

  const loadLesson = (lesson: BeginnerLesson) => {
    setSelected(lesson);
    if (!calcRef.current) return;
    calcRef.current.setBlank();
    calcRef.current.updateSettings({ degreeMode: Boolean(lesson.degreeMode) });
    calcRef.current.setExpressions(lesson.expressions as Array<Record<string, unknown>>);
    calcRef.current.setMathBounds(lesson.bounds);
    calcRef.current.resize();
  };

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Desmos for Digital SAT Beginners"
    >
      <div className="modal-card guide-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="guide-header-title">
            <BookOpen size={20} className="teal-icon" />
            <div>
              <h2>Desmos for SAT Beginners</h2>
              <p className="modal-subtitle">
                Click any of the 6 core techniques to load a live example from Practice Test #11.
              </p>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close beginner guide">
            <X size={20} />
          </button>
        </div>

        <div className="guide-body">
          <nav className="guide-sidebar" aria-label="Desmos Beginner Lessons">
            {DESMOS_BEGINNER_LESSONS.map((lesson, idx) => (
              <button
                key={lesson.id}
                type="button"
                className={`guide-lesson-btn ${selected.id === lesson.id ? 'is-selected' : ''}`}
                onClick={() => loadLesson(lesson)}
              >
                <span className="guide-lesson-num">{idx + 1}</span>
                <div className="guide-lesson-meta">
                  <strong>{lesson.title}</strong>
                  <span>{lesson.shortcut}</span>
                </div>
              </button>
            ))}
          </nav>

          <div className="guide-stage">
            <div className="guide-lesson-details">
              <div className="guide-detail-head">
                <h3>{selected.title}</h3>
                <button
                  type="button"
                  className="btn-teal-sm"
                  onClick={() => loadLesson(selected)}
                >
                  <Play size={13} />
                  <span>Reload Demo</span>
                </button>
              </div>
              <p className="guide-when">
                <strong>When to use:</strong> {selected.whenToUse}
              </p>
              <p className="guide-explain">{selected.explanation}</p>
              <div className="guide-watchout">
                <AlertCircle size={15} />
                <span>
                  <strong>Watch out:</strong> {selected.watchOut}
                </span>
              </div>
            </div>

            <div className="guide-desmos-box">
              <div ref={mountRef} className="desmos-mount" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
