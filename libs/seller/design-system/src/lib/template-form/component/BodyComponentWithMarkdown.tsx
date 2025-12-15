import React, { useState, useEffect, createRef, useMemo } from 'react';
import './body-component-with-markdown.scss';
import { Popover, List, ListItem, ListItemText } from '@mui/material';
import MDEditor, { RefMDEditor } from '@uiw/react-md-editor';
import {
  BodyComponent,
  ComponentTypeEnum,
  getTemplateComponents,
  getTemplateLanguage,
  Languages,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ZoInputText } from '@zonofi/zo-components';
import { useOuterClick } from '@zonofi/shared';
import { CustomToolbar } from './custom-toolbar';
import { debounce } from 'lodash';
import _ from 'lodash';

const variableOptions = [
  { name: 'Customer Contact Name', value: 'customer_contact_name' },
  { name: 'Customer Firm Name', value: 'customer_firm_name' },
  { name: 'Seller Firm Name', value: 'seller_firm_name' },
  { name: 'Seller Waba Number', value: 'seller_waba_number' },
  {
    name: 'Seller WABA Number Wa Me link',
    value: 'seller_waba_number_wa_me_link',
  },
  { name: 'Campaign Name', value: 'campaign_name' },
  { name: 'Custom', value: 'custom' },
];

const productVariableOptions = [
  { name: 'Product Name', value: 'name' },
  { name: 'SKU Name', value: 'sku' },
  { name: 'Price', value: 'price' },
  // { name: 'Pack Size', value: 'pack_size' },
  // { name: 'Tax Category Code', value: 'tax_category_code' },
];

