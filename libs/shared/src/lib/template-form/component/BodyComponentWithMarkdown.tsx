import React, { useState, useRef, useEffect } from 'react';
import './body-component-with-markdown.scss';
// import MDEditor from '@uiw/react-md-editor';
import { Popover, List, ListItem, ListItemText } from '@mui/material';
import EmojiPicker, { Emoji } from 'emoji-picker-react';
import {
  BodyComponent,
  ComponentType,
  ComponentTypeEnum,
  Languages,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../../assets';
import { ZoInputText } from '@zonofi/zo-components';
import Highlighter from 'react-highlight-words';
import { highlight, useOuterClick } from '../../helpers';

// Sample variable options - you can replace this with your actual data
const variableOptions = [
  { name: 'Customer Contact Name', value: 'customer_contact_name' },
  { name: 'Customer Firm Name', value: 'customer_firm_name' },
  { name: 'Seller Firm Name', value: 'seller_firm_name' },
  { name: 'Seller Waba Number', value: 'seller_waba_number' },
  { name: 'Seller WABA No Wa Me link', value: 'seller_waba_number_wa_me_link' },
  { name: 'Campaign Name', value: 'campaign_name' },
  { name: 'Custom', value: 'custom' },
];

export const BodyComponentWithMarkdown: React.FC<{
  componentIndex: number;
  isComponentDisabled: boolean;
  isViewMode: boolean;
  templateLanguage: Languages | '';
  foundComponentBody: BodyComponent;
  handleTextChange: (componentType: ComponentTypeEnum, value: string) => void;
  handleBodyExampleChange: (exampleIndex: number, value: string) => void;
  addBodyExample: (value: string) => void;
  removeBodyExample: (exampleIndex: number) => void;
  getExamples: (
    component: ComponentType,
    type: 'body' | 'header' | 'buttons',
    buttonIndex?: number
  ) => string[];
  components: ComponentType[];
  screen: 'edit' | 'view' | 'add';
}> = ({
  componentIndex,
  isComponentDisabled,
  isViewMode,
  templateLanguage,
  foundComponentBody,
  handleTextChange,
  handleBodyExampleChange,
  addBodyExample,
  removeBodyExample,
  getExamples,
  components,
  screen,
}) => {
  const [markdownValue, setMarkdownValue] = useState(
    foundComponentBody && 'text' in foundComponentBody
      ? foundComponentBody.text
      : ''
  );
  const [isFocused, setIsFocused] = useState(false);
  const [variableAnchorEl, setVariableAnchorEl] = useState<any>(null);
  const [emojiAnchorEl, setEmojiAnchorEl] = useState<any>(null);
  const [cursorPosition, setCursorPosition] = useState<any>(null);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false);
  const editorRef = useRef<any>(null);
  const hightlighterDivRef = useRef<HTMLDivElement>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const pickerRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.formatting-buttons-Emoji')) return;
    setIsEmojiPickerOpen(false);
  });

  // Get all examples from the current body component
  const examples = getExamples(
    foundComponentBody ||
      (components?.find(
        (c) => c?.type === ComponentTypeEnum.BODY
      ) as ComponentType),
    'body'
  );

  const toCamelCase = (str) => {
    return str
      .split(' ')
      .map(function (word, index) {
        // Upper case the first char and lowercase the rest.
        return word?.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase();
      })
      .join(' ');
  };

  // Extract variables from text content
  const extractVariables = (text) => {
    const regex = /\{\{([^}]+)\}\}/g;
    let matches = [];
    let match;

    while ((match = regex.exec(text)) !== null) {
      matches?.push(toCamelCase(match[1]?.split('_')?.join(' ')) ?? '');
    }

    return matches;
  };

  const replaceNumberedVariables = (
    text: string,
    variables: string[]
  ): string => {
    return text.replace(/\{\{(\d+)\}\}/g, (match, numStr) => {
      const num = parseInt(numStr, 10);
      if (num >= 1 && num <= variables.length) {
        return `{{${variables[num - 1]}}}`;
      }
      return match;
    });
  };

  // Handle markdown changes
  useEffect(() => {
    if (
      markdownValue !==
      (foundComponentBody && 'text' in foundComponentBody
        ? foundComponentBody?.text
        : '')
    ) {
      handleTextChange(ComponentTypeEnum.BODY, markdownValue);
    }
  }, [markdownValue]);

  // Handle formatting buttons
  const applyFormatting = (format) => {
    const textarea = textAreaRef?.current;
    if (!textarea) return;

    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const selectedText = markdownValue?.substring(start, end);

    let formattedText = '';
    let cursorOffset = 1;

    switch (format) {
      case 'bold':
        formattedText = `*${selectedText}*`;
        cursorOffset = 1;
        break;
      case 'italic':
        formattedText = `_${selectedText}_`;
        cursorOffset = 1;
        break;
      case 'strikethrough':
        formattedText = `~${selectedText}~`;
        cursorOffset = 1;
        break;
      default:
        return;
    }

    const newValue =
      markdownValue?.substring(0, start) +
      formattedText +
      markdownValue?.substring(end);
    setMarkdownValue(newValue);

    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(
        start + cursorOffset + selectedText?.length,
        start + cursorOffset + selectedText?.length
      );
    }, 0);
  };

  const handleVariableButtonClick = (event) => {
    const textarea = textAreaRef?.current;
    if (textarea) {
      setCursorPosition({
        start: textarea?.selectionStart,
        end: textarea?.selectionEnd,
      });
      setVariableAnchorEl(textarea);
    }
  };

  const handleEmojiButtonClick = (event) => {
    setIsEmojiPickerOpen(true);
    setEmojiAnchorEl(event?.currentTarget);
  };

  const handleEmojiSelect = (emoji) => {
    try {
      const textarea = textAreaRef?.current;
      if (textarea) {
        const start = textarea?.selectionStart;
        const emojiText = emoji?.emoji || '😀';
        const newValue =
          markdownValue?.substring(0, start) +
          emojiText +
          markdownValue?.substring(start);

        setMarkdownValue(newValue);
        setEmojiAnchorEl(null);
        setIsEmojiPickerOpen(false);

        setTimeout(() => {
          textarea?.focus();
          const newPosition = start + emojiText.length;
          textarea?.setSelectionRange(newPosition, newPosition);
        }, 10);
      }
    } catch (e) {
      console.error('error while adding emoji : ', e);
    }
  };

  const applyBoldToVariables = (text: string): string => {
    const regex = /(?<!\*\*)\{\{([^}]+)\}\}(?!\*\*)/g;
    return text?.replace(regex, '**{{$1}}**');
  };

  const handleVariableSelection = (
    variableName: string,
    variableValue: string
  ) => {
    if (cursorPosition) {
      const variableText = `{{${variableName
        ?.split(' ')
        .join('_')
        .toLowerCase()}}}`;

      // Insert variable into markdown
      const newValue =
        markdownValue?.slice(0, cursorPosition?.start + 1) +
        variableText +
        markdownValue?.substring(cursorPosition?.start + 1);
      setMarkdownValue(newValue);

      // Add example with the variable value directly
      addBodyExample(variableValue); // This should be the only call needed

      setVariableAnchorEl(null);
    }
  };

  // const isCursorInVariable = (position: number) => {
  //   const variables = extractVariables(markdownValue);
  //   const regex = /\{\{([^}]+)\}\}/g;
  //   let match;

  //   while ((match = regex.exec(markdownValue)) !== null) {
  //     const start = match.index;
  //     const end = start + match[0].length;
  //     if (position >= start && position <= end) {
  //       return true;
  //     }
  //   }
  //   return false;
  // };

  // Updated cursor position check
  const isCursorInVariable = (position: number): boolean => {
    const regex = /(\*\*)?\{\{([^}]+)\}\}(\*\*)?/g;
    let match;

    while ((match = regex.exec(markdownValue)) !== null) {
      const start = match.index - 1;
      const end = start + match[0].length - 1;
      // Check if position is strictly inside the variable (not at edges)
      if (position > start && position < end) {
        return true;
      }
    }
    return false;
  };

  const handleTextAreaKeyDown = (e: React.KeyboardEvent) => {
    const textarea = textAreaRef.current;
    if (!textarea) return;

    const cursorPos = textarea.selectionStart;
    const currentValue = markdownValue;

    if (e.key === 'Backspace') {
      // Match variables with optional formatting
      const regex = /(\*\*)?\{\{([^}]+)\}\}(\*\*)?/g;
      const variables: Array<{
        start: number;
        end: number;
        name: string;
      }> = [];

      let match;
      while ((match = regex.exec(currentValue)) !== null) {
        variables.push({
          start: match.index,
          end: match.index + match[0].length,
          name: match[2],
        });
      }

      // Check if previous character is part of a variable
      const prevCharPos = cursorPos - 1;
      const deletedVariable = variables.find(
        (v) => prevCharPos >= v.start && prevCharPos < v.end
      );

      if (deletedVariable) {
        e.preventDefault();

        // Remove entire variable
        const newText =
          currentValue.slice(0, deletedVariable.start) +
          currentValue.slice(deletedVariable.end);

        setMarkdownValue(newText);

        // Find and remove example
        const variableIndex = variables.findIndex(
          (v) => v.start === deletedVariable.start
        );
        if (variableIndex !== -1) {
          removeBodyExample(variableIndex);
        }

        // Move cursor to variable start
        requestAnimationFrame(() => {
          textarea.selectionStart = deletedVariable.start;
          textarea.selectionEnd = deletedVariable.start;
        });
      }
    }

    // Modified variable insertion triggers
    if (['{', '/'].includes(e.key)) {
      e.preventDefault();
      const isInVariable = isCursorInVariable(cursorPos);
      if (!isInVariable) {
        setCursorPosition({
          start: cursorPos,
          end: cursorPos,
        });
        setVariableAnchorEl(textarea);
      }
    }

    // Modified input prevention logic
    const isInVariable = isCursorInVariable(cursorPos);
    if (isInVariable) {
      // Allow navigation keys and deletion
      const allowedKeys = [
        'ArrowLeft',
        'ArrowRight',
        'ArrowUp',
        'ArrowDown',
        'Backspace',
        'Delete',
      ];

      if (!allowedKeys.includes(e.key)) {
        e.preventDefault();
      }
    }
  };

  const handleTextAreaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const textarea = textAreaRef.current;
    if (!textarea) return;

    const newValue = e.target.value;
    const cursorPos = textarea.selectionStart;

    // Always update the value but protect variable content
    let finalValue = newValue;

    // If the change happened inside a variable, revert it
    if (isCursorInVariable(cursorPos - 1)) {
      finalValue = markdownValue; // Revert to previous value
      textarea.selectionStart = cursorPos;
      textarea.selectionEnd = cursorPos;
    }

    setMarkdownValue(finalValue);
  };

  // Custom toolbar for the editor
  const CustomToolbar = () => {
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
                ...(isComponentDisabled ? { cursor: 'not-allowed' } : {}),
              }}
            >
              B
            </div>
            <div
              className="formatting-buttons"
              onClick={() => applyFormatting('italic')}
              style={{
                ...(isComponentDisabled ? { cursor: 'not-allowed' } : {}),
              }}
            >
              <i>I</i>
            </div>
            <div
              className="formatting-buttons"
              onClick={() => applyFormatting('strikethrough')}
              style={{
                ...(isComponentDisabled ? { cursor: 'not-allowed' } : {}),
              }}
            >
              <s>S</s>
            </div>
            <div
              className="formatting-buttons formatting-buttons-Emoji"
              onClick={handleEmojiButtonClick}
              style={{
                ...(isComponentDisabled ? { cursor: 'not-allowed' } : {}),
              }}
            >
              <Emoji unified="1f60a" size={20} />
            </div>
            {/* Emoji Picker Popover */}
            {/* <Popover
                open={Boolean(emojiAnchorEl)}
                anchorEl={emojiAnchorEl}
                onClose={() => setEmojiAnchorEl(null)}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                sx={{
                  '& .MuiPaper-root': {
                    display: 'contents',
                    borderRadius: '10px',
                  },
                }}
              > */}
            <div className="emoji-picker-container" ref={pickerRef}>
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
            </div>
            {/* </Popover> */}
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
              cursor: 'pointer',
            }}
            onClick={handleVariableButtonClick}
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
  };

  // Add this effect to monitor and format variables in the text area
  useEffect(() => {
    const formatVariablesInText = (text, cursorPos) => {
      // Track variable positions
      const variablePositions = [];
      let regex = /\{\{([^}]+)\}\}/g;
      let match;

      // Find all variables and their positions
      while ((match = regex.exec(text)) !== null) {
        variablePositions.push({
          start: match.index,
          end: match.index + match[0]?.length,
          original: match[1],
          formatted: match[1]?.toLowerCase()?.split(' ')?.join('_'),
        });
      }

      // Check if cursor is within a variable
      const activeVariable = variablePositions?.find(
        (v) => cursorPos > v?.start + 2 && cursorPos < v?.end
      );

      // If not inside variable or no variables, return unchanged
      if (!activeVariable && variablePositions?.length === 0) {
        return { text, cursorPos };
      }

      // Build the new text by applying formatting to all variables
      let newText = '';
      let lastIndex = 0;
      let newCursorPos = cursorPos;

      for (const v of variablePositions) {
        // Add text before this variable
        newText += text.substring(lastIndex, v?.start);

        // Check if this is our active variable (cursor is inside)
        if (activeVariable && v?.start === activeVariable?.start) {
          // Calculate position within variable content (excluding '{{' and '}}')
          const relativeCursorPos = cursorPos - v?.start - 2;

          // Handle different cases for cursor positioning
          if (relativeCursorPos > 0) {
            // We need to account for all transformations before the cursor
            const beforeCursor = v.original.substring(0, relativeCursorPos);
            const beforeCursorFormatted = beforeCursor
              ?.toLowerCase()
              ?.split(' ')
              ?.join('_');

            // Calculate the difference in length caused by formatting before cursor
            const lenDiff =
              beforeCursorFormatted?.length - beforeCursor?.length;

            // If cursor was just after a space we added (which becomes _)
            const isAfterSpace = beforeCursor?.endsWith(' ');

            // If we just added a capital letter (now lowercase) at end of variable
            const justAddedCapital =
              relativeCursorPos === v?.original?.length &&
              beforeCursor?.length > 0 &&
              beforeCursor[beforeCursor?.length - 1]?.toLowerCase() !==
                beforeCursor?.[beforeCursor?.length - 1];

            newCursorPos = v?.start + 2 + beforeCursorFormatted?.length;

            // Adjust for special cases
            if (isAfterSpace) {
              // Move cursor after the underscore
              newCursorPos += 0; // Already correct in this case
            } else if (justAddedCapital) {
              // Ensure we're after the lowercase letter we just added
              newCursorPos += 0; // Should already be correct
            }
          }
        }

        // Add the formatted variable
        newText += `{{${v.formatted}}}`;

        // Adjust cursor if it's after this variable
        if (cursorPos > v.end) {
          const diff = v.formatted.length + 4 - (v.end - v.start);
          newCursorPos += diff;
        }

        lastIndex = v.end;
      }

      // Add any remaining text
      newText += text.substring(lastIndex);

      return { text: newText, cursorPos: newCursorPos };
    };

    // Do not allow formatting or inputs if inside a variable
    if (markdownValue && markdownValue.includes('{{')) {
      const textarea = textAreaRef?.current;
      const cursorPos = textarea?.selectionStart || 0;
      const { text: formattedText, cursorPos: newCursorPos } =
        formatVariablesInText(markdownValue, cursorPos);

      if (formattedText !== markdownValue) {
        setMarkdownValue(formattedText);
        setTimeout(() => {
          if (textarea) {
            textarea.focus();
            textarea.setSelectionRange(newCursorPos, newCursorPos);
          }
        }, 0);
      }
    }
  }, [markdownValue]);

  // Create a separate function to update heights
  const updateHeights = () => {
    if (textAreaRef?.current && hightlighterDivRef?.current) {
      // First reset textarea height to auto to properly calculate scrollHeight
      textAreaRef.current.style.height = 'auto';

      // Set textarea height to match content (with minimum height)
      const newHeight = Math.max(textAreaRef.current.scrollHeight, 150);
      textAreaRef.current.style.height = `${newHeight}px`;

      // Then update highlighter div to match the new textarea height
      // Subtract 2px to account for border if needed
      hightlighterDivRef.current.style.height = `${newHeight - 2}px`;

      // Also update the parent container height if needed
      if (textAreaRef.current.parentElement) {
        textAreaRef.current.parentElement.style.height = `${newHeight}px`;
      }
    }
  };

  useEffect(() => {
    console.log(
      'textAreaRef?.current?.clientHeight: ',
      textAreaRef?.current?.clientHeight,
      ' hightlighterDivRef?.current?.clientHeight: ',
      hightlighterDivRef?.current?.clientHeight
    );
    console.log(
      'textAreaRef?.current?.scrollHeight: ',
      textAreaRef?.current?.scrollHeight,
      ' hightlighterDivRef?.current?.scrollHeight: ',
      hightlighterDivRef?.current?.scrollHeight
    );
  }, [
    textAreaRef?.current?.scrollHeight,
    hightlighterDivRef?.current?.scrollHeight,
  ]);

  useEffect(() => {
    console.log('markdown Value changed : ', markdownValue);
    console.log('foundComponentBodyChanged changed : ', foundComponentBody);

    setMarkdownValue(
      foundComponentBody && 'text' in foundComponentBody
        ? foundComponentBody.text
        : ''
    );
  }, [foundComponentBody]);

  useEffect(() => {
    console.log(
      'changed markdown value and extracted variables and examples : ',
      markdownValue,
      extractVariables(markdownValue),
      examples
    );
    const variables = examples.map((ex) => {
      const match = ex.match(/\{\{([^}]+)\}\}/);
      return match ? match[1] : '';
    });
    console.log(
      'reverse extracted variables : ',
      variables,
      replaceNumberedVariables(markdownValue, variables)
    );

    if (replaceNumberedVariables(markdownValue, variables) !== markdownValue) {
      setMarkdownValue(replaceNumberedVariables(markdownValue, variables));
      handleTextChange(
        ComponentTypeEnum.BODY,
        replaceNumberedVariables(markdownValue, variables)
      );
    }
  }, [markdownValue]);

  // render part :
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        alignItems: 'flex-start',
        background: 'white',
        padding: '16px',
        boxShadow: '0px 1px 4px 0px rgba(0, 0, 0, 0.16)',
        borderRadius: '8px',
        boxSizing: 'border-box',
        width: '100%',
      }}
    >
      <div
        style={{
          display: 'flex',
          width: '100%',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'flex-start',
          fontSize: '16px',
          lineHeight: '22px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            alignItems: 'flex-start',
          }}
        >
          <span
            className="primary-font-semibold"
            style={{ fontSize: '16px', lineHeight: '22px' }}
          >
            Body
          </span>
          <span
            style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
          >
            Enter the text for your message in the language that you've
            selected. Use markdown formatting and variables as needed.
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              alignItems: 'center',
              width: '100%',
              background: 'transparent',
            }}
          >
            <CustomToolbar />
            {/* Highlighter (renders the highlighted text) */}
            <div
              style={{
                display: 'flex',
                position: 'relative',
                width: '100%',
                borderRadius: '8px',
                maxHeight: '200px',
                maxWidth: '748px',
                overflow: 'auto',
                height: 'auto',
                justifyContent: 'center',
                alignItems: 'flex-start',
                ...(isFocused
                  ? {
                      border: '1px solid #32A7E8',
                    }
                  : { border: '1px solid #8c8c8c' }),
              }}
            >
              <div
                ref={hightlighterDivRef}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: textAreaRef?.current?.clientHeight
                    ? textAreaRef?.current?.clientHeight - 2
                    : 150,
                  padding: '10px 12px',
                  boxSizing: 'border-box',
                  borderRadius: '6px',
                  border: 'none',
                  minHeight: '150px',
                  overflow: 'hidden',
                  overflowWrap: 'break-word',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  scrollbarWidth: 'none',
                  lineHeight: 'inherit',
                  whiteSpace: 'pre-wrap', // Preserve line breaks and spaces
                  pointerEvents: 'none', // Ensure clicks pass through to the textarea
                }}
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
                  searchWords={
                    extractVariables(markdownValue)?.map(
                      (v) => `{{${v.split(' ').join('_')?.toLowerCase()}}}`
                    ) || []
                  }
                  autoEscape={true}
                  textToHighlight={markdownValue}
                />
              </div>
              <textarea
                ref={textAreaRef}
                style={{
                  width: '100%',
                  height: 'auto',
                  overflow: 'hidden',
                  minHeight: '150px',
                  maxWidth: '748px',
                  boxSizing: 'border-box',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  resize: 'none',
                  fontFamily: 'inherit',
                  border: 'none',
                  fontSize: 'inherit',
                  lineHeight: 'inherit',
                  whiteSpace: 'pre-wrap',
                  scrollbarWidth: 'none',
                  background: 'transparent', // Make the textarea transparent
                  color: 'transparent', // Hide the text in the textarea
                  caretColor: '#000', // Show the cursor
                  position: 'relative',
                  zIndex: 1, // textarea to be on top
                }}
                onChange={(e) => {
                  handleTextAreaChange(e);
                  updateHeights();
                }}
                onKeyDown={(e) => {
                  handleTextAreaKeyDown(e);
                  // capture height after the keydown is processed
                  setTimeout(updateHeights, 0);
                }}
                onKeyUp={updateHeights}
                value={markdownValue}
                onFocus={() => setIsFocused(true)}
                // onBlur={() => setIsFocused(false)}
                disabled={isComponentDisabled || markdownValue?.length > 1024}
                placeholder={`Enter text ${
                  templateLanguage === 'en'
                    ? 'in english'
                    : templateLanguage === 'hi'
                    ? 'in hindi'
                    : ''
                }`}
              />
            </div>
            {/* <Highlighter
              highlightClassName="body-component-with-markdown-textarea"
              className="body-component-with-markdown-textarea"
              activeClassName="body-component-with-markdown-textarea-active"
              searchWords={extractVariables(markdownValue)}
              autoEscape={true}
              textToHighlight={markdownValue}
            /> */}
          </div>
          <span
            className="primary-font-regular"
            style={{
              display: 'flex',
              alignSelf: 'flex-end',
              fontSize: '14px',
              lineHeight: '20px',
              color: '#8c8c8c',
            }}
          >{`${markdownValue?.length || 0}/1024`}</span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            width: '100%',
            justifyContent: 'center',
          }}
        >
          {extractVariables(markdownValue)?.length > 0 && (
            <span
              className="primary-font-semibold"
              style={{
                fontSize: '14px',
                lineHeight: '20px',
                alignSelf: 'flex-start',
                display: 'flex',
              }}
            >
              Selected Variables
            </span>
          )}
          {/* Show variables found in the text */}
          {extractVariables(markdownValue)?.length > 0 &&
            extractVariables(markdownValue)?.map(
              (variableName, exampleIndex) => {
                const exampleValue = examples[exampleIndex] || '';
                // Get the original variable format from the text (with underscores)
                const originalVariableFormat = variableName
                  .split(' ')
                  .join('_')
                  .toLowerCase();
                const matchingExampleData = examples[exampleIndex] || '';

                return (
                  <div
                    key={`${variableName}-${exampleIndex}`}
                    style={{
                      display: 'flex',
                      width: '100%',
                      gap: '8px',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <ZoInputText
                      name={`${variableName}` + exampleIndex}
                      value={variableName}
                      onFocus={(e) => {
                        // Create new formatted variable name for the text
                        const newFormattedVarName = e?.target?.value
                          .split(' ')
                          .join('_')
                          .toLowerCase();

                        // Update variable name in text - use the original format in the regex
                        const regex = new RegExp(
                          `\\{\\{${originalVariableFormat}\\}\\}`,
                          'g'
                        );
                        const newText = markdownValue?.replace(
                          regex,
                          `{{${newFormattedVarName}}}`
                        );
                        setMarkdownValue(newText);
                      }}
                      onBlur={(name) => {
                        // Create new formatted variable name for the text
                        const newFormattedVarName = name
                          .split(' ')
                          .join('_')
                          .toLowerCase();

                        // Update variable name in text - use the original format in the regex
                        const regex = new RegExp(
                          `\\{\\{${originalVariableFormat}\\}\\}`,
                          'g'
                        );
                        const newText = markdownValue?.replace(
                          regex,
                          `{{${newFormattedVarName}}}`
                        );
                        setMarkdownValue(newText);
                      }}
                      disabled={true}
                      varient="outlined"
                      customZoInputContainerStyle={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignSelf: 'stretch',
                        border: '1px solid #d9d9d9',
                        borderRadius: '6px',
                        backgroundColor: '#ffffff',
                        fontSize: '14px',
                        boxSizing: 'border-box',
                      }}
                    />
                    <ZoInputText
                      name={`exampleValue-` + exampleIndex}
                      value={''}
                      onBlur={(value) =>
                        handleBodyExampleChange(
                          exampleIndex,
                          value // Pass the value, not the name
                        )
                      }
                      disabled={isComponentDisabled}
                      customZoInputContainerStyle={{
                        display: 'flex',
                        justifyContent: 'flex-start',
                        alignSelf: 'stretch',
                        border: '1px solid #d9d9d9',
                        borderRadius: '6px',
                        backgroundColor: '#ffffff',
                        fontSize: '14px',
                        boxSizing: 'border-box',
                      }}
                      placeholder={`Ex: ${matchingExampleData}`}
                    />
                  </div>
                );
              }
            )}
          {extractVariables(markdownValue)?.length > 0 && (
            <span
              className="primary-font-regular"
              style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
            >
              <i>
                Enter a sample value for your variables to give context to the
                WhatsApp’s template approval team.
              </i>
            </span>
          )}
        </div>
      </div>

      {/* Variable Popover */}
      <Popover
        open={Boolean(variableAnchorEl)}
        anchorEl={variableAnchorEl}
        onClose={() => setVariableAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
        <List sx={{ width: 300, maxHeight: 300, overflow: 'auto' }}>
          <ListItem
            style={{
              fontSize: '12px',
              lineHeight: '16px',
              color: '#8c8c8c',
              letterSpacing: '4%',
            }}
            className="primary-font-regular"
          >
            {(variableOptions || [])?.length} Variables
          </ListItem>
          {variableOptions?.map((option) => (
            <ListItem
              component="button"
              key={option?.value}
              onClick={() =>
                handleVariableSelection(option?.name, option?.value)
              }
            >
              <ListItemText
                primary={option?.name}
                secondary={`{{${option?.value}}}`}
              />
            </ListItem>
          ))}
        </List>
      </Popover>
    </div>
  );
};
