import React, { useEffect, useRef, useState } from 'react';
import './HtmlEditorNotepad.scss';

interface HtmlEditorNotepadProps {
  activeTab: string;
  activeLink: string;
  content: string;
  setContent: (content: string) => void;
  isEdit: boolean;
}

const formatHtml = (html: string): string => {
  let formatted = '';
  let indent = 0;
  const tab = '  '; // 2 spaces for indentation

  // Remove extra whitespace and newlines
  html = html.replace(/\s+/g, ' ').trim();

  // Split by tags
  const tokens = html.split(/(<[^>]+>)/g).filter((token) => token.trim());

  tokens.forEach((token) => {
    if (token.startsWith('</')) {
      // Closing tag - decrease indent before adding
      indent = Math.max(0, indent - 1);
      formatted += '\n' + tab.repeat(indent) + token;
    } else if (token.startsWith('<')) {
      // Opening tag
      const isSelfClosing =
        token.endsWith('/>') ||
        /^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)/.test(
          token
        );
      const isInline =
        /^<(a|abbr|b|bdi|bdo|br|cite|code|data|dfn|em|i|kbd|mark|q|rp|rt|ruby|s|samp|small|span|strong|sub|sup|time|u|var|wbr)/.test(
          token
        );

      if (!isInline) {
        formatted += '\n' + tab.repeat(indent) + token;
        if (!isSelfClosing) {
          indent++;
        }
      } else {
        formatted += token;
      }
    } else {
      // Text content
      const trimmed = token.trim();
      if (trimmed) {
        formatted += trimmed;
      }
    }
  });

  return formatted.trim();
};

export const HtmlEditorNotepad: React.FC<HtmlEditorNotepadProps> = ({
  activeTab,
  activeLink = '',
  content,
  setContent,
  isEdit,
}) => {
  const [lineCol, setLineCol] = useState({ line: 1, col: 1 });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  useEffect(() => {
    if (!activeLink) return;

    fetch(activeLink)
      .then((res) => res.text())
      .then((html) => setContent(html))
      .catch((err) => console.error('Error loading HTML:', err));
  }, [activeLink]);

  useEffect(() => {
    if (activeLink) return;
    if (content && !activeLink) {
      try {
        const formatted = formatHtml(content);
        if (formatted !== content) {
          setContent(formatted);
        }
      } catch (error) {
        console.error('Error auto-formatting preview content:', error);
      }
      return;
    }
  }, [activeLink, content]);

  // update preview
  useEffect(() => {
    if (activeTab === 'preview' && iframeRef.current) {
      const doc = iframeRef.current.contentDocument;
      if (doc) {
        doc.open();
        doc.write(content);
        doc.close();
      }
    }
  }, [activeTab, content]);

  // compute line/col
  const updateLineCol = (el: HTMLTextAreaElement | null) => {
    if (!el) return;
    const pos = el.selectionStart ?? 0;
    const before = el.value.slice(0, pos);
    const lines = before.split('\n');
    setLineCol({
      line: lines.length,
      col: lines[lines.length - 1].length + 1,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    updateLineCol(e.target);
  };

  return (
    <div className="html-editor">
      <div className="html-editor-main">
        {activeTab === 'editor' ? (
          <textarea
            ref={textareaRef}
            value={content}
            spellCheck={false}
            readOnly={!isEdit}
            onChange={handleChange}
            onKeyUp={() => updateLineCol(textareaRef.current)}
          />
        ) : (
          <iframe ref={iframeRef} title="preview" />
        )}
      </div>
    </div>
  );
};

export default HtmlEditorNotepad;
