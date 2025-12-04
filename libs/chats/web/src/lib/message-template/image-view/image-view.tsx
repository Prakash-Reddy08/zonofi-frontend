import React, { useEffect, useState } from 'react';
import { ImageViewProps } from '@zonofi/chats-common';
import { theme } from '@zonofi/common';
import { ActivityIndicator } from 'react-native';
import { SHARED_SVGS } from '@zonofi/shared';
import { loadImageBlob, getCachedImageBlob } from './imageBlobCache';
import { useMediaHandler } from '../../helpers/handle-media';

export const ImageView: React.FC<ImageViewProps> = (props) => {
  const {
    messageId,
    filename = '',
    templateName,
    caption,
    generateLinkParams,
  } = props;

  const [imageSrc, setImageSrc] = useState<string | null>(null);

  const { handleMedia, isLoading } = useMediaHandler({
    ...props,
    onRender: async (url) => {
      try {
        const isPrivate = url.includes('?');

        if (!isPrivate) {
          // ✅ Public image: use URL directly, skip blob + cache
          setImageSrc(url);
          return;
        }

        // ✅ Private image: use blob caching
        const blobUrl = await loadImageBlob(messageId, url);
        if (!blobUrl) {
          console.warn(
            'Failed to load image blob, forcing S3 retry via handler'
          );
          await handleMedia('render', true);
          return;
        }

        setImageSrc(blobUrl);
      } catch (err) {
        console.error('Error in onRender:', err);
        await handleMedia('render', true);
      }
    },
  });

  // ✅ Load cached image or trigger render
  useEffect(() => {
    const cached = getCachedImageBlob(messageId);
    if (cached) {
      setImageSrc(cached);
      return;
    }

    handleMedia('render');
  }, [messageId]);

  const openImage = async () => {
    await handleMedia('open');
  };

  const downloadImage = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    await handleMedia('download');
  };

  const handleImageError = async () => {
    console.warn(
      'Image failed to load — retrying via media handler (forced S3)'
    );
    await handleMedia('render', true);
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
          onClick={openImage}
        />
      )}

      {caption && <div className="image-caption">{caption}</div>}

      {generateLinkParams && (
        <button
          className="download-button"
          onClick={downloadImage}
          disabled={isLoading}
        >
          {isLoading ? (
            <ActivityIndicator size={20} color={theme.text.secondary} />
          ) : (
            <SHARED_SVGS.DownloadComponent className="custom-download-icon" />
          )}
        </button>
      )}
    </div>
  );
};
