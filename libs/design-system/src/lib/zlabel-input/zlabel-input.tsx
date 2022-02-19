import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  StyleProp,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from 'react-native';
import { TextInput as PaperTextInput } from 'react-native-paper';
import { colors, ZInput } from '@zonofi/design-system';
import {
  InputKeyboardType,
  onlyDigits,
  ValidationRule,
  useInput,
} from '@zonofi/helpers';
import { fontConfig } from '../fonts/fonts';
import { TextInputMaskOptionProp } from 'react-native-masked-text';
import _ from 'lodash';

export enum LabelInputVariants {
  label_inside = 'label_inside',
}

/* eslint-disable-next-line */
export interface ZlabelInputProps {
  actionText: string;
  actionTextPress?: () => void;
  actionTextStyle?: StyleProp<TextStyle>;
  labelText: string;
  prefixText?: string;
  prefixTextStyle?: StyleProp<TextStyle>;
  placeholder?: string;
  inputStyle?: StyleProp<TextStyle>;
  initialValue: string;
  validationRules: ValidationRule[];
  onValidate?: (isValid: boolean) => void;
  mask?: TextInputMaskOptionProp;
  maskType?: string;
  keyboardType?: InputKeyboardType;
  onUnmaskedText?: (rawText: string) => void;
  onChangeText?: (text: string) => void;
  errorStrings?: string[];
  maxLength?: number;
  labelTextStyle?: StyleProp<TextStyle>;
  variant?: 'label_inside';
  style?: StyleProp<ViewStyle>;
}

export const ZlabelInput: React.FC<ZlabelInputProps> = ({
  actionText,
  labelText,
  prefixText,
  placeholder,
  initialValue,
  validationRules,
  errorStrings,
  keyboardType,
  mask,
  maskType,
  onChangeText,
  onUnmaskedText,
  onValidate,
  inputStyle,
  prefixTextStyle,
  actionTextStyle,
  actionTextPress,
  maxLength,
  labelTextStyle,
  variant,
  style,
}) => {
  const [labelInput, setLabelInput] = useState('+91');
  const [value, setValue] = useState('');
  const [errors, setErrors] = useState('');
  const [isValid, setIsValid] = useState(false);
  const { checkValue } = useInput();
  useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);
  const validate = (isValid: boolean) => {
    if (!_.isUndefined(onValidate)) {
      onValidate(isValid);
    }
    setIsValid(isValid);
  };
  switch (variant) {
    case LabelInputVariants.label_inside:
      return (
        // <View>
          <View
            style={[
              {
                flexDirection: 'column',
                alignItems: 'flex-start',
                paddingHorizontal: 17,
                paddingVertical: 6,
                width: '100%',
                borderRadius: 10,
                borderStyle: 'solid',
                borderColor: colors.tertiaryInputBorderColor.color,
                borderWidth: 1,
                marginTop: 3,
              },
              style,
            ]}
          >
            <Text
              style={[
                styles.textFontStyle,
                { color: colors.zono50OpacityWhite.color },
                labelTextStyle,
              ]}
            >
              {labelText}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                // alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              {/* <View style={{ width: '80%', flexDirection: 'row' }}>
                {prefixText && (
                  <Text
                    style={[
                      styles.inputFontStyle,
                      prefixTextStyle,
                      { alignSelf: 'center', marginRight: 1, marginBottom: 2 },
                    ]}
                  >
                    {prefixText}
                  </Text>
                )} */}

                <TextInput
                  // placeholder={placeholder}
                  value={value}
                  maxLength={maxLength}
                  keyboardType={keyboardType}
                  style={[inputStyle, styles.inputFontStyle, { width: '100%' }]}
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
                      setErrors,
                      validate
                    );
                  }}
                />
              {/* </View> */}

              {/* <TouchableOpacity
                disabled={!isValid}
                onPress={() => {
                  if (!_.isUndefined(actionTextPress)) {
                    actionTextPress();
                  }
                }}
                style={{ alignItems: 'center', alignSelf: 'center' }}
              >
                <Text
                  style={[
                    {
                      color: isValid
                        ? 'green'
                        : colors.zono50OpacityWhite.color,
                      alignSelf: 'center',
                    },
                    actionTextStyle,
                    styles.textFontStyle,
                  ]}
                >
                  {actionText}
                </Text>
              </TouchableOpacity> */}
            </View>
          {/* </View> */}
          {/* {errors.length > 0 && (
            <Text
              style={[
                styles.textFontStyle,
                { color: colors.zono50OpacityWhite.color },
              ]}
            >
              {errors}
            </Text> */}
          {/* )} */}
        </View>
      );
    default:
      return (
        <View>
          <View style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
            <Text
              style={[
                styles.textFontStyle,
                { color: colors.zono50OpacityWhite.color },
              ]}
            >
              {labelText}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                // alignItems: 'center',
                justifyContent: 'space-between',
                paddingHorizontal: 17,
                paddingVertical: 6,
                width: '100%',
                borderRadius: 10,
                borderStyle: 'solid',
                borderColor: colors.tertiaryInputBorderColor.color,
                borderWidth: 1,
                marginTop: 3,
              }}
            >
              <View style={{ width: '80%', flexDirection: 'row' }}>
                {prefixText && (
                  <Text
                    style={[
                      styles.inputFontStyle,
                      prefixTextStyle,
                      { alignSelf: 'center', marginRight: 1, marginBottom: 2 },
                    ]}
                  >
                    {prefixText}
                  </Text>
                )}

                <TextInput
                  placeholder={placeholder}
                  value={value}
                  maxLength={maxLength}
                  keyboardType={keyboardType}
                  style={[inputStyle, styles.inputFontStyle, { width: '100%' }]}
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
                      setErrors,
                      validate
                    );
                  }}
                />
              </View>

              <TouchableOpacity
                disabled={!isValid}
                onPress={() => {
                  if (!_.isUndefined(actionTextPress)) {
                    actionTextPress();
                  }
                }}
                style={{ alignItems: 'center', alignSelf: 'center' }}
              >
                <Text
                  style={[
                    {
                      color: isValid
                        ? 'green'
                        : colors.zono50OpacityWhite.color,
                      alignSelf: 'center',
                    },
                    actionTextStyle,
                    styles.textFontStyle,
                  ]}
                >
                  {actionText}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          {errors.length > 0 && (
            <Text
              style={[
                styles.textFontStyle,
                { color: colors.zono50OpacityWhite.color },
              ]}
            >
              {errors}
            </Text>
          )}
        </View>
      );
  }
};

const styles = StyleSheet.create({
  inputFontStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 18,
    lineHeight: 22,
  },
  textFontStyle: {
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 14,
    lineHeight: 18,
  },
  // inputStyle:{
  //   width: '50%'
  // }
});

export default ZlabelInput;
