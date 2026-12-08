import React from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({ latex, display = true, className = '' }) => {
  let html = '';
  try {
    html = katex.renderToString(latex, {
      displayMode: display,
      throwOnError: false,
      strict: false,
    });
  } catch {
    html = latex;
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

/**
 * Renders prose containing inline $...$ or display $$...$$ math segments cleanly via KaTeX.
 */
export const RichText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  // Split by $$...$$ or $...$
  const parts = text.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          const inner = part.slice(2, -2);
          return <MathBlock key={idx} latex={inner} display={true} />;
        }
        if (part.startsWith('$') && part.endsWith('$')) {
          const inner = part.slice(1, -1);
          return <MathBlock key={idx} latex={inner} display={false} className="mx-0.5" />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
