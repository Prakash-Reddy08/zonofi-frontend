import { getChatActionDrawer, useAppSelector } from '@zonofi/seller-rtk-store';
import { useEffect, useMemo, useState } from 'react';
import { isS3Media } from '../functions';
import { ImageFileExtensions } from '@zonofi/common/schema/message/enum';
import { MediaAction, useHandleMediaDownload } from './handling-media-download';

export const getFileFromMessage = () => {
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const { generateFileUrlPayload } = actionDrawer;

  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');

  const { getMedia } = useHandleMediaDownload({
    onSuccess: async (url: string, action: MediaAction) => {
      if (action === 'download') {
        try {
          const response = await fetch(url);
          const blob = await response.blob();

          const filename = 'cached-dispatch-note';

          const mimeType =
            blob.type || fallbackMimetype || 'application/octet-stream';

          const file = new File([blob], filename, { type: mimeType });

          setFile(file);
          setError('');
        } catch (error) {
          console.error('Error creating file from URL:', error);
          setError('Failed to process downloaded file');
        }
      }
    },
    onError: (error) => {
      console.error('Media download error:', error);
      setError('Failed to download file');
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
    if (generateFileUrlPayload) getMedia(generateFileUrlPayload, 'download');
  }, [generateFileUrlPayload]);

  return {
    error,
    file,
  };
};
