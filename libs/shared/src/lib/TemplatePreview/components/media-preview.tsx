import React, { useEffect } from 'react';
import {
  getFileInfo,
  getMediaType,
  getMediaTypeFromUrl,
} from '../../helpers/getMediaType';

interface MediaPreviewProps {
  headerMedia: {
    url: string;
    type: File['type'];
    file: File | null;
  } | null;
  url: string;
  type: File['type'];
}

export const MediaPreview: React.FC<MediaPreviewProps> = ({
  headerMedia,
  url,
  type,
}) => {
  useEffect(() => {
    console.log({
      'headerMedia changed from Media preview': headerMedia,
      'URL Received from foundComponent': url,
      'Type Received from foundComponent': type,
    });
  }, [headerMedia, url, type]);

  if (!headerMedia && !url) return null;

  const placeholder =
    'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg';
  const mediaType = url
    ? getMediaTypeFromUrl(url || placeholder)
    : getMediaType(headerMedia?.url || placeholder);

  return (
    <>
      {mediaType === 'image' && (
        <img
          src={url || headerMedia?.url}
          alt="Header preview"
          className="media-preview-image"
        />
      )}

      {mediaType === 'video' && (
        <video controls className="media-preview-video">
          <source
            src={url || headerMedia?.url}
            type={type || headerMedia?.url?.split(';')?.[0]?.split(':')?.[1]}
          />
          Your browser does not support the video tag.
        </video>
      )}

      {mediaType === 'document' && (
        <div className="document-preview">
          <a
            href={url || headerMedia?.url}
            download={getFileInfo(url)?.filename || headerMedia?.file?.name}
            className="document-download-link"
          >
            Download {getFileInfo(url)?.filename || headerMedia?.file?.name}
          </a>
        </div>
      )}
    </>
  );
};
