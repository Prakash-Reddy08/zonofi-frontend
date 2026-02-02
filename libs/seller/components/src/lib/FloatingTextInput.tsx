import React, {
  useState,
  useEffect,
  useRef,
  useContext,
  useCallback,
} from 'react';
import {
  View,
  Animated,
  TextInput,
  Platform,
  Text,
  Image,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-easy-icon';
import {
  getPhoneMaxLength,
  isWeb,
  splitPhoneNumber,
  textInputValidate,
} from '@zonofi/common';
import { ThemeContext, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import Clipboard from '@react-native-clipboard/clipboard';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { CountryCodeSelector } from '@zonofi/zo-components';

const isWebPlatform = isWeb();

interface FloatingTextInputProps {
  value?: string;
  isMobileNumber?: boolean;
  isLableShow?: boolean;
  options?: string[];
  disabled?: boolean;
  type?: string;
  isDeleteIconVisible?: boolean;
  onDelete?: () => void;
  onChangeText?: (value: string) => void;
  titleActiveColor?: string;
  titleInactiveColor?: string;
  titleActiveSize?: number;
  titleInActiveSize?: number;
  containerStyle?: object;
  placeholderTextstyle?: object;
  title?: string;
  textInputStyles?: object;
  countryCode?: string;
  maxLength?: number;
  keyboardType?: string;
  editable?: boolean;
  otherTextInputProps?: object;
  deleteInputButtn?: object;
  secureTextEntry?: boolean;
  isEmail?: boolean;
  setErrorMessage?: (val: string) => void;
  countryCodeStyles?: StyleProp<ViewStyle>;
  isCopy?: boolean;
  overflow?: boolean;
  onCountryCodeChange?: (dialCode: string) => void;
}

export const FloatingTextInput: React.FC<FloatingTextInputProps> = ({
  value,
  isMobileNumber = false,
  isLableShow = true,
  options = [],
  disabled = false,
  type = 'text',
  isDeleteIconVisible = false,
  onDelete,
  onChangeText,
  titleActiveColor,
  titleInactiveColor,
  titleActiveSize,
  titleInActiveSize,
  containerStyle,
  placeholderTextstyle,
  title,
  textInputStyles,
  countryCode,
  maxLength,
  keyboardType,
  editable,
  otherTextInputProps,
  deleteInputButtn,
  secureTextEntry,
  isEmail,
  setErrorMessage,
  countryCodeStyles,
  isCopy,
  overflow,
  onCountryCodeChange,
}) => {
  const resolvedKeyboardType = isMobileNumber
    ? (keyboardType ?? 'numeric')
    : keyboardType;
  const resolvedMaxLength = isMobileNumber
    ? (maxLength ?? getPhoneMaxLength())
    : maxLength;
  const resolvedOtherProps =
    isMobileNumber && resolvedMaxLength != null
      ? { ...otherTextInputProps, maxLength: resolvedMaxLength }
      : otherTextInputProps;

  const position = useRef(
    new Animated.Value(value || isMobileNumber ? 1 : 0)
  ).current;
  const [isFieldActive, setIsFieldActive] = useState<boolean>(isMobileNumber);
  const [val, setVal] = useState<string | undefined>(value);
  const [isShowPassword, setIsShowPassword] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [currentCountryCode, setCurrentCountryCode] = useState<
    string | undefined
  >();
  const isInternalChange = useRef(false);

  useEffect(() => {
    if (type === 'select') {
      handleSelectFocus();
    }
  }, []);

  useEffect(() => {
    if (value !== undefined && value !== null && value !== '') {
      handleFocus();
    }
  }, [value]);

  useEffect(() => {
    if (isMobileNumber) {
      if (isInternalChange.current) {
        isInternalChange.current = false;
        return;
      }
      const initialValue = (value ?? '') as string;
      const phoneData = splitPhoneNumber(initialValue);

      // Store country code separately
      const dialCode = phoneData.dialCode || '';
      if (dialCode !== currentCountryCode) {
        setCurrentCountryCode(dialCode);
      }

      // Store only phone number in val
      const newPhone = phoneData.phone || '';
      if (val !== newPhone) {
        setVal(newPhone);
      }
    }
  }, [value, currentCountryCode, isMobileNumber]);

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
    return emailPattern.test(email);
  };

  const handleEmailValidation = () => {
    if (!validateEmail(value)) {
      setErrorMessage('Please enter a valid email.');
    }
  };

  const handleFocus = () => {
    if (!isFieldActive) {
      setIsFieldActive(true);
      Animated.timing(position, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  const handleSelectFocus = () => {
    handleFocus();
  };

  const handleBlur = () => {
    isEmail && handleEmailValidation();
    if (isFieldActive && !value && !isMobileNumber) {
      setIsFieldActive(false);
      Animated.timing(position, {
        toValue: 0,
        duration: 150,
        useNativeDriver: false,
      }).start();
    }
  };

  const _onChangeText = (updatedValue: string) => {
    if (textInputValidate(updatedValue).success && onChangeText) {
      if (isMobileNumber) {
        const codeWithoutPlus = currentCountryCode?.replace(/^\+/, '');
        onChangeText(`${codeWithoutPlus}${updatedValue}`);
      } else {
        onChangeText(updatedValue);
      }
      setVal(updatedValue);
      isInternalChange.current = true;
    }
  };

  const handleCountryCodeChange = (code: string) => {
    setCurrentCountryCode(code);
    onCountryCodeChange?.(code);
    onChangeText(`${code}${String(val)}`);
    isInternalChange.current = false;
  };

  const _onChangeSelectText = (updatedValue: string) => {
    _onChangeText(updatedValue);
  };

  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
  };

  const _returnAnimatedTitleStyles = () => {
    if (isWeb()) {
      return {
        top: position.interpolate({
          inputRange: [0, 1],
          outputRange: [34, 10],
        }),
        fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
        color: isFieldActive ? titleActiveColor : titleInactiveColor,
        fontfamily: theme.fontConfig.regular.fontFamily,
      };
    } else {
      return {
        top: position.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 7],
        }),
        fontSize: isFieldActive ? titleActiveSize : titleInActiveSize,
        color: isFieldActive ? titleActiveColor : titleInactiveColor,
      };
    }
  };

  return (
    <View style={[Styles.container, containerStyle]}>
      {isLableShow && (
        <Animated.Text
          style={[
            _returnAnimatedTitleStyles(),
            placeholderTextstyle,
            Styles.titleStyles,
            {
              marginLeft: secureTextEntry ? 18 : 10,
              fontfamily: theme.fontConfig.regular.fontFamily,
            },
            isFieldActive
              ? {
                  ...fontConfig.default.segoeBold,
                  fontSize: 12,
                  backgroundColor: colors.white.color,
                  color: colors.black.opacity80,
                }
              : {
                  ...fontConfig.default.segoeRegular,
                  marginTop: -21,
                  fontSize: 14,
                  backgroundColor: colors.transparent.color,
                },
          ]}
        >
          {title}
        </Animated.Text>
      )}
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          width: 'auto',
        }}
      >
        {secureTextEntry && (
          <View style={{ marginLeft: 4, marginTop: -4 }}>
            {isShowPassword ? (
              <TouchableOpacity onPress={() => setIsShowPassword(false)}>
                <Icon type={'entypo'} name={'eye-with-line'} size={16} />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity onPress={() => setIsShowPassword(true)}>
                <Icon type={'entypo'} name={'eye'} size={16} />
              </TouchableOpacity>
            )}
          </View>
        )}
        {type === 'text' &&
          (isMobileNumber ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'baseline',
              }}
            >
              <CountryCodeSelector
                initial={currentCountryCode}
                disabled={disabled}
                onChange={handleCountryCodeChange}
              />
              {disabled ? (
                <Text
                  style={[
                    Styles.textInput,
                    textInputStyles,
                    {
                      marginRight: 6,
                      paddingLeft: 0,
                    },
                  ]}
                >
                  {val}
                </Text>
              ) : (
                <TextInput
                  disabled={disabled}
                  value={val}
                  style={[
                    Styles.textInput,
                    textInputStyles,
                    {
                      width: 'auto',
                      paddingLeft: 0,
                      paddingTop: 1,
                      marginTop: -20,
                    },
                  ]}
                  underlineColorAndroid="transparent"
                  onFocus={handleFocus}
                  onBlur={handleBlur}
                  onChangeText={_onChangeText}
                  //@ts-ignore
                  keyboardType={resolvedKeyboardType}
                  maxLength={resolvedMaxLength}
                  editable={editable}
                  {...resolvedOtherProps}
                />
              )}
            </View>
          ) : disabled && !overflow ? (
            <Text
              style={[
                Styles.textInput,
                textInputStyles,
                { marginTop: -7, marginRight: 6 },
              ]}
            >
              {value}
            </Text>
          ) : (
            <TextInput
              maxLength={maxLength}
              disabled={disabled}
              value={value}
              style={[
                Styles.textInput,
                textInputStyles,
                {
                  width: '100%',
                  fontSize: secureTextEntry ? (isShowPassword ? 16 : 22) : 16,
                },
              ]}
              underlineColorAndroid="transparent"
              onFocus={handleFocus}
              onBlur={handleBlur}
              secureTextEntry={secureTextEntry ? !isShowPassword : false}
              onChangeText={_onChangeText}
              //@ts-ignore
              keyboardType={keyboardType}
              editable={editable}
              {...otherTextInputProps}
            />
          ))}
        {isCopy && disabled && !_.isEmpty(value) && (
          <TouchableOpacity
            onPress={() => handleCopy(value)}
            style={{ height: 20, width: 20, marginTop: -6 }}
          >
            <Image source={{ uri: Z_SVGS.Copy }} style={Styles.iconStyles} />
          </TouchableOpacity>
        )}
        {type === 'select' && (
          <Picker
            mode="dropdown"
            selectedValue={value}
            style={[Styles.textInput, textInputStyles]}
            dropdownIconColor={theme.text.primary}
            onValueChange={_onChangeSelectText}
          >
            {options.map((o, index) => (
              <Picker.Item
                color={theme.text.primary}
                key={index}
                label={o}
                value={o}
              />
            ))}
          </Picker>
        )}
        {isDeleteIconVisible && (
          <Icon
            type="entypo"
            name="circle-with-cross"
            onPress={onDelete}
            color={'#34353e'}
            size={30}
            style={deleteInputButtn ?? Styles.icon}
          />
        )}
      </View>
    </View>
  );
};

