import React from 'react';
import { chatStyles, FileParams } from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { theme } from '@zonofi/common';
import { ActivityIndicator } from 'react-native-paper';
import { useFileDownloader } from '../helpers';

export const DocumentView: React.FC<FileParams> = ({
  link = '',
  filename = '',
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const ext = filename.slice(filename.lastIndexOf('.') + 1).toUpperCase();

  return (
    <div
      className="chat-flexRowAlCenterJcSpaceBetn document-view"
      style={{ borderColor: `${theme.text.secondary}80` }}
      onClick={() => {
        window.open(link, '_blank');
      }}
    >
      <div className="chat-flexRowAlCenter file-container">
        <Icon name="file" type="feather" size={20} color={theme.text.primary} />
        <div>
          <div
            className="document-title"
            style={chatStyles.fontSemiBold14Primary}
          >
            {filename}
          </div>
          <div style={chatStyles.fontRegular10Secondary}>{ext}</div>
        </div>
      </div>
      {loading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : (
        <div
          onClick={(e) => {
            e.stopPropagation();
            downloadFile(link, filename);
          }}
        >
          <Icon
            name="download"
            type="material-community"
            size={20}
            color={theme.text.secondary}
          />
        </div>
      )}
    </div>
  );
};
