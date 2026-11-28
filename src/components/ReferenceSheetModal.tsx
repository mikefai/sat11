import React from 'react';
import { X } from 'lucide-react';
import { MathText } from './MathText';

interface ReferenceSheetModalProps {
  open: boolean;
  onClose: () => void;
}

export const ReferenceSheetModal: React.FC<ReferenceSheetModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="SAT Math Reference Sheet">
      <div className="modal-card reference-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2>SAT Math Reference Sheet</h2>
            <p className="modal-subtitle">Official formulas provided on the Digital SAT</p>
          </div>
          <button className="icon-btn" onClick={onClose} aria-label="Close reference sheet">
            <X size={20} />
          </button>
        </div>

        <div className="ref-grid">
          <div className="ref-item">
            <svg viewBox="0 0 90 70" className="ref-svg">
              <circle cx="45" cy="35" r="26" fill="none" stroke="#131B26" strokeWidth="1.6" />
              <circle cx="45" cy="35" r="2.5" fill="#131B26" />
              <line x1="45" y1="35" x2="71" y2="35" stroke="#131B26" strokeWidth="1.4" />
              <text x="58" y="30" fontSize="12" fontStyle="italic" fill="#131B26">r</text>
            </svg>
            <div className="ref-formula">
              <MathText text={'$A = \\pi r^2$\n$C = 2\\pi r$'} />
            </div>
          </div>

          <div className="ref-item">
            <svg viewBox="0 0 95 70" className="ref-svg">
              <rect x="14" y="18" width="60" height="36" fill="none" stroke="#131B26" strokeWidth="1.6" />
              <text x="44" y="13" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">ℓ</text>
              <text x="82" y="40" fontSize="12" fontStyle="italic" fill="#131B26">w</text>
            </svg>
            <div className="ref-formula">
              <MathText text="$A = \ell w$" />
            </div>
          </div>

          <div className="ref-item">
            <svg viewBox="0 0 95 70" className="ref-svg">
              <polygon points="14,56 80,56 38,14" fill="none" stroke="#131B26" strokeWidth="1.6" />
              <line x1="38" y1="14" x2="38" y2="56" stroke="#131B26" strokeWidth="1.2" strokeDasharray="3,2" />
              <polyline points="38,49 45,49 45,56" fill="none" stroke="#131B26" strokeWidth="1.2" />
              <text x="31" y="40" fontSize="12" fontStyle="italic" fill="#131B26">h</text>
              <text x="47" y="68" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">b</text>
            </svg>
            <div className="ref-formula">
              <MathText text="$A = \frac{1}{2}bh$" />
            </div>
          </div>

          <div className="ref-item">
            <svg viewBox="0 0 95 70" className="ref-svg">
              <polygon points="18,56 80,56 18,16" fill="none" stroke="#131B26" strokeWidth="1.6" />
              <polyline points="18,48 26,48 26,56" fill="none" stroke="#131B26" strokeWidth="1.2" />
              <text x="9" y="40" fontSize="12" fontStyle="italic" fill="#131B26">b</text>
              <text x="48" y="68" textAnchor="middle" fontSize="12" fontStyle="italic" fill="#131B26">a</text>
              <text x="55" y="33" fontSize="12" fontStyle="italic" fill="#131B26">c</text>
            </svg>
            <div className="ref-formula">
              <MathText text="$c^2 = a^2 + b^2$" />
            </div>
          </div>

          <div className="ref-item ref-item-wide">
            <svg viewBox="0 0 190 76" className="ref-svg-wide">
              <polygon points="14,62 94,62 94,16" fill="none" stroke="#131B26" strokeWidth="1.5" />
              <polyline points="86,62 86,54 94,54" fill="none" stroke="#131B26" strokeWidth="1.1" />
              <text x="35" y="57" fontSize="10" fill="#131B26">30°</text>
              <text x="74" y="32" fontSize="10" fill="#131B26">60°</text>
              <text x="45" y="35" fontSize="11" fontStyle="italic" fill="#131B26">2x</text>
              <text x="99" y="42" fontSize="11" fontStyle="italic" fill="#131B26">x</text>
              <text x="54" y="74" textAnchor="middle" fontSize="11" fontStyle="italic" fill="#131B26">x√3</text>

              <polygon points="124,62 176,62 124,14" fill="none" stroke="#131B26" strokeWidth="1.5" />
              <polyline points="124,54 132,54 132,62" fill="none" stroke="#131B26" strokeWidth="1.1" />
              <text x="128" y="31" fontSize="10" fill="#131B26">45°</text>
              <text x="150" y="58" fontSize="10" fill="#131B26">45°</text>
              <text x="115" y="42" fontSize="11" fontStyle="italic" fill="#131B26">s</text>
              <text x="150" y="74" textAnchor="middle" fontSize="11" fontStyle="italic" fill="#131B26">s</text>
              <text x="156" y="33" fontSize="11" fontStyle="italic" fill="#131B26">s√2</text>
            </svg>
            <div className="ref-formula">Special Right Triangles</div>
          </div>

          <div className="ref-item">
            <div className="ref-shape-label">Rectangular Prism</div>
            <div className="ref-formula">
              <MathText text="$V = \ell wh$" />
            </div>
          </div>

          <div className="ref-item">
            <div className="ref-shape-label">Right Cylinder</div>
            <div className="ref-formula">
              <MathText text="$V = \pi r^2 h$" />
            </div>
          </div>

          <div className="ref-item">
            <div className="ref-shape-label">Sphere</div>
            <div className="ref-formula">
              <MathText text="$V = \frac{4}{3}\pi r^3$" />
            </div>
          </div>

          <div className="ref-item">
            <div className="ref-shape-label">Right Cone</div>
            <div className="ref-formula">
              <MathText text="$V = \frac{1}{3}\pi r^2 h$" />
            </div>
          </div>

          <div className="ref-item">
            <div className="ref-shape-label">Rectangular Pyramid</div>
            <div className="ref-formula">
              <MathText text="$V = \frac{1}{3}\ell wh$" />
            </div>
          </div>
        </div>

        <ul className="ref-notes">
          <li>The number of degrees of arc in a circle is <strong>360</strong>.</li>
          <li>The number of radians of arc in a circle is <MathText text="$2\pi$" />.</li>
          <li>The sum of the measures in degrees of the angles of a triangle is <strong>180</strong>.</li>
        </ul>
      </div>
    </div>
  );
};
