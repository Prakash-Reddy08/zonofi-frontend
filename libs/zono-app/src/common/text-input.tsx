import React, { forwardRef } from 'react';
import { TextInput as RNTextInput, TextInputProps } from 'react-native';

interface Props extends TextInputProps {
  validateInput?: (text: string) => string;
}

export const TextInput = forwardRef<RNTextInput, Props>(
  ({ validateInput, onChangeText, ...rest }, ref) => {
    const handleChangeText = (text: string) => {
      const newText = validateInput ? validateInput(text) : text;
      onChangeText?.(newText);
    };

    return (
      <RNTextInput
        ref={ref}
        allowFontScaling={false}
        onChangeText={handleChangeText}
        {...rest}
      />
    );
  }
);
