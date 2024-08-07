import React, { useContext, useEffect, useState } from 'react';
import {
  ThemeContext,
  Strings,
  Button,
  colors,
  getFileSize,
  ExcelPreview,
  WarningModal,
} from '@zonofi/shared';

import Icon from 'react-native-easy-icon';

import _ from 'lodash';
import { checkIsValidFile } from '@zonofi/common';
import './upload-order-screen.scss';
interface fileData {
  uri: string;
  type: string;
  data: any;
}

export interface UploadOrderScreenProps {
  fileUploaded: boolean;
  uploadedFileDetails: File;
  openFileSelector: () => void;
  uploadFile: () => void;
  cancelUpload: () => void;
  fileData: fileData;
}

export const UploadOrderScreen: React.FC<UploadOrderScreenProps> = ({
  fileUploaded,
  uploadedFileDetails,
  openFileSelector,
  uploadFile,
  cancelUpload,
  fileData,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [cancelUploadWarningModal, setCancelUploadWarningModal] =
    useState(false);

  useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails)) {
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  return (
    <div className="upload-screen-main-con">
      <div className="upload-screen-upload-order">
        <span
          style={{
            ...theme.fontConfig.bold,
            fontSize: '24px',
            color: '#1D1D22',
          }}
        >
          {Strings.UPLOAD_ORDER}
        </span>
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: '#1D1D22',
          }}
        >
          {Strings.UPLOAD_ORDER_DESC}
        </span>
      </div>
      <div
        className="upload-screen-file-box"
        onClick={() => !fileUploaded && openFileSelector()}
      >
        {fileUploaded ? (
          <>
            <Icon
              type="antdesign"
              name="file1"
              color={textStyle.color}
              size={24}
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '16px',
                color: '#1D1D22',
              }}
            >
              {uploadedFileDetails?.name}
            </span>
            <span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '12px',
                  color: '#808285',
                  fontStyle: 'italic',
                }}
              >
                {`${fileSize.size} ${fileSize.unit} - `}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '12px',
                  fontStyle: 'italic',
                  color: !_.isEmpty(error)
                    ? theme.status.danger
                    : theme.status.success,
                }}
              >
                {!_.isEmpty(error) ? error : `Uploaded`}
              </span>
            </span>
            <div
              style={{
                backgroundColor: !_.isEmpty(error)
                  ? theme.status.danger
                  : theme.status.success,
                height: '3px',
                borderRadius: '5px',
                width: '150px',
                alignSelf: 'center',
                margin: '10px 0px',
              }}
            />
            {!_.isEmpty(error) ? (
              <span
                style={{
                  ...theme.fontConfig.bold,
                  color: colors.steelBlue.color,
                  fontSize: '14px',
                }}
                onClick={() => cancelUpload()}
              >
                Reupload File
              </span>
            ) : (
              <span
                style={{
                  ...theme.fontConfig.bold,
                  color: colors.steelBlue.color,
                  fontSize: '14px',
                }}
                onClick={() => setCancelUploadWarningModal(true)}
              >
                Cancel Upload
              </span>
            )}
          </>
        ) : (
          <>
            <Icon
              type="feather"
              name="upload"
              color={textStyle.color}
              size={24}
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '16px',
                color: '#1D1D22',
              }}
            >
              Upload Order File
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#9295A5',
                fontStyle: 'italic',
              }}
            >
              {Strings.UPLOAD_ORDER_FILE_TYPES}
            </span>
          </>
        )}
      </div>
      {fileUploaded && _.isEmpty(error) && <ExcelPreview fileData={fileData} />}
      <WarningModal
        open={cancelUploadWarningModal}
        onClose={() => setCancelUploadWarningModal(!cancelUploadWarningModal)}
        content={<span>Do you want to cancel upload order ?</span>}
        cancelButton={{
          text: 'Yes',
          onPress: () => {
            cancelUpload();
            setCancelUploadWarningModal(false);
          },
        }}
        primaryButton={{
          text: 'No',
          onPress: () => setCancelUploadWarningModal(!cancelUploadWarningModal),
        }}
      />
      <div style={{ position: 'absolute', bottom: '16px', width: '460px' }}>
        <Button
          disabled={!(fileUploaded && _.isEmpty(error))}
          variant={fileUploaded && _.isEmpty(error) ? 'gradient' : 'plain'}
          text={'Continue'}
          onPress={uploadFile}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={theme.disabledButton.background}
          textStyle={[
            theme.fontConfig.bold,
            {
              alignSelf: 'center',
              color:
                fileUploaded && _.isEmpty(error)
                  ? colors.white.color
                  : theme.disabledButton.text,
            },
          ]}
        />
      </div>
    </div>
  );
};
