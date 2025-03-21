import React, { useState, useRef, useEffect } from 'react';
import './header-component-with-markdown.scss';
import {
  HeaderComponent,
  ComponentType,
  ComponentTypeEnum,
  Languages,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../../assets';
import { ZoInputText } from '@zonofi/zo-components';
import { RowRadioButtonsGroup } from './header-format-radio-buttons';
import { UploadToS3, FileUploadOutput, Media } from '@zonofi/common';

export const HeaderComponentWithMarkdown: React.FC<{
  componentIndex: number;
  isComponentDisabled: boolean;
  isViewMode: boolean;
  templateLanguage: Languages | '';
  foundComponentHeader: HeaderComponent;
  handleTextChange: (componentType: ComponentTypeEnum, value: string) => void;
  handleHeaderExampleChange: (exampleIndex: number, value: string) => void;
  addHeaderExample: (value: string) => void;
  removeHeaderExample: (exampleIndex: number) => void;
  getExamples: (
    component: ComponentType,
    type: 'body' | 'header' | 'buttons',
    buttonIndex?: number
  ) => string[];
  components: ComponentType[];
  handleFileUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
  handleURLChange: (
    componentType: ComponentTypeEnum,
    value: HeaderComponent['example']
  ) => void;
}> = ({
  componentIndex,
  isComponentDisabled,
  isViewMode,
  templateLanguage,
  foundComponentHeader,
  handleTextChange,
  handleHeaderExampleChange,
  addHeaderExample,
  removeHeaderExample,
  getExamples,
  components,
  handleFileUpload,
  handleURLChange,
}) => {
  const [headerValue, setHeaderValue] = useState(
    foundComponentHeader && 'text' in foundComponentHeader
      ? foundComponentHeader?.text || ''
      : ''
  );
  const [isFocused, setIsFocused] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<any>();

  //   for updating header format
  const [selectedHeaderFormat, setSelectedHeaderFormat] = useState<
    HeaderComponent['format'] | 'None'
  >('None');

  const [variableAnchorEl, setVariableAnchorEl] = useState<any>(null);
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  //   Media Uplaod for header
  const [getPresignedUrl, getPresignedUrlRespnse] =
    useUploadWorkspaceDocumentsMutation();

  // Get all examples from the current header component
  const examples = getExamples(
    foundComponentHeader ||
      (components?.find(
        (c) => c?.type === ComponentTypeEnum.HEADER
      ) as ComponentType),
    'header'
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
  const extractVariables = (
    format: HeaderComponent['format'] | 'None',
    text: string = ''
  ) => {
    const matches = [];
    let match;
    if (format === 'TEXT') {
      const regex = /\{\{([^}]+)\}\}/g;

      while ((match = regex.exec(text)) !== null) {
        matches?.push(toCamelCase(match[1]?.split('_')?.join(' ')) ?? '');
      }
    } else {
      matches?.push(text);
    }

    return matches;
  };

  //   get signed file url for uploading to s3 when publishing
  const handleHeaderMediaUpload = () => {};

  // Handle markdown changes
  useEffect(() => {
    if (
      headerValue !==
      (foundComponentHeader && 'text' in foundComponentHeader
        ? foundComponentHeader?.text
        : '')
    ) {
      handleTextChange(ComponentTypeEnum.HEADER, headerValue);
    }
  }, [headerValue]);

  // Handle formatting buttons
  //   const applyFormatting = (format) => {
  //     const textarea = textAreaRef?.current;
  //     if (!textarea) return;

  //     const start = textarea?.selectionStart;
  //     const end = textarea?.selectionEnd;
  //     const selectedText = headerValue?.substring(start, end);

  //     let formattedText = '';
  //     let cursorOffset = 1;

  //     switch (format) {
  //       case 'bold':
  //         formattedText = `**${selectedText}**`;
  //         cursorOffset = 2;
  //         break;
  //       case 'italic':
  //         formattedText = `*${selectedText}*`;
  //         cursorOffset = 1;
  //         break;
  //       case 'strikethrough':
  //         formattedText = `~~${selectedText}~~`;
  //         cursorOffset = 2;
  //         break;
  //       default:
  //         return;
  //     }

  //     const newValue =
  //       headerValue?.substring(0, start) +
  //       formattedText +
  //       headerValue?.substring(end);
  //     setHeaderValue(newValue);

  //     // Set cursor after the inserted formatting
  //     setTimeout(() => {
  //       textarea?.focus();
  //       textarea?.setSelectionRange(
  //         start + cursorOffset + selectedText?.length,
  //         start + cursorOffset + selectedText?.length
  //       );
  //     }, 0);
  //   };

  const handleHeaderFormatChange = (value: string) => {
    setSelectedHeaderFormat(value as HeaderComponent['format']);
  };

  //   // Add this effect to monitor and format variables in the text area
  //   useEffect(() => {
  //     const formatVariablesInText = (text, cursorPos) => {
  //       // Track variable positions
  //       const variablePositions = [];
  //       let regex = /\{\{([^}]+)\}\}/g;
  //       let match;

  //       // Find all variables and their positions
  //       while ((match = regex.exec(text)) !== null) {
  //         variablePositions.push({
  //           start: match.index,
  //           end: match.index + match[0].length,
  //           original: match[1],
  //           formatted: match[1].toLowerCase().split(' ').join('_'),
  //         });
  //       }

  //       // Check if cursor is within a variable
  //       const activeVariable = variablePositions.find(
  //         (v) => cursorPos > v.start + 2 && cursorPos < v.end
  //       );

  //       // If not inside variable or no variables, return unchanged
  //       if (!activeVariable && variablePositions.length === 0) {
  //         return { text, cursorPos };
  //       }

  //       // Build the new text by applying formatting to all variables
  //       let newText = '';
  //       let lastIndex = 0;
  //       let newCursorPos = cursorPos;

  //       for (const v of variablePositions) {
  //         // Add text before this variable
  //         newText += text.substring(lastIndex, v.start);

  //         // Check if this is our active variable (cursor is inside)
  //         if (activeVariable && v.start === activeVariable.start) {
  //           // Calculate position within variable content (excluding '{{' and '}}')
  //           const relativeCursorPos = cursorPos - v.start - 2;

  //           // Handle different cases for cursor positioning
  //           if (relativeCursorPos > 0) {
  //             // We need to account for all transformations before the cursor
  //             const beforeCursor = v.original.substring(0, relativeCursorPos);
  //             const beforeCursorFormatted = beforeCursor
  //               .toLowerCase()
  //               .split(' ')
  //               .join('_');

  //             // Calculate the difference in length caused by formatting before cursor
  //             const lenDiff = beforeCursorFormatted.length - beforeCursor.length;

  //             // If cursor was just after a space we added (which becomes _)
  //             const isAfterSpace = beforeCursor.endsWith(' ');

  //             // If we just added a capital letter (now lowercase) at end of variable
  //             const justAddedCapital =
  //               relativeCursorPos === v.original.length &&
  //               beforeCursor.length > 0 &&
  //               beforeCursor[beforeCursor.length - 1].toLowerCase() !==
  //                 beforeCursor[beforeCursor.length - 1];

  //             newCursorPos = v.start + 2 + beforeCursorFormatted.length;

  //             // Adjust for special cases
  //             if (isAfterSpace) {
  //               // Move cursor after the underscore
  //               newCursorPos += 0; // Already correct in this case
  //             } else if (justAddedCapital) {
  //               // Ensure we're after the lowercase letter we just added
  //               newCursorPos += 0; // Should already be correct
  //             }
  //           }
  //         }

  //         // Add the formatted variable
  //         newText += `{{${v.formatted}}}`;

  //         // Adjust cursor if it's after this variable
  //         if (cursorPos > v.end) {
  //           const diff = v.formatted.length + 4 - (v.end - v.start);
  //           newCursorPos += diff;
  //         }

  //         lastIndex = v.end;
  //       }

  //       // Add any remaining text
  //       newText += text.substring(lastIndex);

  //       return { text: newText, cursorPos: newCursorPos };
  //     };

  //     // Only apply the formatting if the text has changed and contains variables
  //     if (headerValue && headerValue.includes('{{')) {
  //       const textarea = textAreaRef?.current;
  //       const cursorPos = textarea?.selectionStart || 0;

  //       const { text: formattedText, cursorPos: newCursorPos } =
  //         formatVariablesInText(headerValue, cursorPos);

  //       // Only update if the formatting actually changed something
  //       if (formattedText !== headerValue) {
  //         setHeaderValue(formattedText);

  //         // Restore cursor position after state update
  //         setTimeout(() => {
  //           if (textarea) {
  //             textarea.focus();
  //             // Use the calculated new cursor position
  //             textarea.setSelectionRange(newCursorPos, newCursorPos);
  //           }
  //         }, 0);
  //       }
  //     }
  //   }, [headerValue]);

  // render part :

  useEffect(() => {
    console.log('selectedHeaderFormat : ', selectedHeaderFormat);
  }, [selectedHeaderFormat]);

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
            Header
          </span>
          <span
            style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
          >
            Add a title or choose which type of media you’ll use for this
            header.
          </span>
        </div>
        <RowRadioButtonsGroup onFormatChange={handleHeaderFormatChange} />
        {selectedHeaderFormat !== 'None' && (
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
            {selectedHeaderFormat === 'TEXT' ? (
              <ZoInputText
                name={'header-text'}
                value={headerValue}
                onBlur={(value) => {}}
                disabled={isComponentDisabled}
                inputFieldProps={{
                  onChange: (e) => {
                    setHeaderValue(e.target.value);
                    handleTextChange(ComponentTypeEnum.HEADER, headerValue);
                  },
                }}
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
                endAdornment={
                  <span
                    className="primary-font-regular"
                    style={{
                      display: 'flex',
                      alignSelf: 'center',
                      fontSize: '14px',
                      lineHeight: '20px',
                      color: '#8c8c8c',
                    }}
                  >{`${headerValue?.length || 0}/60`}</span>
                }
              />
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  width: '100%',
                  gap: '4px',
                  maxHeight: '58px',
                  alignItems: 'center',
                }}
              >
                <div
                  onClick={() =>
                    document.getElementById('file-upload')?.click()
                  }
                  style={{
                    display: 'flex',
                    padding: '8px',
                    flex: 1,
                    width: '100%',
                    justifyContent: 'space-between',
                    ...(uploadedFile
                      ? { borderBottom: '2px solid #F0F0F0' }
                      : { border: '1px dashed #32A7E8' }),

                    background: uploadedFile ? '#F0F0F0' : '#EBF6FD',
                    borderRadius: '4px',
                    boxSizing: 'border-box',
                    gap: '8px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      gap: '8px',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <SHARED_SVGS.FileUploadComponent width={20} height={20} />
                    {!uploadedFile ? (
                      <span
                        className="primary-font-regular"
                        style={{
                          color: 'black',
                          fontSize: '12px',
                          lineHeight: '16px',
                        }}
                      >
                        Drop File here or{' '}
                        <span
                          className="primary-font-semibold"
                          style={{ color: '32A7E8', cursor: 'pointer' }}
                        >
                          <u>Browse</u>
                          <input
                            id="file-upload"
                            type="file"
                            style={{ display: 'none' }}
                            onChange={handleFileUpload}
                          />
                        </span>
                      </span>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <div
                          className="primary-font-regular"
                          style={{
                            color: 'black',
                            fontSize: '12px',
                            lineHeight: '16x',
                          }}
                        >
                          {uploadedFile?.fileName}
                        </div>
                        <div
                          style={{
                            color: '#8c8c8c',
                            fontSize: '10px',
                            lineHeight: '14x',
                          }}
                        >
                          {`${uploadedFile?.fileType} ${uploadedFile?.fileSize}`}
                        </div>
                      </div>
                    )}
                  </div>
                  {uploadedFile && (
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <SHARED_SVGS.Refresh width={20} height={20} />
                      <SHARED_SVGS.DeleteIconComponent width={20} height={20} />
                    </div>
                  )}
                </div>
                <span
                  className="primary-font-regular"
                  style={{
                    fontSize: '10px',
                    lineHeight: '14px',
                    color: '#8c8c8c',
                    alignSelf: 'flex-start',
                  }}
                >
                  JPG,PNG,PDF Upto 5MB
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// {
// {
//   /* <textarea
//       ref={textAreaRef}
//       style={{
//         width: '100%',
//         minHeight: '150px',
//         boxSizing: 'border-box',
//         padding: '10px 12px',
//         borderRadius: '6px',
//         resize: 'vertical',
//         gap: '8px',
//         fontFamily: 'inherit',
//         background: '#ffffff',
//         ...(isFocused
//           ? {
//               border: '1px solid #32A7E8',
//             }
//           : { border: '1px solid #d9d9d9' }),
//       }}
//       value={headerValue}
//       onChange={(e) => {
//         setHeaderValue(e.target.value);
//         }}
//         onFocus={() => setIsFocused(true)}
//         onBlur={() => setIsFocused(false)}
//         disabled={isComponentDisabled || headerValue?.length > 60}
//         placeholder={`Enter text in ${
//             templateLanguage === 'en' ? 'english' : 'hindi'
//             }`}
//             /> */
// }
//   /* <div
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '8px',
//             width: '100%',
//             justifyContent: 'center',
//           }}
//         >
//           {extractVariables(selectedHeaderFormat, headerValue)?.length > 0 && (
//             <span
//               className="primary-font-semibold"
//               style={{
//                 fontSize: '14px',
//                 lineHeight: '20px',
//                 alignSelf: 'flex-start',
//                 display: 'flex',
//               }}
//             >
//               Selected Variables
//             </span>
//           )} */
// }
// {
//   /* Show variables found in the text */
// }
// {
//   /* {extractVariables(headerValue)?.length > 0 &&
//             extractVariables(headerValue)?.map((variableName, exampleIndex) => {
//               // Get the original variable format from the text (with underscores)
//               const originalVariableFormat = variableName
//                 .split(' ')
//                 .join('_')
//                 .toLowerCase();
//               const matchingExampleData = examples[exampleIndex] || '';

//               return (
//                 <div
//                   style={{
//                     display: 'flex',
//                     width: '100%',
//                     gap: '8px',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                   }}
//                 >
//                   <ZoInputText
//                     name={`${variableName}` + exampleIndex}
//                     value={variableName}
//                     onFocus={(e) => {
//                       // Create new formatted variable name for the text
//                       const newFormattedVarName = e?.target?.value
//                         .split(' ')
//                         .join('_')
//                         .toLowerCase();

//                       // Update variable name in text - use the original format in the regex
//                       const regex = new RegExp(
//                         `\\{\\{${originalVariableFormat}\\}\\}`,
//                         'g'
//                       );
//                       const newText = headerValue?.replace(
//                         regex,
//                         `{{${newFormattedVarName}}}`
//                       );
//                       setHeaderValue(newText);
//                     }}
//                     onBlur={(name) => {
//                       // Create new formatted variable name for the text
//                       const newFormattedVarName = name
//                         .split(' ')
//                         .join('_')
//                         .toLowerCase();

//                       // Update variable name in text - use the original format in the regex
//                       const regex = new RegExp(
//                         `\\{\\{${originalVariableFormat}\\}\\}`,
//                         'g'
//                       );
//                       const newText = headerValue?.replace(
//                         regex,
//                         `{{${newFormattedVarName}}}`
//                       );
//                       setHeaderValue(newText);
//                     }}
//                     disabled={isViewMode}
//                     varient="outlined"
//                     customZoInputContainerStyle={{
//                       display: 'flex',
//                       justifyContent: 'flex-start',
//                       alignSelf: 'stretch',
//                       border: '1px solid #d9d9d9',
//                       borderRadius: '6px',
//                       backgroundColor: '#ffffff',
//                       fontSize: '14px',
//                       boxSizing: 'border-box',
//                     }}
//                   />
//                   <ZoInputText
//                     name={`exampleValue-` + exampleIndex}
//                     value={matchingExampleData}
//                     onBlur={(value) =>
//                       handleHeaderExampleChange(
//                         componentIndex,
//                         exampleIndex,
//                         value // Pass the value, not the name
//                       )
//                     }
//                     disabled={isComponentDisabled}
//                     customZoInputContainerStyle={{
//                       display: 'flex',
//                       justifyContent: 'flex-start',
//                       alignSelf: 'stretch',
//                       border: '1px solid #d9d9d9',
//                       borderRadius: '6px',
//                       backgroundColor: '#ffffff',
//                       fontSize: '14px',
//                       boxSizing: 'border-box',
//                     }}
//                     placeholder="Ex: Custom Contact Name"
//                   />
//                 </div>
//               );
//             })}
//           {extractVariables(headerValue)?.length > 0 && (
//             <span
//               className="primary-font-regular"
//               style={{ fontSize: '14px', lineHeight: '20px', color: '#8c8c8c' }}
//             >
//               <i>
//                 Enter a sample value for your variables to give context to the
//                 WhatsApp’s template approval team.
//               </i>
//             </span>
//           )} */
// }
// {
//   /* </div> */
// }

// {
//   /* Variable Popover */
// }
// {
//   /* <Popover
//         open={Boolean(variableAnchorEl)}
//         anchorEl={variableAnchorEl}
//         onClose={() => setVariableAnchorEl(null)}
//         anchorOrigin={{
//           vertical: 'bottom',
//           horizontal: 'left',
//         }}
//       >
//         <List sx={{ width: 300, maxHeight: 300, overflow: 'auto' }}>
//           {variableOptions?.map((option) => (
//             <ListItem
//               component="button"
//               key={option?.value}
//               onClick={() =>
//                 handleVariableSelection(option?.name, option?.value)
//               }
//             >
//               <ListItemText primary={option?.name} secondary={option?.value} />
//             </ListItem>
//           ))}
//         </List>
//       </Popover> */
// }
