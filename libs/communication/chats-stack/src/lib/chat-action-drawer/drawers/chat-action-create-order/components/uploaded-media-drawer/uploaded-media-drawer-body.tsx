import React from 'react';
import { COMMS_SVGS } from '../../../../../assets';
import { SHARED_SVGS } from '@zonofi/shared';

interface UploadedMediaDrawerBodyProps {
  referenceFiles: string[];
  tab: number;
}

export const UploadedMediaDrawerBody: React.FC<
  UploadedMediaDrawerBodyProps
> = ({ referenceFiles, tab }) => {
  const onClickFileBox = (url: string) => {
    window.open(url);
  };

  const categorizeFiles = (urls: string[]) => {
    const imageExtensions = [
      'jpg',
      'jpeg',
      'png',
      'gif',
      'bmp',
      'svg',
      'webp',
      'tiff',
    ];
    let images: {
      fileName: string;
      fileType: string | undefined;
      fileUrl: string;
    }[] = [];
    let others: {
      fileName: string;
      fileType: string | undefined;
      fileUrl: string;
    }[] = [];

    urls.forEach((url) => {
      try {
        const urlObj = new URL(url);
        const pathname = urlObj.pathname;
        const fileName = pathname.substring(pathname.lastIndexOf('/') + 1);
        const fileType = fileName?.includes('.')
          ? fileName?.split('.')?.pop()?.toLowerCase()
          : 'unknown';

        const fileInfo = { fileName, fileType, fileUrl: url };

        if (fileType && imageExtensions.includes(fileType)) {
          images.push(fileInfo);
        } else {
          others.push(fileInfo);
        }
      } catch (error) {
        console.error('Invalid URL:', url);
        others.push({ fileName: 'invalid', fileType: 'unknown', fileUrl: url });
      }
    });

    return { images, others };
  };

  const { images, others } = categorizeFiles(referenceFiles);

  if (tab === 0) {
    return (
      <div className="uploaded-media-drawer-body">
        {images?.length > 0 ? (
          images?.map((obj, index) => {
            return (
              <div
                className="uploaded-media-drawer-body-image"
                onClick={() => onClickFileBox(obj?.fileUrl)}
              >
                <div className="primary-font-semibold uploaded-media-drawer-body-image-name">
                  {obj?.fileName}
                </div>
                <div className="divider" />
                <div className="uploaded-media-drawer-body-image-container">
                  <img
                    src={obj?.fileUrl}
                    alt="uploaded media"
                    className="display-image"
                    key={index}
                    onError={(e) => {
                      console.warn(`Image failed to load: ${obj?.fileUrl}`);
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = SHARED_SVGS.Warning;
                    }}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="uploaded-media-drawer-body-empty">
            <span className="primary-font-regular">No Images Found</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="uploaded-media-drawer-body">
      {others?.length > 0 ? (
        others?.map((obj, index) => (
          <div
            className="uploaded-media-drawer-body-file-box"
            onClick={() => onClickFileBox(obj?.fileUrl)}
          >
            <COMMS_SVGS.FileBlue width={20} height={'auto'} />
            <div className="uploaded-media-drawer-body-file-box-left">
              <span className="uploaded-media-drawer-body-file-box-left-title  primary-font-semibold">
                {obj?.fileName}
              </span>
              <span className="uploaded-media-drawer-body-file-box-left-subtitle  primary-font-regular">
                {obj?.fileType}
              </span>
            </div>
          </div>
        ))
      ) : (
        <div className="uploaded-media-drawer-body-empty">
          <span className="primary-font-regular">No Files Found</span>
        </div>
      )}
    </div>
  );
};
