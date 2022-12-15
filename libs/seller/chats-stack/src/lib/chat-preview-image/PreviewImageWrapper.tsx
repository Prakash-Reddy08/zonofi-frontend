import React from 'react';
import { PinchableBox } from '../pinchable-box/PinchableBox';
export const PreviewImageWrapper = (props) => {
  const { uri, style } = props;

  return <PinchableBox imageUri={uri} style={style} />;
};
