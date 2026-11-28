import React from 'react';
import katex from 'katex';

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders text supporting:
 * - Display math: $$...$$
 * - Inline math: $...$
 * - Basic semantic HTML tags used in SAT passages: <em>, <u>, <strong>
 * - Paragraph breaks (\n\n) and single line breaks (\n)
 */
export const MathText: React.FC<MathTextProps> = ({ text, className }) => {
  const paragraphs = text.split('\n\n');

  const renderSegment = (segment: string, keyPrefix: string): React.ReactNode[] => {
    // Split on display math $$...$$ or inline math $...$
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\\])+\$)/g;
    const parts = segment.split(tokenRegex);

    return parts.map((part, idx) => {
      if (part.startsWith('$$') && part.endsWith('$$')) {
        const latex = part.slice(2, -2).trim();
        const html = katex.renderToString(latex, {
          displayMode: true,
          throwOnError: false,
          strict: false,
        });
        return (
          <span
            key={`${keyPrefix}-d-${idx}`}
            className="math-display-block"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      if (part.startsWith('$') && part.endsWith('$') && part.length >= 2) {
        const latex = part.slice(1, -1);
        const html = katex.renderToString(latex, {
          displayMode: false,
          throwOnError: false,
          strict: false,
        });
        return (
          <span
            key={`${keyPrefix}-i-${idx}`}
            className="math-inline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      }

      // Render safe formatting tags <em>, <u>, <strong> and blanks
      return renderFormattedText(part, `${keyPrefix}-t-${idx}`);
    });
  };

  const renderFormattedText = (raw: string, keyPrefix: string): React.ReactNode => {
    const tagRegex = /(<em>[\s\S]*?<\/em>|<u>[\s\S]*?<\/u>|<strong>[\s\S]*?<\/strong>|`[^`]+`|_______)/g;
    const pieces = raw.split(tagRegex);

    return (
      <React.Fragment key={keyPrefix}>
        {pieces.map((piece, i) => {
          if (piece.startsWith('<em>') && piece.endsWith('</em>')) {
            return <em key={i}>{piece.slice(4, -5)}</em>;
          }
          if (piece.startsWith('<u>') && piece.endsWith('</u>')) {
            return (
              <span key={i} className="passage-underline">
                {piece.slice(3, -4)}
              </span>
            );
          }
          if (piece.startsWith('<strong>') && piece.endsWith('</strong>')) {
            return <strong key={i}>{piece.slice(8, -9)}</strong>;
          }
          if (piece.startsWith('`') && piece.endsWith('`') && piece.length >= 2) {
            return (
              <code key={i} className="inline-desmos-code">
                {piece.slice(1, -1)}
              </code>
            );
          }
          if (piece === '_______') {
            return (
              <span key={i} className="sat-blank" aria-label="blank">
                &nbsp;
              </span>
            );
          }
          if (piece.includes('\n')) {
            const lines = piece.split('\n');
            return (
              <React.Fragment key={i}>
                {lines.map((line, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </React.Fragment>
            );
          }
          return piece;
        })}
      </React.Fragment>
    );
  };

  if (paragraphs.length === 1) {
    return <span className={className}>{renderSegment(paragraphs[0], 'p0')}</span>;
  }

  return (
    <div className={className}>
      {paragraphs.map((p, pIdx) => (
        <p key={pIdx} className="math-text-paragraph">
          {renderSegment(p, `p${pIdx}`)}
        </p>
      ))}
    </div>
  );
};
