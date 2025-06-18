import React from 'react';
import {
  chatStyles,
  FileParams,
  isDocumentRequest,
  isRedingtonMedia,
  useHandleMediaDownload,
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
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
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

  const onSuccess = (url: string, action: 'open' | 'download') => {
    if (action === 'open') {
      Linking.openURL(url);
    }
    if (action === 'download') {
      downloadFile(url, filename);
    }
  };

  const onError = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: 'Error downloading media',
        responseStatus: 'Error',
        type: ErrorVariants.DANGER,
      })
    );
  };

  const { getMedia, isLoading } = useHandleMediaDownload({
    onSuccess,
    onError,
  });

  const getDocLink = async (action: 'open' | 'download') => {
    await getMedia(generateLinkParams, action);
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
      {isDocumentRequest(generateLinkParams) &&
        (loading || isLoading ? (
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
        ) : null)}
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
