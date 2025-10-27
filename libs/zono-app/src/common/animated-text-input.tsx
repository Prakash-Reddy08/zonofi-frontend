import React, {
  Ref,
  forwardRef,
  useState,
  useEffect,
  useImperativeHandle,
  useRef,
} from 'react';
import {
  Pressable,
  StyleProp,
  View,
  ViewStyle,
  ColorValue,
  TextStyle,
  DimensionValue,
  InputAccessoryView,
  TextInput as RNTextInput,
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
import { ValidationRule, isAndroid, isIos, useInput } from '@zonofi/common';
import Icon from 'react-native-easy-icon';
import { Strings } from '../locales';
import { TextInput } from './text-input';
import { TouchableEvent } from './touchable-event';
import {
  COUNTRIES_DATA,
  CountryObject,
  digitCounts,
  i18nService,
} from '@zonofi/i18n';
import { CountryListModal } from './country-list-modal';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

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
  validateInput?: ValidationRule;
  needCountryCode?: boolean;
}

export const AnimatedTextInput = forwardRef(
  (props: AnimatedTextInputProps, ref: Ref<AnimatedTextInputRef>) => {
    const {
      label,
      value = '',
      prefix = '',
      maxLength,
      keyboardType,
      onChangeText,
      validationRules = [],
      onValidate,
      editable = true,
      autofocus = false,
      displayError = true,
      onSubmitEditing,
      containerStyle = [],
      setInputText,
      errorTextStyle = [],
      multiline = false,
      labelText = globalStyles.ttHovesMedium16.fontFamily,
      bordercolor,
      textInputheight,
      labeltextColor,
      requireCount = false,
      textFontStyle,
      prefixTextStyle,
      displayErrorTop,
      leftIcon,
      isLeftIcon = false,
      placeholder = '',
      placeholderTextColor,
      needErrorIcon,
      validateInput,
      needCountryCode = false,
    } = props;

    const animatedShared = useSharedValue(0);
    const [isFocused, setIsFocused] = useState(false);
    const [heights, setHeights] = useState({
      containerHeight: 0,
      labelHeight: 0,
    });
    const [text, setText] = useState(value);
    const { checkValue } = useInput();
    const [errors, setErrors] = useState('');
    const [inputHeight, setInputHeight] = useState<number | undefined>(
      typeof textInputheight === 'number' ? textInputheight : undefined
    );
    const [selectedCountry, setSelectedCountry] = useState<
      CountryObject | undefined
    >();
    const [dynamicMaxLength, setDynamicMaxLength] = useState<
      number | undefined
    >(maxLength);

    const countryListModalRef = useRef<BottomSheetModal>(null);
    const textRef = useRef<RNTextInput>(null);
    const inputAccessoryViewID = 'done-button-accessory';

    const dismissKeyboard = () => textRef.current?.blur();

    const validate = (isValid: boolean, value: string) => {
      if (!isUndefined(onValidate)) {
        onValidate(isValid, value);
      }
    };

    useEffect(() => {
      const currentCountryCode = i18nService.getCurrentCountryCode();
      const currentCountry = COUNTRIES_DATA.find(
        (x) => x.code === currentCountryCode
      );
      setSelectedCountry(currentCountry);
    }, []);

    useEffect(() => {
      if (needCountryCode && selectedCountry) {
        const countryMaxDigits = digitCounts[selectedCountry.code] || 10;
        setDynamicMaxLength(countryMaxDigits);
      } else {
        setDynamicMaxLength(maxLength);
      }
    }, [selectedCountry, maxLength, needCountryCode]);

    useEffect(() => {
      if (autofocus) onFocus();
    }, [autofocus]);

    useEffect(() => {
      if (value) {
        setText(value);
        onFocus();
        checkTheValue(value);
        onChangeText?.(value);
      }
    }, [value]);

    useImperativeHandle(ref, () => ({
      getTextValue,
      onBlur,
      onFocus,
      onClear,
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
      if (!textRef?.current?.props?.value && !text) {
        animatedShared.value = withTiming(0, {
          duration: 250,
          easing: Easing.linear,
        });
        textRef.current?.blur();
      }
    };

    const checkTheValue = (value: string) => {
      checkValue(value, setText, validationRules, setErrors, validate);
    };

    const animatedStyle = {
      animatedText: useAnimatedStyle(() => {
        const topVal =
          heights.containerHeight / 2 - heights.labelHeight / 2 + 14;
        return {
          top: interpolate(animatedShared.value, [0, 1], [topVal, -6]),
          fontSize: interpolate(animatedShared.value, [0, 1], [16, 10]),
          fontFamily:
            animatedShared.value === 0
              ? globalStyles.ttHovesRegular16.fontFamily
              : labelText,
        };
      }),
    };

    const getTextValue = () => text;

    const onClear = () => {
      setText('');
      textRef.current?.clear();
      onChangeText?.('');
    };

    return (
      <>
        <View
          onLayout={(event) =>
            setHeights({
              containerHeight: event.nativeEvent.layout.height,
              ...heights,
            })
          }
          style={[...containerStyle, globalStyles.mT2]}
        >
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.width100,
              isAndroid() ? globalStyles.pH12 : globalStyles.p12,
              globalStyles.borderSolid,
              globalStyles.borderRd8,
              {
                borderColor:
                  errors.length > 0
                    ? colors['lightTheme'].danger
                    : bordercolor || colors['lightTheme'].black,
              },
            ]}
          >
            {isLeftIcon && leftIcon}
            {prefix && (
              <Text
                style={
                  prefixTextStyle || [
                    globalStyles.ttHovesRegular16,
                    globalStyles.mR6,
                    {
                      color: colors['lightTheme'].textPrimary,
                      opacity: editable ? 1 : 0.5,
                    },
                  ]
                }
              >
                {prefix}
              </Text>
            )}

            {needCountryCode && (
              <TouchableEvent
                style={[
                  globalStyles.flexRowAlCenter,
                  { opacity: editable ? 1 : 0.5 },
                ]}
                onPress={() => countryListModalRef.current?.present()}
                disabled={!editable}
              >
                <Text
                  style={[
                    globalStyles.ttHovesRegular16,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {`${selectedCountry?.dial_code} (${selectedCountry?.code})`}
                </Text>

                <Icon
                  type={'entypo'}
                  name={'chevron-thin-down'}
                  size={15}
                  style={[
                    globalStyles.mL6,
                    { marginTop: 1, color: colors['lightTheme'].black },
                  ]}
                />
                <View
                  style={[
                    globalStyles.mH8,
                    {
                      width: 1.2,
                      height: 20,
                      backgroundColor: colors['lightTheme'].mistGray,
                    },
                  ]}
                />
              </TouchableEvent>
            )}

            <TextInput
              ref={textRef}
              inputAccessoryViewID={
                isIos() &&
                (keyboardType === InputKeyboardType.NUMBER ||
                  keyboardType === InputKeyboardType.PHONE)
                  ? inputAccessoryViewID
                  : undefined
              }
              onSubmitEditing={onSubmitEditing}
              value={text}
              onChangeText={(val) => {
                onChangeText?.(val);
                setInputText?.(val);
                checkTheValue(val);
              }}
              style={[
                globalStyles.flex1,
                textFontStyle || globalStyles.ttHovesRegular16,
                {
                  opacity: editable ? 1 : 0.5,
                  color: colors['lightTheme'].textPrimary,
                  minHeight: textInputheight,
                  height: multiline ? inputHeight : textInputheight,
                },
              ]}
              multiline={multiline}
              onContentSizeChange={(event) => {
                if (multiline) {
                  const contentHeight = event.nativeEvent.contentSize.height;
                  const lineHeight = 20;
                  const minHeight = lineHeight * 1;
                  const newHeight = Math.max(minHeight, contentHeight);
                  if (newHeight !== inputHeight) setInputHeight(newHeight);
                }
              }}
              onFocus={onFocus}
              onBlur={onBlur}
              maxLength={dynamicMaxLength}
              keyboardType={keyboardType}
              editable={editable}
              cursorColor={colors['lightTheme'].textPrimary}
              autoFocus={autofocus}
              placeholder={isFocused ? ` ${placeholder}` : ''}
              placeholderTextColor={placeholderTextColor}
              allowFontScaling={false}
              validateInput={validateInput}
            />
            {requireCount && (
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].textPrimaryGrey },
                ]}
              >
                {`${text.length}/${maxLength}`}
              </Text>
            )}
          </View>

          {displayError && errors.length > 0 && (
            <View
              style={[
                globalStyles.flexRowAlCenter,
                displayErrorTop ? displayErrorTop : globalStyles.mT8,
              ]}
            >
              {needErrorIcon && (
                <Icon
                  type={'antdesign'}
                  name={'exclamationcircleo'}
                  style={[
                    { color: colors['lightTheme'].red },
                    globalStyles.mR4,
                  ]}
                />
              )}
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].danger },
                  errorTextStyle,
                ]}
              >
                {errors}
              </Text>
            </View>
          )}

          <Pressable onPress={onFocus} style={globalStyles.posAbsolute}>
            <Animated.Text
              style={[
                animatedStyle.animatedText,
                {
                  backgroundColor: 'white',
                  left: isLeftIcon && !textRef?.current?.isFocused() ? 40 : 12,
                  color:
                    errors.length > 0
                      ? colors['lightTheme'].danger
                      : labeltextColor || colors['lightTheme'].textPrimary,
                },
              ]}
              onLayout={(event) =>
                setHeights({
                  labelHeight: event.nativeEvent.layout.height,
                  ...heights,
                })
              }
            >
              {` ${label} `}
            </Animated.Text>
          </Pressable>
        </View>

        {isIos() &&
          (keyboardType === InputKeyboardType.NUMBER ||
            keyboardType === InputKeyboardType.PHONE) && (
            <InputAccessoryView nativeID={inputAccessoryViewID}>
              <View
                style={[
                  globalStyles.pH16,
                  globalStyles.pV10,
                  globalStyles.borderTop1,
                  globalStyles.flexRowAlCenterJcFlexEnd,
                  {
                    backgroundColor: colors['lightTheme'].grey97Opacity,
                    borderColor: colors['lightTheme'].ashGray,
                  },
                ]}
              >
                <Pressable onPress={dismissKeyboard}>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.DONE}
                  </Text>
                </Pressable>
              </View>
            </InputAccessoryView>
          )}

        <CountryListModal
          ref={countryListModalRef}
          handleClose={() => countryListModalRef?.current?.dismiss()}
          onCountrySelectPress={(item: CountryObject) => {
            setSelectedCountry(item);
            i18nService.setCurrentCountryCode(item.code);
            countryListModalRef?.current?.dismiss();

            if (text) {
              const maxDigits = digitCounts[item.code] || 10;
              let updatedText = text;

              if (text.length > maxDigits) {
                updatedText = text.slice(0, maxDigits);
                onChangeText?.(updatedText);
              }
              checkTheValue(updatedText);
            }
          }}
          currentCountry={selectedCountry}
        />
      </>
    );
  }
);
