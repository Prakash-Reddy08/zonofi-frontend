import React, { useEffect, useState } from 'react';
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
  tab: number;
}

export const UploadedMediaDrawerBody: React.FC<
  UploadedMediaDrawerBodyProps
> = ({ referenceFiles, tab }) => {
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
    const images: {
      url: string;
      filename: string;
      uploadeddate: string;
      uploadedby: string;
      fileType: string;
    }[] = [];

    const others: {
      url: string;
      filename: string;
      uploadeddate: string;
      uploadedby: string;
      fileType: string | undefined;
    }[] = [];
    const text: {
      url: string;
      filename: string;
      uploadeddate: string;
      uploadedby: string;
      fileType: string | undefined;
      parsedOutput?: string;
    }[] = [];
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
            images.push({ ...file, fileType });
          } else {
            others.push({ ...file, fileType });
          }
        } else if (file?.parsedOutput) {
          text.push({ ...file, fileType: undefined });
        }
      } catch (error) {
        console.error('Invalid URL:', file?.url);
        // others.push({ ...file, filename: 'invalid', fileType: 'unknown' });
      }
    });

    return { images, others, text };
  };

  const { images, others, text } = categorizeFiles(referenceFiles);

  useEffect(() => {
    setLoading({});
  }, [tab]);

  if (tab === 0) {
    return (
      <div className="uploaded-media-drawer-body">
        {images?.length > 0 ? (
          images?.map((obj, index) => {
            return (
              <div
                className="uploaded-media-drawer-body-image"
                onClick={() => onClickFileBox(obj?.url)}
              >
                <div className="uploaded-media-drawer-body-image-header">
                  {/* <span className="uploaded-media-drawer-body-image-name primary-font-semibold ">
                    {obj?.filename}
                  </span> */}
                  <span className="uploaded-media-drawer-body-image-date primary-font-regular">
                    {`Uploaded on ${moment(obj?.uploadeddate).format(
                      'Do MMM YYYY'
                    )} by `}{' '}
                    <span className="primary-font-semibold">
                      {obj?.uploadedby}
                    </span>
                  </span>
                </div>
                <div className="divider" />
                <div className="uploaded-media-drawer-body-image-container">
                  <img
                    src={obj?.url}
                    alt="uploaded media"
                    className="display-image"
                    key={index}
                    onError={(e) => {
                      console.warn(`Image failed to load: ${obj?.url}`);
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
  } else if (tab === 1) {
    return (
      <div className="uploaded-media-drawer-body">
        {others?.length > 0 ? (
          others?.map((obj) => {
            const urlObj = new URL(obj?.url);
            const pathname = urlObj.pathname;
            const fileName = pathname.substring(pathname.lastIndexOf('/') + 1);
            const fileType = fileName?.includes('.')
              ? fileName?.split('.')?.pop()?.toLowerCase()
              : 'unknown';

            console.log(
              'obj url : ',
              obj?.url,
              'encodedURIComponent : ',
              encodeURIComponent(obj?.url)
            );
            const getViewerUrl = (extension: string) => {
              switch (extension?.toLowerCase()) {
                case 'xlsx':
                case 'xls':
                  // Microsoft Office Online viewer for Excel files
                  return `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
                    obj?.url
                  )}`;
                case 'pdf':
                  // Direct URL for PDFs (uses browser's native PDF viewer)
                  return obj?.url;
                case 'csv':
                  // Google Docs viewer for CSV files
                  return `https://docs.google.com/viewer?url=${encodeURIComponent(
                    obj?.url
                  )}&embedded=true`;
                default:
                  // Default to Google Docs viewer
                  return `https://docs.google.com/viewer?url=${encodeURIComponent(
                    obj?.url
                  )}&embedded=true`;
              }
            };
            return (
              <div
                className="uploaded-media-drawer-body-file-box"
                onClick={() => onClickFileBox(obj?.url)}
              >
                <COMMS_SVGS.FileBlue width={20} height={'auto'} />
                <div className="uploaded-media-drawer-body-file-box-left">
                  <span className="uploaded-media-drawer-body-file-box-left-title  primary-font-semibold">
                    <span className="uploaded-media-drawer-body-image-date primary-font-regular">
                      {obj?.uploadeddate && obj?.uploadeddate !== '-'
                        ? `Uploaded on ${moment(obj?.uploadeddate).format(
                            'Do MMM YYYY'
                          )} by `
                        : null}{' '}
                      <span className="primary-font-semibold">
                        {obj?.uploadedby}
                      </span>
                    </span>
                    <div className="pdf-container">
                      {error[fileName] ? (
                        <div className="pdf-container-loader">
                          No Content Found
                        </div>
                      ) : (
                        loading[fileName] !== false && (
                          <div className="pdf-container-loader">Loading...</div>
                        )
                      )}
                      {['xlsx', 'xls', 'csv'].includes(fileType || '') ? (
                        <iframe
                          src={`${getViewerUrl(fileType || '')}`}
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
                          src={`${getViewerUrl(fileType || '')}#zoom=110`}
                          title="PDF Preview"
                          onError={(e) => {
                            console.log('errorLoad', e);
                            //   if (
                            //     e.currentTarget.contentWindow?.document.body.innerText.includes(
                            //       '204'
                            //     )
                            //   ) {
                            setError((prev) => ({ ...prev, [fileName]: true }));
                            //   }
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
                  </span>
                  <span className="uploaded-media-drawer-body-file-box-left-subtitle  primary-font-regular">
                    {obj?.fileType}
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="uploaded-media-drawer-body-empty">
            <span className="primary-font-regular">No Files Found</span>
          </div>
        )}
      </div>
    );
  } else if (tab === 2) {
    return (
      <div className="uploaded-text-drawer">
        {text.map((data, index) => (
          <div key={index} className="uploaded-text-wrapper">
            {data?.uploadeddate && (
              <div className="uploaded-text-wrapper-date primary-font-regular">
                {data?.uploadeddate}
              </div>
            )}
            <div className="uploaded-text-wrapper-content">
              <div className="uploaded-text-wrapper-content-user primary-font-semibold">
                <Avatar title={data?.uploadedby || 'Unknown'} size={20} />{' '}
                {data?.uploadedby}
              </div>
              <div className="uploaded-text-wrapper-content-text primary-font-regular">
                {data?.parsedOutput}
              </div>
              <div className="uploaded-text-wrapper-content-footer primary-font-regular"></div>
            </div>
          </div>
        ))}
      </div>
    );
  } else return null;
};
