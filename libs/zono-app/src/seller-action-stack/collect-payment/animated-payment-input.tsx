import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import {
  View,
  StyleProp,
  ViewStyle,
  ColorValue,
  TextInputProps,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  Text,
  TextInput as RNTextInput,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
  interpolate,
} from 'react-native-reanimated';
import { colors, globalStyles } from '../../styles';
import { InputKeyboardType } from '../../types';
import { TextInput } from '../../common';
import { ValidationRule } from '@zonofi/common';

interface AnimatedPaymentInputProps {
  value: string;
  onChangeText: (text: string) => void;
  label: string;
  labelTextColor?: ColorValue;
  labelTextStyle?: string;
  containerStyle?: StyleProp<ViewStyle>;
  disabled?: boolean;
  borderColor?: ColorValue;
  placeholder?: string;
  placeholderTextColor?: ColorValue;
  inputProps?: TextInputProps;
  prefix?: string;
  prefixTextStyle?: StyleProp<ViewStyle>;
  keyboardType?: InputKeyboardType;
  validateInput?: ValidationRule;
}

export const AnimatedPaymentInput = forwardRef<
  { focus: () => void },
  AnimatedPaymentInputProps
>((props, ref) => {
  const {
    value,
    onChangeText,
    label,
    labelTextColor = colors['lightTheme'].dimGray,
    labelTextStyle = globalStyles.ttHovesBold10.fontFamily,
    containerStyle,
    disabled = false,
    borderColor = colors['lightTheme'].dimGray,
    placeholder,
    placeholderTextColor = colors['lightTheme'].dimGray,
    inputProps,
    prefix,
    prefixTextStyle,
    keyboardType = InputKeyboardType.TEXT,
    validateInput,
  } = props;

  const inputRef = useRef<RNTextInput>(null);
  const animatedShared = useSharedValue(0);
  const [heights, setHeights] = React.useState({
    containerHeight: 0,
    labelHeight: 0,
  });
  const [isFocused, setIsFocused] = React.useState(false);

  useImperativeHandle(ref, () => ({
    focus: () => {
      inputRef.current?.focus();
    },
  }));

  React.useEffect(() => {
    animatedShared.value = withTiming(isFocused || value ? 1 : 0, {
      duration: 250,
      easing: Easing.linear,
    });
  }, [isFocused, value]);

  const animatedStyle = useAnimatedStyle(() => {
    const topVal = heights.containerHeight / 2 - heights.labelHeight / 2 + 15;

    const top = interpolate(animatedShared.value, [0, 1], [topVal, -6]);
    const fontSize = interpolate(animatedShared.value, [0, 1], [16, 10.5]);

    return {
      top,
      fontSize,
      position: 'absolute',
      backgroundColor: colors['lightTheme'].white,
      fontFamily:
        animatedShared.value === 0
          ? globalStyles.ttHovesRegular16.fontFamily
          : labelTextStyle,
    };
  });

  const handleFocus = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setIsFocused(true);
    if (inputProps?.onFocus) {
      inputProps.onFocus(e);
    }
  };

  const handleBlur = (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
    setIsFocused(false);
    if (inputProps?.onBlur) {
      inputProps.onBlur(e);
    }
  };

  return (
    <View
      onLayout={(event) => {
        setHeights({
          containerHeight: event.nativeEvent.layout.height,
          ...heights,
        });
      }}
      style={containerStyle}
    >
      <View style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}>
        {prefix && (
          <Text
            style={
              prefixTextStyle || [
                globalStyles.ttHovesMedium16,
                globalStyles.posAbsolute,
                globalStyles.posLeft12,
                globalStyles.mR8,
                { color: colors['lightTheme'].textPrimary },
              ]
            }
          >
            {prefix}
          </Text>
        )}
        <TextInput
          ref={inputRef}
          value={value}
          placeholder={isFocused ? placeholder : ''}
          placeholderTextColor={placeholderTextColor}
          onChangeText={onChangeText}
          editable={!disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          style={[
            globalStyles.ttHovesMedium16,
            globalStyles.pV0,
            prefix ? globalStyles.pH26 : globalStyles.pH14,
            globalStyles.borderRd6,
            globalStyles.borderWidth1,
            globalStyles.height50,
            globalStyles.flex1,
            {
              color: colors['lightTheme'].textPrimary,
              borderColor: borderColor,
            },
          ]}
          keyboardType={keyboardType}
          validateInput={validateInput}
          {...inputProps}
        />
      </View>

      <Animated.Text
        style={[
          animatedStyle,
          {
            left: 12,
            color: labelTextColor,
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
    </View>
  );
});
