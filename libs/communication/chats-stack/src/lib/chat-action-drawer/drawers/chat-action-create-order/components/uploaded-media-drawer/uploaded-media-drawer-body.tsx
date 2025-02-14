import React from 'react';

interface UploadedMediaDrawerBodyProps {
  referenceFiles: string[];
  tab: number;
}

export const UploadedMediaDrawerBody: React.FC<
  UploadedMediaDrawerBodyProps
> = ({ referenceFiles, tab }) => {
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
          images?.map((obj, index) => (
            <div className="uploaded-media-drawer-body-image">
              <div className="primary-font-semibold uploaded-media-drawer-body-image-name">
                {obj?.fileName}
              </div>
              <div className="divider" />
              <img
                src={obj?.fileUrl}
                alt="uploaded media"
                className="display-image"
                key={index}
              />
            </div>
          ))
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
          <div className="uploaded-media-drawer-body-file-box">
            <div className="uploaded-media-drawer-body-file-box-left">
              <span className="uploaded-media-drawer-body-file-box-left-title  primary-font-semibold">
                {obj?.fileName}
              </span>
              <span className="uploaded-media-drawer-body-file-box-left-subtitle  primary-font-regular">
                {obj?.fileType}
              </span>
            </div>
            <div></div>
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
