import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  getCustomerInvite,
  useAppSelector,
  useSendOTPMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  colors,
  emailValidate,
  fontConfig,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Linking } from 'react-native';

/* eslint-disable-next-line */
export interface LoginFormProps {
  navigateToOtpScreen: (value: string, isMobile?: boolean) => void;
  mobileLogin?: boolean;
}

export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
  mobileLogin,
}) => {
  const inviteData = useAppSelector(getCustomerInvite);
  const [checked, setChecked] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isValid, setIsValid] = useState(true);
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [isMobile, setIsMobile] = useState(inviteData?.isMobile ?? true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!inviteData) {
      setMobileNumber('');
      setEmail('');
    }
    setError('');
    setChecked(false);
  }, [isMobile]);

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
        setIsValid(true);
      } else {
        setIsValid(false);
      }
    }
  }, [inviteData, mobileLogin]);

  useEffect(() => {
    // Update network status
    const handleStatusChange = () => {
      setIsOnline(navigator.onLine);
    };
    // Listen to the online status
    window.addEventListener('online', handleStatusChange);
    // Listen to the offline status
    window.addEventListener('offline', handleStatusChange);

    // Specify how to clean up after this effect for performance improvment
    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, [isOnline]);

  const [post, response] = useSendOTPMutation();

  const onSubmit = () => {
    isMobile
      ? post({ authChannel: 'mobile', mobile: `091${mobileNumber}` })
      : post({ authChannel: 'email', email: email });
  };

  useEffect(() => {
    if (!isOnline) {
      setError(Strings.CONNECTION_ERROR_OTP_FAILED);
    } else if (response.isSuccess && response.data) {
      if (response.data.sendOtp) {
        setError('');
        navigateToOtpScreen(isMobile ? mobileNumber : email, isMobile);
      } else if (response.data?.message) {
        setError(response.data?.message ?? '');
      }
    } else if (response.isError) {
      // @ts-ignore
      setError(response.error.data.message);
    }
  }, [isOnline, response]);

  const enable = checked && isValid  &&  error === '';

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          <img src={Z_SVGS.PharmarackVertical} />
        </View>
        {inviteData && (
          <View style={styles.center}>
            <View style={styles.rowCenter}>
              <Text style={styles.regular20}>{Strings.HELLO}</Text>
              <Text style={styles.bold20}>{inviteData.buyer.name}</Text>
            </View>
            <View style={styles.rowCenter}>
              <Text style={styles.regular14}>
                {Strings.WELCOME_MESSAGE.slice(
                  0,
                  Strings.WELCOME_MESSAGE.indexOf('X')
                )}
              </Text>
              <Text style={styles.bold14}>{inviteData.seller.name}</Text>
              <Text style={styles.regular14}>
                {Strings.WELCOME_MESSAGE.slice(
                  Strings.WELCOME_MESSAGE.indexOf('X') + 1
                )}
              </Text>
            </View>
          </View>
        )}
        <View style={styles.center}>
          {inviteData ? (
            <>
              <Text style={styles.bold14Gray}>
                {isMobile ? Strings.MOBILE_NUMBER : Strings.EMAIL}
              </Text>
              <Text style={styles.regular24}>
                {isMobile ? `${Strings.MOBILE_PREFIX} ${mobileNumber}` : email}
              </Text>
              <Text style={styles.regular12}>
                {isMobile ? Strings.OTP_STATEMENT : Strings.OTP_STATEMENT_EMAIL}
              </Text>
            </>
          ) : (
            <>
              <InputField
                label={isMobile ? Strings.MOBILE_NUMBER : Strings.EMAIL}
                validationRules={[
                  valueRequired,
                  isMobile ? mobileNumberValidate : emailValidate,
                ]}
                prefix={isMobile ? Strings.MOBILE_PREFIX : ''}
                onValidate={(isValid) => setIsValid(isValid)}
                maxLength={isMobile ? 10 : undefined}
                onChangeText={(text) =>
                  isMobile ? setMobileNumber(text) : setEmail(text)
                }
                initialValue={isMobile ? mobileNumber : email}
              />
              <Text style={styles.regular12}>
                {isMobile ? Strings.OTP_STATEMENT : Strings.OTP_STATEMENT_EMAIL}
              </Text>
            </>
          )}
        </View>
        <View style={styles.rowCenter}>
          <TouchableOpacity onPress={() => setChecked(!checked)}>
            <Icon
              type="font-awesome"
              name={checked ? 'check-square' : 'square'}
              color={checked ? colors.apple.color : colors.manatee.opacity10}
              size={16}
              style={{ marginRight: 5 }}
            />
          </TouchableOpacity>
          <Text style={styles.regular14}>{`${Strings.I_ACCEPT} `}</Text>
          <Text
            onPress={() =>
              Linking.openURL('https://www.zonoapp.com/terms-of-use.html')
            }
            style={[styles.regular14, styles.termsAndConditions]}
          >
            {Strings.TERMS_CONDITION}
          </Text>
          <Text style={styles.regular14}>{` ${Strings.OF_PHARMARACK}`}</Text>
        </View>
      </View>
      <Button
        disabled={!enable}
        variant={enable ? 'gradient' : 'plain'}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        plainColor={colors.chineseWhite.primary}
        text={Strings.GENERATE_OTP}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: enable ? colors.white.color : colors.gray.primary,
          },
        ]}
        onPress={onSubmit}
      />
      {!_.isEmpty(error) && (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      )}
      {isMobile ? (
        <View style={styles.center}>
          <Text style={styles.regular14}>
            {Strings.ALTERNATIVELY_USE_EMAIL}
          </Text>
          <Text style={styles.bold16Green} onPress={() => setIsMobile(false)}>
            {Strings.SIGN_UP_WITH_EMAIL}
          </Text>
        </View>
      ) : (
        <View style={{ height: hp(1.5) }} />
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
  bold14Gray: {
    fontSize: 14,
    lineHeight: 20,
    ...fontConfig.default.segoeBold,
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
  buttonContainer: { paddingVertical: hp(2), marginHorizontal: wp(5) },
});

export default LoginForm;
