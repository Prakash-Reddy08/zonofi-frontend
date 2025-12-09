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

import { ZoInputText } from '@zonofi/zo-components';
import { RowRadioButtonsGroup } from './header-format-radio-buttons';
import { UploadToS3, FileUploadOutput, Media } from '@zonofi/common';
import { filesize } from 'filesize';
import { lineHeight } from '@mui/system';
import { ToastMsgTemplateForm } from '../template-form';

import {
  CustomSvg,
  getDocumentAsync,
  getFileInfo,
  getFileType,
  ResizeImages,
  SHARED_SVGS,
  ToastType,
} from '@zonofi/shared';
import { Spinner } from '../../loading-spinner/loading-spinner';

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
  setToastMsg: (toastMsg: ToastMsgTemplateForm) => void;
  activeTab: number;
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
  setToastMsg,
  activeTab,
}) => {
  const [headerValue, setHeaderValue] = useState(
    foundComponentHeader && 'text' in foundComponentHeader
      ? foundComponentHeader?.text || ''
      : ''
  );
  const [isFocused, setIsFocused] = useState(false);

  //   for updating header format
  const [selectedHeaderFormat, setSelectedHeaderFormat] = useState<
    HeaderComponent['format'] | 'None' | 'IMAGE'
  >(activeTab === 1 ? 'IMAGE' : foundComponentHeader?.format || 'None');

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

  console.log('selectedHeaderFormat', selectedHeaderFormat);

  const onSuccess = (files: FileUploadOutput) => {
    console.log('Called onSuccess with files : ', files);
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
      maxFileSize: 5 * 1024 * 1024, // 5MB
    });
    setIsFileLoading(true);
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = await Promise.all(
          result?.output?.map(async (f) => {
            if (!result?.output || result.output.length === 0) {
              setToastMsg({
                toast: true,
                toastType: ToastType.ERROR,
                title: 'Upload Error',
                msg: 'No file selected. Please try again.',
              });
              setIsFileLoading(false);
            }
            const { file } = f;
            if (file?.type?.startsWith('image')) {
              const resizedPics: any = await ResizeImages([f]);
              console.log('ResizedImages : ', resizedPics);
              f.uri = resizedPics[0].path;
            }
            console.log(f);
            return f;
          })
        );
        console.log('*files[0] : ', files[0]);
        if (
          files[0] &&
          (files[0]?.file?.size as number) / (1024 * 1024) <= 15
        ) {
          console.log(
            'Uploaded File Size : ',
            (files[0]?.file?.size as number) / (1024 * 1024)
          );
          onSuccess(files[0]);
        } else {
          console.log(
            'Uploaded File size : ',
            Number(filesize(files[0]?.file?.size).toString().split(' ')?.[0])
          );
          setToastMsg({
            toast: true,
            toastType: ToastType.ERROR,
            title: 'File size limit exceeded',
            msg: 'Cannot accept files more than 5 MB',
          });
          setIsFileLoading(false);
          console.warn('No valid files found, retrying upload');
        }
        return;
      } else if (result?.type === 'error') {
        setToastMsg({
          toast: true,
          toastType: ToastType.ERROR,
          title: 'Upload Error',
          msg: result?.error || 'File Upload Failed',
        });
        setIsFileLoading(false);
        console.error('File upload failed');
      }
    } else {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        title: 'Upload Error',
        msg: 'File Upload Failed',
      });
      setIsFileLoading(false);
      console.error('File upload failed');
    }
  };

  const handleRemoveHeaderMedia = () => {
    setUploadedFile(undefined);
    removeHeaderExample();
  };

  useEffect(() => {
    if (uploadedFile) {
      console.log('updated uploadFile : ', uploadedFile);
      setHeaderMedia({
        url: uploadedFile?.uri,
        type: uploadedFile?.file?.type,
        file: uploadedFile?.file,
      });
    } else {
      const url =
        foundComponentHeader?.example?.header_handle?.[0] ||
        'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg';
      setHeaderMedia({
        url: url,
        type: getFileType(url),
        file: null,
      });
    }
  }, [uploadedFile, foundComponentHeader]);

  // Handle markdown changes
  useEffect(() => {
    if (
      headerValue !==
      (foundComponentHeader && 'text' in foundComponentHeader
        ? foundComponentHeader?.text
        : '')
    ) {
      // handleTextChange(ComponentTypeEnum.HEADER, headerValue);
    }
  }, [headerValue]);

  const handleFormatChange = (value: string) => {
    setSelectedHeaderFormat(value as HeaderComponent['format']);
    setUploadedFile(undefined);
    handleHeaderFormatChange(value as HeaderComponent['format']);
  };

  useEffect(() => {
    setSelectedHeaderFormat(
      activeTab === 1 ? 'IMAGE' : foundComponentHeader?.format || 'None'
    );
  }, [foundComponentHeader]);

  // render part :
  useEffect(() => {
    console.log('selectedHeaderFormat : ', selectedHeaderFormat);
    console.log(
      'foundComponentHeader example value : ',
      foundComponentHeader?.example?.header_handle?.[0]
    );
    // setHeaderValue(
    //   (foundComponentHeader &&
    //     'text' in foundComponentHeader &&
    //     foundComponentHeader?.text) ||
    //     ''
    // );
  }, [selectedHeaderFormat, foundComponentHeader]);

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
          selectedHeaderFormat={
            activeTab === 1 ? 'IMAGE' : selectedHeaderFormat || 'None'
          }
          isCarousel={activeTab === 1}
        />
        {selectedHeaderFormat !== 'None' &&
          foundComponentHeader?.format !== 'LOCATION' &&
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
                      handleTextChange(
                        ComponentTypeEnum.HEADER,
                        e.target.value
                      );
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
                  placeholder="Enter Text"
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
                          {selectedHeaderFormat === 'VIDEO'
                            ? 'Drop Video here or'
                            : selectedHeaderFormat === 'IMAGE'
                              ? 'Drop Image here or'
                              : 'Drop File here or'}{' '}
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
                            {getFileInfo(
                              foundComponentHeader?.example
                                ?.header_handle?.[0] ||
                                'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg'
                            )?.filename || uploadedFile?.name}
                          </div>
                          {uploadedFile && (
                            <div
                              style={{
                                display: 'flex',
                                lineHeight: '14px',
                                color: '#8c8c8c',
                                fontSize: '10px',
                                alignItems: 'center',
                              }}
                            >
                              {`${uploadedFile?.file?.type?.split('/')[1]} ${
                                uploadedFile &&
                                filesize(uploadedFile?.file?.size)
                              }`}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    {uploadedFile && (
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
                        <SHARED_SVGS.DeleteIcon
                          width={16}
                          height={16}
                          color={'#DD360C'}
                          style={{ cursor: 'pointer' }}
                          onClick={() => {
                            handleRemoveHeaderMedia();
                          }}
                        />
                      </div>
                    )}
                  </div>
                  {!uploadedFile && (
                    <span
                      className="primary-font-regular"
                      style={{
                        fontSize: '10px',
                        lineHeight: '14px',
                        color: '#8c8c8c',
                        alignSelf: 'flex-start',
                      }}
                    >
                      {selectedHeaderFormat === 'VIDEO'
                        ? 'MP4,3gp Upto 16MB'
                        : selectedHeaderFormat === 'IMAGE'
                          ? 'JPG,PNG Upto 5MB'
                          : 'PDF, XLSX, CSV Upto 100MB'}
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
