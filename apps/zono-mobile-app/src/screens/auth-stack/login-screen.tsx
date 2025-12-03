import React from 'react';
import { View } from 'react-native';
import {
  AnimatedTextInputRef,
  AuthStackParamList,
  SVGS,
  ScreenWrapper,
  Strings,
  colors,
  globalStyles,
  useAuthScreen,
  useBackPressExitApp,
  GradientButton,
  AuthStackNavProps,
  PoweredBy,
  LoginScreenView,
  OtpScreenView,
} from '@zonofi/zono-app';
import { RouteProp, useRoute } from '@react-navigation/native';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useLogin } from '@zonofi/auth/login/hooks/use-login';
import { digitCounts } from '@zonofi/i18n';
import { isEmpty } from 'lodash';

const numberRegexCheck = (otpCode: string) => {
  const numbers = otpCode.match(/\d+/g);
  const validCode = Array.isArray(numbers) ? numbers.join('') : '';
  return validCode;
};

export const LoginScreen: React.FC<AuthStackNavProps<'LoginScreen'>> = () => {
  // backpress to exit app
  useBackPressExitApp();

  const route = useRoute<RouteProp<AuthStackParamList, 'LoginScreen'>>();
  const inputRef = React.useRef<AnimatedTextInputRef>(null);
  const internetState: NetInfoState = useNetInfo();

  const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);

  React.useEffect(() => {
    inputRef?.current?.onFocus();
  }, []);

  const handleKeyboardDidShow = () => {
    scrollViewRef.current?.scrollToEnd(true);
  };

  const {
    emailOtp,
    mobileOtp,
    sendOTPApiReq,
    sendOTPApiRes,
    resendOTPApiReq,
    resendOTPApiRes,
    verifyOTPApiReq,
    verifyOTPApiRes,
    onVerifyOTPPress,
    allAPILoading,
  } = useAuthScreen();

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
    resendEnabled,
    errorMessage,
    resendOTPInput,
    setErrorMessage,
    inputErrors,
    validateInput,
    selectedCountry,
    setSelectedCountry,
  } = useLogin({
    emailOtp,
    mobileOtp,
    onVerifyOtpSuccess: onVerifyOTPPress,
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

  return (
    <ScreenWrapper backgroundColor={colors['lightTheme'].white}>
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
          // OTP View
          <OtpScreenView
            errorMessage={errorMessage}
            loginVal={loginVal}
            otpToLogin={otpToLogin}
            setOtpToLogin={setOtpToLogin}
            onChangeText={(code: string) => {
              setOtpToLogin(numberRegexCheck(code));
            }}
            isEmail={isEmail}
            onEditLoginVal={() => {
              setShowOtpInput(false);
              setErrorMessage('');
            }}
            timer={timer}
            isResendEnabled={resendEnabled}
            onResendOTPInput={resendOTPInput}
          />
        ) : (
          // Login View
          <LoginScreenView
            errorMessage={errorMessage}
            loginVal={loginVal}
            setLoginVal={setLoginVal}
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
            isEmail={isEmail}
            isLoginDisable={inputErrors?.isError}
            selectedCountry={selectedCountry}
            setSelectedCountry={setSelectedCountry}
          />
        )}

        <GradientButton
          onPress={showOtpInput ? onVerifyOtp : onGenerateOtp}
          text={showOtpInput ? Strings.LOG_IN : Strings.GEN_OTP}
          disabled={
            showOtpInput
              ? isEmpty(otpToLogin) || verifyOTPApiRes?.isLoading
              : isEmail
                ? isEmpty(loginVal)
                : loginVal?.length !== digitCounts[selectedCountry?.code || '']
          }
          isLoading={
            showOtpInput
              ? verifyOTPApiRes?.isLoading || allAPILoading
              : sendOTPApiRes?.isLoading
          }
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          containerStyle={[
            globalStyles.alignItemsCenter,
            globalStyles.borderRd10,
            globalStyles.pV16,
          ]}
        />
        <PoweredBy />
      </KeyboardAwareScrollView>
    </ScreenWrapper>
  );
};
