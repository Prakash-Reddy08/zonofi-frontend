import React from 'react';
import { Image } from 'react-native';

export const PreviewImageWrapperWeb = (props) => {
  const { uri, style } = props;

  return (
    <Image
      style={style}
      source={{
        uri,
      }}
      resizeMode="contain"
    />
  );
};
