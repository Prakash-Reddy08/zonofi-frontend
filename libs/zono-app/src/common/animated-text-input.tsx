import React, { Ref, forwardRef, useState } from 'react';
import {
  Pressable,
  StyleProp,
  TextInput as RNTextInput,
  View,
  ViewStyle,
  Platform,
  ColorValue,
  TextStyle,
  DimensionValue,
} from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { colors, globalStyles } from '../styles';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { TextInputMaskOptionProp } from 'react-native-masked-text';
import { isUndefined } from 'lodash';
import { Text } from './text';
import { ValidationRule, useInput } from '@zonofi/common';
import Icon from 'react-native-easy-icon';

interface AnimatedTextInputProps {
  label: string;
  value?: string;
  validationRules?: ValidationRule[];
  prefix?: string;
  maxLength?: number;
  keyboardType?: InputKeyboardType;
  disabled?: boolean;
  pasteDisabled?: boolean;
  onChangeText?: (text: string) => void;
  onValidate?: (isValid: boolean, text: string) => void;
  mask?: TextInputMaskOptionProp;
  maskType?: string;
  editable?: boolean;
  autofocus?: boolean;
  width?: number;
  displayError?: boolean;
  onSubmitEditing?: () => void;
  containerStyle?: StyleProp<ViewStyle>[];
  setInputText?: (text: string) => void;
  errorTextStyle?: StyleProp<TextStyle>;
  multiline?: boolean;
  labelText?: string;
  bordercolor?: ColorValue;
  textInputheight?: DimensionValue;
  labeltextColor?: ColorValue;
  requireCount?: boolean;
  textFontStyle?: StyleProp<TextStyle>;
  prefixTextStyle?: StyleProp<TextStyle>;
  checkFocus?: boolean;
  displayErrorTop?: TextStyle;
  leftIcon?: React.ReactNode;
  isLeftIcon?: boolean;
  placeholder?: string;
  placeholderTextColor?: ColorValue;
  needErrorIcon?: boolean;
  validateOnMount?: boolean;
}

