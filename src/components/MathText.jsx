import katex from 'katex';
import { useMemo } from 'react';

/**
 * Renders a raw LaTeX expression using KaTeX.
 */
export function MathFormula({ tex, display = false, className = '' }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(String(tex ?? ''), {
        displayMode: display,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return String(tex ?? '');
    }
  }, [tex, display]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

/**
 * Renders prose mixed with inline ($...$) and block ($$...$$) LaTeX segments.
 */
export function MathText({ text, className = '' }) {
  const parts = useMemo(() => {
    const raw = String(text ?? '');
    // Match $$...$$ first, then $...$ (non-greedy)
    const tokenRegex = /(\$\$[\s\S]+?\$\$|\$(?!\s)(?:\\.|[^$\\])+?(?<!\s)\$|\$[^\s$]\$)/g;
    const result = [];
    let lastIndex = 0;
    let match;

    while ((match = tokenRegex.exec(raw)) !== null) {
      if (match.index > lastIndex) {
        result.push({ type: 'text', value: raw.slice(lastIndex, match.index) });
      }
      const token = match[0];
      if (token.startsWith('$$') && token.endsWith('$$')) {
        result.push({ type: 'display', value: token.slice(2, -2).trim() });
      } else {
        result.push({ type: 'inline', value: token.slice(1, -1).trim() });
      }
      lastIndex = match.index + token.length;
    }

    if (lastIndex < raw.length) {
      result.push({ type: 'text', value: raw.slice(lastIndex) });
    }
    return result;
  }, [text]);

  const renderPlainWithBold = (str, keyPrefix) => {
    const boldParts = str.split(/(\*\*[^*]+\*\*)/g);
    return boldParts.map((bp, i) => {
      if (bp.startsWith('**') && bp.endsWith('**')) {
        return <strong key={`${keyPrefix}-b-${i}`}>{bp.slice(2, -2)}</strong>;
      }
      return <span key={`${keyPrefix}-t-${i}`}>{bp}</span>;
    });
  };

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return <span key={idx}>{renderPlainWithBold(part.value, idx)}</span>;
        }
        if (part.type === 'display') {
          return (
            <span key={idx} className="math-block-wrap" style={{ display: 'block', margin: '0.65rem 0' }}>
              <MathFormula tex={part.value} display />
            </span>
          );
        }
        return <MathFormula key={idx} tex={part.value} display={false} />;
      })}
    </span>
  );
}
