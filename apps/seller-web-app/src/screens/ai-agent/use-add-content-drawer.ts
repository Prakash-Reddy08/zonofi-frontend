import React, { useEffect, useState } from 'react';
import './add-content-drawer.scss';
import { getDocumentAsync } from '@zonofi/shared';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

export const useAddContentDrawer = (onCloseDrawer: () => void) => {
  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const allowedExtensions = [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.ms-excel',
    'text/csv',
  ];

  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>();

  const extractS3Info = (presignedUrl: string) => {
    const url = new URL(presignedUrl);

    const hostParts = url.hostname.split('.');
    const bucket = hostParts[0];

    const key = url.pathname.startsWith('/')
      ? url.pathname.slice(1)
      : url.pathname;

    return { bucket, key };
  };

  const openFileSelector = () => {
    getDocumentAsync({
      type: allowedExtensions.join(','),
      multiple: true,
      maxFileSize: MAX_FILE_SIZE,
    })
      .then(handleFileResult)
      .catch(console.log);
  };

  const handleFileResult = (result: any) => {
    let files = [];
    for (const uploadedContent of result.output) {
      const file = uploadedContent?.file;

      if (!file) return;

      if (file.size > MAX_FILE_SIZE) {
        showErrorToast(`File exceeds the maximum size of 5MB`);
        return;
      }

      if (!allowedExtensions.includes(file.type)) {
        showErrorToast(`Invalid file type uploaded`);
        return;
      }

      files.push(file);
    }

    setUploadedFiles(files);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;

    handleFileResult({ output: [{ file }] });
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

  const hadnleUploadFiles = () => {
    if (!uploadedFiles) return;
    onCloseDrawer();
  };

  return {
    isDragOver,
    setIsDragOver,
    uploadedFiles,
    setUploadedFiles,
    openFileSelector,
    handleDrop,
    hadnleUploadFiles,
  };
};
