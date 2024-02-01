import { Text, TouchableOpacity, View } from 'react-native';
import React, { Ref } from 'react';
import _ from 'lodash';
import { OTPResponse, useSendOTPMutation } from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import {
  AnimatedTextInputRef,
  AppName,
  AuthErrorState,
  AuthErrorStateRefObject,
  InputKeyboardType,
} from '../types';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AnimatedTextInput, GradientButton } from '../common';
import { emailOrMobileValidate, emailOrMobileValueRequired } from '../helpers';
import { OtpLockMessage } from './otp-lock';
import { PoweredBy } from './powered-by';
import UltimateConfig from 'react-native-ultimate-config';

const MASK_NUM = '9999999999';
const MAX_LEN = 10;

const errorInitialState = {
  errorMessage: '',
  disabled: false,
  locked: { timeLeft: 0, uom: 'minutes' },
};

interface LoginScreenViewProps {
  navigation: any;
  route?: any;
  inviteNumberVerificationRequired?: boolean;
  mfaActivationRequired?: boolean;
  onOtpSuccessCustomNavigation?: (
    isMobile: boolean,
    mfaStatus: boolean
  ) => void;
  errorRef: Ref<AuthErrorStateRefObject>;
  showErrorModal: () => void;
}

export const LoginScreenView: React.FC<LoginScreenViewProps> = ({
  navigation,
  route,
  inviteNumberVerificationRequired = false,
  mfaActivationRequired = false,
  onOtpSuccessCustomNavigation,
  errorRef,
  showErrorModal,
}) => {
  const [inputIsMobileNumber, setInputIsMobileNumber] = React.useState(false);
  const [error, setError] = React.useState<AuthErrorState>(errorInitialState);
  const [isValid, setIsValid] = React.useState(false);
  const [post, response] = useSendOTPMutation();
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const [inputText, setInputText] = React.useState('');
  const internetState: NetInfoState = useNetInfo();

  const scrollViewRef = React.useRef<KeyboardAwareScrollView>(null);

  const setLockMessage = (time: number, uom: string, message: string) => {
    setError({
      locked: {
        timeLeft: time,
        uom: uom,
      },
      errorMessage: message,
      disabled: true,
    });
  };

  const onSendOtpSuccess = (
    otpResponse: OTPResponse,
    notAvailableChannel?: 'email' | 'mobile'
  ) => {
    if (otpResponse?.sendOtp) {
      const inputValue = inputRef.current.getTextValue();
      const isMobile = inputIsMobileNumber;
      const mfaStatus = response?.data?.mfaStatus;

      if (_.isUndefined(onOtpSuccessCustomNavigation)) {
        navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
          inputValue: inputIsMobileNumber ? `091${inputValue}` : inputValue,
          isMobile,
          mfaStatus,
          notAvailableChannel,
        });
      } else {
        onOtpSuccessCustomNavigation(isMobile, mfaStatus);
      }
    } else if (otpResponse?.message) {
      const { attemptsLeft, timeLeft, uom, message } = otpResponse;

      if (attemptsLeft === 0 && timeLeft) {
        setLockMessage(timeLeft, uom, message);
      } else {
        setLockMessage(0, 'minutes', message);
      }
    }
  };

  React.useEffect(() => {
    console.log(JSON.stringify(response), 'REPONSESS');
    if (response.isSuccess && response.data) {
      const { data } = response;
      const { mfaStatus, mobile, email, channel } = data;

      if (!mfaStatus) {
        if (
          inputIsMobileNumber &&
          !_.isUndefined(mobile) &&
          !_.isEmpty(mobile)
        ) {
          onSendOtpSuccess(mobile);
        } else if (!_.isUndefined(email) && !_.isEmpty(email)) {
          onSendOtpSuccess(email);
        }
      } else {
        const sendOtpMobile = channel.isPhoneAvailable && mobile?.sendOtp;
        const sendOtpEmail = channel.isEmailAvailable && email?.sendOtp;

        if (sendOtpMobile && sendOtpEmail) {
          onSendOtpSuccess(inputIsMobileNumber ? mobile : email);
        } else if (!channel.isEmailAvailable) {
          onSendOtpSuccess(mobile, 'email');
        } else if (!channel.isPhoneAvailable) {
          onSendOtpSuccess(email, 'mobile');
        } else {
          const res = inputIsMobileNumber ? mobile : email;
          setLockMessage(res?.timeLeft, res?.uom, res?.message);
        }
      }
    } else if (response.isError && response.error) {
      setError({
        ...error,
        //@ts-ignore
        errorMessage: response.error?.data?.message,
        disabled: true,
        showErrorModal: true,
      });
      showErrorModal();
    }
  }, [response]);

  React.useEffect(() => {
    if (!internetState.isConnected) {
      setError({
        ...error,
        errorMessage: Strings.CONNECTION_ERROR_OTP_FAILED,
        disabled: true,
      });
    } else {
      setError({
        ...error,
        errorMessage: '',
        disabled: false,
      });
    }
  }, [internetState]);

  React.useEffect(() => {
    if (route.params?.errorState) {
      setError(route.params?.errorState);
    }
  }, [route.params?.errorState]);

  const onSubmit = () => {
    if (inputRef.current.getTextValue()) {
      inputIsMobileNumber
        ? post({
            authChannel: 'mobile',
            mobile: `091${inputRef.current.getTextValue().toString()}`,
          })
        : post({
            authChannel: 'email',
            email: inputRef.current.getTextValue(),
          });
    }
  };

  React.useEffect(() => {
    const emailResponseText = response.originalArgs?.email;
    const mobileResponseText = response.originalArgs?.mobile;
    if (
      error.locked &&
      response.isSuccess &&
      inputText &&
      ((!_.isEmpty(mobileResponseText) &&
        mobileResponseText !== `${'091'}${inputText}`) ||
        (!_.isEmpty(emailResponseText) && emailResponseText !== inputText))
    ) {
      setError(errorInitialState);
    }
  }, [response, inputText]);

  const onDismissError = () => {
    setError({ ...errorInitialState, showErrorModal: false });
    inputRef.current?.onClear();
  };

  React.useImperativeHandle(errorRef, () => ({
    errorState: error,
    onDismissError,
  }));

  React.useEffect(() => {
    inputRef?.current?.onFocus();
  }, []);

  const handleKeyboardDidShow = () => {
    scrollViewRef.current?.scrollToEnd(true);
  };

  return (
    <KeyboardAwareScrollView
      ref={scrollViewRef}
      onKeyboardDidShow={handleKeyboardDidShow}
      style={[globalStyles.pH36]}
      contentContainerStyle={[
        globalStyles.flexColAlCenterJcSpaceArnd,
        globalStyles.gap24,
      ]}
      keyboardShouldPersistTaps={'handled'}
    >
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mT100]}>
        <SVGS.LogoWithName height={69} width={161} />
        <Text
          style={[
            globalStyles.poppinRegular12,
            globalStyles.mT10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.DIGITAL_SUPPLY_CHAIN}
        </Text>
      </View>
      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.poppinBold20,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.LOG_IN}
        </Text>
        <Text
          style={[
            globalStyles.poppinMedium12,
            globalStyles.mT4,
            globalStyles.mB24,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {Strings.ACCESS_X_CONNECT.replace(
            'X',
            UltimateConfig.APP === AppName.PHARMCONNECT
              ? Strings.PHARM_CONNECT
              : Strings.ZONO_DIGITAL
          )}
        </Text>
        <AnimatedTextInput
          ref={inputRef}
          value={
            route?.params?.mobileNumber
              ? route?.params?.mobileNumber.replace('091', '')
              : ''
          }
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
          mask={inputIsMobileNumber ? { mask: MASK_NUM } : undefined}
          maxLength={inputIsMobileNumber ? MAX_LEN : undefined}
          prefix={inputIsMobileNumber ? Strings.MOBILE_NUM_PREFIX : ''}
          containerStyle={[globalStyles.width100]}
          setInputText={setInputText}
          keyboardType={InputKeyboardType.EMAIL}
          disabled={error?.disabled}
        />
        <View style={[globalStyles.pV4]}>
          {!error?.showErrorModal &&
            error.errorMessage &&
            (error.locked?.timeLeft ? (
              <OtpLockMessage
                timeLeft={error.locked?.timeLeft}
                uom={error.locked?.uom}
                onFinish={() => {
                  setError({
                    ...error,
                    errorMessage: '',
                    disabled: false,
                  });
                }}
              />
            ) : (
              <View style={[globalStyles.flexColAlCenterJcCenter]}>
                <Text
                  style={[
                    globalStyles.poppinSemiBold14,
                    { color: colors['lightTheme'].darkRed },
                  ]}
                >
                  {error.errorMessage}
                </Text>
                <TouchableOpacity
                  onPress={() => {
                    setError(errorInitialState);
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
                        globalStyles.poppinBold14,
                        { color: colors['lightTheme'].textTertiary },
                      ]}
                    >
                      {Strings.DISMISS}
                    </Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ))}
        </View>
        <Text
          style={[
            globalStyles.poppinMedium12,
            globalStyles.pT10,
            globalStyles.textAlignCenter,
            globalStyles.mH20,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {Strings.FOUR_DIGIT_CODE}
        </Text>
      </View>
      <GradientButton
        onPress={onSubmit}
        text={Strings.GEN_OTP}
        disabled={!isValid || error.disabled}
        isLoading={response?.isLoading}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
      />
      <PoweredBy />
    </KeyboardAwareScrollView>
  );
};
