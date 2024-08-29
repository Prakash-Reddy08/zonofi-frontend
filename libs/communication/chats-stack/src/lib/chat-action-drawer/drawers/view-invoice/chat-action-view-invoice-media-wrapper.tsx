import React, { useContext, useMemo } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import './chat-action-view-invoice.scss';
import {
  LoadingSpinner,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import { DocumentResponse } from '@zonofi/seller-rtk-store';
import { Linking } from 'react-native';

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
  details: DocumentResponse;
}

export const InvoiceMediaWrapper: React.FC<InvoiceMediaWrapperProps> = ({
  src,
  isDownloading,
  downloadInvoiceFile,
  docNumber,
  index,
  details,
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
      <div className="invoice-media-wrapper-doc">
        {mediaType === 'image' && (
          <div className="invoice-media-wrapper-img-container">
            <img src={src} className="invoice-media-wrapper-img" alt="" />
          </div>
        )}
        <div className="image-media-download-container">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexColumn,
            }}
          >
            {details?.subType}
          </div>
          <img
            className="invoice-media-download-icon"
            alt=""
            src={SHARED_SVGS.DownloadIcon}
            onClick={() => {
              Linking.openURL(src);
            }}
          />
        </div>
        {/* <div className="invoice-media-options-container">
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
        </div> */}
      </div>
    );
  }

  return (
    <div className="invoice-media-wrapper-doc">
      <img
        src={SHARED_SVGS.DocumentIcon}
        alt="DOC"
        style={{
          width: 69.33,
          height: 52,
          ...globalStyles.displayFlex,
          ...globalStyles.flexColumnAlCenter,
          margin: 'auto',
          ...globalStyles.mT10,
        }}
      />
      <div
        className="image-media-download-container"
        style={{
          ...globalStyles.mT10,
          ...globalStyles.mL0,
          ...globalStyles.mR0,
        }}
      >
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
          }}
        >
          {details?.subType}
        </div>
        <img
          className="invoice-media-download-icon"
          alt=""
          src={SHARED_SVGS.DownloadIcon}
          onClick={() => {
            Linking.openURL(src);
          }}
        />
      </div>
    </div>
  );
};
