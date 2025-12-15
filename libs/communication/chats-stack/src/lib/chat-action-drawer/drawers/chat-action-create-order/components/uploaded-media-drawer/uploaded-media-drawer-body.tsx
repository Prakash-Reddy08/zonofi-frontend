import React, { useState } from 'react';
import { COMMS_SVGS } from '../../../../../assets';
import { Avatar, SHARED_SVGS } from '@zonofi/shared';
import moment from 'moment';

interface UploadedMediaDrawerBodyProps {
  referenceFiles: {
    url: string;
    filename: string;
    uploadeddate: string;
    uploadedby: string;
    parsedOutput: string;
  }[];
}

export const UploadedMediaDrawerBody: React.FC<
  UploadedMediaDrawerBodyProps
> = ({ referenceFiles }) => {
  const [loading, setLoading] = useState<{ [key: string]: boolean }>({});
  const [error, setError] = useState<{ [key: string]: boolean }>({});

  const onClickFileBox = (url: string) => {
    window.open(url);
  };

  const categorizeFiles = (
    files: {
      url: string;
      filename: string;
      uploadeddate: string;
      uploadedby: string;
      parsedOutput: string;
    }[]
  ) => {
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
    const allFiles: Array<{
      type: 'image' | 'file' | 'text';
      url?: string;
      filename: string;
      uploadeddate: string;
      uploadedby: string;
      fileType?: string;
      parsedOutput?: string;
    }> = [];

    files?.forEach((file) => {
      try {
        if (file?.url && file?.url?.trim()) {
          const urlObj = new URL(file?.url);
          const pathname = urlObj.pathname;
          const fileName = pathname.split('/').pop();
          const fileType = fileName?.includes('.')
            ? fileName?.split('.')?.pop()?.toLowerCase()
            : 'unknown';

          const isImageType = imageExtensions.some((type) =>
            fileType?.includes(type)
          );
          if (fileType && isImageType) {
            allFiles.push({ type: 'image', ...file, fileType });
          } else {
            allFiles.push({ type: 'file', ...file, fileType });
          }
        } else if (file?.parsedOutput) {
          allFiles.push({ type: 'text', ...file, fileType: undefined });
        }
      } catch (error) {
        console.error('Invalid URL:', file?.url);
      }
    });

    return allFiles.reverse();
  };

  const allFiles = categorizeFiles(referenceFiles);

  const getViewerUrl = (url: string, extension: string) => {
    switch (extension?.toLowerCase()) {
      case 'xlsx':
      case 'xls':
        return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
          url
        )}`;
      case 'pdf':
        return url;
      case 'csv':
        return `https://docs.google.com/viewer?url=${encodeURIComponent(
          url
        )}&embedded=true`;
      default:
        return `https://docs.google.com/viewer?url=${encodeURIComponent(
          url
        )}&embedded=true`;
    }
  };

  if (allFiles.length === 0) {
    return (
      <div className="uploaded-media-drawer-body">
        <div className="uploaded-media-drawer-body-empty">
          <span className="primary-font-regular">No Content Found</span>
        </div>
      </div>
    );
  }

  return (
    <div className="uploaded-media-drawer-body">
      {allFiles.map((item, index) => {
        if (item.type === 'image') {
          return (
            <div
              key={index}
              className="uploaded-media-drawer-body-image"
              onClick={() => onClickFileBox(item?.url || '')}
            >
              <div className="uploaded-content-user">
                <Avatar title={item?.uploadedby || 'Unknown'} size={20} />
                <span className="primary-font-semibold">
                  {item?.uploadedby}
                </span>
              </div>
              <div className="uploaded-media-drawer-body-image-container">
                <img
                  src={item?.url}
                  alt="uploaded media"
                  className="display-image"
                  onError={(e) => {
                    console.warn(`Image failed to load: ${item?.url}`);
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = SHARED_SVGS.Warning;
                  }}
                />
              </div>
              <span className="uploaded-media-drawer-body-image-date primary-font-regular">
                {moment(item?.uploadeddate).format('hh:mm A')}
              </span>
            </div>
          );
        } else if (item.type === 'file') {
          const urlObj = new URL(item?.url || '');
          const pathname = urlObj.pathname;
          const fileName = pathname.substring(pathname.lastIndexOf('/') + 1);
          const fileType = item.fileType || 'unknown';

          return (
            <div
              key={index}
              className="uploaded-media-drawer-body-file-box"
              onClick={() => onClickFileBox(item?.url || '')}
            >
              <div className="uploaded-content-user">
                <Avatar title={item?.uploadedby || 'Unknown'} size={20} />
                <span className="primary-font-semibold">
                  {item?.uploadedby}
                </span>
              </div>
              <div className="pdf-container">
                {error[fileName] ? (
                  <div className="pdf-container-loader">No Content Found</div>
                ) : (
                  loading[fileName] !== false && (
                    <div className="pdf-container-loader">Loading...</div>
                  )
                )}
                {['xlsx', 'xls', 'csv'].includes(fileType || '') ? (
                  <iframe
                    src={`${getViewerUrl(item?.url || '', fileType || '')}`}
                    title="Excel Preview"
                    onLoad={() =>
                      setLoading((prev) => ({
                        ...prev,
                        [fileName]: false,
                      }))
                    }
                    onError={(e) => {
                      console.log('errorLoad', e);
                      if (
                        e?.currentTarget?.contentWindow?.document?.body?.innerText?.includes(
                          '204'
                        )
                      ) {
                        setError((prev) => ({
                          ...prev,
                          [fileName]: true,
                        }));
                      }
                    }}
                    loading="lazy"
                    className="pdf-viewer"
                  />
                ) : (
                  <embed
                    src={`${getViewerUrl(item?.url || '', fileType || '')}#zoom=110`}
                    title="PDF Preview"
                    onError={(e) => {
                      console.log('errorLoad', e);
                      setError((prev) => ({ ...prev, [fileName]: true }));
                    }}
                    className="pdf-viewer"
                    onLoad={() =>
                      setLoading((prev) => ({
                        ...prev,
                        [fileName]: false,
                      }))
                    }
                  />
                )}
              </div>
              <span className="uploaded-media-drawer-body-image-date primary-font-regular">
                {moment(item?.uploadeddate).format('hh:mm A')}
              </span>
            </div>
          );
        } else if (item.type === 'text') {
          return (
            <div key={index} className="uploaded-text-wrapper">
              <div className="uploaded-content-user">
                <Avatar title={item?.uploadedby || 'Unknown'} size={20} />
                <span className="primary-font-semibold">
                  {item?.uploadedby}
                </span>
              </div>
              <div className="uploaded-text-wrapper-content-text primary-font-regular">
                {item?.parsedOutput}
              </div>
              {item?.uploadeddate && (
                <div className="uploaded-text-wrapper-date primary-font-regular">
                  {moment(item?.uploadeddate).format('hh:mm A')}
                </div>
              )}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
};