const Styles = EStyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 3,
    borderStyle: 'solid',
    borderWidth: 0.5,
    marginVertical: 4,
    paddingTop: '20rem',
  },
  textInput: {
    fontSize: 15,
    fontFamily: 'Seogoe-UI-VF',
    width: 'auto',
    paddingVertical: 0,
    paddingLeft: '15rem',
    paddingTop: 0,
    marginTop: -20,
  },
  textInputLabel: {
    fontSize: 15,
    marginTop: Platform.select({
      android: '-2rem',
    }),
    paddingTop: Platform.select({
      ios: '0rem',
      android: '5rem',
      web: '10rem',
    }),
    fontFamily: 'Seogoe-UI-VF',
    color: 'black',
    width: '100%',
    backgroundColor: 'red',
  },
  titleStyles: {
    position: 'absolute',
    fontFamily: 'Seogoe-UI-VF',
    left: 3,
    fontSize: '12rem',
    marginLeft: '11rem',
    marginTop: isWebPlatform ? -18 : -4,
    paddingHorizontal: 3,
  },
  icon: {
    marginLeft: 'auto',
    marginRight: 10,
    top: Platform.select({
      android: -1,
      web: -3,
    }),
    marginBottom: 5,
  },
  options: {
    marginLeft: 10,
    marginTop: 5,
    marginBottom: 5,
    color: '#000',
    fontSize: 16,
    paddingTop: 5,
    paddingBottom: 5,
    paddingLeft: 5,
  },
  iconStyles: {
    width: 13,
    height: 16,
  },
});

export default FloatingTextInput;
