import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { isS3Media } from '../functions';
import { ImageFileExtensions } from '@zonofi/common/schema/message/enum';
import { MediaAction, useHandleMediaDownload } from './handling-media-download';
import { FileUploadOutput } from '@zonofi/common';

export const convertFileToFileUploadOutput = (
  file: File
): Promise<FileUploadOutput> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject('File read failed');

    reader.onload = () => {
      resolve({
        uri: reader.result,
        data: reader.result,
        name: file.name,
        file,
        lastModified: file.lastModified,
        size: file.size,
        type: file.type,
      });
    };

    reader.readAsDataURL(file);
  });
};

export const getFileFromMessage = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { generateFileUrlPayload } = actionDrawer;

  const [file, setFile] = useState<File | null>(null);
  const [blobFile, setBlobFile] = useState<Blob | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const { getMedia } = useHandleMediaDownload({
    onSuccess: async (url: string, action: MediaAction) => {
      if (action === 'download') {
        try {
          const response = await fetch(url);
          const blob = await response.blob();

          const filename = 'cached-message-file';

          const mimeType =
            blob.type || fallbackMimetype || 'application/octet-stream';

          const file = new File([blob], filename, { type: mimeType });

          setFile(file);
          setBlobFile(blob);
          setError('');
        } catch (error) {
          console.error('Error creating file from URL:', error);
          setError('Failed to process downloaded file');
        } finally {
          setIsLoading(false);
        }
      }
    },
    onError: (error) => {
      console.error('Media download error:', error);
      setError('Failed to download file');
      setIsLoading(false);
    },
  });

  const fallbackMimetype = useMemo(() => {
    if (generateFileUrlPayload && isS3Media(generateFileUrlPayload)) {
      const ext = generateFileUrlPayload?.cntType?.toLowerCase() || '';
      if (ImageFileExtensions.includes(ext)) {
        if (['whatsapp-image', 'sendPaymentRequestQR'].includes(ext))
          return ext;
        if (ext === 'svg') return 'image/svg+xml';
        return 'image/' + (ext === 'jpg' ? 'jpeg' : ext);
      }
    }

    return 'application/octet-stream';
  }, [generateFileUrlPayload]);

  useEffect(() => {
    if (generateFileUrlPayload) {
      setIsLoading(true);
      getMedia(generateFileUrlPayload, 'download');
    }
  }, [generateFileUrlPayload]);

  return {
    error,
    file,
    blobFile,
    loading: isLoading,
  };
};
