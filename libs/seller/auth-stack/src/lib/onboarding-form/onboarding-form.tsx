import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  getCustomerInvite,
  useAppSelector,
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  Environment,
  SHARED_SVGS,
  Strings,
  ThemeContext,
  checkWebConnectivity,
  colors,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import TermsAndConditionsModal from '../terms-and-conditions-modal/terms-and-conditions-modal';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface OnboardingFormProps {
  navigateToOtpScreen: (
    value: string,
    isMobile?: boolean,
    mfaStatus?: boolean,
    isPhoneAvailable?: boolean,
    isEmailAvailable?: boolean
  ) => void;
  mobileLogin?: boolean;
}

export const OnboardingForm: React.FC<OnboardingFormProps> = ({
  navigateToOtpScreen,
  mobileLogin,
}) => {
  const { theme } = useContext(ThemeContext);
  const inviteData = useAppSelector(getCustomerInvite);
  const [checked, setChecked] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [isMobile, setIsMobile] = useState(inviteData?.isMobile);
  const [error, setError] = useState('');
  const [locked, setLocked] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;

  useEffect(() => {
    if (!_.isUndefined(mobileLogin)) {
      setIsMobile(mobileLogin);
    } else {
      if (inviteData) {
        if (inviteData?.buyer.phone) {
          setMobileNumber(inviteData?.buyer.phone.slice(3));
        }
        if (inviteData?.buyer.email) {
          setEmail(inviteData?.buyer.email);
        }
      }
    }
  }, [inviteData, mobileLogin]);

  useEffect(() => {
    // Update network status
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
    };
    checkWebConnectivity(handleStatusChange);
  }, [isOnline]);

  const [post, response] = useSendOTPMutation();

  const onSubmit = () => {
    isMobile
      ? post({
          authChannel: 'mobile',
          mobile: `091${mobileNumber}`,
          inviteId: inviteData?.inviteId,
        })
      : post({
          authChannel: 'email',
          email: email,
          inviteId: inviteData?.inviteId,
        });
  };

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
          return;
        }
        // Check if email is locked
        if (
          response?.data?.channel?.isEmailAvailable &&
          response?.data?.email?.sendOtp === undefined
        ) {
          setError(response?.data?.email?.message);
          setLocked(true);
          return;
        }

        // Check if logged in through mobile or email
        if (isMobile) {
          if (response?.data?.mobile?.sendOtp) {
            setError('');
            navigateToOtpScreen(
              isMobile ? mobileNumber : email,
              isMobile,
              response?.data?.mfaStatus,
              response?.data?.channel?.isPhoneAvailable,
              response?.data?.channel?.isEmailAvailable
            );
          } else if (response?.data?.mobile?.message) {
            setError(response?.data?.mobile?.message);
            setLocked(true);
          }
        } else {
          if (response?.data?.email?.sendOtp) {
            setError('');
            navigateToOtpScreen(
              isMobile ? mobileNumber : email,
              isMobile,
              response?.data?.mfaStatus,
              response?.data?.channel?.isPhoneAvailable,
              response?.data?.channel?.isEmailAvailable
            );
          } else if (response?.data?.email?.message) {
            setError(response?.data?.email?.message);
            setLocked(true);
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
            navigateToOtpScreen(isMobile ? mobileNumber : email, isMobile);
          } else if (response?.data?.mobile?.message) {
            setError(response?.data?.mobile?.message);
            setLocked(true);
          }
        }
        // Check if logged in through email
        else if (
          !_.isUndefined(response?.data?.email) &&
          Object.keys(response?.data?.email)
        ) {
          if (response?.data?.email?.sendOtp) {
            setError('');
            navigateToOtpScreen(isMobile ? mobileNumber : email, isMobile);
          } else if (response?.data?.email?.message) {
            setError(response?.data?.email?.message);
            setLocked(true);
          }
        }
        // Old sendotp API
        else {
          if (response?.data?.sendOtp) {
            setError('');
            navigateToOtpScreen(isMobile ? mobileNumber : email, isMobile);
          } else if (response?.data?.message) {
            setError(response?.data?.message);
            setLocked(true);
          }
        }
      }
    } else if (response.isError) {
      // @ts-ignore
      setError(response.error.data.message);
    }
  }, [isOnline, response]);

  const enable = checked && !locked;

  return (
    <>
      <View style={styles.outerContainer}>
        <View style={styles.container}>
          <View style={styles.center}>
            <img
              src={isPharmConnect ? SHARED_SVGS.brandLogo : Z_SVGS.ZonoLogo}
              // @ts-ignore
              style={{
                ...styles.brandLogo,
                width: isPharmConnect ? '15vw' : '8vw',
              }}
              alt="logo"
            />
          </View>
          <View style={styles.center}>
            <View style={{ ...styles.rowCenter, ...styles.marginB5 }}>
              <Text style={styles.regular20}>{Strings.HELLO}</Text>
              <Text style={styles.bold20}>{inviteData?.buyer.name}</Text>
            </View>
            <View style={{ ...styles.rowCenter, ...styles.marginB5 }}>
              <Text style={styles.regular14}>
                {Strings.WELCOME_MESSAGE_1.slice(
                  0,
                  Strings.WELCOME_MESSAGE_1.indexOf('X')
                )}
              </Text>
              <Text style={{ ...styles.bold14, ...styles.marginB5 }}>
                {isPharmConnect ? Strings.PHARMCONNECT : Strings.ZONO_DIGITAL}
              </Text>
              <Text style={styles.regular14}>
                {Strings.WELCOME_MESSAGE_1.slice(
                  Strings.WELCOME_MESSAGE_1.indexOf('X') + 1
                )}
              </Text>
            </View>
            <Text style={styles.regular14}>{Strings.WELCOME_MESSAGE_2}</Text>
          </View>
          <View style={styles.center}>
            <View style={styles.rowCenter}>
              <Text style={styles.regular14Gray}>
                {Strings.REGISTRATION_MESSAGE.slice(
                  0,
                  Strings.REGISTRATION_MESSAGE.indexOf('X')
                )}
              </Text>
              <Text style={styles.bold14}>{inviteData?.seller.shortName}</Text>
              <Text style={styles.regular14Gray}>
                {`${Strings.REGISTRATION_MESSAGE.slice(
                  Strings.REGISTRATION_MESSAGE.indexOf('X') + 1
                )}${isMobile ? 'mobile no.' : 'email id.'}`}
              </Text>
            </View>
            <Text style={styles.regular24}>
              {isMobile
                ? `${Strings.MOBILE_PREFIX} ${mobileNumber.slice(
                    0,
                    5
                  )} ${mobileNumber.slice(5)}`
                : email}
            </Text>
            <Text style={styles.regular12}>
              {isMobile ? Strings.OTP_STATEMENT : Strings.OTP_STATEMENT_EMAIL}
            </Text>
          </View>
          <View style={styles.rowCenter}>
            <TouchableOpacity
              onPress={() => setChecked(!checked)}
              style={{ marginRight: wp(1) }}
            >
              {checked ? (
                <img src={Z_SVGS.CheckSelected} alt="" />
              ) : (
                <img src={Z_SVGS.CheckUnselected} alt="" />
              )}
            </TouchableOpacity>
            <Text style={styles.regular14}>{`${Strings.I_ACCEPT} `}</Text>
            {isPharmConnect ? (
              <Text
                style={[styles.regular14, styles.termsAndConditions]}
                onPress={() => setShowTerms(true)}
              >
                {Strings.TERMS_AND_CONDITION}
              </Text>
            ) : (
              <a
                style={{
                  fontSize: 14,
                  // lineHeight: 20,
                  color: '#34aa54',
                  fontFamily: 'FiraSans-Regular',
                  textDecorationLine: 'none',
                }}
                href="https://www.zonoapp.com/terms-of-use.html"
                target="_blank"
              >
                Terms and Conditions
              </a>
            )}
            <Text style={styles.regular14}>
              {isPharmConnect
                ? ` ${Strings.OF_PHARMARACK}`
                : ` ${Strings.OF_ZONO_DIGITAL}`}
            </Text>
          </View>
        </View>
        <Button
          disabled={!enable}
          variant={enable ? 'gradient' : 'plain'}
          gradientColors={Object.values(theme.gradientButton)}
          plainColor={colors.chineseWhite.primary}
          text={Strings.GENERATE_OTP}
          outerStyle={[
            styles.buttonContainer,
            !isMobile && {
              paddingBottom: hp(2),
            },
          ]}
          textStyle={[
            styles.buttonText,
            {
              color: enable ? colors.white.color : colors.gray.primary,
            },
          ]}
          onPress={onSubmit}
        />
        {!_.isEmpty(error) && (
          <View style={[styles.center, { width: wp(20) }]}>
            {locked ? (
              <OtpLockMessage
                error={error}
                timeLeft={response.data?.mobile.timeLeft}
                uom={response.data?.mobile.uom}
                setError={setError}
                setLocked={setLocked}
              />
            ) : (
              <Text style={styles.error}>{error}</Text>
            )}
          </View>
        )}
        {isMobile && !_.isEmpty(email) && !locked && (
          <View style={styles.center}>
            <Text style={styles.bold16Green} onPress={() => setIsMobile(false)}>
              {Strings.SIGN_UP_WITH_EMAIL}
            </Text>
          </View>
        )}
      </View>
      <TermsAndConditionsModal
        show={showTerms}
        onClose={() => setShowTerms(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', paddingVertical: hp(2) },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  marginB5: {
    marginBottom: 5,
  },
  regular20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular14: {
    fontSize: 14,
    lineHeight: 20,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  bold14: {
    fontSize: 14,
    lineHeight: 20,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular14Gray: {
    fontSize: 14,
    lineHeight: 20,
    ...fontConfig.default.segoeRegular,
    color: colors.gray.primary,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  termsAndConditions: {
    fontWeight: '600',
    color: colors.apple.color,
    textDecorationLine: 'underline',
  },
  regular14Blue: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.indigo.color,
    lineHeight: 20,
  },
  bold16Green: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    color: colors.apple.color,
    lineHeight: 21,
    textDecorationLine: 'underline',
  },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingTop: hp(2) },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
  brandLogo: {
    // maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '15vw',
  },
});

export default OnboardingForm;
