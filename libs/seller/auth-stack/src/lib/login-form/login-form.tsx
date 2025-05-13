import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import {
  Button,
  Strings,
  checkWebConnectivity,
  colors,
  fontConfig,
  SHARED_SVGS,
  Environment,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import { useLocation } from 'react-router-dom';
import {
  emailValidate,
  getConfigValue,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/common';
import { LoginFormInputField } from './login-form-input-field';
import { ZoButton } from '@zonofi/zo-components';

/* eslint-disable-next-line */
export interface LoginFormProps {
  navigateToOtpScreen: (
    value: string,
    isMobile?: boolean,
    mfaStatus?: boolean,
    isPhoneAvailable?: boolean,
    isEmailAvailable?: boolean
  ) => void;
}

const MASK_PATTERN = '9999999999';
const mobileNumberRegex = /^[0-9]{10}$/;
export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
}) => {
  const { theme } = useContext(ThemeContext);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(!_.isNaN(Number(value[0])));
  const [error, setError] = useState('');
  const [newUserErrorHandler, setNewUserErrorHandler] = useState('');
  const navigtorLogin = useNavigate();

  const [post, response] = useSendOTPMutation();
  const [locked, setLocked] = useState(false);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  // const [disableBtn, setDisableBtn] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const location = useLocation();
  const onSubmit = () => {
    isMobile
      ? post({ authChannel: 'mobile', mobile: `091${value}` })
      : post({ authChannel: 'email', email: value });
    // setDisableBtn(true);
  };

  useEffect(() => {
    // Update network status
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
    };
    checkWebConnectivity(handleStatusChange);
  }, [isOnline]);

  useEffect(() => {
    if (!isOnline) {
      setError(Strings.CONNECTION_ERROR_OTP_FAILED);
    } else if (response.isSuccess && response.data) {
      // Check if MFA is enabled/exists
      if (response?.data?.mfaStatus) {
        // MFA is enabled

        // Check if mobile is locked
        if (
          response?.data?.channel?.isPhoneAvailable &&
          response?.data?.mobile?.sendOtp === undefined
        ) {
          setError(response?.data?.mobile?.message);
          setLocked(true);
          setTimeLeft({
            time: response?.data?.mobile?.timeLeft,
            uom: response?.data?.mobile?.uom,
          });
          return;
        }
        // Check if email is locked
        if (
          response?.data?.channel?.isEmailAvailable &&
          response?.data?.email?.sendOtp === undefined
        ) {
          setError(response?.data?.email?.message);
          setLocked(true);
          setTimeLeft({
            time: response?.data?.email?.timeLeft,
            uom: response?.data?.email?.uom,
          });
          return;
        }

        // Check if logged in through mobile or email
        if (isMobile) {
          if (response?.data?.mobile?.sendOtp) {
            setError('');
            navigateToOtpScreen(
              value,
              isMobile,
              response?.data?.mfaStatus,
              response?.data?.channel?.isPhoneAvailable,
              response?.data?.channel?.isEmailAvailable
            );
          } else if (response?.data?.mobile?.message) {
            setError(response?.data?.mobile?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.mobile?.timeLeft,
              uom: response?.data?.mobile?.uom,
            });
          }
        } else {
          if (response?.data?.email?.sendOtp) {
            setError('');
            navigateToOtpScreen(
              value,
              isMobile,
              response?.data?.mfaStatus,
              response?.data?.channel?.isPhoneAvailable,
              response?.data?.channel?.isEmailAvailable
            );
          } else if (response?.data?.email?.message) {
            setError(response?.data?.email?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.email?.timeLeft,
              uom: response?.data?.email?.uom,
            });
          }
        }
      } else {
        // MFA is not enabled

        // Check if logged in through mobile
        if (
          isMobile &&
          !_.isUndefined(response?.data?.mobile) &&
          Object.keys(response?.data?.mobile)
        ) {
          if (response?.data?.mobile?.sendOtp) {
            setError('');
            navigateToOtpScreen(value, isMobile);
          } else if (response?.data?.mobile?.message) {
            setError(response?.data?.mobile?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.mobile?.timeLeft,
              uom: response?.data?.mobile?.uom,
            });
          }
        }
        // Check if logged in through email
        else if (
          !_.isUndefined(response?.data?.email) &&
          Object.keys(response?.data?.email)
        ) {
          if (response?.data?.email?.sendOtp) {
            setError('');
            navigateToOtpScreen(value, isMobile);
          } else if (response?.data?.email?.message) {
            setError(response?.data?.email?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.email?.timeLeft,
              uom: response?.data?.email?.uom,
            });
          }
        }
        // Old sendotp API
        else {
          if (response?.data?.sendOtp) {
            setError('');
            navigateToOtpScreen(value, isMobile);
          } else if (response?.data?.message) {
            setError(response?.data?.message);
            setLocked(true);
            setTimeLeft({
              time: response?.data?.timeLeft || 0,
              uom: response?.data?.uom || '',
            });
          }
        }
      }
    } else if (response.isError && response.error) {
      // @ts-ignore
      setError(response.error?.data?.message);
    }
  }, [isOnline, response]);

  useEffect(() => {
    if (location?.state?.error) {
      setError(location?.state?.error);
    }
  }, []);

  useEffect(() => {
    if (response?.data?.message) {
      setNewUserErrorHandler(response?.data?.message);
    }
  }, [response?.data]);

  const isBtnDisabled = useMemo(() => {
    return (
      response?.isLoading ||
      locked ||
      (isMobile ? !mobileNumberRegex.test(value) : !isValid) ||
      newUserErrorHandler.length > 0
    );
  }, [response, locked, value, isValid, newUserErrorHandler]);

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          {/* <img src={Z_SVGS.PharmarackVertical} style={styles.svg} /> */}
          <img
            src={
              isPharmConnect ? SHARED_SVGS.brandLogo : SHARED_SVGS.ZotokCircle
            }
            // @ts-ignore
            style={{ ...styles.svg, width: isPharmConnect ? '15vw' : '8vw' }}
            alt="logo"
          />
          <Text style={styles.regular16}>
            {isPharmConnect
              ? Strings.WELCOME_MESSAGE_3
              : Strings.WELCOME_MESSAGE_ZONO_DIGITAL}
          </Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.bold20}>{Strings.LETS_GET_STARTED}</Text>
        </View>
        <View style={styles.center}>
          <LoginFormInputField
            label={Strings.MOBILE_OR_EMAIL}
            initialValue={value}
            validationRules={[
              valueRequired,
              isMobile ? mobileNumberValidate : emailValidate,
            ]}
            prefix={!_.isEmpty(value) && isMobile ? Strings.MOBILE_PREFIX : ''}
            onValidate={(isValid, text) => {
              setIsMobile(!_.isNaN(Number(text[0])));
              setValue(text);
              setLocked(false);
              setError('');
              setIsValid(isValid);
              // setDisableBtn(false);
            }}
            maxLength={isMobile ? 10 : undefined}
            onSubmitEditing={isBtnDisabled ? () => {} : onSubmit}
          />
          <Text style={styles.regular12}>{Strings.FOUR_DIGIT_CODE_SENT}</Text>
        </View>
        {!_.isEmpty(newUserErrorHandler) && (
          <Text style={{ ...styles.error, maxWidth: 330 }}>
            {newUserErrorHandler}
          </Text>
        )}
        {!_.isEmpty(error) && (
          <View style={[styles.center, { width: wp(20) }]}>
            {locked ? (
              <OtpLockMessage
                error={error}
                timeLeft={timeLeft.time}
                uom={timeLeft.uom}
                setError={setError}
                setLocked={setLocked}
              />
            ) : (
              <Text style={styles.error}>{error}</Text>
            )}
          </View>
        )}
      </View>
      <Button
        disabled={isBtnDisabled}
        variant={isBtnDisabled ? 'plain' : 'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        text={response.isLoading ? 'Sending OTP...' : Strings.GENERATE_OTP}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: isBtnDisabled ? colors.gray.primary : colors.white.color,
          },
        ]}
        onPress={onSubmit}
      />
      {!_.isEmpty(newUserErrorHandler) && (
        <ZoButton
          variant="secondary"
          label={'Sign up'}
          onClick={() => {
            navigtorLogin('/signup');
          }}
          style={{ width: 390, marginTop: 10 }}
          className="login-container"
        ></ZoButton>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
    // @ts-ignore
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  svg: {
    // maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '15vw',
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', paddingVertical: hp(1.5) },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
  regular16: {
    fontSize: 16,
    lineHeight: 21,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
    textAlign: 'center',
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    lineHeight: 16,
    paddingVertical: hp(1),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingTop: hp(2) },
});

export default LoginForm;
