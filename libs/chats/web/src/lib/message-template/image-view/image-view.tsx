import React, { useEffect, useRef, useState } from 'react';
import {
  ImageViewProps,
  MediaAction,
  useHandleMediaDownload,
} from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { useFileDownloader } from '../../helpers';
import { ActivityIndicator } from 'react-native';
import { SHARED_SVGS } from '@zonofi/shared';
import {
  dispatch,
  MultiToastType,
  updateActionToastData,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { loadImageBlob, getCachedImageBlob } from './imageBlobCache';

const MAX_RETRIES = 2;

export const ImageView: React.FC<ImageViewProps> = ({
  messageId,
  link = '',
  filename = '',
  templateName,
  caption,
  generateLinkParams,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const retryCount = useRef(0);

  const { downloadFile, loading } = useFileDownloader();

  const onSuccess = async (url: string, action: MediaAction) => {
    if (action === 'open') {
      window.open(url, '_blank');
      return;
    }

    if (action === 'download') {
      downloadFile(url, filename || uuidv4());
      return;
    }

    if (action === 'render') {
      const blobUrl = await loadImageBlob(messageId, url);

      // ✅ If blob failed → retry with forced S3 presign
      if (!blobUrl) {
        if (retryCount.current >= MAX_RETRIES) {
          onError();
          return;
        }

        retryCount.current += 1;

        console.warn(
          `Image blob load failed (attempt ${retryCount.current}). Retrying with forced S3`
        );

        await new Promise((r) => setTimeout(r, 300 * retryCount.current));

        await getMedia(generateLinkParams, 'render', true);
        return;
      }

      setImageSrc(blobUrl);
      retryCount.current = 0;
    }
  };

  const onError = () =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: 'Error downloading media',
        description: 'Unable to load media at the moment, please try again.',
        type: MultiToastType.ERROR,
      })
    );

  const { getMedia, isLoading } = useHandleMediaDownload({
    onSuccess,
    onError,
    filename,
    link,
  });

  useEffect(() => {
    const cached = getCachedImageBlob(messageId);

    if (cached) {
      setImageSrc(cached);
      return;
    }

    getMedia(generateLinkParams, 'render');
  }, [messageId]);

  const handleImageError = async () => {
    if (retryCount.current >= MAX_RETRIES) {
      onError();
      return;
    }

    retryCount.current += 1;

    await new Promise((r) => setTimeout(r, 300 * retryCount.current));

    console.warn(`Image element error retry #${retryCount.current}`);

    getMedia(generateLinkParams, 'render');
  };

  const onMediaLink = async (action: 'open' | 'download') => {
    await getMedia(generateLinkParams, action);
  };

  return (
    <div className="image-wrapper">
      {!imageSrc || isLoading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : (
        <img
          className="template-image"
          src={imageSrc}
          alt={filename || templateName}
          onError={handleImageError}
          onClick={() => onMediaLink('open')}
        />
      )}

      <div className="image-caption">{caption || ''}</div>

      {generateLinkParams && (
        <button
          className="download-button"
          onClick={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {isLoading || loading ? (
            <ActivityIndicator size={20} color={theme.text.secondary} />
          ) : (
            <SHARED_SVGS.DownloadComponent className="custom-download-icon" />
          )}
        </button>
      )}
    </div>
  );
};
