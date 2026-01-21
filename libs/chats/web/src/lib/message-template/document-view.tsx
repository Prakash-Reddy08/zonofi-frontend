import React from 'react';
import { chatStyles } from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { FileParams, theme } from '@zonofi/common';
import { ActivityIndicator } from 'react-native-paper';
import { useMediaHandler } from '../helpers/handle-media';

export const DocumentView: React.FC<FileParams> = (props) => {
  const { filename = '' } = props;
  const ext = filename.slice(filename.lastIndexOf('.') + 1).toUpperCase();

  const { handleMedia, isLoading } = useMediaHandler({
    ...props,
  });

  const openFile = async () => {
    await handleMedia('open');
  };

  const download = async (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.stopPropagation();
    await handleMedia('download');
  };

  return (
    <div
      className="chat-flexRowAlCenterJcSpaceBetn document-view"
      style={{ borderColor: `${theme.text.secondary}80` }}
      onClick={openFile}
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
      {isLoading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : (
        <div onClick={download}>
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
