import React, { useEffect, useState } from 'react';
import _ from 'lodash';
import { View, Text, TextInput, StyleProp, TextStyle } from 'react-native';
import { colors } from '../colors/colors';
import { fontConfig } from '../fonts/fonts';
import {
  InputKeyboardType,
  Strings,
  ValidationResult,
  ValidationRule,
  useInput,
} from '@zonofi/zono-money-helpers';
import { MaskService, TextInputMaskOptionProp } from 'react-native-masked-text';

/* eslint-disable-next-line */
export interface ZInputProps {
  placeholder: string;
  borderless?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
  style?: StyleProp<TextStyle>;
  initialValue: string;
  validationRules: ValidationRule[];
  onValidate?: (isValid: boolean) => void;
  mask?: TextInputMaskOptionProp;
  maskType?: string;
  keyboardType?: InputKeyboardType;
  onUnmaskedText?: (rawText: string) => void;
  onChangeText?: (text: string) => void;
  errorStrings?: string[];
}

export const ZInput: React.FC<ZInputProps> = ({
  placeholder,
  borderless = false,
  onBlur,
  onFocus,
  style,
  initialValue,
  validationRules,
  onValidate,
  mask,
  maskType,
  onUnmaskedText,
  keyboardType,
  onChangeText,
  errorStrings,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState('');
  const { checkValue } = useInput();
  const getStyles = (isFocused: boolean): StyleProp<TextStyle> => {
    if (borderless) {
      return { width: '100%', height: 48, borderRadius: 6 };
    } else {
      if (isFocused) {
        return {
          width: '100%',
          height: 48,
          borderRadius: 6,
          borderStyle: 'solid',
          borderColor: colors.primaryButtonBorderColor.color,
          borderWidth: 1,
        };
      } else {
        return {
          width: '100%',
          height: 48,
          borderRadius: 6,
          borderStyle: 'solid',
          borderColor: colors.tertiaryInputBorderColor.color,
          borderWidth: 1,
        };
      }
    }
  };

  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  // const checkValue = (text: string) => {
  //   if (text && mask) {
  //     if (maskType) {
  //       const maskedText = MaskService.toMask(maskType, text, mask);
  //       const rawValue = MaskService.toRawValue(maskType, maskedText, mask);
  //       setValue(maskedText);
  //       if (!_.isUndefined(onUnmaskedText)) {
  //         onUnmaskedText(rawValue);
  //       }
  //     } else {
  //       const maskedText = MaskService.toMask('custom', text, mask);
  //       const rawValue = MaskService.toRawValue('custom', maskedText, mask);
  //       setValue(maskedText);
  //       if (!_.isUndefined(onUnmaskedText)) {
  //         onUnmaskedText(rawValue);
  //       }
  //     }
  //   } else {
  //     setValue(text);
  //   }
  //   const result: ValidationResult[] = [];
  //   let checkResult: ValidationResult;
  //   const errorString = [];
  //   if (validationRules) {
  //     for (let i = 0; i < validationRules.length; i += 1) {
  //       if (errorStrings) {
  //         if (errorStrings?.length >= i)
  //           checkResult = validationRules[i](text, errorStrings[i]);
  //         else checkResult = validationRules[i](text);
  //       } else checkResult = validationRules[i](text);
  //       if (!checkResult.success) {
  //         result.push(checkResult);
  //         if (checkResult.error) {
  //           errorString.push(Strings[checkResult.error] || checkResult.error);
  //         }
  //       }
  //     }
  //   } else {
  //     checkResult = {
  //       success: true,
  //     };
  //     result.push(checkResult);
  //   }
  //   setError(errorString.toString());
  //   if (!_.isUndefined(onValidate)) {
  //     if (result.length === 0) {
  //       onValidate(true);
  //     } else {
  //       onValidate(false);
  //     }
  //   }
  // };
  return (
    <View style={{ flexDirection: 'column' }}>
      <TextInput
        placeholder={placeholder}
        keyboardType={keyboardType}
        value={value}
        onChangeText={(text) => {
          if (!_.isUndefined(onChangeText)) {
            onChangeText(text);
          }
          checkValue(
            text,
            mask,
            maskType,
            setValue,
            onUnmaskedText,
            validationRules,
            errorStrings,
            setError,
            onValidate
          );
        }}
        style={[
          {
            fontFamily: fontConfig.default.circularStdMedium.fontFamily,
            fontSize: 18,
            lineHeight: 22,
          },
          style,
          getStyles(isFocused),
        ]}
        onFocus={(e) => {
          if (!_.isUndefined(onFocus)) {
            onFocus();
          }
          setIsFocused(true);
        }}
        onBlur={(e) => {
          if (!_.isUndefined(onBlur)) {
            onBlur();
          }
          setIsFocused(false);
        }}
      />
      {error.length > 0 && <Text>{error}</Text>}
    </View>
  );
};

export default ZInput;
