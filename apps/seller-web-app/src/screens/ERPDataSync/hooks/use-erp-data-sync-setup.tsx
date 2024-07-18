import { checkIsValidFile } from '@zonofi/common';
import { Z_PNGS } from '@zonofi/seller-design-system';
import { Strings, getDocumentAsync, getFileSize } from '@zonofi/shared';
import { useEffect, useState } from 'react';

export const useERPDataSyncSetup = () => {
  const [selectedErp, setSelectedErp] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [fileUploaded, setFileUploaded] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileError, setFileError] = useState('');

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
      id: 'marg',
      icon: Z_PNGS.ERP2,
      disable: true,
    },
    {
      id: 'bizom',
      icon: Z_PNGS.ERP3,
      disable: true,
    },
    {
      id: 'sap',
      icon: Z_PNGS.ERP4,
      disable: true,
    },
    {
      id: 'busy',
      icon: Z_PNGS.ERP5,
      disable: true,
    },
    {
      id: 'Other',
      icon: Z_PNGS.ERP6,
      disable: false,
    },
  ];

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        setUploadedFile(result?.output[0]?.file);
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  useEffect(() => {
    if (uploadedFile) {
      const fileSize = getFileSize(uploadedFile.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setFileError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFile)) {
        setFileError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileSize(fileSize);
        setFileError('');
      }
    }
  }, [uploadedFile]);

  return {
    erps,
    selectedErp,
    setSelectedErp,
    selectedType,
    setSelectedType,
    fileUploaded,
    uploadedFile,
    setFileUploaded,
    openFileSelector,
    fileSize,
    fileError,
  };
};
