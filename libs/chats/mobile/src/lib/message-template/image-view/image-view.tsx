import { StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { ImageViewProps, MediaAction } from '@zonofi/chats-common';
import { useFileDownloader } from '../../helpers';
import { theme } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import { ActivityIndicator } from 'react-native-paper';
import { TouchableEvent } from '../../touchable-event';
import { dispatch, ErrorVariants, showToast } from '@zonofi/seller-rtk-store';
import { ImageWithAlt } from './image-with-alt';
import { useEffect, useRef, useState } from 'react';
import { getCachedImageBlob, loadImageBlob } from './imageBlobCache';
import { useMediaHandler } from '../../helpers/handle-media';

const MAX_RETRIES = 2;

export const ImageView: React.FC<ImageViewProps> = (props) => {
  const {
    link = '',
    filename = '',
    templateName,
    onLongPress = () => {},
    generateLinkParams,
    messageId,
  } = props;
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const retryRef = useRef(0);
  const forceRef = useRef(false);

  const { handleMedia, isLoading } = useMediaHandler({
    ...props,
    maxRetries: 0,
    onRender: async (url) => {
      try {
        const isPrivate = url.includes('?');

        if (!isPrivate) {
          setImageSrc(url);
          return;
        }

        const blobUrl = await loadImageBlob(messageId, url);
        if (!blobUrl) {
          if (retryRef.current < MAX_RETRIES) {
            retryRef.current += 1;
            await callHandleMedia('render', true);
          } else {
            console.error('Image failed to load after max retries.');
            setHasFailed(true);
          }
          return;
        }

        retryRef.current = 0;
        setHasFailed(false);
        setImageSrc(blobUrl);
      } catch (err) {
        if (retryRef.current < MAX_RETRIES) {
          retryRef.current += 1;
          await callHandleMedia('render', true);
        } else {
          console.error('Image failed to load after max retries:', err);
          setHasFailed(true);
        }
      }
    },
  });

  const callHandleMedia = async (action: MediaAction, force = false) => {
    if (action === 'render' && force) {
      forceRef.current = true;
    }

    await handleMedia(action, force || forceRef.current);
  };

  /* ---------------- Entry-point render (same as web) ---------------- */
  useEffect(() => {
    const cached = getCachedImageBlob(messageId);
    if (cached) {
      setImageSrc(cached);
      setHasFailed(false);
      return;
    }

    callHandleMedia('render');
  }, [messageId]);

  const onMediaLink = async (action: MediaAction) => {
    if (action === 'open') {
      await callHandleMedia('open');
      return;
    }

    if (action === 'download') {
      await callHandleMedia('download');
    }
  };

  const handleImageError = async () => {
    console.warn(
      'Image failed to load — retrying via media handler (forced S3)'
    );
    if (retryRef.current < MAX_RETRIES) {
      retryRef.current += 1;
      await handleMedia('render', true);
    } else {
      setHasFailed(true);
    }
  };

  return (
    <TouchableOpacity
      style={[styles.imageWrapper]}
      disabled={isEmpty(filename)}
      onPress={(e) => {
        console.log('onMediaLink("open")');
        onMediaLink('open');
      }}
      onLongPress={onLongPress}
    >
      <ImageWithAlt
        source={{ uri: imageSrc ?? '' }}
        style={styles.image}
        resizeMode="cover"
        alt={filename || templateName}
        onRequestRefresh={handleImageError}
      />

      {generateLinkParams && (
        <TouchableEvent
          style={[styles.download]}
          onPress={(e) => {
            e.stopPropagation();
            onMediaLink('download');
          }}
        >
          {isLoading ? (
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
