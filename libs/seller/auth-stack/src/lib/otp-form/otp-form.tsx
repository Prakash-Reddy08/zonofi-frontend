import { Strings } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Button, colors, fontConfig } from '@zonofi/shared';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Icon from 'react-native-easy-icon';
import CountDown from 'react-native-countdown-component';
import _ from 'lodash';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  authenticate,
  dispatch,
  getCustomerInvite,
  getOtp,
  getUser,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useSendOTPMutation,
  useUserSendOtpMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface OtpFormProps {
  value: string;
  isMobile?: boolean;
  navigate: () => void;
  navigateToLogin?: (state: boolean) => void;
  navigateToAddMobile?: (val: string) => void;
}

const TIMEOUT = 30;
const CELL_COUNT = 4;

export const OtpForm: React.FC<OtpFormProps> = ({
  value,
  isMobile = true,
  navigate,
  navigateToLogin,
  navigateToAddMobile,
}) => {
  const [otp, setOtp] = useState('');
  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [isValid, setIsValid] = useState(true);
  const [verifyUser, verifyUserResponse] = useVerifyOTPMutation();
  const [sendOtp, sendOTPResponse] = useSendOTPMutation();
  const otpFromStore = useAppSelector(getOtp);
  const [error, setError] = useState('');
  const [key, setKey] = useState(0);
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const invite = useAppSelector(getCustomerInvite);
  const customerMobile = invite?.isMobile ?? true;
  const [sendUserOtp, sendUserOTPResponse] = useUserSendOtpMutation();
  const userId = useAppSelector(getUser).id;

  useEffect(() => {
    if (otpFromStore) {
      setOtp(otpFromStore);
    }
  }, [otpFromStore]);

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  useEffect(() => {
    const codearr = otp?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [otp]);

  useEffect(() => {
    if (verifyUserResponse.isSuccess && verifyUserResponse.data) {
      if (
        verifyUserResponse.data.alertMessage &&
        verifyUserResponse.data.alertMessage === Strings.INVALID_OTP &&
        verifyUserResponse.data.attemptsLeft
      ) {
        setError(Strings.INVALID_OTP);
      } else {
        if (!isMobile && !customerMobile) {
          navigateToAddMobile && navigateToAddMobile(value);
        } else {
          fetchWorkspaces();
        }
      }
    } else if (
      verifyUserResponse.isError &&
      //@ts-ignore
      verifyUserResponse.error.status === 422 &&
      //@ts-ignore
      verifyUserResponse.error.data &&
      //@ts-ignore
      verifyUserResponse.error.data.message.message ===
        Strings.ACCOUNT_LOCKED_RESPONSE
    ) {
      setIsValid(false);
    } else if (verifyUserResponse.isError) {
      //@ts-ignore
      setError(verifyUserResponse.error.data.message.message);
    }
  }, [verifyUserResponse]);

  const resendOTPInput = () => {
    isMobile
      ? customerMobile
        ? sendOtp({ authChannel: 'mobile', mobile: `091${value}` })
        : sendUserOtp({
            authChannel: 'mobile',
            mobile: `091${value}`,
            userId: userId,
          })
      : sendOtp({ authChannel: 'email', email: value });
    setOtp('');
    setKey(key + 1);
  };

  useEffect(() => {
    if (
      sendOTPResponse?.isSuccess &&
      sendOTPResponse?.data &&
      sendOTPResponse?.data?.message === Strings.OTP_MAX_LIMIT_MSG
    ) {
      setError(sendOTPResponse?.data?.message ?? '');
    }
    if (
      sendUserOTPResponse?.isSuccess &&
      sendUserOTPResponse?.data &&
      sendUserOTPResponse?.data?.message === Strings.OTP_MAX_LIMIT_MSG
    ) {
      setError(sendUserOTPResponse?.data?.message ?? '');
    }
  }, [sendOTPResponse, sendUserOTPResponse]);

  useEffect(() => {
    if (workspaces.isSuccess && workspaces.data) {
      if (!_.isEmpty(workspaces.data)) {
        dispatch(authenticate());
      } else {
        navigate();
      }
    }
  }, [workspaces]);

  const onSubmit = () => {
    isMobile
      ? verifyUser({
          authChannel: 'mobile',
          mobile: `091${value}`,
          otp: otp,
        })
      : verifyUser({ authChannel: 'email', email: value, otp: otp });
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          <img src={Z_SVGS.PharmarackVertical} />
        </View>
        <View style={styles.center}>
          <Text style={styles.regular16}>
            {`Get Real Time Information On Orders`}
          </Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.regular14Light}>{Strings.WE_SENT_CODE_ON}</Text>
          <Text style={styles.regular24}>
            {isMobile ? `${Strings.MOBILE_PREFIX} ${value}` : value}
          </Text>
          <Text style={styles.regular14Light}>
            {Strings.ENTER_4_DIGIT_CODE}
          </Text>
        </View>
        <CodeField
          {...props}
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
                !_.isEmpty(error) && { borderColor: colors.venetianRed.color },
                { marginLeft: index === 0 ? 0 : 10 },
              ]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
        {!_.isEmpty(error) && (
          <View style={styles.center}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
        <View
          style={[
            styles.rowCenter,
            { justifyContent: 'space-between', width: wp(25) },
          ]}
        >
          <View style={styles.rowCenter}>
            <Text style={styles.expireText}>{Strings.RESEND_OTP}</Text>
            <CountDown
              key={key}
              until={TIMEOUT}
              digitStyle={styles.digitBackgroundStyle}
              digitTxtStyle={styles.digitTextStyle}
              onFinish={() => {
                setResendCodeEnabled(true);
                setOtp('');
              }}
              separatorStyle={styles.seperatorStyle}
              timeToShow={['M', 'S']}
              showSeparator
              timeLabels={{ m: '', s: '' }}
            />
          </View>
          <TouchableOpacity
            onPress={() => {
              setResendCodeEnabled(false);
              resendOTPInput();
              setError(
                verifyUserResponse?.data?.loginAttemptsLeftmessage ?? ''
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
              {Strings.RESEND_CODE}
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
        disabled={isOTPInputEmpty && !(isValid && otp)}
        variant={!isOTPInputEmpty && isValid ? 'gradient' : 'plain'}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text="Verify OTP"
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color:
              !isOTPInputEmpty && isValid
                ? colors.white.color
                : colors.gray.primary,
          },
        ]}
        onPress={onSubmit}
      />
      {isMobile && isOTPInputEmpty && !(isValid && otp) ? (
        <View style={[styles.rowCenter, { justifyContent: 'center' }]}>
          <Text style={styles.regular14}>
            {Strings.UNABLE_TO_RECEIVE_ON_PHONE}
          </Text>
          <Text
            style={styles.bold14Green}
            onPress={() => navigateToLogin && navigateToLogin(false)}
          >
            {Strings.GET_OVER_EMAIL}
          </Text>
        </View>
      ) : (
        <View style={{ height: hp(0.5) }} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(5),
    backgroundColor: colors.white.color,
    height: hp(70),
    width: wp(35),
    alignSelf: 'center',
    borderRadius: 22,
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center' },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regular16: {
    fontSize: 16,
    lineHeight: 20,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  regular14Light: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  codeFieldRoot: { marginTop: hp(2) },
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
    ...fontConfig.default.barlowBold,
  },
  focusCell: {
    borderColor: colors.indigo.color,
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
  seperatorStyle: { color: colors.eerieBlack.teritiary, marginTop: -4 },
  expireText: {
    fontSize: 14,
    color: colors.manatee.color,
    textAlign: 'center',
    ...fontConfig.default.segoeRegular,
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.eerieBlack.teritiary,
    lineHeight: 20,
  },
  bold14Green: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    color: colors.apple.color,
    lineHeight: 20,
    textDecorationLine: 'underline',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingVertical: hp(2), marginHorizontal: wp(5) },
  errorText: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 36,
    color: colors.venetianRed.color,
    textAlign: 'center',
  },
});

export default OtpForm;