export const AnimatedTextInput = forwardRef(
  (props: AnimatedTextInputProps, ref: Ref<AnimatedTextInputRef>) => {
    const {
      label,
      value = '',
      prefix = '',
      maxLength,
      keyboardType,
      pasteDisabled = false,
      onChangeText,
      mask,
      maskType,
      validationRules = [],
      onValidate,
      disabled = false,
      editable = true,
      autofocus = false,
      width,
      displayError = true,
      onSubmitEditing,
      containerStyle = [],
      setInputText,
      errorTextStyle = [],
      multiline = false,
      labelText,
      bordercolor,
      textInputheight,
      labeltextColor,
      requireCount = false,
      textFontStyle,
      prefixTextStyle,
      checkFocus = true,
      displayErrorTop,
      leftIcon,
      isLeftIcon = false,
      placeholder = '',
      placeholderTextColor,
      needErrorIcon,
      validateOnMount = false,
    } = props;

    const animatedShared = useSharedValue(value ? 1 : 0);
    const [isFocused, setIsFocused] = useState(false);
    const [heights, setHeights] = useState({
      containerHeight: 0,
      labelHeight: 0,
    });
    const { checkValue } = useInput();
    const [errors, setErrors] = useState('');
    const [touched, setTouched] = useState(validateOnMount);

    const validate = (isValid: boolean, text: string) => {
      if (!isUndefined(onValidate)) {
        onValidate(isValid, text);
      }
    };

    const textRef = React.useRef<RNTextInput>(null);

    React.useEffect(() => {
      if (autofocus) {
        onFocus();
      }
      if (validateOnMount && value) {
        checkTheValue(value);
      }
    }, [autofocus, validateOnMount]);

    React.useEffect(() => {
      animatedShared.value = withTiming(value ? 1 : isFocused ? 1 : 0, {
        duration: 250,
        easing: Easing.linear,
      });

      if (value !== undefined && touched) {
        checkTheValue(value);
      }
    }, [value, isFocused]);

    React.useImperativeHandle(ref, () => ({
      getTextValue: () => value || '',
      onBlur,
      onFocus,
      onClear: () => {
        onChangeText?.('');
        textRef.current?.clear();
        setTouched(true);
      },
      validateField: () => {
        if (value !== undefined) {
          checkTheValue(value);
        }
      },
    }));

    const onFocus = () => {
      setIsFocused(true);
      animatedShared.value = withTiming(1, {
        duration: 250,
        easing: Easing.linear,
      });
      textRef.current?.focus();
    };

    const onBlur = () => {
      setIsFocused(false);
      setTouched(true);
      if (!value) {
        animatedShared.value = withTiming(0, {
          duration: 250,
          easing: Easing.linear,
        });
      }
      textRef.current?.blur();
      checkTheValue(value || '');
    };

    const animatedStyle = {
      animatedText: useAnimatedStyle(() => {
        const topVal =
          heights.containerHeight / 2 - heights.labelHeight / 2 + 15;
        return {
          top: interpolate(animatedShared.value, [0, 1], [topVal, -6]),
          fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
          fontFamily:
            animatedShared.value === 0
              ? globalStyles.ttHovesRegular16.fontFamily
              : labelText || globalStyles.ttHovesBold10.fontFamily,
        };
      }),
    };

    const checkTheValue = (text: string) => {
      checkValue(text, () => {}, validationRules, setErrors, validate);
    };

    const shouldShowError = displayError && touched && errors.length > 0;

    return (
      <View
        onLayout={(event) => {
          setHeights({
            containerHeight: event.nativeEvent.layout.height,
            ...heights,
          });
        }}
        style={[...containerStyle, globalStyles.mT2]}
      >
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.width100,
            Platform.OS === 'android' ? globalStyles.pH12 : globalStyles.p12,
            globalStyles.borderSolid,
            globalStyles.borderRd8,
            {
              borderColor: shouldShowError
                ? colors['lightTheme'].darkRed
                : bordercolor || colors['lightTheme'].black,
            },
          ]}
        >
          {isLeftIcon && leftIcon}
          {prefix && (!checkFocus || isFocused) && (
            <Text
              style={
                prefixTextStyle || [
                  globalStyles.ttHovesRegular16,
                  globalStyles.mR8,
                  { color: colors['lightTheme'].textPrimary },
                ]
              }
            >
              {prefix}
            </Text>
          )}
          <RNTextInput
            ref={textRef}
            onSubmitEditing={onSubmitEditing}
            value={value}
            onChangeText={(text) => {
              onChangeText?.(text);
              setInputText?.(text);
              if (touched) {
                checkTheValue(text);
              }
            }}
            style={[
              globalStyles.flex1,
              textFontStyle || globalStyles.ttHovesRegular16,
              {
                opacity: !editable ? 0.5 : 1,
                color: colors['lightTheme'].textPrimary,
                height: textInputheight,
                textAlignVertical: multiline ? 'top' : 'center',
              },
            ]}
            onFocus={onFocus}
            onBlur={onBlur}
            maxLength={maxLength}
            keyboardType={keyboardType}
            editable={editable && !disabled}
            cursorColor={colors['lightTheme'].textPrimary}
            multiline={multiline}
            autoFocus={autofocus}
            placeholder={isFocused ? placeholder : ''}
            placeholderTextColor={placeholderTextColor}
            allowFontScaling={false}
          />
          {requireCount && (
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >{`${value?.length || 0}/${maxLength}`}</Text>
          )}
        </View>
        {shouldShowError && (
          <View style={[globalStyles.flexRowAlCenter]}>
            {needErrorIcon && (
              <Icon
                type={'antdesign'}
                name={'exclamationcircleo'}
                style={[
                  { color: colors['lightTheme'].red },
                  globalStyles.mR4,
                  globalStyles.mT3,
                ]}
              />
            )}
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                displayErrorTop ? displayErrorTop : globalStyles.mT8,
                globalStyles.textAlignCenter,
                { color: colors['lightTheme'].red },
                errorTextStyle,
              ]}
            >
              {errors}
            </Text>
          </View>
        )}
        <Pressable onPress={onFocus} style={[globalStyles.posAbsolute]}>
          <Animated.Text
            style={[
              animatedStyle.animatedText,
              {
                backgroundColor: 'white',
                left: isLeftIcon && !isFocused ? 40 : 12,
                paddingHorizontal: 4,
                color: shouldShowError
                  ? colors['lightTheme'].darkRed
                  : labeltextColor || colors['lightTheme'].textPrimary,
              },
            ]}
            onLayout={(event) => {
              setHeights({
                labelHeight: event.nativeEvent.layout.height,
                ...heights,
              });
            }}
          >
            {label}
          </Animated.Text>
        </Pressable>
      </View>
    );
  }
);
