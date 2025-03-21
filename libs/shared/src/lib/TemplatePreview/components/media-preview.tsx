import React from 'react';

interface MediaPreviewProps {
  headerMedia: {
    url: string;
    type: 'image' | 'video' | 'document';
    file: File | null;
  } | null;
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({ headerMedia }) => {
  if (!headerMedia) return null;

  return (
    <>
      {headerMedia.type === 'image' && (
        <img
          src={headerMedia.url}
          alt="Header preview"
          className="media-preview-image"
        />
      )}

      {headerMedia.type === 'video' && (
        <video controls className="media-preview-video">
          <source src={headerMedia.url} type={headerMedia.file?.type} />
          Your browser does not support the video tag.
        </video>
      )}

      {headerMedia.type === 'document' && (
        <div className="document-preview">
          <a
            href={headerMedia.url}
            download={headerMedia.file?.name}
            className="document-download-link"
          >
            Download {headerMedia.file?.name}
          </a>
        </div>
      )}
    </>
  );
};
