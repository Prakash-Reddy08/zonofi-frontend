import React, { Ref, useMemo } from 'react';
import { View, StyleSheet } from 'react-native';
import _, { isEmpty } from 'lodash';
import {
  AuthChannel,
  getEmailOtp,
  getOtp,
  OTPResponseMobile,
  SendOTPResponse,
  useAppSelector,
  useResendOTPMutation,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  AnimatedTextInputRef,
  AuthErrorState,
  AuthErrorStateRefObject,
  InputKeyboardType,
} from '../types';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import {
  AnimatedTextInput,
  GradientButton,
  Text,
  TouchableEvent,
} from '../common';
import { OtpLockMessage } from './otp-lock';
import { PoweredBy } from './powered-by';
import {
  ValidationRule,
  valueRequired,
  ERROR_MESSAGES,
  onlyDigits,
  appendCountryCode,
  emailValidate,
  mobileWithCodeValidate,
} from '@zonofi/common';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Strings } from '../locales';
import Icon from 'react-native-easy-icon';
import { useLogin } from '@zonofi/common/hooks/use-login';
import {
  CodeField,
  Cursor,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import CountDown from 'react-native-countdown-component';

const numberRegexCheck = (otpCode: string) => {
  const numbers = otpCode.match(/\d+/g);
  const validCode = Array.isArray(numbers) ? numbers.join('') : '';
  return validCode;
};
const CELL_COUNT = 4;

interface LoginScreenViewProps {
  errorRef?: Ref<AuthErrorStateRefObject>;
}

export const LoginScreenView: React.FC<LoginScreenViewProps> = ({
  errorRef,
}) => {
  const route = useRoute<RouteProp<AuthStackParamList, 'LoginScreen'>>();
  const [isValid, setIsValid] = React.useState(false);
  const inputRef = React.useRef<AnimatedTextInputRef>(null);
  const internetState: NetInfoState = useNetInfo();

  const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);

  React.useEffect(() => {
    inputRef?.current?.onFocus();
  }, []);

  const handleKeyboardDidShow = () => {
    scrollViewRef.current?.scrollToEnd(true);
  };

  const emailOrMobileValueRequired: ValidationRule = (value: string) =>
    valueRequired(value, ERROR_MESSAGES.EMAIL_OR_MOBILE);

  const emailOtp = useAppSelector(getEmailOtp);
  const mobileOtp = useAppSelector(getOtp);
  const [sendOTPApiReq, sendOTPApiRes] = useSendOTPMutation();
  const [resendOTPApiReq, resendOTPApiRes] = useResendOTPMutation();
  const [verifyOTPApiReq, verifyOTPApiRes] = useVerifyOTPMutation();

  const {
    loginVal,
    setLoginVal,
    otpToLogin,
    setOtpToLogin,
    isEmail,
    onGenerateOtp,
    setShowOtpInput,
    showOtpInput,
    onVerifyOtp,
    timer,
    formatTime,
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
    isLoading,
    selectedCountry,
    setSelectedCountry,
  } = useLogin({
    emailOtp,
    mobileOtp,
    resendOTPApiRes,
    resendOTPApiReq,
    sendOTPAPI: sendOTPApiReq,
    sendOTPAPIResponse: sendOTPApiRes,
    verifyOTPApiRes,
    verifyOTPApiReq,
  });

  React.useEffect(() => {
    if (!internetState.isConnected) {
      setErrorMessage(Strings.CONNECTION_ERROR_OTP_FAILED);
    } else {
      setErrorMessage('');
    }
  }, [internetState]);

  React.useEffect(() => {
    if (route.params?.errorState) {
      setErrorMessage(route.params?.errorState.errorMessage ?? '');
    }
  }, [route.params?.errorState]);

  const displayTexts = useMemo(() => {
    return {
      sent_otp_on: `${Strings.WE_SENT_FOUR_DIGIT_VIA}`.replace(
        'X',
        `${isEmail ? 'email' : 'phone'}`
      ),
      inputValue: maskText(otpToLogin, isEmail ? 'email' : 'mobile'),
    };
  }, []);

  const maskText = (value: string, type: string) => {
    if (type === 'email') {
      const index = value.indexOf('@');
      const maskedPart = '*'.repeat(index - 1);
      const maskedValue = value[0] + maskedPart + value.slice(index);
      return maskedValue;
    } else {
      const tempVal = value;
      const maskedPart = 'x'.repeat(tempVal.length - 4);
      const maskedValue = tempVal.slice(0, 1) + maskedPart + tempVal.slice(-3);
      return appendCountryCode(maskedValue);
    }
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otpToLogin,
    setValue: (text) => {
      setOtpToLogin(text);
    },
  });

  return (
    <KeyboardAwareScrollView
      ref={scrollViewRef}
      onKeyboardDidShow={handleKeyboardDidShow}
      style={[globalStyles.pH36]}
      contentContainerStyle={[globalStyles.flexColAlCenterJcSpaceArnd]}
      keyboardShouldPersistTaps={'handled'}
    >
      <View style={[globalStyles.alignSelfFlexStart, globalStyles.mT80]}>
        <SVGS.LogoWithName height={70} width={110} />
      </View>
      {showOtpInput ? (
        <View style={[globalStyles.alignSelfFlexStart, globalStyles.mB60]}>
          <Text
            style={[
              globalStyles.ttHovesBold24,
              globalStyles.mT50,
              { color: colors['lightTheme'].black },
            ]}
          >
            {Strings.ENTER_CODE}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              globalStyles.mT10,
              { color: colors['lightTheme'].textSecondary },
            ]}
          >
            {displayTexts.sent_otp_on}
          </Text>
          <View style={[globalStyles.flexRow, globalStyles.gap8]}>
            <Text
              style={[
                globalStyles.mT4,
                globalStyles.mB24,
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {isEmail
                ? displayTexts.inputValue
                : `${Strings.MOBILE_NUM_PREFIX}${displayTexts?.inputValue}`}
            </Text>

            {errorMessage && (
              <Icon
                name="edit-2"
                color={colors['lightTheme'].grey87Opacity}
                style={[globalStyles.mT6]}
                size={14}
                onPress={() => {}}
                type="feather"
              />
            )}
          </View>
          <CodeField
            {...props}
            // ref={ref}
            value={otpToLogin}
            onChangeText={(code: string) => {
              setOtpToLogin(numberRegexCheck(code));
            }}
            cellCount={CELL_COUNT}
            rootStyle={[globalStyles.mT20]}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({ index, symbol, isFocused }) => (
              <Text
                key={index}
                onLayout={getCellOnLayoutHandler(index)}
                style={[
                  globalStyles.ttHovesRegular24,
                  globalStyles.borderRd8,
                  {
                    color: colors['lightTheme'].textPrimary,
                  },
                  styles.cell,
                  isFocused && { borderColor: colors['lightTheme'].black },
                  // error?.disabled && {
                  //   borderColor: colors['lightTheme'].darkRed,
                  // },
                  { marginLeft: index === 0 ? 0 : 10 },
                ]}
              >
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            )}
          />
          <View style={[errorMessage ? globalStyles.pV10 : globalStyles.pT10]}>
            {/* {error?.errorMessage &&
              (error?.locked?.timeLeft ? (
                <OtpLockMessage
                  timeLeft={error?.locked?.timeLeft}
                  uom={error?.locked?.uom}
                  onFinish={() => {
                    navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN);
                    setError({
                      ...error,
                      errorMessage: '',
                      disabled: false,
                    });
                  }}
                />
              ) : (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].darkRed },
                  ]}
                >
                  {errorMessage}
                </Text>
              ))} */}
          </View>
          <View style={[globalStyles.flexRowAlCenter]}>
            <View style={[globalStyles.flexRowAlCenter]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].textSecondary },
                ]}
              >
                {Strings.RESENT_OTP_IN}
              </Text>
              <CountDown
                key={timerKey}
                until={error?.locked?.timeLeft ? 0 : 120}
                digitStyle={styles.digitStyle}
                digitTxtStyle={{
                  ...globalStyles.ttHovesMedium14,
                  color: colors['lightTheme'].textSecondary,
                }}
                onFinish={() => {
                  // if (!error?.disabled && !error?.locked?.timeLeft) {
                  //   setError({
                  //     ...error,
                  //     resendCode: true,
                  //   });
                  // }
                  setOtpToLogin('');
                }}
                separatorStyle={{
                  ...globalStyles.ttHovesRegular10,
                  color: colors['lightTheme'].grey,
                  marginTop: 2,
                }}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />
            </View>
            <TouchableEvent
              style={[globalStyles.flexRowAlCenter, globalStyles.mL40]}
              disabled={!error?.resendCode}
              onPress={resendOTPInput}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  {
                    color: error?.resendCode
                      ? colors['lightTheme'].textFour
                      : colors['lightTheme'].grey,
                  },
                ]}
              >
                {Strings.RESEND_CODE}
              </Text>
            </TouchableEvent>
          </View>
        </View>
      ) : (
        // Login View
        <View
          style={[
            globalStyles.alignSelfFlexStart,
            errorMessage ? globalStyles.mB20 : globalStyles.mB80,
          ]}
        >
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
            label={Strings.MOBILE_NUM_EMAILID}
            value={loginVal}
            onChangeText={(text) => {
              let value;
              if (!isEmail) {
                value = text.replace(/\D/g, '');
              } else {
                value = text;
              }
              inputErrors?.isError && validateInput(value);
              setErrorMessage('');
              setLoginVal(value);
            }}
            onValidate={(valid) => {
              if (isValid !== valid) {
                setIsValid(valid);
              }
            }}
            validationRules={[
              emailOrMobileValueRequired,
              isEmail ? emailValidate : mobileWithCodeValidate,
            ]}
            needCountryCode={!isEmail}
            containerStyle={[globalStyles.width100, globalStyles.height50]}
            setInputText={setLoginVal}
            keyboardType={InputKeyboardType.EMAIL}
            disabled={inputErrors?.isError}
            errorTextStyle={[
              globalStyles.alignSelfFlexStart,
              globalStyles.ttHovesMedium13,
              globalStyles.textAlignLeft,
              { color: colors['lightTheme'].danger },
            ]}
            validateInput={!isEmail ? onlyDigits : undefined}
            needErrorIcon
            bordercolor={
              errorMessage
                ? colors['lightTheme'].danger
                : colors['lightTheme'].black
            }
            labeltextColor={
              errorMessage
                ? colors['lightTheme'].danger
                : colors['lightTheme'].textPrimary
            }
            setSelectedCountry={setSelectedCountry}
            selectedCountry={selectedCountry}
          />

          {errorMessage && (
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.mT5,
                { marginBottom: 60 },
              ]}
            >
              <Icon
                type={'antdesign'}
                name={'exclamationcircleo'}
                style={[{ color: colors['lightTheme'].red }, globalStyles.mR4]}
              />
              <Text
                style={[
                  globalStyles.alignSelfFlexStart,
                  globalStyles.ttHovesMedium13,
                  globalStyles.textAlignLeft,
                  { color: colors['lightTheme'].danger },
                ]}
              >
                {errorMessage}
              </Text>
            </View>
          )}
        </View>
      )}

      <GradientButton
        onPress={onGenerateOtp}
        text={Strings.GEN_OTP}
        disabled={
          isEmail
            ? isEmpty(loginVal)
            : isEmpty(loginVal) && loginVal?.length !== 10
        }
        isLoading={sendOTPApiRes?.isLoading}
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

const styles = StyleSheet.create({
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    height: 50,
    flex: 1,
    borderColor: colors['lightTheme'].grey75Opacity,
    paddingTop: 8,
  },
  digitStyle: {
    backgroundColor: colors['lightTheme'].transparent,
    width: 'auto',
    height: 'auto',
  },
});
