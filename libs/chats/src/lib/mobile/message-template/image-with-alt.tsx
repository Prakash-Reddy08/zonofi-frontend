import {
  ImageProps,
  Image,
  Text,
  NativeSyntheticEvent,
  ImageErrorEventData,
} from 'react-native';
import { chatStyles, ChatSVGS } from '../../common';
import { useState } from 'react';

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
    <Text style={[chatStyles.fontRegular14Primary]}>
      <ChatSVGS.Photos
        // @ts-ignore
        height={16}
        width={16}
      />
      {alt}
    </Text>
  );
};
