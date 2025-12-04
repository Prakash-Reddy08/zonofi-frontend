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
      // Try to load the blob and set image source
      const blobUrl = await loadImageBlob(messageId, url);

      if (!blobUrl) {
        console.warn('Failed to load image blob, forcing S3 retry via handler');
        await handleMedia('render', true);
        return;
      }

      setImageSrc(blobUrl);
    },
  });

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
      'Image element failed to load — retrying once via media handler'
    );
    await handleMedia('render', true); // force S3 retry handled internally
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
