import React, { useEffect, useState } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  Button,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
  Strings,
  colors,
  fontConfig,
} from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import _ from 'lodash';
import { EditCodeField } from './edit-code-field';
import { VerifiedCodeField } from './verified-code-field';
import {
  TeamInvite,
  authenticate,
  dispatch,
  getCustomerInvite,
  getOtp,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useSendOTPMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';

const TIMEOUT = 30;
const CELL_COUNT = 4;

interface DualOtpForm {
  value: string;
  isMobile?: boolean;
  mfaStatus: boolean;
  navigate: () => void;
  navigateToLogin?: (state?: boolean) => void;
  navigateToAddMobile?: (val: string) => void;
  navigateToTeamInviteAccept?: (inviteDetails: TeamInvite) => void;
  navigateFunc: (path: string) => void;
  navigateToGetStarted?: () => void;
}

export const DualOtpForm: React.FC<DualOtpForm> = ({
  value,
  isMobile = true,
  mfaStatus,
  navigate,
  navigateToLogin,
  navigateToAddMobile,
  navigateToTeamInviteAccept,
  navigateFunc,
  navigateToGetStarted,
}) => {
  value = '4242424242';
  const isFocused = true;
  const [otp, setOtp] = useState('');
  const [mobileVerified, setMobileVerified] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [error, setError] = useState('');
  const [key, setKey] = useState(0);
  const [buttonText, setButtonText] = useState('Continue');

  const [verifyUser, verifyUserResponse] = useVerifyOTPMutation();
  const [sendOtp, sendOTPResponse] = useSendOTPMutation();
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();

  const otpFromStore = useAppSelector(getOtp);
  const invite = useAppSelector(getCustomerInvite);
  const customerMobile = invite?.isMobile ?? true;

  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: () => {},
  });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const resendOTPInput = () => {
    sendOtp({ authChannel: 'mobile', mobile: `091${value}` });
    setOtp('');
  };

  const onSubmit = () => {
    if (!mobileVerified) {
      isMobile === true
        ? verifyUser({
            authChannel: 'mobile',
            mobile: `091${value}`,
            otp: otp,
            mfaStatus: mfaStatus,
          })
        : verifyUser({
            authChannel: 'email',
            email: value,
            otp: otp,
            mfaStatus: mfaStatus,
          });
      return;
    }
  };

  useEffect(() => {
    if ((isMobile && !customerMobile) || isFocused) {
      setResendCodeEnabled(false);
      setKey(key + 1);
    }
  }, [isMobile, customerMobile, isFocused]);

  useEffect(() => {
    const codearr = otp?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [otp]);

  useEffect(() => {
    if (otpFromStore) {
      setOtp(otpFromStore);
    }
  }, [otpFromStore]);

  useEffect(() => {
    if (verifyUserResponse.isSuccess && verifyUserResponse.data) {
      const attemptsLeft = verifyUserResponse.data.attemptsLeft;
      const message = verifyUserResponse.data.message;
      const timeLeft = verifyUserResponse.data.timeLeft;
      const alertMessage = verifyUserResponse.data.alertMessage;
      const uom = verifyUserResponse.data.uom ?? 'minutes';
      if (message) {
        setError(
          `${message}\n${verifyUserResponse.data.loginAttemptsLeftmessage}`
        );
        if (attemptsLeft === 0 && timeLeft) {
          setOtp('');
          setResendCodeEnabled(false);
          setKey(key + 1);
          setLocked(true);
          setTimeLeft({ time: timeLeft, uom: uom });
        }
      } else if (alertMessage) {
        setError(alertMessage);
        setOtp('');
      } else {
        if (!isMobile && !customerMobile) {
          navigateToAddMobile && navigateToAddMobile(value);
        } else if (verifyUserResponse.data.role === 'support') {
          dispatch(authenticate());
          navigateFunc(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
        } else if (verifyUserResponse.data.role === 'admin') {
          dispatch(authenticate());
          navigateFunc(SUPER_ADMIN_ROUTES.ROLES_LIST);
        } else {
          //   fetchWorkspaces();
        }
      }
    } else if (verifyUserResponse.isError && verifyUserResponse.error) {
      // @ts-ignore
      setError(verifyUserResponse.error?.data?.message ?? '');
    }
  }, [verifyUserResponse]);

  return (
    <View style={styles.root}>
      <View style={styles.container}>
        <View style={styles.alignItemCenter}>
          <img src={Z_SVGS.PharmarackVertical} alt="" />
          <Text
            style={[
              styles.regular16,
              styles.textCenter,
              { flexWrap: 'wrap', paddingTop: hp(2) },
            ]}
          >
            {Strings.MFA_IS_ENABLED}
          </Text>
        </View>

        <View style={styles.codeFieldArea}>
          {mobileVerified ? (
            <>
              <VerifiedCodeField
                codeFieldProps={props}
                CELL_COUNT={CELL_COUNT}
                contact={value}
                getCellOnLayoutHandler={getCellOnLayoutHandler}
              />
              <EditCodeField
                codeFieldProps={props}
                ref={ref}
                otp={otp}
                setOtp={setOtp}
                CELL_COUNT={CELL_COUNT}
                numberRegexCheck={numberRegexCheck}
                getCellOnLayoutHandler={getCellOnLayoutHandler}
                contact={value}
                key={key}
                error={error}
                locked={locked}
                timeLeft={timeLeft}
                setError={setError}
                setLocked={setLocked}
                TIMEOUT={TIMEOUT}
                setResendCodeEnabled={setResendCodeEnabled}
                resendOTPInput={resendOTPInput}
                verifyUserResponse={verifyUserResponse}
                resendCodeEnabled={resendCodeEnabled}
              />
            </>
          ) : (
            <>
              <EditCodeField
                codeFieldProps={props}
                ref={ref}
                otp={otp}
                setOtp={setOtp}
                CELL_COUNT={CELL_COUNT}
                numberRegexCheck={numberRegexCheck}
                getCellOnLayoutHandler={getCellOnLayoutHandler}
                contact={value}
                key={key}
                error={error}
                locked={locked}
                timeLeft={timeLeft}
                setError={setError}
                setLocked={setLocked}
                TIMEOUT={TIMEOUT}
                setResendCodeEnabled={setResendCodeEnabled}
                resendOTPInput={resendOTPInput}
                verifyUserResponse={verifyUserResponse}
                resendCodeEnabled={resendCodeEnabled}
              />
            </>
          )}
        </View>
      </View>

      <Button
        disabled={isOTPInputEmpty || locked}
        variant={!isOTPInputEmpty && !locked ? 'gradient' : 'plain'}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        text={buttonText}
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonContainer}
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
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white.color,
    borderRadius: 22,
  },
  container: {
    width: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textCenter: {
    textAlign: 'center',
  },
  alignItemCenter: {
    alignItems: 'center',
  },
  paddingVertical: {
    paddingVertical: hp(2),
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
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
  buttonContainer: {
    paddingTop: hp(2),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  codeFieldArea: {
    minHeight: 320,
    justifyContent: 'center',
  },
});
