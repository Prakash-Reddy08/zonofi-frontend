import React, { forwardRef } from 'react';
import { TextInput as RNTextInput, TextInputProps } from 'react-native';

export const TextInput = forwardRef<RNTextInput, TextInputProps>(
  (props, ref) => {
    return <RNTextInput ref={ref} allowFontScaling={false} {...props} />;
  },
);
