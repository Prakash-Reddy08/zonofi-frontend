import React from 'react';
import { FileParams, ImageViewProps } from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { theme } from '@zonofi/common';
import { useFileDownloader } from '../helpers';
import { ActivityIndicator } from 'react-native';
import { SHARED_SVGS } from '@zonofi/shared';

export const ImageView: React.FC<ImageViewProps> = ({
  link = '',
  filename = '',
  templateName,
  caption,
}) => {
  const { downloadFile, loading } = useFileDownloader();

  return (
    <div className="image-wrapper">
      <img
        className="template-image"
        src={link}
        alt={filename || templateName}
        onClick={() => {
          window.open(link, '_blank');
        }}
      />
      <div className="image-caption">{caption || ''}</div>
      {filename.length > 0 && (
        <button
          className="download-button"
          onClick={(e) => {
            e.stopPropagation();
            downloadFile(link, filename);
          }}
        >
          {loading ? (
            <ActivityIndicator size={20} color={theme.text.secondary} />
          ) : (
            // <Icon
            //   name="download"
            //   type="material-community"
            //   size={20}
            //   color={theme.text.secondary}
            // />
            // <div
            //   className="custom-download-icon-container"
            //   style={{
            //     width: '24px',
            //     height: '24px',
            //     margin: 'auto',
            //   }}
            // >
            // {/* <img src={SHARED_SVGS.Download} width={20} alt="download" /> */}
            <SHARED_SVGS.DownloadComponent className="custom-download-icon" />
            // </div>
          )}
        </button>
      )}
    </div>
  );
};
