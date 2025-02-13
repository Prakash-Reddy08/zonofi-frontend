import React from 'react';
import { TextInput as RNTextInput, TextInputProps } from 'react-native';

export const TextInput: React.FC<TextInputProps> = (props) => {
  return <RNTextInput allowFontScaling={false} {...props} />;
};
