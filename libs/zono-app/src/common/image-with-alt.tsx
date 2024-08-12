import {
  ImageProps,
  Image,
  NativeSyntheticEvent,
  ImageErrorEventData,
} from 'react-native';
import { useState } from 'react';
import { SVGS } from '../assets';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

export const ImageWithAlt: React.FC<ImageProps> = (props) => {
  const [showAltText, setShowAltText] = useState(false);
  const { alt = '', onError = () => {} } = props;

  const onImageError = (error: NativeSyntheticEvent<ImageErrorEventData>) => {
    setShowAltText(true);
    console.log(error);
    onError(error);
  };

  return !showAltText ? (
    <Image {...props} onError={onImageError} />
  ) : (
    <Text
      style={[
        globalStyles.ttHovesRegular14,
        { color: colors['lightTheme'].textPrimary },
      ]}
    >
      <SVGS.MsgImage
        // @ts-ignore
        height={20}
        width={20}
        style={{ color: colors['lightTheme'].grey90Opacity }}
      />
      {alt}
    </Text>
  );
};
