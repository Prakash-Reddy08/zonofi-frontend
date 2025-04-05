import React, { useState } from 'react';
import './upload-order.scss';
import { getDocumentAsync, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

interface CloudUploadProps {
  onUpload: (file: File) => void;
  isUploading: boolean;
}

export const UploadOrder: React.FC<CloudUploadProps> = ({
  onUpload,
  isUploading,
}) => {
  const [uploadedFile, setUploadedFile] = useState<File>();

  const handleUpload = () => {
    if (uploadedFile && onUpload) {
      onUpload(uploadedFile);
    }
  };
  const openFileSelector = () => {
    const allowedExtensions = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
    ];
    const fileTypesAllowed = {
      // type: '.xlsx, .csv',
      type: allowedExtensions?.join(','),
      multiple: false,
    };

    getDocumentAsync(fileTypesAllowed)
      .then((result) => {
        if (
          allowedExtensions?.includes(result?.output?.[0]?.file?.type || '')
        ) {
          setUploadedFile(result?.output[0]?.file);
        } else {
          dispatch(
            showToast({
              canDisplay: true,
              message: 'Invalid file uploaded',
              responseStatus: 'Upload failed!',
              type: ErrorVariants.DANGER,
            })
          );
        }
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  return (
    <div className="cloud-upload-container">
      <div className="header">
        <div className="icon-container">
          <img src={SHARED_PNGS.UploadOrder} alt="" />
        </div>
      </div>
      <div className="drop-area">
        {!uploadedFile && (
          <div className="drop-content">
            <img src={SHARED_SVGS.UploadFileBlack} alt="" />
            <div className="drop-text-container">
              <p className="drop-text primary-font-regular">
                Drop file here or{' '}
                <span className="browse-text" onClick={openFileSelector}>
                  Browse
                </span>
              </p>
              <p className="file-info primary-font-regular">
                file of maximum 5MB Size
              </p>
            </div>
          </div>
        )}
        {uploadedFile && (
          <div className="uploaded-file-container">
            <div className="file-name primary-font-regular">
              {uploadedFile?.name || 'Unknown File Name'}
            </div>
            <div className="file-actions">
              <img
                src={SHARED_SVGS.CloseRed}
                onClick={() => setUploadedFile(undefined)}
                alt=""
              />
              <img
                src={SHARED_SVGS.RefreshIcon}
                alt=""
                onClick={openFileSelector}
              />
            </div>
          </div>
        )}
      </div>

      <ZoButton
        onClick={handleUpload}
        label={'Upload'}
        variant="primary"
        className="upload-btn"
        disabled={!uploadedFile || isUploading}
        isLoading={isUploading}
      />
    </div>
  );
};
