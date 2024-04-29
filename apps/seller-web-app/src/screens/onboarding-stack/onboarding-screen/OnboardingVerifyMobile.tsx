import React, { useContext, useEffect, useState } from 'react';
import { SVGS } from '@zonofi/seller-components';
import { isEmpty } from 'lodash';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import CountDown from 'react-native-countdown-component';
import Icon from 'react-native-easy-icon';
import {
  Button,
  Strings,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import {
  CodeField,
  Cursor,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {
  dispatch,
  getOtp,
  updateLoginTime,
  updateUserRoles,
  useAppSelector,
  useLazyGetUserPermissionsQuery,
  useTrackEventMutation,
  useVerifyOTPMutation,
  TrackEventType,
  useLazyGetUserPermissionsSignUpQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface OnboardingVerifyMobileProps {
  mobileNumber: string;
  onMobileVerified: (isLogin: boolean) => any;
  isLogin: boolean;
  onError: (errMsg: string) => any;
}

const CELL_COUNT = 4;
const RESEND_COUNTER_SECONDS = 120;

export const OnboardingVerifyMobile: React.FC<OnboardingVerifyMobileProps> = ({
  mobileNumber,
  onMobileVerified,
  isLogin,
  onError,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [value, setValue] = useState('');
  const [key, setKey] = useState(0);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [error, setError] = useState('');
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);

  const otpFromStore = useAppSelector(getOtp);

  const [verifyMobile, verifyMobileResponse] = useVerifyOTPMutation();
  const [trackEventAPI] = useTrackEventMutation();

  const [getUserPermissions] = useLazyGetUserPermissionsSignUpQuery();

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: value,
    setValue: setValue,
  });

  const onSubmit = () => {
    verifyMobile({
      authChannel: 'mobile',
      mobile: mobileNumber,
      otp: value,
      mfaStatus: false,
    });
  };

  useEffect(() => {
    const codearr = value?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [value]);

  useEffect(() => {
    if (otpFromStore) {
      setValue(otpFromStore);
    }
  }, [otpFromStore]);

  useEffect(() => {
    if (verifyMobileResponse?.isSuccess && verifyMobileResponse?.data) {
      if (isLogin) {
        console.log('islogin');
        !isEmpty(verifyMobileResponse?.data?.workspaceRoles) &&
          dispatch(updateUserRoles(verifyMobileResponse?.data?.workspaceRoles));
        dispatch(updateLoginTime(moment().valueOf()));
        if (
          verifyMobileResponse?.data?.role === null ||
          !['support', 'admin'].includes(verifyMobileResponse?.data?.role)
        ) {
          console.log('calling user permissions');
          getUserPermissions();
        }
        onMobileVerified(isLogin);
      } else {
        onMobileVerified(false);
      }
    } else if (verifyMobileResponse?.isError) {
      onError((verifyMobileResponse?.error as any)?.data?.message);
    }
  }, [verifyMobileResponse]);

  return (
    <View style={styles.root}>
      <Image
        source={{
          uri: SVGS.OTPIcon,
        }}
        style={[
          {
            height: 80,
            width: 80,
          },
        ]}
      />
      <View style={styles.message}>
        <Text
          style={[
            styles.heading,
            { ...theme.fontConfig.bold, color: colors.eerieBlack.teritiary },
          ]}
        >
          Verify Mobile Number
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.opacity40 },
          ]}
        >
          {Strings.WE_SENT_CODE_ON}
        </Text>
        <Text style={styles.phoneNumber}>
          {'+91 ' + mobileNumber?.slice(3)}
        </Text>
        <Text
          style={[
            styles.info,
            { ...theme.fontConfig.regular, color: colors.eerieBlack.opacity40 },
          ]}
        >
          {Strings.AADHAR_OTP_TEXT}
        </Text>
      </View>
      <View style={styles.input}>
        <CodeField
          {...props}
          value={value}
          onChangeText={(code: string) => {
            setValue(numberRegexCheck(code));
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
                !isEmpty(false) && {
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
        <View style={[styles.resendOtp]}>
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
                  setValue('');
                }}
                separatorStyle={styles.seperatorStyle}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />
            }{' '}
          </Text>
          <TouchableOpacity
            onPress={() => {
              setResendCodeEnabled(false);
              //   resendOTPInput();
              setError(
                // verifyUserResponse?.data?.loginAttemptsLeftmessage ??
                ''
              );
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
      <Button
        disabled={isOTPInputEmpty || locked}
        variant={!isOTPInputEmpty && !locked ? 'gradient' : 'plain'}
        gradientColors={Object.values(theme.gradientButton)}
        text={verifyMobileResponse?.isLoading ? 'Please Wait...' : 'Verify'}
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonOuter}
        textStyle={[
          styles.buttonText,
          {
            color:
              !isOTPInputEmpty && !locked
                ? colors.white.color
                : colors.gray.primary,
          },
        ]}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    backgroundColor: colors.white.color,
    // @ts-ignore
    paddingHorizontal: '6rem',
    paddingVertical: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  message: {
    marginBottom: 30,
    width: '90%',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
  },
  heading: {
    fontSize: 20,
    marginVertical: 30,
  },
  info: {
    fontSize: 12,
    marginBottom: 10,
  },
  phoneNumber: {
    fontSize: 24,
    marginBottom: 10,
  },
  input: {
    // @ts-ignore
    marginBottom: '3rem',
  },
  codeFieldRoot: {
    marginBottom: 10,
  },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.eerieBlack.teritiary,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.lavenderGray.color,
    fontSize: 26,
    lineHeight: 68,
    ...fontConfig.default.barlowSemiBold,
  },
  focusCell: {
    borderColor: colors.indigo.color,
  },
  resendOtp: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  expireText: {
    fontSize: 14,
    display: 'flex',
    color: colors.manatee.color,
    textAlign: 'center',
    ...fontConfig.default.segoeRegular,
  },
  resendCodeText: {
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  resendCodeAlignment: { flexDirection: 'row', justifyContent: 'center' },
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
  buttonOuter: {
    width: '100%',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  error: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.venetianRed.color,
    textAlign: 'center',
  },
});
