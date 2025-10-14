import React, { Ref } from 'react';
import { TouchableOpacity, View } from 'react-native';
import _ from 'lodash';
import {
  AuthChannel,
  OTPResponseMobile,
  SendOTPResponse,
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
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
import { AnimatedTextInput, GradientButton, Text } from '../common';
import { OtpLockMessage } from './otp-lock';
import { PoweredBy } from './powered-by';
import {
  ValidationRule,
  valueRequired,
  emailOrMobileValidate,
  ERROR_MESSAGES,
  onlyDigits,
} from '@zonofi/common';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { AuthStackParamList } from '../navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Strings } from '../locales';

const MAX_LEN = 10;

const errorInitialState = {
  errorMessage: '',
  disabled: false,
  locked: { timeLeft: 0, uom: 'minutes' },
};

interface LoginScreenViewProps {
  errorRef?: Ref<AuthErrorStateRefObject>;
}

export const LoginScreenView: React.FC<LoginScreenViewProps> = ({
  errorRef,
}) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const route = useRoute<RouteProp<AuthStackParamList, 'LoginScreen'>>();
  const [inputIsMobileNumber, setInputIsMobileNumber] = React.useState(false);
  const [error, setError] = React.useState<AuthErrorState>(errorInitialState);
  const [isValid, setIsValid] = React.useState(false);
  const [post, response] = useSendOTPMutation();
  const inputRef = React.useRef<AnimatedTextInputRef>(null);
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
    otpResponse: SendOTPResponse | OTPResponseMobile,
    notAvailableChannel?: AuthChannel
  ) => {
    if (otpResponse?.sendOtp) {
      const inputValue = inputRef?.current?.getTextValue();
      const isMobile = inputIsMobileNumber;
      const mfaStatus = response?.data?.mfaStatus;

      navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
        inputValue: inputIsMobileNumber ? `091${inputValue}` : inputValue,
        isMobile,
        mfaStatus,
        notAvailableChannel,
      });
    } else if (otpResponse?.message) {
      if (
        otpResponse.message.includes('Sorry') &&
        otpResponse.message.includes('sign-up')
      ) {
        setError({
          ...errorInitialState,
          errorMessage: otpResponse.message,
          disabled: true,
        });
      } else {
        const { attemptsLeft, timeLeft, uom, message } = otpResponse;

        if (attemptsLeft === 0 && timeLeft) {
          setLockMessage(timeLeft, String(uom), message);
        } else {
          setLockMessage(0, 'minutes', message);
        }
      }
    }
  };

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      const { data } = response;
      const { mfaStatus, mobile, email, channel, message } = data;

      if (message) {
        onSendOtpSuccess(data);
        return;
      }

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
      const isNetworkError =
        //@ts-ignore
        response.error?.error === Strings.NETWORK_ERROR;

      setError({
        ...error,
        errorMessage: isNetworkError
          ? Strings.CONNECTION_ERROR_OTP_FAILED
          : Strings.SOMETHING_WENT_WRONG,
        disabled: true,
      });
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
    if (inputRef?.current?.getTextValue()) {
      inputIsMobileNumber
        ? post({
            authChannel: 'mobile',
            mobile: `091${inputRef?.current?.getTextValue().toString()}`,
            isSelfOnboarding: false,
          })
        : post({
            authChannel: 'email',
            email: inputRef?.current?.getTextValue(),
            isSelfOnboarding: false,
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
        mobileResponseText !== `091${inputText}`) ||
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
        <SVGS.LogoWithName height={70} width={110} />
      </View>
      <View
        style={[
          globalStyles.alignSelfFlexStart,
          error.errorMessage ? globalStyles.mB20 : globalStyles.mB80,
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
          onChangeText={(text) => {
            setError(errorInitialState);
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
          containerStyle={[globalStyles.width100, globalStyles.height50]}
          setInputText={setInputText}
          keyboardType={InputKeyboardType.EMAIL}
          disabled={error?.disabled}
          errorTextStyle={[
            globalStyles.alignSelfFlexStart,
            globalStyles.ttHovesMedium12,
            globalStyles.textAlignLeft,
            { color: colors['lightTheme'].danger },
          ]}
          validateInput={inputIsMobileNumber ? onlyDigits : undefined}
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
                    globalStyles.ttHovesDemiBold14,
                    globalStyles.mV5,
                    { color: colors['lightTheme'].danger },
                  ]}
                >
                  {error.errorMessage}
                </Text>
                {error.errorMessage !== Strings.CONNECTION_ERROR_OTP_FAILED && (
                  <TouchableOpacity
                    onPress={() => {
                      setInputText('');
                      inputRef.current?.onClear();
                      setError(errorInitialState);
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
                        globalStyles.borderRd6,
                        globalStyles.p8,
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
        disabled={!isValid || error.disabled || !inputText.trim()}
        isLoading={response?.isLoading}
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
