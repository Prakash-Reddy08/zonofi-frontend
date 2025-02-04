import { TouchableOpacity, View } from 'react-native';
import React from 'react';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { AnimatedTextInputRef, InputKeyboardType } from '../types';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AnimatedTextInput, GradientButton, Text } from '../common';
import { OtpLockMessage } from './otp-lock';
import { PoweredBy } from './powered-by';
import {
  ValidationRule,
  valueRequired,
  emailOrMobileValidate,
  ERROR_MESSAGES,
} from '@zonofi/common';
import { useNavigation } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useLogin } from '@zonofi/functional-core';
import { AuthChannel } from '@zonofi/seller-rtk-store';

const MAX_LEN = 10;

export const LoginScreenView: React.FC = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const internetState: NetInfoState = useNetInfo();
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const inputValue = inputRef?.current?.getTextValue();
  const [inputIsMobileNumber, setInputIsMobileNumber] = React.useState(false);

  const {
    onSubmit: onSubmitClick,
    onClearError,
    error,
    isLoading,
  } = useLogin({
    isInternetConnected: internetState.isConnected || false,
    onNavigate: (mfaStatus: boolean, notAvailableChannel?: AuthChannel) =>
      navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
        inputValue: inputIsMobileNumber ? `091${inputValue}` : inputValue,
        isMobile: inputIsMobileNumber,
        mfaStatus,
        notAvailableChannel,
      }),
  });

  const [isValid, setIsValid] = React.useState(false);
  const [inputText, setInputText] = React.useState('');

  const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);

  const onSubmit = () => {
    const value = inputRef?.current?.getTextValue();
    onSubmitClick({
      authChannel: inputIsMobileNumber ? 'mobile' : 'email',
      mobile: `091${value}`,
      email: value,
    });
  };

  React.useEffect(() => {
    inputRef?.current?.onFocus();
  }, []);

  React.useEffect(() => {
    onClearError();
  }, [inputText]);

  const handleKeyboardDidShow = () => {
    scrollViewRef.current?.scrollToEnd(true);
  };

  const emailOrMobileValueRequired: ValidationRule = (value: string) =>
    valueRequired(value, ERROR_MESSAGES.EMAIL_OR_MOBILE);

  return (
    <KeyboardAwareScrollView
      ref={scrollViewRef}
      onKeyboardDidShow={handleKeyboardDidShow}
      style={[globalStyles.pH36]}
      contentContainerStyle={[globalStyles.flexColAlCenterJcSpaceArnd]}
      keyboardShouldPersistTaps={'handled'}
    >
      <View style={[globalStyles.alignSelfFlexStart, globalStyles.mT80]}>
        <SVGS.LogoWithName
          // @ts-ignore
          height={70}
          width={110}
        />
      </View>
      <View style={[globalStyles.alignSelfFlexStart, globalStyles.mB80]}>
        <Text
          style={[
            globalStyles.ttHovesBold24,
            globalStyles.mT50,
            { color: colors['lightTheme'].black },
          ]}
        >
          {Strings.LETS_GET_STARTED}
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pT10,
            globalStyles.pB40,
            {
              color: colors['lightTheme'].textSecondary,
              width: ACTUAL_WIDTH * 0.71,
            },
          ]}
        >
          {Strings.ENTER_MOBILE_FOR_CODE}
        </Text>
        <AnimatedTextInput
          ref={inputRef}
          value={inputText}
          label={Strings.MOBILE_NUM_EMAILID}
          onChangeText={(text) => {
            if (inputIsMobileNumber !== _.isFinite(Number(text[0]))) {
              setInputIsMobileNumber(_.isFinite(Number(text[0])));
            }
          }}
          onValidate={(valid) => {
            if (isValid !== valid) {
              setIsValid(valid);
            }
          }}
          validationRules={[emailOrMobileValueRequired, emailOrMobileValidate]}
          maxLength={inputIsMobileNumber ? MAX_LEN : undefined}
          prefix={inputIsMobileNumber ? Strings.MOBILE_NUM_PREFIX : ''}
          containerStyle={[globalStyles.width100]}
          setInputText={setInputText}
          keyboardType={InputKeyboardType.EMAIL}
          disabled={error?.disabled}
          errorTextStyle={[
            globalStyles.alignSelfFlexStart,
            globalStyles.textAlignLeft,
          ]}
        />

        <View style={[globalStyles.pV4]}>
          {error.errorMessage &&
            (error.locked?.timeLeft ? (
              <OtpLockMessage
                timeLeft={error.locked?.timeLeft}
                uom={error.locked?.uom}
                onFinish={onClearError}
              />
            ) : (
              <View style={[globalStyles.flexColAlCenterJcCenter]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].darkRed },
                  ]}
                >
                  {error.errorMessage}
                </Text>
                {error.errorMessage !== Strings.CONNECTION_ERROR_OTP_FAILED && (
                  <TouchableOpacity
                    onPress={() => {
                      onClearError();
                      inputRef.current?.onClear();
                    }}
                  >
                    <LinearGradient
                      colors={Object.values(
                        colors['lightTheme'].errorButtonGradient
                      )}
                      start={{ x: 0, y: 1 }}
                      end={{ x: 1, y: 1 }}
                      style={[
                        globalStyles.alignItemsCenter,
                        globalStyles.borderRd8,
                        globalStyles.p6,
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesBold14,
                          { color: colors['lightTheme'].textTertiary },
                        ]}
                      >
                        {Strings.DISMISS}
                      </Text>
                    </LinearGradient>
                  </TouchableOpacity>
                )}
              </View>
            ))}
        </View>
      </View>
      <GradientButton
        onPress={onSubmit}
        text={Strings.GEN_OTP}
        disabled={!isValid || error.disabled}
        isLoading={isLoading}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
        containerStyle={[
          globalStyles.alignItemsCenter,
          globalStyles.borderRd10,
          globalStyles.pV16,
        ]}
      />
      <PoweredBy />
    </KeyboardAwareScrollView>
  );
};
