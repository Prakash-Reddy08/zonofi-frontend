import { checkIsValidFile } from '@zonofi/common';
import { Z_PNGS } from '@zonofi/seller-design-system';
import {
  getWorkspace,
  getWorkspaceId,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/seller-rtk-store';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { useEffect, useState } from 'react';

export const useERPDataSyncSetup = (goToList) => {
  const [selectedErp, setSelectedErp] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileError, setFileError] = useState('');
  const [showMasterList, setShowMasterList] = useState<boolean>(false);
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();

  const erps: {
    id: string;
    icon: string;
    disable: boolean;
  }[] = [
    {
      id: 'tally',
      icon: Z_PNGS.ERP1,
      disable: false,
    },
    {
      id: 'other',
      icon: Z_PNGS.ERP6,
      disable: false,
    },
    {
      id: 'marg',
      icon: Z_PNGS.ERP2Blur,
      disable: true,
    },
    {
      id: 'bizom',
      icon: Z_PNGS.ERP3Blur,
      disable: true,
    },
    {
      id: 'sap',
      icon: Z_PNGS.ERP4Blur,
      disable: true,
    },
    {
      id: 'busy',
      icon: Z_PNGS.ERP5Blur,
      disable: true,
    },
  ];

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
    uploadFile({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: 'TALLY',
        companyCode: workspaceCode,
      },
      body: formData,
    });
  };

  const cancelUpload = () => {
    setUploadedFile(undefined);
    setIsFileUploaded(false);
    setFileError('');
  };

  useEffect(() => {
    if (uploadedFile) {
      console.log('uploadedFile: ', uploadedFile);
      const fileSize = getFileSize(uploadedFile.size);
      // if (fileSize.size > 5 && fileSize.unit === 'mb') {
      //   setFileError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      // } else if (
      //   !checkIsValidFile(
      //     uploadedFile,
      //     selectedErp === 'tally' ? ['text/xml'] : ['text/csv']
      //   )
      // ) {
      //   setFileError(Strings.INVALID_FILE_FORMAT_ERROR);
      // } else {
      //   setFileSize(fileSize);
      //   setFileError('');
      // }
    }
  }, [uploadedFile]);

  useEffect(() => {
    if (uploadFileResponse?.isSuccess) {
      console.log('uploadFileResponse: ', uploadFileResponse?.data);
      goToList();
    }
    if (uploadFileResponse?.isError) {
      goToList();
    }
  }, [uploadFileResponse]);

  useEffect(() => {
    setSelectedType('');
  }, [selectedErp]);

  return {
    erps,
    selectedErp,
    setSelectedErp,
    selectedType,
    setSelectedType,
    isFileUploaded,
    uploadedFile,
    openFileSelector,
    fileSize,
    fileError,
    onFileUpload,
    cancelUpload,
    uploadFileResponse,
    showMasterList,
    setShowMasterList,
  };
};
