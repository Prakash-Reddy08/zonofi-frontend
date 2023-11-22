import { Text, TouchableOpacity, View } from 'react-native';

import React from 'react';
import _ from 'lodash';
import { OTPResponse, useSendOTPMutation } from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import { NetInfoState, useNetInfo } from '@react-native-community/netinfo';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { NavigationProp } from '@react-navigation/native';
import {
  AnimatedTextInputRef,
  AuthErrorState,
  InputKeyboardType,
} from '../types';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { AnimatedTextInput } from '../common';
import { emailOrMobileValidate, emailOrMobileValueRequired } from '../helpers';
import { OtpLockMessage } from './otp-lock';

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
}

export const LoginScreenView: React.FC<LoginScreenViewProps> = ({
  navigation,
  route,
  inviteNumberVerificationRequired = false,
  mfaActivationRequired = false,
  onOtpSuccessCustomNavigation,
}) => {
  const [inputIsMobileNumber, setInputIsMobileNumber] = React.useState(false);
  const [error, setError] = React.useState<AuthErrorState>(errorInitialState);
  const [isValid, setIsValid] = React.useState(false);
  const [post, response] = useSendOTPMutation();
  const inputRef = React.useRef<AnimatedTextInputRef>();
  const [inputText, setInputText] = React.useState('');
  const internetState: NetInfoState = useNetInfo();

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

  const onSendOtpSuccess = (otpResponse: OTPResponse) => {
    console.log(inputRef.current.getTextValue(), 'GETTT');
    if (otpResponse?.sendOtp) {
      console.log('IT SHGOUDL COME HERE');
      const inputValue = inputRef.current.getTextValue();
      const isMobile = inputIsMobileNumber;
      const mfaStatus = response?.data?.mfaStatus;

      if (_.isUndefined(onOtpSuccessCustomNavigation)) {
        navigation.navigate(ZONOAPPROUTES.OTP_SCREEN, {
          inputValue,
          isMobile,
          mfaStatus,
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
    if (response.isSuccess && response.data) {
      const { data } = response;
      const { mfaStatus, mobile, email } = data;

      if (!mfaStatus) {
        if (
          inputIsMobileNumber &&
          !_.isUndefined(mobile) &&
          !_.isEmpty(mobile)
        ) {
          onSendOtpSuccess(mobile);
        } else if (!_.isUndefined(email) && !_.isEmpty(email)) {
          onSendOtpSuccess(email);
        } else if (
          _.isUndefined(mobile) ||
          _.isEmpty(mobile) ||
          _.isUndefined(email) ||
          _.isEmpty(email)
        ) {
          setError({
            errorMessage: Strings.MFA_CANNOT_LOGIN,
            disabled: true,
          });
        }
      } else {
        const sendOtpMobile = mobile?.sendOtp;
        const sendOtpEmail = email?.sendOtp;

        if (sendOtpMobile && sendOtpEmail) {
          onSendOtpSuccess(inputIsMobileNumber ? mobile : email);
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

  return (
    <LinearGradient
      colors={['white', '#CED8FF']}
      start={{ x: 0, y: 0.4 }}
      end={{ x: 0, y: 0 }}
      style={{ flex: 1 }}
    >
      <KeyboardAwareScrollView
        style={[
          globalStyles.pH16,
          // { backgroundColor: colors['lightTheme'].secondary },
        ]}
        contentContainerStyle={[
          globalStyles.flexColAlCenterJcSpaceArnd,
          globalStyles.gap24,
        ]}
      >
        <View
          style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mT100]}
        >
          <SVGS.PharmConnectLogoWithName height={69} width={161} />
          <Text
            style={[
              globalStyles.poppinRegular12,
              globalStyles.mT10,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.REAL_TIME_INFO}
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
            {Strings.ACCESS_PHARMA_CONNECT}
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
            validationRules={[
              emailOrMobileValueRequired,
              emailOrMobileValidate,
            ]}
            mask={inputIsMobileNumber ? { mask: MASK_NUM } : undefined}
            maxLength={inputIsMobileNumber ? MAX_LEN : undefined}
            prefix={inputIsMobileNumber ? Strings.MOBILE_NUM_PREFIX : ''}
            containerStyle={[globalStyles.width100]}
            setInputText={setInputText}
            keyboardType={InputKeyboardType.EMAIL}
            disabled={error?.disabled}
          />
          <Text
            style={[
              globalStyles.poppinMedium12,
              globalStyles.pT10,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {Strings.FOUR_DIGIT_CODE}
          </Text>
        </View>

        <TouchableOpacity
          onPress={onSubmit}
          disabled={!isValid || error.disabled}
          style={[
            globalStyles.alignSelfStretch,
            { opacity: !isValid || error?.disabled ? 0.6 : 1 },
          ]}
        >
          <LinearGradient
            colors={[
              colors['lightTheme'].steelBlue,
              colors['lightTheme'].japaneseIndigo,
            ]}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 1 }}
            style={[
              globalStyles.alignItemsCenter,
              globalStyles.borderRd8,
              globalStyles.pV16,
            ]}
          >
            {response.isLoading ? (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].white}
              />
            ) : (
              <Text
                style={[
                  globalStyles.poppinBold16,
                  { color: colors['lightTheme'].textTertiary },
                ]}
              >
                {Strings.GEN_OTP}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <View>
          {error.errorMessage &&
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
                    colors={[
                      colors['lightTheme'].steelBlue,
                      colors['lightTheme'].japaneseIndigo,
                    ]}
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
        <View style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}>
          <Text
            style={[
              globalStyles.poppinRegular10,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {Strings.POWERED_BY}
          </Text>
          <SVGS.PharmarackHorizontal height={80} width={80} />
        </View>
      </KeyboardAwareScrollView>
    </LinearGradient>
  );
};
