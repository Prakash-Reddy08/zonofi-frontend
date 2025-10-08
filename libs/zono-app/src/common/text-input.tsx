import { forwardRef } from 'react';
import { TextInput as RNTextInput, TextInputProps } from 'react-native';

interface Props extends TextInputProps {
  validateInput?: (text: string) => boolean;
}

export const TextInput = forwardRef<RNTextInput, Props>(
  ({ validateInput, onChangeText, ...rest }, ref) => {
    const handleChangeText = (text: string) => {
      if (!validateInput || validateInput(text)) {
        onChangeText?.(text);
      }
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