export const BodyComponentWithMarkdown: React.FC<{
  componentIndex?: number;
  isComponentDisabled: boolean;
  isViewMode?: boolean;
  handleTextChange: (componentType: ComponentTypeEnum, value: string) => void;
  handleBodyExampleChange: (exampleIndex: number, value: string) => void;
  addBodyExample: (value: string) => void;
  removeBodyExample: (exampleIndex: number) => void;
  screen?: 'edit' | 'view' | 'add';
  activeTab?: number;
  isCard?: boolean;
}> = ({
  isComponentDisabled,
  handleTextChange,
  handleBodyExampleChange,
  addBodyExample,
  removeBodyExample,
  screen,
  activeTab,
  isCard = false,
}) => {
  const templateLanguage = useAppSelector(getTemplateLanguage);
  const components = useAppSelector(getTemplateComponents);

  const [isFocused, setIsFocused] = useState<boolean>(false);
  const [markdownValue, setMarkdownValue] = useState<string>('');
  const [variableAnchorEl, setVariableAnchorEl] = useState<any>(null);
  const [cursorPosition, setCursorPosition] = useState<any>(null);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState<boolean>(false);

  const textAreaRef = createRef<RefMDEditor>();
  const pickerRef = useOuterClick((event) => {
    if (
      (event.target as Element).closest(
        '.formatting-buttons-container-button-Emoji'
      )
    )
      return;
    setIsEmojiPickerOpen(false);
  });
  const isInitialMount = React.useRef(true);
  const foundComponentBody = useMemo(() => {
    return components?.find(
      (c) => c.type === ComponentTypeEnum.BODY
    ) as BodyComponent;
  }, [components]);

  const examples = foundComponentBody?.example?.body_text?.[0] || [''];

  const toCamelCase = (str) => {
    return str
      .split(' ')
      .map(function (word, index) {
        return word?.charAt(0)?.toUpperCase() + word?.slice(1)?.toLowerCase();
      })
      .join(' ');
  };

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

  const applyFormatting = (format: 'bold' | 'italic' | 'strikethrough') => {
    const textarea = textAreaRef?.current?.textarea;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = markdownValue?.substring(start, end);

    let formattedText = '';
    let cursorOffset = 1;

    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        cursorOffset = 2;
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
      textarea.focus();
      textarea.setSelectionRange(
        start + cursorOffset + selectedText?.length,
        start + cursorOffset + selectedText?.length
      );
    }, 0);
  };

  const isCursorInVariable = (position: number): boolean => {
    const regex = /(\*\*)?\{\{([^}]+)\}\}(\*\*)?/g;
    let match;

    while ((match = regex.exec(markdownValue)) !== null) {
      const start = match.index;
      const end = start + match[0].length - 1;
      // Check if position is strictly inside the variable (not at edges)
      if (position > start && position < end) {
        return true;
      }
    }
    return false;
  };

  const handleTextAreaKeyDown = (e: React.KeyboardEvent) => {
    const textarea = textAreaRef.current?.textarea;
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

  const handleVariableButtonClick = (event) => {
    const textarea = textAreaRef?.current?.textarea;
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
  };

  const handleEmojiSelect = (emoji) => {
    try {
      const textarea = textAreaRef?.current?.textarea;
      if (textarea) {
        const start = textarea?.selectionStart;
        const emojiText = emoji?.emoji || '😀';
        const newValue =
          markdownValue?.substring(0, start) +
          emojiText +
          markdownValue?.substring(start);

        setMarkdownValue(newValue);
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

  const handleVariableSelection = (
    variableName: string,
    variableValue: string
  ) => {
    if (cursorPosition) {
      const variableText = `{{${variableName?.split(' ').join('_').toLowerCase()}}}`;

      const newValue =
        markdownValue?.slice(0, cursorPosition?.start) +
        variableText +
        markdownValue?.substring(cursorPosition?.start);
      setMarkdownValue(newValue);

      addBodyExample(variableValue);

      setVariableAnchorEl(null);
    }
  };

  // Keep the latest handleTextChange without forcing re-runs of the debounced effect.
  const handleTextChangeRef = React.useRef(handleTextChange);
  useEffect(() => {
    handleTextChangeRef.current = handleTextChange;
  }, [handleTextChange]);

  // Debounce template body updates after the initial hydration to avoid
  // redundant re-renders caused by upstream component changes.
  useEffect(() => {
    console.log('markdownValue', isInitialMount.current, markdownValue);
    if (isInitialMount.current) return undefined;
    const debounceTextChange = debounce((value: string) => {
      handleTextChangeRef.current(ComponentTypeEnum.BODY, value);
    }, 600);
    console.log('markdownValue', markdownValue);
    debounceTextChange(markdownValue);
    return () => debounceTextChange.cancel?.();
  }, [markdownValue]);

  // Hydrate the markdown value once from the fetched template body.
  useEffect(() => {
    const shouldHydrate =
      (screen === 'edit' || screen === 'view' || screen === 'add') &&
      markdownValue?.length === 0 &&
      foundComponentBody &&
      'text' in foundComponentBody &&
      isInitialMount.current;

    if (shouldHydrate) {
      setMarkdownValue(foundComponentBody.text);
      isInitialMount.current = false;
    }

    console.log(
      'shouldHydrate',
      shouldHydrate,
      screen,
      markdownValue?.length === 0,
      foundComponentBody,
      isInitialMount.current
    );
  }, [screen, foundComponentBody?.text]);

  useEffect(() => {
    const variables = examples.map((ex) => {
      const match = ex.match(/\{\{([^}]+)\}\}/);
      return match ? match[1] : '';
    });

    if (replaceNumberedVariables(markdownValue, variables) !== markdownValue) {
      setMarkdownValue(replaceNumberedVariables(markdownValue, variables));
      handleTextChange(
        ComponentTypeEnum.BODY,
        replaceNumberedVariables(markdownValue, variables)
      );
    }
  }, [markdownValue]);

  const emojiSupportedFonts = `
  font-family: 'Segoe-UI-VF', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', 'Twemoji', system-ui, -apple-system, sans-serif;
`;

  console.log('activeTab', activeTab, isCard);

  const renderMDEditor = () => {
    return (
      <MDEditor
        data-color-mode="light"
        commands={[]}
        value={markdownValue}
        onChange={(value, event, state) => setMarkdownValue(value || '')}
        className="primary-font-regular"
        preview="edit"
        hideToolbar={true}
        style={{
          width: '100%',
          border: 'none',
          maxHeight: '100px',
        }}
        textareaProps={{
          className: 'primary-font-regular',
          placeholder: `Enter text ${
            templateLanguage === 'en'
              ? 'in english'
              : templateLanguage === 'hi'
                ? 'in hindi'
                : ''
          }`,
          style: {
            fontFamily:
              "'Segoe-UI-VF', 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', 'Android Emoji', 'EmojiOne Mozilla', 'Twemoji', 'Segoe UI Symbol', 'Noto Emoji', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: '14px',
            lineHeight: '20px',
            color: 'black',
            width: '100%',
            minHeight: '250px',
            height: '100%',
          },
          onKeyDown: (e) => handleTextAreaKeyDown(e),
          onBlur: (e) => {
            setIsFocused(false);
          },
          disabled: screen === 'view',
        }}
        ref={textAreaRef}
      />
    );
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        alignItems: 'flex-start',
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
        {activeTab === 0 || isCard ? (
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
        ) : (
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
              Main Message
            </span>
            <span
              style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
            >
              Set the context for your carousel — highlight offers, products, or
              updates.
            </span>
          </div>
        )}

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
            <CustomToolbar
              isComponentDisabled={isComponentDisabled}
              pickerRef={pickerRef}
              isEmojiPickerOpen={isEmojiPickerOpen}
              handleEmojiSelect={handleEmojiSelect}
              handleEmojiButtonClick={handleEmojiButtonClick}
              handleVariableButtonClick={handleVariableButtonClick}
              applyFormatting={applyFormatting}
            />
            <div
              style={{
                display: 'flex',
                position: 'relative',
                width: '100%',
                borderRadius: '8px',
                maxWidth: '748px',
                overflow: 'auto',
                scrollbarWidth: 'none',
                height: '100px',
                justifyContent: 'center',
                alignItems: 'flex-start',
                border: isFocused ? '1px solid #32A7E8' : '1px solid #8C8C8C',
              }}
              onClick={(e) => {
                e.preventDefault();
                setIsFocused(true);
                textAreaRef?.current?.textarea?.focus();
              }}
            >
              {renderMDEditor()}
            </div>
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
          >{`${
            markdownValue?.length && markdownValue?.length < 1024
              ? markdownValue?.length
              : 0
          }/1024`}</span>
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
          {extractVariables(markdownValue)?.length > 0 &&
            extractVariables(markdownValue)?.map(
              (variableName, exampleIndex) => {
                const exampleValue = examples[exampleIndex] || '';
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
                      name={`${variableName}${exampleIndex}`}
                      value={variableName}
                      onFocus={(e) => {
                        const newFormattedVarName = e?.target?.value
                          .split(' ')
                          .join('_')
                          .toLowerCase();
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
                        const newFormattedVarName = name
                          .split(' ')
                          .join('_')
                          .toLowerCase();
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
                      name={`exampleValue-${exampleIndex}`}
                      value={''}
                      onBlur={(value) =>
                        handleBodyExampleChange(exampleIndex, value)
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
                WhatsApp's template approval team.
              </i>
            </span>
          )}
        </div>
      </div>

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
            {
              (activeTab === 0 || !isCard
                ? variableOptions
                : productVariableOptions || []
              )?.length
            }{' '}
            Variables
          </ListItem>
          {(activeTab === 0 || !isCard
            ? variableOptions
            : productVariableOptions || []
          )?.map((option) => (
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
