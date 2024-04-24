import React, { useContext, useMemo } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-components';
import './chat-action-view-invoice.scss';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';

function isImage(extension) {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'svg'];
  return imageExtensions.includes(extension.toLowerCase());
}

interface InvoiceMediaWrapperProps {
  src: string;
  isDownloading: boolean;
  downloadInvoiceFile: (src: string, mediaType: 'image' | 'file') => any;
  index: number;
  docNumber: string;
}

export const InvoiceMediaWrapper: React.FC<InvoiceMediaWrapperProps> = ({
  src,
  isDownloading,
  downloadInvoiceFile,
  docNumber,
  index,
}) => {
  const theme = useContext(ThemeContext).theme;

  const mediaType = useMemo(() => {
    if (src) {
      const fileName = src.substring(
        src.lastIndexOf('/') + 1,
        src.indexOf('?')
      );
      const fileExtension = fileName.substring(fileName.lastIndexOf('.') + 1);
      if (isImage(fileExtension)) {
        return 'image';
      } else {
        return 'file';
      }
    }
    return null;
  }, [src]);

  if (mediaType === 'image') {
    return (
      <div className="invoice-media-wrapper">
        {mediaType === 'image' && (
          <div className="invoice-media-wrapper-img-container">
            <img src={src} className="invoice-media-wrapper-img" />
          </div>
        )}
        <div className="invoice-media-options-container">
          {isDownloading ? (
            <div className="invoice-media-download-icon">
              <LoadingSpinner size={14} />
            </div>
          ) : (
            <COMMS_SVGS.DownloadIcon
              className="invoice-media-download-icon"
              onClick={() => downloadInvoiceFile(src, mediaType)}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="invoice-media-wrapper-file">
      <span
        className="invoice-media-wrapper-file-text comms-font-size-regular"
        style={{ ...theme.fontConfig.regular }}
      >
        {docNumber ? `${docNumber}-${index}` : '-'}
      </span>
      <div className="invoice-media-options-file">
        {isDownloading ? (
          <div className="invoice-media-download-icon">
            <LoadingSpinner size={14} />
          </div>
        ) : (
          <COMMS_SVGS.DownloadIcon
            className="invoice-media-download-icon"
            onClick={() => downloadInvoiceFile(src, mediaType)}
          />
        )}
      </div>
    </div>
  );
};
