import React, { useState } from 'react';
import getString from './getString';
import { useUploadFileSetup } from '../hooks/use-upload-file';
import { isEmpty } from 'lodash';
import { SVGS } from '../../../assets';
import { DispatchNoteState } from '@zonofi/zono-money-store';

interface FileUploadProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px' }}
    />
  );
};

const FileUpload = (props: FileUploadProps) => {
  const [openFileOption, setOpenFileOption] = useState(false);
  const {
    selectedType,
    setSelectedType,
    // isFileUploaded,
    fileSize,
    fileError,
    fileOption,
    cancelUpload,
    uploadedFile,
    openFileSelector,
  } = useUploadFileSetup(props);

  const isFileUploaded = props.dispatchNoteData.isFileUploaded;

  const onChooseOption = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    const target = event.target as HTMLElement;
    if (target && target.matches('.dispatch-note-file-option')) {
      cancelUpload();
      setOpenFileOption(false);
      props.onChange(
        'selectedDocType',
        target.textContent?.split(' ').join('')
      );
      setSelectedType(target.textContent || '');
      openFileSelector();
    }
  };
  return (
    <div style={{ position: 'relative' }}>
      {getString({
        text: 'Upload your dispatch here. Accepted file formats PNG, JPEG & PDF. Maximum file size: 5MB.',
        fontSize: '12px',
      })}

      <div
        className="dispatch-note-upload"
        onClick={() => {
          setOpenFileOption(!openFileOption);
        }}
        style={{
          marginTop: '8px',
          backgroundColor: fileError && 'white',
          borderColor: fileError && 'red',
        }}
      >
        {isFileUploaded ? (
          <div className="dispatch-note-upload-file">
            {!isEmpty(fileError) ? (
              <span
                style={{
                  fontFamily: 'Segoe-UI-VF',
                  fontSize: '12px',
                  color: 'red',
                }}
              >
                {fileError}{' '}
              </span>
            ) : (
              <div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {getString({
                    text: uploadedFile?.name || '',
                    fontSize: '12px',
                    fontStyle: 'semibold',
                    marginBottom: '0px',
                    marginTop: '0px',
                  })}
                  <span
                    style={{
                      fontFamily: 'Segoe-UI-VF',
                      fontSize: '10px',
                      color: '#808285',
                    }}
                  >
                    {selectedType}•{' '}
                    {uploadedFile?.type?.includes('/')
                      ? uploadedFile.type.split('/')[1]?.toUpperCase()
                      : 'UNKNOWN'}{' '}
                    • {fileSize.size + fileSize.unit}
                  </span>
                </div>
              </div>
            )}
            <img
              src={SVGS.CloseCross}
              alt="close-button"
              onClick={() => {
                cancelUpload();
              }}
              style={{ width: '12px', height: '12px', cursor: 'pointer' }}
            />
          </div>
        ) : (
          <>
            {getImageIcon(SVGS.UploadIconBlue, '0', '14px')}
            <span
              style={{
                fontFamily: 'Segoe-UI-VF',
                fontSize: '14px',
                fontWeight: 500,
                color: fileError ? 'red' : '#32A7E8',
              }}
            >
              Upload file
            </span>
          </>
        )}
      </div>
      {openFileOption && (
        <div
          className="dispatch-note-file-upload-option"
          onClick={(e) => onChooseOption(e)}
        >
          {fileOption.map((item, index) => (
            <span key={index} className="dispatch-note-file-option">
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
