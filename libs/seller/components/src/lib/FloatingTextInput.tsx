import React, { useState, useEffect, useRef, useContext } from 'react';
import {
  View,
  Animated,
  TextInput,
  Platform,
  Text,
  Image,
  Touchable,
  TouchableOpacity,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-easy-icon';
import { isWeb } from '@zonofi/seller-utilities';
import { ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import { Z_SVGS } from '@zonofi/seller-design-system';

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
  isFileDownload?: boolean;
  downloadFile?: () => void;
  deleteFile?: () => void;
  placeHolderText?: string;
  secureTextEntry?: boolean;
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
  isFileDownload,
  downloadFile,
  deleteFile,
  placeHolderText,
  secureTextEntry,
}) => {
  const position = useRef(
    new Animated.Value(value || isMobileNumber ? 1 : 0)
  ).current;
  const [isFieldActive, setIsFieldActive] = useState<boolean>(isMobileNumber);
  const [isOptionsVisible, setIsOptionsVisible] = useState<boolean>(false);
  const [inputString, setInputString] = useState<string>('');
  const [isShowPassword, setIsShowPassword] = useState(false);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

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
    setIsOptionsVisible(true);
  };

  const handleBlur = () => {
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
    console.log('i767i687', updatedValue);
    if (onChangeText) {
      onChangeText(updatedValue);
    }
  };

  const _onChangeSelectText = (updatedValue: string) => {
    _onChangeText(updatedValue);
    setInputString(updatedValue);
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
        backgroundColor: theme.enableEdit ? '#1c1d27' : theme.primary,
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
    <View
      style={[
        Styles.container,
        containerStyle,
        {
          backgroundColor: !_.isUndefined(isFileDownload)
            ? theme.enableEdit
              ? 'transparent'
              : '#F7F9FD'
            : 'transparent',
        },
      ]}
    >
      {isLableShow && (
        <Animated.Text
          style={[
            _returnAnimatedTitleStyles(),
            placeholderTextstyle,
            Styles.titleStyles,
            {marginLeft: secureTextEntry ? 18 : 10}
          ]}
        >
          {title}
        </Animated.Text>
      )}
      <View
        style={{
          flex: 1,
          flexDirection: 'row',
          width: '100%',
        }}
      >
        {isFileDownload && (
          <Image
            source={{ uri: Z_SVGS.Document }}
            style={{
              height: 15,
              width: 15,
              alignSelf: 'center',
              marginLeft: 10,
              marginTop: -19,
              marginRight: -9,
            }}
          />
        )}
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
        {type === 'text' && (
          <>
            {isMobileNumber ? (
              <View
                style={{
                  flexDirection: 'row',
                  width: '100%',
                }}
              >
                <Text
                  style={[
                    Styles.textInputlabel,
                    textInputStyles,
                    {
                      width: '15%',
                      textAlignVertical: 'center',
                      textAlign: 'center',
                      paddingTop: isWeb() ? 0 : 3,
                      marginTop: -6,
                      paddingLeft: 0,
                    },
                  ]}
                >
                  {`${
                    countryCode?.startsWith('0')
                      ? `+${countryCode.slice(1)}`
                      : countryCode
                  }`}
                </Text>
                <TextInput
                  disabled={disabled}
                  value={value}
                  style={[
                    Styles.textInput,
                    textInputStyles,
                    {
                      width: '85%',
                      marginLeft: -10,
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
                  keyboardType={keyboardType}
                  editable={editable}
                  {...otherTextInputProps}
                />
              </View>
            ) : (
              <TextInput
                maxLength={maxLength}
                disabled={disabled}
                value={value}
                style={[
                  Styles.textInput,
                  textInputStyles,
                  {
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
            )}
          </>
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
        {isFileDownload && (
          <View
            style={{
              flexDirection: 'row',
              marginTop: -19,
              marginLeft: -65,
              alignItems: 'center',
              zIndex: 1000,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                downloadFile && downloadFile();
              }}
            >
              <Image
                source={{ uri: Z_SVGS.DownloadGrey }}
                style={{
                  height: 15,
                  width: 15,
                  marginRight: 6,
                }}
              />
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => {
                deleteFile && deleteFile();
              }}
            >
              <Image
                source={{ uri: Z_SVGS.DeleteIcon }}
                style={{
                  height: 18,
                  width: 18,
                }}
              />
            </TouchableOpacity>
          </View>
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
    fontFamily: 'Avenir-Medium',
    color: 'black',
    width: '100%',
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
    fontFamily: 'Avenir-Medium',
    color: 'black',
    width: '100%',
    backgroundColor: 'red',
  },
  titleStyles: {
    position: 'absolute',
    fontFamily: 'Avenir-Medium',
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
});

export default FloatingTextInput;
