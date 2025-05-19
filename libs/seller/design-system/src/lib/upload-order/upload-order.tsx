import React, { useState } from 'react';
import './upload-order.scss';
import { ZoButton } from '@zonofi/zo-components';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';
import { getDocumentAsync, SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';

interface CloudUploadProps {
  heading: string;
  text: string;
  onUpload: (file: File) => void;
  isUploading: boolean;
}
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const allowedExtensions = [
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-excel',
  'text/csv',
];
export const UploadOrder: React.FC<CloudUploadProps> = ({
  heading,
  text,
  onUpload,
  isUploading,
}) => {
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [isDragOver, setIsDragOver] = useState(false);

  const handleUpload = () => {
    if (uploadedFile && onUpload) {
      onUpload(uploadedFile);
    }
  };

  const openFileSelector = () => {
    getDocumentAsync({
      type: allowedExtensions.join(','),
      multiple: false,
      maxFileSize: MAX_FILE_SIZE,
    })
      .then(handleFileResult)
      .catch(console.log);
  };

  const handleFileResult = (result: any) => {
    const file = result?.output?.[0]?.file;

    if (!file) return;

    if (file.size > MAX_FILE_SIZE) {
      showErrorToast(`File exceeds the maximum size of 5MB`);
      return;
    }

    if (!allowedExtensions.includes(file.type)) {
      showErrorToast(`Invalid file type uploaded`);
      return;
    }

    setUploadedFile(file);
  };

  const showErrorToast = (msg: string) => {
    dispatch(
      showToast({
        canDisplay: true,
        message: msg,
        responseStatus: 'Upload failed!',
        type: ErrorVariants.DANGER,
      })
    );
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    handleFileResult({ output: [{ file }] });
  };

  return (
    <div className="cloud-upload-container">
      <div className="header">
        <img src={SHARED_PNGS.UploadBulkFile} alt="" className="header-image" />
      </div>
      <div className="body">
        <div className="body-header">
          <span className="body-header-heading primary-font-semibold">
            {heading}
          </span>
          <span className="body-header-text primary-font-regular">{text}</span>
        </div>
        <div
          className={`drop-area ${isDragOver ? 'drag-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
        >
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
                  CSV or XLSX file of maximum 5MB Size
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
