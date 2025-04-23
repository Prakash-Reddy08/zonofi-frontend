import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useMemo,
} from 'react';
import { Popover, List, ListItem, ListItemText } from '@mui/material';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import Highlighter from 'react-highlight-words';
import { SHARED_SVGS, useOuterClick } from '@zonofi/shared';
import './markdown-editor.scss';
// Types for our component props
export interface MarkdownEditorProps {
  text: string;
  setText: (value: string) => void;
  variableOptions: Array<{ name: string; value: string }>;
  isComponentDisabled?: boolean;
  title: string;
  description: string;
}

export const MarkdownEditor: React.FC<MarkdownEditorProps> = ({
  text,
  setText,
  variableOptions,
  isComponentDisabled,
  title,
  description,
}) => {
  const [markdownValue, setMarkdownValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [variableAnchorEl, setVariableAnchorEl] = useState<HTMLElement | null>(
    null
  );
  const [cursorPosition, setCursorPosition] = useState<{
    start: number;
    end: number;
  } | null>(null);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);

  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const highlighterDivRef = useRef<HTMLDivElement>(null);

  const pickerRef = useOuterClick(
    useCallback((event) => {
      if ((event.target as Element).closest('.formatting-buttons-Emoji'))
        return;
      setIsEmojiPickerOpen(false);
    }, [])
  );

  // Utility functions
  const toCamelCase = useCallback(
    (str: string) =>
      str
        .split(' ')
        .map(
          (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        )
        .join(' '),
    []
  );

  const extractVariables = useCallback(
    (value: string) => {
      const regex = /\{\{([^}]+)\}\}/g;
      const matches: string[] = [];
      let match: RegExpExecArray | null;
      while ((match = regex.exec(value)) !== null) {
        matches.push(toCamelCase(match[1].split('_').join(' ')));
      }
      return matches;
    },
    [toCamelCase]
  );

  // Memoize highlighted variables for better performance
  const highlightedVariables = useMemo(() => {
    return (
      extractVariables(markdownValue)?.map(
        (v) => `{{${v.split(' ').join('_')?.toLowerCase()}}}`
      ) || []
    );
  }, [markdownValue, extractVariables]);

  // Update heights function
  const updateHeights = useCallback(() => {
    if (textAreaRef.current && highlighterDivRef.current) {
      const ta = textAreaRef.current;
      ta.style.height = 'auto';
      const newHeight = Math.max(ta.scrollHeight, 150);
      ta.style.height = `${newHeight}px`;
      highlighterDivRef.current.style.height = `${newHeight - 2}px`;
      if (ta.parentElement) {
        ta.parentElement.style.height = `${newHeight}px`;
      }
    }
  }, []);

  const applyFormatting = useCallback(
    (format: 'bold' | 'italic' | 'strikethrough') => {
      const textarea = textAreaRef.current;
      if (!textarea || isComponentDisabled) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selectedText = markdownValue.substring(start, end);
      let formattedText = '';
      let marker = '';

      switch (format) {
        case 'bold':
          marker = '*';
          break;
        case 'italic':
          marker = '_';
          break;
        case 'strikethrough':
          marker = '~';
          break;
      }

      formattedText = `${marker}${selectedText}${marker}`;

      const newVal =
        markdownValue.slice(0, start) +
        formattedText +
        markdownValue.slice(end);
      setMarkdownValue(newVal);

      // Set focus and cursor position after state update
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(
          start + marker.length + selectedText.length,
          start + marker.length + selectedText.length
        );
      }, 0);
    },
    [markdownValue, isComponentDisabled]
  );

  const handleVariableButtonClick = useCallback(() => {
    const textarea = textAreaRef.current;
    if (textarea && !isComponentDisabled) {
      setCursorPosition({
        start: textarea.selectionStart,
        end: textarea.selectionEnd,
      });
      setVariableAnchorEl(textarea);
    }
  }, [isComponentDisabled]);

  const handleEmojiButtonClick = useCallback(() => {
    if (!isComponentDisabled) {
      setIsEmojiPickerOpen(true);
    }
  }, [isComponentDisabled]);

  const handleEmojiSelect = useCallback(
    (emojiObject: any) => {
      const textarea = textAreaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const emojiText = emojiObject.emoji || '😀';
      const newVal =
        markdownValue.slice(0, start) + emojiText + markdownValue.slice(start);

      setMarkdownValue(newVal);
      setIsEmojiPickerOpen(false);

      // Set focus after state update
      setTimeout(() => {
        textarea.focus();
        textarea.setSelectionRange(
          start + emojiText.length,
          start + emojiText.length
        );
      }, 10);
    },
    [markdownValue]
  );

  const handleVariableSelection = useCallback(
    (name: string) => {
      if (!cursorPosition) return;

      const placeholder = `{{${name.split(' ').join('_').toLowerCase()}}}`;
      const newVal =
        markdownValue.slice(0, cursorPosition.start) +
        placeholder +
        markdownValue.slice(cursorPosition.start);

      setMarkdownValue(newVal);
      setVariableAnchorEl(null);

      // Set focus after state update
      setTimeout(() => {
        if (textAreaRef.current) {
          textAreaRef.current.focus();
          const newPosition = cursorPosition.start + placeholder.length;
          textAreaRef.current.setSelectionRange(newPosition, newPosition);
        }
      }, 0);
    },
    [cursorPosition, markdownValue]
  );

  const handleTextAreaKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const textarea = textAreaRef.current;
      if (!textarea || isComponentDisabled) return;
      // Trigger variable dropdown
      if (['{', '/'].includes(e.key)) {
        setCursorPosition({
          start: textarea.selectionStart,
          end: textarea.selectionEnd,
        });
        setVariableAnchorEl(textarea);
      }

      // Capture height after the keydown is processed
      setTimeout(updateHeights, 0);
    },
    [isComponentDisabled, updateHeights]
  );

  const handleTextAreaChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const val = e.target.value;
      setMarkdownValue(val);
    },
    []
  );

  //   Sync external text changes into local state
  useEffect(() => {
    setMarkdownValue(text);
  }, [text]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setText(markdownValue);
    }, 1000);
    return () => clearTimeout(timeout);
  }, [markdownValue]);
  // Update heights when markdownValue changes
  useEffect(() => {
    updateHeights();
  }, [markdownValue, updateHeights]);

  // Toolbar component - memoized to prevent unnecessary re-renders
  const CustomToolbar = React.memo(() => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            className="formatting-buttons-container"
            style={{ display: 'flex', alignItems: 'center', gap: '2px' }}
          >
            <div
              className="formatting-buttons"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                applyFormatting('bold');
              }}
              style={{
                ...(isComponentDisabled
                  ? { cursor: 'not-allowed', opacity: 0.6 }
                  : { cursor: 'pointer' }),
              }}
            >
              B
            </div>
            <div
              className="formatting-buttons"
              onClick={() => applyFormatting('italic')}
              style={{
                ...(isComponentDisabled
                  ? { cursor: 'not-allowed', opacity: 0.6 }
                  : { cursor: 'pointer' }),
              }}
            >
              <i>I</i>
            </div>
            <div
              className="formatting-buttons"
              onClick={() => applyFormatting('strikethrough')}
              style={{
                ...(isComponentDisabled
                  ? { cursor: 'not-allowed', opacity: 0.6 }
                  : { cursor: 'pointer' }),
              }}
            >
              <s>S</s>
            </div>
            <div
              className="formatting-buttons formatting-buttons-Emoji"
              onClick={handleEmojiButtonClick}
              style={{
                ...(isComponentDisabled
                  ? { cursor: 'not-allowed', opacity: 0.6 }
                  : { cursor: 'pointer' }),
              }}
            >
              <Emoji unified="1f60a" size={20} />
            </div>
            <div className="emoji-picker-container" ref={pickerRef}>
              {isEmojiPickerOpen && (
                <EmojiPicker
                  categories={[]}
                  width={264}
                  height={240}
                  open={isEmojiPickerOpen}
                  previewConfig={{
                    showPreview: false,
                  }}
                  onEmojiClick={handleEmojiSelect}
                  lazyLoadEmojis={true}
                  className="primary-font-semibold"
                />
              )}
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              height: '24px',
              alignItems: 'center',
              justifyContent: 'center',
              width: '1px',
              backgroundColor: '#d9d9d9',
            }}
          />
          <button
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px 4px',
              gap: '4px',
              fontSize: '14px',
              lineHeight: '20px',
              color: '#32A7E8',
              background: 'transparent',
              cursor: isComponentDisabled ? 'not-allowed' : 'pointer',
              opacity: isComponentDisabled ? 0.6 : 1,
              border: 'none',
            }}
            onClick={handleVariableButtonClick}
            disabled={isComponentDisabled}
          >
            <SHARED_SVGS.AddCircleUnfilled width={20} height={20} />
            Add Variable
            <SHARED_SVGS.InfoIconButton width={20} height={20} />
          </button>
        </div>
        <div className="primary-font-regular key-container">
          Use <span className="primary-font-semibold key-box">/</span> or{' '}
          <span className="primary-font-semibold key-box">{'{'}</span> key to
          add variables
        </div>
      </div>
    );
  });

  const isTextLimitReached = markdownValue?.length > 1024;
  const isEditorDisabled = isComponentDisabled || isTextLimitReached;

  return (
    <div className="markdown-editor">
      <div className="markdown-editor__header">
        <div className="markdown-editor__header-title">
          <span className="primary-font-semibold">{title || 'Body'}</span>
          <span className="markdown-editor__header-title-desc">
            {description ??
              'Enter the text for your message. Use markdown formatting and variables as needed.'}
          </span>
        </div>
        <div className="markdown-editor__textarea-section">
          <CustomToolbar />
          <div
            className={`markdown-editor__textarea-container ${
              isFocused
                ? 'markdown-editor__textarea-container--focused'
                : 'markdown-editor__textarea-container--blurred'
            }`}
          >
            <div
              className="markdown-editor__highlighter"
              ref={highlighterDivRef}
            >
              <Highlighter
                key={markdownValue}
                highlightClassName="highlighted-variable"
                highlightStyle={{
                  color: '#1e855a',
                  fontWeight: 'semibold',
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  lineHeight: 'inherit',
                  whiteSpace: 'pre-wrap',
                  background: 'transparent',
                }}
                activeClassName="active-variable"
                searchWords={highlightedVariables}
                autoEscape={true}
                textToHighlight={markdownValue}
              />
            </div>
            <textarea
              ref={textAreaRef}
              className="markdown-editor__textarea"
              onChange={(e) => {
                handleTextAreaChange(e);
                updateHeights();
              }}
              onKeyDown={(e) => {
                handleTextAreaKeyDown(e);
                setTimeout(updateHeights, 0);
              }}
              onKeyUp={updateHeights}
              value={markdownValue}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              disabled={isEditorDisabled}
              placeholder={`Enter text in English`}
            />
          </div>
          {isTextLimitReached && (
            <div style={{ color: 'red', fontSize: '12px', marginTop: '4px' }}>
              Character limit reached (1024 characters max)
            </div>
          )}
        </div>
      </div>

      <Popover
        open={Boolean(variableAnchorEl)}
        anchorEl={variableAnchorEl}
        onClose={() => setVariableAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <List sx={{ width: 300, maxHeight: 300, overflow: 'auto' }}>
          <ListItem
            className="primary-font-regular"
            sx={{ fontSize: 12, color: '#8c8c8c', letterSpacing: '4%' }}
          >
            {variableOptions.length} Variables
          </ListItem>
          {variableOptions.map((opt) => (
            <ListItem
              button
              key={opt.value}
              onClick={() => handleVariableSelection(opt.name)}
            >
              <ListItemText primary={opt.name} secondary={`{{${opt.value}}}`} />
            </ListItem>
          ))}
        </List>
      </Popover>
    </div>
  );
};
