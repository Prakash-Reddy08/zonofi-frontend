import { getDocumentAsync, getFileSize } from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { CampaignDataProps } from '../CreateCampaignsDrawer';

interface UploadImageProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setFileUploaded: React.Dispatch<React.SetStateAction<boolean>>;
}

export const useUploadImage = (props: UploadImageProps) => {
  const { campaignData, onChange, setFileUploaded } = props;
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileError, setFileError] = useState('');

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        setUploadedFile(result?.output?.[0]?.file);
        onChange('uri', result?.output?.[0]?.uri?.toString());
        setFileUploaded(true);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const cancelUpload = () => {
    setUploadedFile(undefined);
    setFileUploaded(false);
    setFileError('');
    onChange('fileError', false);
    onChange('uri', '');
    onChange('uploadFile', undefined);
  };

  useEffect(() => {
    if (uploadedFile) {
      // Validate file format
      const validFormats = ['image/png', 'image/jpeg'];
      if (!validFormats.includes(uploadedFile.type)) {
        onChange('fileError', true);
        setFileError('Invalid file format. Only PNG and JPEG are allowed.');
        return;
      }

      // Get file size
      const fileSize = getFileSize(uploadedFile.size);

      // Check file size (max 5 MB)
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        onChange('fileError', true);
        setFileError('File size exceeded. Maximum allowed size is 5 MB.');
      } else {
        onChange('uploadFile', uploadedFile);
        setFileSize(fileSize);
        setFileError(''); // Clear error if file is valid
      }
    }
  }, [uploadedFile]);

  return {
    uploadedFile,
    fileSize,
    fileError,
    openFileSelector,
    cancelUpload,
  };
};
