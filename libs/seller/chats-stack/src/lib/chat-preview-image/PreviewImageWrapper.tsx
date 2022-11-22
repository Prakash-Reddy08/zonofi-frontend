import React from 'react';
import { PinchableAnimatedImage } from '@zonofi/shared';

export const PreviewImageWrapper = (props) => {
  const { uri, style } = props;

  return <PinchableAnimatedImage imageUri={uri} style={style} />;
};
