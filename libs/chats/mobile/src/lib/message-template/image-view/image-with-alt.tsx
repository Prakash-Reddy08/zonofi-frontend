import { useState } from 'react';
import {
  ImageErrorEventData,
  ImageProps,
  NativeSyntheticEvent,
  Image,
} from 'react-native';
import { Text } from '../../text';
import { chatStyles } from '@zonofi/chats-common';
import Icon from 'react-native-easy-icon';
import { theme } from '@zonofi/common';

interface ImageWithAltProps extends ImageProps {
  alt?: string;
  onRequestRefresh?: () => Promise<void>;
}

export const ImageWithAlt: React.FC<ImageWithAltProps> = ({
  alt = '',
  onError = () => {},
  onRequestRefresh,
  ...rest
}) => {
  const [showAltText, setShowAltText] = useState(false);

  const onImageError = async (
    error: NativeSyntheticEvent<ImageErrorEventData>
  ) => {
    if (!onRequestRefresh) {
      setShowAltText(true);
      onError(error);
      return;
    }

    try {
      await onRequestRefresh();
      setShowAltText(false);
    } catch {
      setShowAltText(true);
      onError(error);
    }
  };

  return !showAltText ? (
    <Image {...rest} onError={onImageError} />
  ) : (
    <Text style={[chatStyles.fontRegular14Primary]}>
      <Icon name="broken-image" type="material" color={theme.text.primary} />
      {alt}
    </Text>
  );
};
