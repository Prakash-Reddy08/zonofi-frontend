import React, { useMemo } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import './chat-action-view-invoice.scss';
import { LoadingSpinner } from '@zonofi/shared';

function isImage(extension) {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg'];
  return imageExtensions.includes(extension.toLowerCase());
}

export const InvoiceMediaWrapper: React.FC<{
  src: string;
  isDownloading: boolean;
  downloadInvoiceFile: (src: string) => any;
}> = ({ src, isDownloading, downloadInvoiceFile }) => {
  const mediaType = useMemo(() => {
    if (src) {
      const fileName = src.substring(
        src.lastIndexOf('/') + 1,
        src.indexOf('?')
      );
      const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1);
      if (isImage(fileExtension)) {
        return 'image';
      }
    }
    return null;
  }, [src]);

  console.log('src: ', src);

  return (
    <div className="invoice-media-wrapper">
      {mediaType === 'image' && (
        <div className="invoice-media-wrapper-img-container">
          <img src={src} className="invoice-media-wrapper-img" />
        </div>
      )}
      {/* {mediaType === 'notImage' && (
        <div className="invoice-media-wrapper-img-container">{src}</div>
      )} */}
      <div className="invoice-media-options-container">
        {isDownloading ? (
          <div className="invoice-media-download-icon">
            <LoadingSpinner size={14} />
          </div>
        ) : (
          <COMMS_SVGS.DownloadIcon
            className="invoice-media-download-icon"
            onClick={() => downloadInvoiceFile(src)}
          />
        )}
      </div>
    </div>
  );
};
