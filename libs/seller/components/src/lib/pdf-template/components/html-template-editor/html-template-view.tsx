import React, { useEffect, useRef, useState } from 'react';
import './HtmlEditorNotepad.scss';

interface HtmlEditorNotepadProps {
  activeTab: string;
  activeLink: string;
  content: string;
  setContent: (content: string) => void;
  isEdit: boolean;
}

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
