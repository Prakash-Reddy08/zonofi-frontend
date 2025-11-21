import React, { useEffect, useRef, useState } from 'react';
import './HtmlEditorNotepad.scss';

interface HtmlEditorNotepadProps {
  activeTab: string;
}

export const HtmlEditorNotepad: React.FC<HtmlEditorNotepadProps> = ({
  activeTab,
}) => {
  const [content, setContent] = useState<string>(
    '<!DOCTYPE html>\n<html>\n  <body>\n    <h1>Hello World</h1>\n  </body>\n</html>'
  );

  const [lineCol, setLineCol] = useState({ line: 1, col: 1 });
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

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

  const handleSave = () => {
    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = () => navigator.clipboard.writeText(content);

  const handleFormat = () => {
    const formatted = content.replace(/>\s+</g, '>\n<');
    setContent(formatted);
  };

  return (
    <div className="html-editor">
      <div className="html-editor-main">
        {activeTab === 'editor' ? (
          <textarea
            ref={textareaRef}
            value={content}
            spellCheck={false}
            onChange={handleChange}
            onKeyUp={() => updateLineCol(textareaRef.current)}
          />
        ) : (
          <iframe ref={iframeRef} title="preview" />
        )}
      </div>

      <div className="html-editor-toolbar">
        <button onClick={handleFormat}>Format</button>
        <button onClick={handleCopy}>Copy</button>
        <button onClick={handleSave}>Download</button>
      </div>

      <div className="statusbar">
        Ln {lineCol.line}, Col {lineCol.col} | UTF-8 | HTML
      </div>
    </div>
  );
};

export default HtmlEditorNotepad;
