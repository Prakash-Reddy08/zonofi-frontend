import React, { useState, useRef, useEffect } from 'react';
import './header-component-with-markdown.scss';
import {
  HeaderComponent,
  ComponentType,
  ComponentTypeEnum,
  Languages,
  useUploadWorkspaceDocumentsMutation,
  TemplateCategory,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '../../assets';
import { ZoInputText } from '@zonofi/zo-components';
import { RowRadioButtonsGroup } from './header-format-radio-buttons';
import { UploadToS3, FileUploadOutput, Media } from '@zonofi/common';
import { getDocumentAsync, getFileType, ResizeImages } from '../../helpers';
import { Spinner } from '../../loading-spinner-custom';
import { filesize } from 'filesize';
import { lineHeight } from '@mui/system';
import { CustomSvg } from '../../custom-svg/custom-svg';

export const HeaderComponentWithMarkdown: React.FC<{
  componentIndex: number;
  isComponentDisabled: boolean;
  isViewMode: boolean;
  templateCategory: TemplateCategory | '';
  templateLanguage: Languages | '';
  foundComponentHeader: HeaderComponent;
  handleTextChange: (componentType: ComponentTypeEnum, value: string) => void;
  handleHeaderExampleChange: (value: string) => void;
  addHeaderExample: (value: string) => void;
  removeHeaderExample: () => void;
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
  uploadedFile: FileUploadOutput | any | undefined;
  setUploadedFile: (files: FileUploadOutput | any) => void;
  isFileLoading: boolean;
  setIsFileLoading: (arg: boolean) => void;
  setHeaderMedia: (media: any) => void;
  handleHeaderFormatChange: (value: HeaderComponent['format']) => void;
}> = ({
  componentIndex,
  isComponentDisabled,
  isViewMode,
  templateLanguage,
  templateCategory,
  foundComponentHeader,
  handleTextChange,
  handleHeaderExampleChange,
  addHeaderExample,
  removeHeaderExample,
  getExamples,
  components,
  handleFileUpload,
  handleURLChange,
  uploadedFile,
  setUploadedFile,
  isFileLoading,
  setIsFileLoading,
  setHeaderMedia,
  handleHeaderFormatChange,
}) => {
  const [headerValue, setHeaderValue] = useState(
    foundComponentHeader && 'text' in foundComponentHeader
      ? foundComponentHeader?.text || ''
      : ''
  );
  const [isFocused, setIsFocused] = useState(false);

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

  const onSuccess = (files: FileUploadOutput) => {
    setUploadedFile(files);
    setIsFileLoading(false);
  };

  const allowedMimeTypes =
    selectedHeaderFormat === 'IMAGE'
      ? 'image/jpeg,image/png'
      : selectedHeaderFormat === 'VIDEO'
      ? 'video/mp4,video/quicktime' // For VIDEO
      : '*/*';

  //   get signed file url for uploading to s3 when publishing
  const handleHeaderMediaUpload = async (
    onSuccess: (files: FileUploadOutput) => void
  ) => {
    const result = await getDocumentAsync({
      type: allowedMimeTypes,
      multiple: false,
    });
    setIsFileLoading(true);
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = await Promise.all(
          result?.output?.map(async (f) => {
            const { file } = f;
            if (file?.type?.startsWith('image')) {
              const resizedPics: any = await ResizeImages([f]);
              f.uri = resizedPics[0].path;
            }
            console.log(f);
            return f;
          })
        );
        if (files[0]) {
          onSuccess(files[0]);
        } else {
          console.warn('No valid files found, retrying upload');
        }
        return;
      }
    }
    console.error('File upload failed');
  };

  const handleRemoveHeaderMedia = () => {
    setUploadedFile(undefined);
    removeHeaderExample();
  };

  useEffect(() => {
    if (uploadedFile) {
      setHeaderMedia({
        url: uploadedFile?.uri,
        type: uploadedFile?.file?.type,
        file: uploadedFile?.file,
      });
    }
  }, [uploadedFile]);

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

  const handleFormatChange = (value: string) => {
    setSelectedHeaderFormat(value as HeaderComponent['format']);
    setUploadedFile(undefined);
    handleHeaderFormatChange(value as HeaderComponent['format']);
  };

  useEffect(() => {
    setSelectedHeaderFormat(foundComponentHeader?.format);
  }, []);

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
        <RowRadioButtonsGroup
          onFormatChange={handleFormatChange}
          selectedHeaderFormat={foundComponentHeader?.format || 'None'}
        />
        {foundComponentHeader?.format !== 'LOCATION' &&
          selectedHeaderFormat !== 'None' &&
          selectedHeaderFormat !== 'LOCATION' && (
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
              {foundComponentHeader?.format === 'TEXT' ||
              selectedHeaderFormat === 'TEXT' ? (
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
                    gap: '8px',
                    alignItems: 'center',
                  }}
                >
                  <div
                    /* FILE : 
                      uri: string | null | ArrayBuffer;
                      name: string;
                      file: File;
                      lastModified: number;
                      size: number;
                      data: any;
                      type?: string;
                    */
                    onClick={
                      uploadedFile
                        ? () => {}
                        : () => handleHeaderMediaUpload(onSuccess)
                    }
                    style={{
                      display: 'flex',
                      padding: '8px',
                      flex: 1,
                      ...(!uploadedFile && { cursor: 'pointer' }),
                      width: '100%',
                      justifyContent: 'space-between',
                      ...(uploadedFile
                        ? { borderBottom: '2px solid #F0F0F0' }
                        : { border: '1px dashed #32A7E8' }),

                      background: uploadedFile ? '#F0F0F0' : '#EBF6FD',
                      borderRadius: '4px',
                      alignItems: 'center',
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
                      {isFileLoading ? (
                        <Spinner size="small" color="#32A7#8" />
                      ) : (
                        <SHARED_SVGS.FileUploadComponent
                          width={24}
                          height={24}
                        />
                      )}
                      {!uploadedFile &&
                      !foundComponentHeader?.example?.header_handle?.[0] ? (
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
                            style={{ color: '#32A7E8', cursor: 'pointer' }}
                          >
                            <u>Browse</u>
                          </span>
                        </span>
                      ) : (
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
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
                            {foundComponentHeader?.example
                              ?.header_handle?.[0] || uploadedFile?.name}
                          </div>
                          <div
                            style={{
                              display: 'flex',
                              lineHeight: '14px',
                              color: '#8c8c8c',
                              fontSize: '10px',
                              alignItems: 'center',
                            }}
                          >
                            {`${
                              getFileType(
                                foundComponentHeader?.example
                                  ?.header_handle?.[0] ||
                                  'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                              ) || uploadedFile?.file?.type?.split('/')[1]
                            } ${
                              uploadedFile &&
                              !foundComponentHeader?.example
                                ?.header_handle?.[0] &&
                              filesize(uploadedFile?.file?.size)
                            }`}
                          </div>
                        </div>
                      )}
                    </div>
                    {(uploadedFile ||
                      foundComponentHeader?.example?.header_handle?.[0]) && (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          justifyContent: 'space-between',
                        }}
                      >
                        <CustomSvg
                          svg={SHARED_SVGS.Refresh}
                          width={16}
                          height={16}
                          colors={{
                            fill: '#32A7E8',
                          }}
                          style={{ cursor: 'pointer' }}
                          onClick={() => handleHeaderMediaUpload(onSuccess)}
                        />
                        <CustomSvg
                          svg={SHARED_SVGS.DeleteIconComponent}
                          width={16}
                          height={16}
                          colors={{
                            fill: '#DD360C',
                          }}
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            handleRemoveHeaderMedia();
                          }}
                        />
                      </div>
                    )}
                  </div>
                  {!uploadedFile &&
                    !foundComponentHeader?.example?.header_handle?.[0] && (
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
                    )}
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
