import {
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { getDocumentAsync, getFileSize, Strings } from '@zonofi/shared';
import { useEffect, useState } from 'react';

export const useUploadFileSetup = () => {
  const [selectedType, setSelectedType] = useState<string>('');
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileError, setFileError] = useState('');
  // const workspaceId = useAppSelector(getWorkspaceId);
  // const workspaceCode = useAppSelector(getWorkspace)?.code;

  const fileOption = ['Dispatch Note', 'Delivery Challan', 'eWay Bill'];

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        setUploadedFile(result?.output[0]?.file);
        setIsFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const onFileUpload = () => {
    const formData = new FormData();
    formData.append('file', uploadedFile);
    // uploadFile({
    //   workspaceId,
    //   params: {
    //     syncType: 'Manual',
    //     erpSystemCode: 'TALLY',
    //     companyCode: workspaceCode,
    //   },
    //   body: formData,
    // });
  };

  const cancelUpload = () => {
    setUploadedFile(undefined);
    setIsFileUploaded(false);
    setFileError('');
  };

  useEffect(() => {
    if (uploadedFile) {
      console.log('uploadedFile: ', uploadedFile);

      // Validate file format
      const validFormats = ['image/png', 'image/jpeg', 'application/pdf'];
      if (!validFormats.includes(uploadedFile.type)) {
        setFileError(
          'Invalid file format. Only PNG, JPEG, and PDF are allowed.'
        );
        return;
      }

      // Get file size
      const fileSize = getFileSize(uploadedFile.size);

      // Check file size (max 5 MB)
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setFileError('File size exceeded. Maximum allowed size is 5 MB.');
      } else {
        setFileSize(fileSize);
        setFileError(''); // Clear error if file is valid
      }
    }
  }, [uploadedFile]);

  return {
    selectedType,
    setSelectedType,
    fileOption,
    isFileUploaded,
    fileSize,
    fileError,
    uploadedFile,
    onFileUpload,
    cancelUpload,
    openFileSelector,
  };
};
