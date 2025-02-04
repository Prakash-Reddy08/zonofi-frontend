import { Strings, colors, fontConfig } from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CodeField, Cursor } from 'react-native-confirmation-code-field';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import CountDown from 'react-native-countdown-component';
import Icon from 'react-native-easy-icon';

interface EditCodeFieldProps {
  codeFieldProps: any;
  ref: React.MutableRefObject<any>;
  isMobile: boolean;
  otp: string;
  setOtp: (value: string) => void;
  CELL_COUNT: number;
  numberRegexCheck: (code: string) => any;
  getCellOnLayoutHandler: any;
  contact: string;
  error: string;
  locked: boolean;
  timeLeft: { time: number; uom: string };
  setError: (value: any) => void;
  setLocked: (value: any) => void;
  key: number;
  setResendCodeEnabled: (value: boolean) => void;
  resendOTPInput: any;
  loginAttemptsLeftmessage: string;
  resendCodeEnabled: boolean;
}

const RESEND_COUNTER_SECONDS = 120;

export const EditCodeField: React.FC<EditCodeFieldProps> = ({
  codeFieldProps,
  ref,
  isMobile,
  otp,
  setOtp,
  CELL_COUNT,
  numberRegexCheck,
  getCellOnLayoutHandler,
  contact,
  error,
  locked,
  timeLeft,
  setError,
  setLocked,
  key,
  setResendCodeEnabled,
  resendOTPInput,
  loginAttemptsLeftmessage,
  resendCodeEnabled,
}) => {
  const animationClass = 'fade-in-bottom';
  const formatNumber = (mobileNumber: string) => {
    return (
      Strings.MOBILE_PREFIX +
      ' ' +
      mobileNumber?.slice(0, 3) +
      '*'.repeat(2) +
      ' ' +
      '*'.repeat(4) +
      mobileNumber?.slice(-1)
    );
  };
  const formatEmail = (email: string) => {
    let username = email?.split('@')[0];
    if (username?.length > 3) {
      return (
        username.slice(0, 1) +
        '*'.repeat(username?.length - 3) +
        username.slice(-2) +
        email.slice(email.indexOf('@'))
      );
    }
    return email;
  };
  return (
    <>
      <div
        className={animationClass}
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          display: 'flex',
        }}
      >
        <View>
          <Text style={[styles.regular14]}>
            {`Sent to: `}
            <Text style={[styles.regular14SemiBold]}>
              {isMobile ? formatNumber(contact) : formatEmail(contact)}
            </Text>
          </Text>
          <CodeField
            {...codeFieldProps}
            ref={ref}
            value={otp}
            onChangeText={(code: string) => {
              setOtp(numberRegexCheck(code));
            }}
            cellCount={CELL_COUNT}
            rootStyle={styles.codeFieldRoot}
            keyboardType="number-pad"
            textContentType="oneTimeCode"
            renderCell={({ index, symbol, isFocused }) => (
              <Text
                key={index}
                style={[
                  styles.cell,
                  isFocused && styles.focusCell,
                  !_.isEmpty(null) && {
                    borderColor: colors.venetianRed.color,
                  },
                  { marginLeft: index === 0 ? 0 : 10 },
                ]}
                onLayout={getCellOnLayoutHandler(index)}
              >
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            )}
          />
          <View style={[styles.rowCenter, { justifyContent: 'space-between' }]}>
            <View style={styles.rowCenter}>
              <Text style={styles.expireText}>
                {`${Strings.RESEND_OTP_IN} `}
                {
                  // @ts-ignore
                  <CountDown
                    key={key}
                    until={locked ? 0 : RESEND_COUNTER_SECONDS}
                    // @ts-ignore
                    digitStyle={styles.digitBackgroundStyle}
                    digitTxtStyle={styles.digitTextStyle}
                    onFinish={() => {
                      if (!locked) {
                        setResendCodeEnabled(true);
                      }
                      setOtp('');
                    }}
                    separatorStyle={styles.seperatorStyle}
                    timeToShow={['M', 'S']}
                    showSeparator
                    timeLabels={{ m: '', s: '' }}
                  />
                }{' '}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                setResendCodeEnabled(false);
                resendOTPInput();
                setError(loginAttemptsLeftmessage ?? '');
              }}
              style={styles.resendCodeAlignment}
              disabled={!resendCodeEnabled}
            >
              <Text
                style={[
                  styles.resendCodeText,
                  {
                    color: resendCodeEnabled
                      ? colors.apple.color
                      : colors.gray.primary,
                  },
                ]}
              >
                {Strings.RESEND_OTP}
              </Text>
              <Icon
                name="reload"
                color={
                  resendCodeEnabled ? colors.apple.color : colors.gray.primary
                }
                size={18}
                type="material-community"
              />
            </TouchableOpacity>
          </View>
        </View>
      </div>
      <View style={[styles.center]}>
        {locked ? (
          <OtpLockMessage
            error={error}
            timeLeft={timeLeft.time}
            uom={timeLeft.uom}
            onClearError={() => {
              setError('');
              setLocked(false);
            }}
          />
        ) : !_.isEmpty(error) ? (
          <Text style={styles.error}>{error}</Text>
        ) : null}
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  codeFieldRoot: {
    marginVertical: hp(1),
  },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.eerieBlack.teritiary,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.lavenderGray.color,
    fontSize: 28,
    lineHeight: 68,
    ...fontConfig.default.segoeBold,
  },
  center: {
    alignItems: 'center',
    paddingVertical: hp(1),
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  focusCell: {
    borderColor: colors.indigo.color,
  },
  regular16: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.eerieBlack.teritiary,
    lineHeight: 20,
  },
  regular14Light: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  error: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.venetianRed.color,
    textAlign: 'center',
    paddingVertical: hp(1),
  },
  editButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginHorizontal: 5,
    borderRadius: 4,
  },
  editbuttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 12,
    letterSpacing: 1.2,
    lineHeight: 20,
    color: colors.white.color,
  },
  resendCodeText: {
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  resendCodeAlignment: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  seperatorStyle: {
    color: colors.eerieBlack.teritiary,
    marginTop: -4,
  },
  expireText: {
    fontSize: 14,
    color: colors.manatee.color,
    textAlign: 'center',
    ...fontConfig.default.segoeRegular,
  },
  regular14SemiBold: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeSemiBold,
    color: colors.black.color,
  },
});
