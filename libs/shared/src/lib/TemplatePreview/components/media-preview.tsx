import React, { useEffect, useState } from 'react';
import {
  getFileInfo,
  getMediaType,
  getMediaTypeFromUrl,
} from '../../helpers/getMediaType';
import { CustomSvg } from '../../custom-svg/custom-svg';
import { SHARED_SVGS } from '../../assets';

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
  const [presentMedia, setPresentMedia] = useState<any>(url);

  useEffect(() => {
    console.log({
      'headerMedia changed from Media preview': headerMedia,
      'URL Received from foundComponent': url,
      'Type Received from foundComponent': type,
    });
    setPresentMedia(headerMedia?.url);
  }, [headerMedia, url, type]);

  if (!headerMedia && !url) return null;

  const placeholder =
    'https://www.shorekids.co.nz/wp-content/uploads/2014/08/image-placeholder.jpg';

  // Safely get the URL, with a guaranteed string value
  const mediaUrl = presentMedia ?? placeholder;

  // Safely check if URL includes 'https'
  const isHttps =
    typeof mediaUrl === 'string' ? mediaUrl.includes('https') : false;

  // Determine media type
  const mediaType = isHttps
    ? getMediaTypeFromUrl(mediaUrl)
    : getMediaType(mediaUrl);

  const handleDownload = () => {
    const fileUrl = headerMedia?.url || url; // Replace with actual file URL
    const link = document.createElement('a');
    if (fileUrl) link.href = fileUrl;
    link.setAttribute('download', headerMedia?.file?.name || 'file'); // Suggests a filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      {mediaType === 'image' && (
        <img
          src={presentMedia}
          alt="Header preview"
          className="media-preview-image"
          style={{ width: '100%' }}
        />
      )}

      {mediaType === 'video' && (
        <video
          controls
          className="media-preview-video"
          style={{ width: '100%' }}
        >
          <source
            src={presentMedia}
            type={headerMedia?.url?.split(';')?.[0]?.split(':')?.[1] || type}
          />
          Your browser does not support the video tag.
        </video>
      )}

      {mediaType === 'document' && (
        <div
          className="media-preview-document-preview"
          onClick={handleDownload}
        >
          <div className="primary-font-regular media-preview-document-preview-start">
            <CustomSvg
              svg={SHARED_SVGS.DocIconComp}
              width={20}
              height={20}
              colors={{ fill: '#000000' }}
            />
            <span className="media-preview-document-preview-name">
              {headerMedia?.file?.name || getFileInfo(presentMedia)?.filename}
            </span>
          </div>
          <div className="media-preview-document-preview-end">
            <CustomSvg
              svg={SHARED_SVGS.DownloadComponent}
              width={20}
              height={20}
              colors={{ fill: '#000000' }}
            />
          </div>
        </div>
      )}
    </>
  );
};
