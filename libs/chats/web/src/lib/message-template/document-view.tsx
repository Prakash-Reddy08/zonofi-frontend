import React from 'react';
import {
  chatStyles,
  FileParams,
  isDocumentRequest,
  isRedingtonMedia,
} from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { theme } from '@zonofi/common';
import { ActivityIndicator } from 'react-native-paper';
import { useFileDownloader } from '../helpers';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/seller-rtk-store';

export const DocumentView: React.FC<FileParams> = ({
  filename = '',
  generateLinkParams,
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const workspaceId = useAppSelector(getWorkspaceId);
  const ext = filename.slice(filename.lastIndexOf('.') + 1).toUpperCase();

  const [fetchDoc] = useLazyGetDocumentsQuery();
  const [fetchMedia] = useLazyGetMediaFromRedingtonQuery();

  const onAction = (action: 'open' | 'download', url: string) => {
    if (action === 'open') {
      window.open(url, '_blank');
    }
    if (action === 'download') {
      downloadFile(url, filename);
    }
  };

  const getDocLink = async (action: 'open' | 'download') => {
    if (isDocumentRequest(generateLinkParams))
      await fetchDoc({ workspaceId, ...generateLinkParams })
        .unwrap()
        .then((response) => {
          const url = response[0]?.url;
          if (url) onAction(action, url);
        });
    else if (isRedingtonMedia(generateLinkParams)) {
      await fetchMedia({ workspaceId, ...generateLinkParams })
        .unwrap()
        .then(({ url }) => onAction(action, url));
    }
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
      {loading ? (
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
