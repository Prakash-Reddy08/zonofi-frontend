import React from 'react';
import {
  chatStyles,
  isRedingtonMedia,
  useHandleMediaDownload,
} from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { FileParams, theme } from '@zonofi/common';
import { ActivityIndicator } from 'react-native-paper';
import { useFileDownloader } from '../helpers';
import {
  dispatch,
  MultiToastType,
  updateActionToastData,
} from '@zonofi/seller-rtk-store';

export const DocumentView: React.FC<FileParams> = ({
  filename = '',
  generateLinkParams,
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const ext = filename.slice(filename.lastIndexOf('.') + 1).toUpperCase();

  const onSuccess = (url: string, action: 'open' | 'download') => {
    if (action === 'open') {
      window.open(url, '_blank');
    }
    if (action === 'download') {
      downloadFile(url, filename);
    }
  };

  const onError = () =>
    dispatch(
      updateActionToastData({
        visibility: true,
        title: 'Error downloading media',
        description:
          'Unable to download media at the moment, please try after sometime',
        type: MultiToastType.ERROR,
      })
    );

  const { getMedia, isLoading } = useHandleMediaDownload({
    onSuccess,
    onError,
  });

  const getDocLink = async (action: 'open' | 'download') => {
    if (generateLinkParams) await getMedia(generateLinkParams, action);
  };

  const openFile = async () => {
    await getDocLink('open');
  };

  const download = async (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    event.stopPropagation();
    await getDocLink('download');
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
      {generateLinkParams &&
        !isRedingtonMedia(generateLinkParams) &&
        (loading || isLoading ? (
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
        ))}
    </div>
  );
};
