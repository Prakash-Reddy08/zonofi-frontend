import {
  ImageProps,
  Image,
  NativeSyntheticEvent,
  ImageErrorEventData,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Text } from '../text';
import {
  chatStyles,
  ImageViewProps,
  isDocumentRequest,
  useHandleMediaDownload,
} from '@zonofi/chats-common';
import { useState } from 'react';
import { useFileDownloader } from '../helpers';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { TouchableEvent } from '../touchable-event';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';

export const ImageView: React.FC<ImageViewProps> = ({
  link = '',
  filename = '',
  templateName,
  onLongPress = () => {},
  generateLinkParams,
}) => {
  const { downloadFile, loading, fileExists } = useFileDownloader();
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

  const onMediaLink = async (action: 'open' | 'download') => {
    await getMedia(generateLinkParams, action);
  };

  return (
    <TouchableOpacity
      style={[styles.imageWrapper]}
      disabled={isEmpty(filename)}
      onPress={() => onMediaLink('open')}
      onLongPress={onLongPress}
    >
      <ImageWithAlt
        source={{ uri: link }}
        style={styles.image}
        resizeMode="cover"
        alt={filename || templateName}
      />

      {filename.length > 0 && (
        <TouchableEvent
          style={[styles.download]}
          onPress={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {isDocumentRequest(generateLinkParams) &&
            (loading || isLoading ? (
              <ActivityIndicator size={20} color={theme.text.secondary} />
            ) : !fileExists ? (
              <Icon
                name="download"
                type="material-community"
                size={20}
                color={theme.text.secondary}
              />
            ) : null)}
        </TouchableEvent>
      )}
    </TouchableOpacity>
  );
};

const ImageWithAlt: React.FC<ImageProps> = (props) => {
  const [showAltText, setShowAltText] = useState(false);
  const { alt = '', onError = () => {} } = props;

  const onImageError = (error: NativeSyntheticEvent<ImageErrorEventData>) => {
    setShowAltText(true);
    onError(error);
  };

  return !showAltText ? (
    <Image {...props} onError={onImageError} />
  ) : (
    <Text style={[chatStyles.fontRegular14Primary]}>
      <Icon name="broken-image" type="material" color={theme.text.primary} />
      {alt}
    </Text>
  );
};

export const styles = StyleSheet.create({
  imageWrapper: { position: 'relative' },
  image: {
    width: '100%',
    aspectRatio: 1.75,
    borderRadius: 12,
  },
  download: {
    position: 'absolute',
    top: 5,
    right: 5,
    borderRadius: 5,
    padding: 1,
    backgroundColor: 'white',
  },
});
