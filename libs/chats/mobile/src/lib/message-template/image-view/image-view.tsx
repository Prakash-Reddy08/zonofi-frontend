import { useEffect, useState } from 'react';
import {
  ImageProps,
  Image,
  NativeSyntheticEvent,
  ImageErrorEventData,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { Text } from '../../text';
import {
  chatStyles,
  ImageViewProps,
  MediaAction,
  useHandleMediaDownload,
} from '@zonofi/chats-common';
import { useFileDownloader } from '../../helpers';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { TouchableEvent } from '../../touchable-event';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';
import { getCachedImageUri, addCachedImageUri } from './imageMemoryCache';

export const ImageView: React.FC<ImageViewProps> = ({
  messageId,
  link = '',
  filename = '',
  templateName,
  onLongPress = () => {},
  generateLinkParams,
}) => {
  const { downloadFile, loading } = useFileDownloader();
  const onSuccess = (url: string, action: MediaAction) => {
    if (action === 'render') {
      addCachedImageUri(messageId, url);
    }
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
    filename,
    link,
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
        source={{ uri: getCachedImageUri(messageId) || link }}
        style={styles.image}
        resizeMode="cover"
        alt={filename || templateName}
        onRequestRefresh={async () => {
          await getMedia(generateLinkParams, 'render');
        }}
      />

      {generateLinkParams && (
        <TouchableEvent
          style={[styles.download]}
          onPress={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {loading || isLoading ? (
            <ActivityIndicator size={20} color={theme.text.secondary} />
          ) : (
            <Icon
              name="download"
              type="material-community"
              size={20}
              color={theme.text.secondary}
            />
          )}
        </TouchableEvent>
      )}
    </TouchableOpacity>
  );
};

interface ImageWithAltProps extends ImageProps {
  onRequestRefresh?: () => Promise<string | void>;
}

const MAX_RETRIES = 2;

const ImageWithAlt: React.FC<ImageWithAltProps> = ({
  alt = '',
  source,
  onError = () => {},
  onRequestRefresh,
  ...rest
}) => {
  const [showAltText, setShowAltText] = useState(false);
  const [imageUri, setImageUri] = useState((source as any)?.uri ?? '');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setImageUri((source as any)?.uri ?? '');
    setRetryCount(0);
  }, [(source as any)?.uri]);

  const onImageError = async (
    error: NativeSyntheticEvent<ImageErrorEventData>
  ) => {
    // ✅ Stop infinite retry loop
    if (retryCount >= MAX_RETRIES || !onRequestRefresh) {
      setShowAltText(true);
      onError(error);
      return;
    }

    try {
      setRetryCount((r) => r + 1);
      await new Promise((r) => setTimeout(r, 300 * (retryCount + 1)));

      const newUrl = await onRequestRefresh();

      if (newUrl) {
        setImageUri(newUrl);
        setShowAltText(false);
        return;
      }
    } catch {
      // fall through to fallback
    }

    setShowAltText(true);
    onError(error);
  };

  return !showAltText ? (
    <Image {...rest} source={{ uri: imageUri }} onError={onImageError} />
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
