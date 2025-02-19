import React from 'react';
import { FileParams, ImageViewProps } from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { theme } from '@zonofi/common';
import { useFileDownloader } from '../helpers';
import { ActivityIndicator } from 'react-native';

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
      <div className="image-caption">
        {caption || ''}
      </div>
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
            <Icon
              name="download"
              type="material-community"
              size={20}
              color={theme.text.secondary}
            />
          )}
        </button>
      )}
    </div>
  );
};
