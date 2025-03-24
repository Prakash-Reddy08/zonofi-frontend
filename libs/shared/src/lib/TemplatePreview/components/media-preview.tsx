import React, { useEffect } from 'react';

interface MediaPreviewProps {
  headerMedia: {
    url: string;
    type: File['type'];
    file: File | null;
  } | null;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({ headerMedia }) => {
  useEffect(() => {
    console.log('headerMedia changed from Media preview : ', headerMedia);
  }, [headerMedia]);

  if (!headerMedia) return null;

  const getMediaType = (uri: string) => {
    const mimeType = uri?.match(/^data:(.+?);/)?.[1];
    if (mimeType?.startsWith('image/')) return 'image';
    if (mimeType?.startsWith('video/')) return 'video';
    return 'document';
  };

  const mediaType = headerMedia?.url && getMediaType(headerMedia?.url);
  const placeholder =
    'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg';

  return (
    <>
      {mediaType === 'image' && (
        <img
          src={headerMedia?.url || placeholder}
          alt="Header preview"
          className="media-preview-image"
        />
      )}

      {mediaType === 'video' && (
        <video controls className="media-preview-video">
          <source
            src={headerMedia?.url || placeholder}
            type={headerMedia?.url?.split(';')?.[0]?.split(':')?.[1]}
          />
          Your browser does not support the video tag.
        </video>
      )}

      {mediaType === 'document' && (
        <div className="document-preview">
          <a
            href={headerMedia?.url}
            download={headerMedia?.file?.name}
            className="document-download-link"
          >
            Download {headerMedia?.file?.name}
          </a>
        </div>
      )}
    </>
  );
};
