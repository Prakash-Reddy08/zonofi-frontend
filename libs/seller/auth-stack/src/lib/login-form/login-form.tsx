import { Z_SVGS } from '@zonofi/seller-design-system';
import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import {
  Button,
  InputField,
  Strings,
  checkWebConnectivity,
  colors,
  emailValidate,
  fontConfig,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import CountDown from 'react-native-countdown-component';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface LoginFormProps {
  navigateToOtpScreen: (value: string, isMobile?: boolean) => void;
}

const MASK_PATTERN = '9999999999';

export const LoginForm: React.FC<LoginFormProps> = ({
  navigateToOtpScreen,
}) => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isValid, setIsValid] = useState(false);
  const [value, setValue] = useState('');
  const [isMobile, setIsMobile] = useState(true);
  const [error, setError] = useState('');
  const [post, response] = useSendOTPMutation();
  const [locked, setLocked] = useState(false);

  const onSubmit = () => {
    isMobile
      ? post({ authChannel: 'mobile', mobile: `091${value}` })
      : post({ authChannel: 'email', email: value });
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
      if (response.data.sendOtp) {
        setError('');
        navigateToOtpScreen(value, isMobile);
      } else if (response.data?.message) {
        setError(response.data.message);
        setLocked(true);
      }
    } else if (response.isError && response.error) {
      // @ts-ignore
      setError(response.error?.data?.message);
    }
  }, [isOnline, response]);

  const getLockedMessage = () => {
    const timeLeft = response.data?.timeLeft ?? 0;
    const index = error.indexOf(timeLeft.toString());
    const len = timeLeft.toString().length;
    const reqTime = response.data?.uom === 'minutes' ? timeLeft * 60 : timeLeft;
    return (
      <Text style={styles.error}>
        {error.slice(0, index)}
        <CountDown
          until={reqTime}
          digitStyle={styles.digitBackgroundStyle}
          digitTxtStyle={styles.error}
          onFinish={() => setError('')}
          separatorStyle={styles.error}
          timeToShow={['M', 'S']}
          showSeparator
          timeLabels={{ m: '', s: '' }}
        />
        {error.slice(index + len)}
      </Text>
    );
  };

  return (
    <View style={styles.outerContainer}>
      <View style={styles.container}>
        <View style={styles.center}>
          <img src={Z_SVGS.PharmarackVertical} />
          <Text style={styles.regular16}>{Strings.GET_REAL_TIME_INFO}</Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.bold20}>{Strings.LOG_IN}</Text>
        </View>
        <View style={styles.center}>
          <InputField
            label={Strings.MOBILE_OR_EMAIL}
            initialValue={value}
            validationRules={[
              valueRequired,
              isMobile ? mobileNumberValidate : emailValidate,
            ]}
            onChangeText={(text) => {
              _.isEmpty(text)
                ? setIsMobile(true)
                : setIsMobile(!_.isNaN(Number(text[0])));
              setValue(text);
              setLocked(false);
              setError('');
            }}
            prefix={!_.isEmpty(value) && isMobile ? Strings.MOBILE_PREFIX : ''}
            onValidate={(isValid) => setIsValid(isValid)}
            mask={isMobile ? { mask: MASK_PATTERN } : undefined}
            maxLength={isMobile ? 10 : undefined}
            width={wp(25)}
          />
          <Text style={styles.regular12}>{Strings.FOUR_DIGIT_CODE_SENT}</Text>
        </View>
        {locked ? (
          getLockedMessage()
        ) : (
          <View style={styles.center}>
            <Text style={styles.error}>{error}</Text>
          </View>
        )}
      </View>
      <Button
        disabled={!isValid && locked}
        variant={isValid && !locked ? 'gradient' : 'plain'}
        gradientColors={Object.values(colors.darkBlueLinearGradient)}
        plainColor={colors.chineseWhite.primary}
        text={Strings.GENERATE_OTP}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color:
              isValid && !locked ? colors.white.color : colors.gray.primary,
          },
        ]}
        onPress={onSubmit}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingVertical: hp(3),
    backgroundColor: colors.white.color,
    height: hp(80),
    width: wp(40),
    alignSelf: 'center',
    borderRadius: 22,
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center' },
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
  buttonContainer: { paddingVertical: hp(2), marginHorizontal: wp(5) },
});

export default LoginForm;
