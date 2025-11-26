import { forwardRef } from 'react';
import { TextInput as RNTextInput, TextInputProps } from 'react-native';
import { ValidationRule } from '@zonofi/common';

interface Props extends TextInputProps {
  validateInput?: ValidationRule;
}

export const TextInput = forwardRef<RNTextInput, Props>(
  ({ validateInput, onChangeText, ...rest }, ref) => {
    const handleChangeText = (text: string) => {
      if (validateInput) {
        const { success } = validateInput(text);
        if (success) {
          onChangeText?.(text);
        }
      } else {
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
