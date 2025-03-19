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

// Sample variable options - you can replace this with your actual data
const variableOptions = [
  { name: 'Custom Contact Name', value: 'custom_contact_name' },
  { name: 'Custom Firm Name', value: 'custom_firm_name' },
  { name: 'First Name', value: 'first_name' },
  { name: 'Last Name', value: 'last_name' },
];

export const BodyComponentWithMarkdown: React.FC<{
  componentIndex: number;
  isComponentDisabled: boolean;
  isViewMode: boolean;
  templateLanguage: Languages | '';
  foundComponentBody: BodyComponent;
  handleTextChange: (componentIndex: number, value: string) => void;
  handleBodyExampleChange: (
    componentIndex: number,
    exampleIndex: number,
    value: string
  ) => void;
  addBodyExample: (componentIndex: number) => void;
  removeBodyExample: (componentIndex: number, exampleIndex: number) => void;
  getExamples: (
    component: ComponentType,
    type: 'body' | 'header' | 'buttons',
    buttonIndex?: number
  ) => string[];
  components: ComponentType[];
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
  const editorRef = useRef<any>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false);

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

  // Handle markdown changes
  useEffect(() => {
    if (
      markdownValue !==
      (foundComponentBody && 'text' in foundComponentBody
        ? foundComponentBody?.text
        : '')
    ) {
      handleTextChange(componentIndex, markdownValue);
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
        formattedText = `**${selectedText}**`;
        cursorOffset = 2;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        cursorOffset = 1;
        break;
      case 'strikethrough':
        formattedText = `~~${selectedText}~~`;
        cursorOffset = 2;
        break;
      default:
        return;
    }

    const newValue =
      markdownValue?.substring(0, start) +
      formattedText +
      markdownValue?.substring(end);
    setMarkdownValue(newValue);

    // Set cursor after the inserted formatting
    setTimeout(() => {
      textarea?.focus();
      textarea?.setSelectionRange(
        start + cursorOffset + selectedText?.length,
        start + cursorOffset + selectedText?.length
      );
    }, 0);
  };

  // Handle variable button click
  const handleVariableButtonClick = (event) => {
    const textarea = textAreaRef?.current;
    if (textarea) {
      setCursorPosition({
        start: textarea?.selectionStart,
        end: textarea?.selectionEnd,
      });

      // Insert opening braces at cursor position
      const newValue =
        markdownValue.substring(0, textarea?.selectionStart + 1) +
        '{{' +
        markdownValue.substring(textarea?.selectionEnd + 1);
      setMarkdownValue(newValue);

      // Open popover
      setVariableAnchorEl(event?.currentTarget);
    }
  };

  // Handle emoji button click
  const handleEmojiButtonClick = (event) => {
    setIsEmojiPickerOpen(true);
    setEmojiAnchorEl(event?.currentTarget);
  };

  // Handle emoji selection
  const handleEmojiSelect = (emoji) => {
    try {
      const textarea = textAreaRef?.current;
      if (textarea) {
        const start = textarea?.selectionStart;
        const emojiText = emoji?.emoji || '😀'; // Fallback emoji if emoji.emoji is undefined
        const newValue =
          markdownValue?.substring(0, start) +
          emojiText +
          markdownValue?.substring(start);

        setMarkdownValue(newValue);
        setEmojiAnchorEl(null);
        setIsEmojiPickerOpen(false);

        // Correctly set cursor position after the emoji
        // Run this after state update with a slight delay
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

  // This function will apply bold formatting to variables and will be called when variables are added
  const applyBoldToVariables = (text: string): string => {
    // Look for variables that aren't already bold
    const regex = /(?<!\*\*)\{\{([^}]+)\}\}(?!\*\*)/g;
    return text?.replace(regex, '**{{$1}}**');
  };
  // Handle variable selection
  const handleVariableSelection = (
    variableName: string,
    variableValue: string
  ) => {
    if (cursorPosition) {
      // Complete the variable syntax by adding closing braces
      // Add the variable with formatting
      const variableText = `{{${variableName
        ?.split(' ')
        .join('_')
        .toLowerCase()}}}`;
      const newValue =
        markdownValue?.substring(0, cursorPosition?.start) +
        applyBoldToVariables(variableText) + // Apply bold directly
        markdownValue?.substring(cursorPosition?.start + 2); // +2 for the already inserted {{
      setMarkdownValue(newValue);

      // Add this variable to examples if it doesn't exist
      const existingVariableIndex = examples?.findIndex(
        (example) => example && example?.includes(variableValue)
      );

      if (existingVariableIndex === -1) {
        addBodyExample(componentIndex);
        // Set the variable name and value in the new example
        const newExampleIndex = examples?.length;
        handleBodyExampleChange(componentIndex, newExampleIndex, variableValue);
      }

      setVariableAnchorEl(null);
    }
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
            <div
              className="formatting-buttons"
              onClick={() => applyFormatting('bold')}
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
              className="formatting-buttons"
              onClick={handleEmojiButtonClick}
              style={{
                ...(isComponentDisabled ? { cursor: 'not-allowed' } : {}),
              }}
            >
              <Emoji unified="1f60a" size={20} />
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
          end: match.index + match[0].length,
          original: match[1],
          formatted: match[1].toLowerCase().split(' ').join('_'),
        });
      }

      // Check if cursor is within a variable
      const activeVariable = variablePositions.find(
        (v) => cursorPos > v.start + 2 && cursorPos < v.end
      );

      // If not inside variable or no variables, return unchanged
      if (!activeVariable && variablePositions.length === 0) {
        return { text, cursorPos };
      }

      // Build the new text by applying formatting to all variables
      let newText = '';
      let lastIndex = 0;
      let newCursorPos = cursorPos;

      for (const v of variablePositions) {
        // Add text before this variable
        newText += text.substring(lastIndex, v.start);

        // Check if this is our active variable (cursor is inside)
        if (activeVariable && v.start === activeVariable.start) {
          // Calculate position within variable content (excluding '{{' and '}}')
          const relativeCursorPos = cursorPos - v.start - 2;

          // Handle different cases for cursor positioning
          if (relativeCursorPos > 0) {
            // We need to account for all transformations before the cursor
            const beforeCursor = v.original.substring(0, relativeCursorPos);
            const beforeCursorFormatted = beforeCursor
              .toLowerCase()
              .split(' ')
              .join('_');

            // Calculate the difference in length caused by formatting before cursor
            const lenDiff = beforeCursorFormatted.length - beforeCursor.length;

            // If cursor was just after a space we added (which becomes _)
            const isAfterSpace = beforeCursor.endsWith(' ');

            // If we just added a capital letter (now lowercase) at end of variable
            const justAddedCapital =
              relativeCursorPos === v.original.length &&
              beforeCursor.length > 0 &&
              beforeCursor[beforeCursor.length - 1].toLowerCase() !==
                beforeCursor[beforeCursor.length - 1];

            newCursorPos = v.start + 2 + beforeCursorFormatted.length;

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

    // Only apply the formatting if the text has changed and contains variables
    if (markdownValue && markdownValue.includes('{{')) {
      const textarea = textAreaRef?.current;
      const cursorPos = textarea?.selectionStart || 0;

      const { text: formattedText, cursorPos: newCursorPos } =
        formatVariablesInText(markdownValue, cursorPos);

      // Only update if the formatting actually changed something
      if (formattedText !== markdownValue) {
        setMarkdownValue(formattedText);

        // Restore cursor position after state update
        setTimeout(() => {
          if (textarea) {
            textarea.focus();
            // Use the calculated new cursor position
            textarea.setSelectionRange(newCursorPos, newCursorPos);
          }
        }, 0);
      }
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
                position: 'relative',
                width: '100%',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '150px',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  minHeight: '150px',
                  padding: '10px 12px',
                  boxSizing: 'border-box',
                  borderRadius: '6px',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  lineHeight: 'inherit',
                  whiteSpace: 'pre-wrap', // Preserve line breaks and spaces
                  pointerEvents: 'none', // Ensure clicks pass through to the textarea
                }}
              >
                <Highlighter
                  highlightClassName="highlighted-variable"
                  highlightStyle={{
                    color: '#1e655a',
                    fontWeight: 'bold',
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
                  minHeight: '150px',
                  boxSizing: 'border-box',
                  padding: '10px 12px',
                  borderRadius: '6px',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                  fontSize: 'inherit',
                  lineHeight: 'inherit',
                  background: 'transparent', // Make the textarea transparent
                  color: 'transparent', // Hide the text in the textarea
                  caretColor: '#000', // Show the cursor
                  position: 'relative',
                  zIndex: 1, // Ensure the textarea is on top
                  ...(isFocused
                    ? {
                        border: '1px solid #32A7E8',
                      }
                    : { border: '1px solid #d9d9d9' }),
                }}
                value={markdownValue}
                onChange={(e) => {
                  setMarkdownValue(e.target.value);
                }}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                disabled={isComponentDisabled || markdownValue?.length > 1024}
                placeholder={`Enter text in ${
                  templateLanguage === 'en' ? 'english' : 'hindi'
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
                // Get the original variable format from the text (with underscores)
                const originalVariableFormat = variableName
                  .split(' ')
                  .join('_')
                  .toLowerCase();
                const matchingExampleData = examples[exampleIndex] || '';

                return (
                  <div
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
                      disabled={isViewMode}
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
                      value={matchingExampleData}
                      onBlur={(value) =>
                        handleBodyExampleChange(
                          componentIndex,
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
                      placeholder="Ex: Custom Contact Name"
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
          {variableOptions?.map((option) => (
            <ListItem
              component="button"
              key={option?.value}
              onClick={() =>
                handleVariableSelection(option?.name, option?.value)
              }
            >
              <ListItemText primary={option?.name} secondary={option?.value} />
            </ListItem>
          ))}
        </List>
      </Popover>

      {/* Emoji Picker Popover */}
      <Popover
        open={Boolean(emojiAnchorEl)}
        anchorEl={emojiAnchorEl}
        onClose={() => setEmojiAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
      >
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
          className="font-primary-semibold"
        />
      </Popover>
    </div>
  );
};
