import React, { useEffect, useMemo, useState } from 'react';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import CountDown from 'react-native-countdown-component';
import Icon from 'react-native-easy-icon';
import {
  getEmailOtp,
  getOtp,
  useAppSelector,
  useResendOTPMutation,
} from '@zonofi/seller-rtk-store';
import { OtpLockMessage } from './otp-lock';
import { VerifyOtpButton } from './verify-otp-button';
import { AuthErrorState, AuthState } from '../types';
import { Text } from '../common';

interface OtpCodeFieldProps {
  mfaStatus: boolean;
  authState: AuthState;
  setAuthState: (val: AuthState) => void;
  navigation: any;
  onVerifyOtpSuccessCustomNavigation?: () => void;
  forPrincipalInvite?: boolean;
  addNewChannel?: boolean;
}

const CELL_COUNT = 4;

export const OtpCodeField: React.FC<OtpCodeFieldProps> = ({
  mfaStatus,
  authState,
  setAuthState,
  navigation,
  onVerifyOtpSuccessCustomNavigation,
  forPrincipalInvite = false,
  addNewChannel = false,
}) => {
  const { channel, inputValue, otp } = authState;
  const displayTexts = useMemo(() => {
    if (mfaStatus && !addNewChannel) {
      return {
        sent_otp_on: `${Strings.WE_SENT_FOUR_DIGIT_VIA}`.replace(
          'X',
          `${channel === 'mobile' ? 'phone' : 'email'}`
        ),
        inputValue: maskText(inputValue, channel),
      };
    } else {
      return {
        sent_otp_on: Strings.WE_SENT_FOUR_DIGIT_VIA.replace('X', `${'SMS'}`),
        inputValue:
          channel === 'mobile' ? maskText(inputValue, channel) : inputValue,
      };
    }
  }, [mfaStatus, channel]);

  const [timerKey, setTimerKey] = useState(0);

  const [error, setError] = useState<AuthErrorState>({
    errorMessage: '',
    disabled: false,
    resendCode: false,
  });

  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });

  const storeOTP = useAppSelector(getOtp);
  const storeOTPEmail = useAppSelector(getEmailOtp);
  const [resendOtp, resendOtpResponse] = useResendOTPMutation();

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const setOtp = (otp: string) => {
    setAuthState({ ...authState, otp: otp });
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: authState.otp,
    setValue: (text) => {
      setOtp(text);
    },
  });

  const navigateToLoginScreen = () => {
    navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN);
  };

  React.useEffect(() => {
    if (channel === 'mobile' && storeOTP) {
      setOtp(storeOTP);
    } else if (storeOTPEmail) {
      setOtp(storeOTPEmail);
    }
  }, [storeOTP, storeOTPEmail, channel]);

  React.useEffect(() => {
    const codearr = otp?.split('');
    if (
      codearr?.length === 4 &&
      !error?.errorMessage?.toLowerCase()?.includes('attempts')
    ) {
      setError({
        ...error,
        errorMessage: '',
        disabled: false,
      });
    } else if (
      !error.locked &&
      codearr?.length < 4 &&
      !error?.errorMessage?.toLowerCase()?.includes('invalid')
    ) {
      setError({
        ...error,
        errorMessage: Strings.OTP_VALIDATION,
        disabled: true,
      });
    }
  }, [otp]);

  const resendOTPInput = () => {
    const payload = { authChannel: channel };
    if (channel === 'email') {
      resendOtp({ ...payload, email: inputValue });
    } else {
      resendOtp({
        ...payload,
        mobile: inputValue,
      });
    }
  };

  useEffect(() => {
    if (resendOtpResponse.isSuccess && resendOtpResponse.data) {
      if (resendOtpResponse.data.sendOtp) {
        setOtp(resendOtpResponse?.data?.otp?.toString());
        setError({
          ...error,
          errorMessage: resendOtpResponse?.data?.message,
          disabled: false,
          resendCode: false,
        });
        setTimerKey((prev) => prev + 1);
      } else {
        const resendAttemptsLeft = resendOtpResponse.data.resendAttemptsLeft;
        const message = resendOtpResponse.data.message;
        const timeLeft = resendOtpResponse.data.timeLeft;
        const uom = resendOtpResponse.data.uom;
        if (message) {
          setError({ ...error, errorMessage: message });
          if (resendAttemptsLeft === 0 && timeLeft) {
            setOtp('');
            setError({
              ...error,
              resendCode: false,
              locked: { timeLeft, uom },
            });
            setTimerKey((prev) => prev + 1);
          }
        }
      }
    } else if (resendOtpResponse.isError) {
      setError({
        ...error,
        errorMessage: (resendOtpResponse?.error as any)?.data?.message,
      });
    }
  }, [resendOtpResponse]);

  useEffect(() => {
    if (authState.firstVerified) {
      setTimerKey((prev) => prev + 1);
      setError({ ...error, errorMessage: '' });
    }
  }, [authState.firstVerified]);

  return (
    <React.Fragment>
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
            {channel === 'mobile'
              ? `${Strings.MOBILE_NUM_PREFIX} ${displayTexts?.inputValue}`
              : displayTexts.inputValue}
          </Text>

          {error?.errorMessage && (
            <Icon
              name="edit-2"
              color={colors['lightTheme'].grey87Opacity}
              style={[globalStyles.mT6]}
              size={14}
              onPress={navigateToLoginScreen}
              type="feather"
            />
          )}
        </View>
        <CodeField
          {...props}
          ref={ref}
          value={otp}
          onChangeText={(code: string) => {
            setOtp(numberRegexCheck(code));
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
                error?.disabled && {
                  borderColor: colors['lightTheme'].darkRed,
                },
                { marginLeft: index === 0 ? 0 : 10 },
              ]}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
        <View
          style={[error?.errorMessage ? globalStyles.pV10 : globalStyles.pT10]}
        >
          {error?.errorMessage &&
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
                {error?.errorMessage}
              </Text>
            ))}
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
            {
              //@ts-ignore
              <CountDown
                key={timerKey}
                until={error?.locked?.timeLeft ? 0 : 120}
                digitStyle={styles.digitStyle}
                digitTxtStyle={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].textSecondary },
                ]}
                onFinish={() => {
                  if (!error?.disabled && !error?.locked?.timeLeft) {
                    setError({
                      ...error,
                      resendCode: true,
                    });
                  }
                  setOtp('');
                }}
                separatorStyle={[
                  globalStyles.ttHovesRegular10,
                  {
                    color: colors['lightTheme'].grey,
                    marginTop: 2,
                  },
                ]}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />
            }
          </View>
          <TouchableOpacity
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
          </TouchableOpacity>
        </View>
      </View>
      <VerifyOtpButton
        mfaStatus={mfaStatus}
        authState={authState}
        setAuthState={setAuthState}
        error={error}
        setError={setError}
        navigation={navigation}
        onVerifyOtpSuccessCustomNavigation={onVerifyOtpSuccessCustomNavigation}
        forPrincipalInvite={forPrincipalInvite}
      />
    </React.Fragment>
  );
};

const maskText = (value: string, type: string) => {
  if (type === 'email') {
    const index = value.indexOf('@');
    const maskedPart = '*'.repeat(index - 1);
    const maskedValue = value[0] + maskedPart + value.slice(index);
    return maskedValue;
  } else {
    const tempVal = value.slice(3);
    const maskedPart = 'x'.repeat(tempVal.length - 4);
    const maskedValue = tempVal.slice(0, 1) + maskedPart + tempVal.slice(-3);
    return maskedValue;
  }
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
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
});
