import React from 'react';
import {
  chatStyles,
  FileParams,
  isDocumentRequest,
  isRedingtonMedia,
} from '@zonofi/chats-common';
import {
  GestureResponderEvent,
  Linking,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Text } from '../text';
import { conversationStyles } from '../styles';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { useFileDownloader } from '../helpers';
import { ActivityIndicator } from 'react-native-paper';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetDocumentsQuery,
  useLazyGetMediaFromRedingtonQuery,
} from '@zonofi/seller-rtk-store';

interface DocumentViewParams extends FileParams {
  onLongPress: () => void;
}

export const DocumentView: React.FC<DocumentViewParams> = ({
  filename = '',
  onLongPress = () => {},
  generateLinkParams,
}) => {
  const { downloadFile, loading, fileExists } = useFileDownloader();
  const ext = filename.slice(filename.lastIndexOf('.') + 1).toUpperCase();

  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchDoc] = useLazyGetDocumentsQuery();
  const [fetchMedia] = useLazyGetMediaFromRedingtonQuery();

  const onAction = (action: 'open' | 'download', url: string) => {
    if (action === 'open') {
      Linking.openURL(url);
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

  const download = async (event: GestureResponderEvent) => {
    event.stopPropagation();
    await getDocLink('download');
  };

  return (
    <TouchableOpacity
      style={[conversationStyles.flexRowAlCenterJcSpaceBetn, styles.container]}
      onPress={openFile}
      onLongPress={onLongPress}
    >
      <View style={[conversationStyles.flexRowAlCenter, styles.fileContainer]}>
        <Icon name="file" type="feather" size={20} color={theme.text.primary} />
        <View style={{ width: '80%' }}>
          <Text style={[chatStyles.fontSemiBold14Primary]}>{filename}</Text>
          <Text style={chatStyles.fontRegular10Secondary}>{ext}</Text>
        </View>
      </View>
      {loading ? (
        <ActivityIndicator size={20} color={theme.text.secondary} />
      ) : !fileExists ? (
        <TouchableOpacity onPress={download}>
          <Icon
            name="download"
            type="material-community"
            size={20}
            color={theme.text.secondary}
          />
        </TouchableOpacity>
      ) : null}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 8,
    padding: 4,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: `${theme.text.secondary}80`,
  },
  fileContainer: {
    gap: 4,
  },
});
