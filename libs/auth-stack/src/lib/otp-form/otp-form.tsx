import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
} from '@zonofi/design-system';
import { Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  useCreateUserMutation,
  cacheKeys,
  useLazySendOtpQuery,
} from '@zonofi/store';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CountDown from 'react-native-countdown-component';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import _ from 'lodash';
import OtpInput from 'react-otp-input';
import OTPInputView from '@twotalltotems/react-native-otp-input';

/* eslint-disable-next-line */
export interface OtpCardFormProps {
  mobileNumber: string;
  otpCode: string;
  navigateToLoginScreen: () => void;
}

const THREE_MINUTES = 180;

export const OtpCardForm: React.FC<OtpCardFormProps> = ({
  mobileNumber,
  otpCode,
  navigateToLoginScreen,
}) => {
  const [code, setCode] = useState('');
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [isValid, setIsValid] = useState(true);
  const [errors, setErrors] = useState<string[]>([]);

  const [createUser, userData] = useCreateUserMutation({
    fixedCacheKey: cacheKeys.USER_AUTH,
  });
  const [sendOtp, otpResponse] = useLazySendOtpQuery();

  useEffect(() => {
    if (otpCode) {
      setCode(otpCode);
    }
  }, [otpCode]);

  useEffect(() => {
    if (otpResponse) {
      if (otpResponse.isSuccess && otpResponse.data.otp) {
        setCode(otpResponse.data.otp.toString());
      }
    }
  }, [otpResponse]);

  useEffect(() => {
    if (userData) {
      if (userData.isSuccess) {
        if (userData.data) {
          if (userData.data.alertMessage) {
            if (userData.data.loginAttemptsLeftmessage) {
              setErrors([...errors, userData.data.loginAttemptsLeftmessage]);

            }
            if (userData.data.message) {
              setErrors([...errors, userData.data.message]);
              setIsValid(false);
          
            }
          } else {
            //navigation
          }
        }
      }
    }
  }, [userData]);

  useEffect(() => {
    const codearr = code.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    }
  }, [code]);

  const resendOTPInput = () => {
    sendOtp({ mobileNumber: `091${mobileNumber}`, isResend: true });
    setCode('');
  };

  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.alignCenter}>
        <View style={styles.mobileDetailsContainer}>
          <Text style={styles.codeSentTextStyle}>
            {Strings.WE_SENT_CODE_ON}
          </Text>
          <View style={styles.mobileNumberContainer}>
            <Text style={styles.mobileNumberTextStyle}>
              {`+91 ${mobileNumber}`}
            </Text>

            <Button
              variant="color_filled_action"
              text="EDIT"
              onPress={() => {
                navigateToLoginScreen();
              }}
              style={styles.editButton}
            />
          </View>
        </View>
        <View style={styles.otpContainer}>
          <Text style={styles.fourDigitTextStyle}>
            {Strings.FOUR_DIGIT_BELOW}
          </Text>

          <OTPInputView
            pinCount={4}
            autoFocusOnLoad
            onCodeChanged={(code) => {
              setCode(code);
            }}
            style={styles.otpInputContainer}
            code={code}
            codeInputFieldStyle={styles.otpInputBoxes}
            codeInputHighlightStyle={styles.otpInputBoxesFocusedStyles}
          />

          {!(errors.length > 0) &&
            (resendCodeEnabled ? (
              <TouchableOpacity
                onPress={() => {
                  setResendCodeEnabled(false);
                  resendOTPInput();
                }}
              >
                <Text style={styles.resendCodeText}>{Strings.RESEND_CODE}</Text>
              </TouchableOpacity>
            ) : (
              <View>
                <CountDown
                  until={THREE_MINUTES}
                  digitStyle={styles.digitBackgroundStyle}
                  digitTxtStyle={styles.digitTextStyle}
                  onFinish={() => {
                    setResendCodeEnabled(true);
                  }}
                  separatorStyle={styles.seperatorStyle}
                  timeToShow={['M', 'S']}
                  showSeparator
                  timeLabels={{ m: '', s: '' }}
                />

                <Text style={styles.expireText}>{Strings.OTP_WILL_EXPIRE}</Text>
              </View>
            ))}
        </View>
        <View>
          {errors.length > 0 &&
            errors.map((value) => {
              return (
                <Text key={1} style={styles.errorText}>
                  {errors}
                </Text>
              );
            })}
        </View>
      </View>
      <Button
        text={
          Strings.CONTINUE[0].toLocaleUpperCase() +
          Strings.CONTINUE.slice(1).toLocaleLowerCase()
        }
        style={styles.continueButton}
        variant={ButtonVariants.gradient_filled_action}
        gradientColors={
          !isOTPInputEmpty && isValid
            ? [
                colors.teritiaryButtonBackgroundColor.firstcolor,
                colors.teritiaryButtonBackgroundColor.secondcolor,
              ]
            : [
                colors.blackLinearGradient.firstcolor,
                colors.blackLinearGradient.secondcolor,
              ]
        }
        onPress={() => {
          if (mobileNumber)
            !isOTPInputEmpty &&
              isValid &&
              createUser({ mobileNumber: `091${mobileNumber}`, otp: code });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'space-between' },
  alignCenter: { alignItems: 'center' },
  mobileDetailsContainer: { flexDirection: 'column', alignItems: 'center' },
  codeSentTextStyle: {
    color: colors.lightGrey.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    // fontFamily: 'Raleway',
    fontSize: 14,
    marginBottom: 6,
  },
  mobileNumberContainer: { flexDirection: 'row', alignSelf: 'flex-start' },
  mobileNumberTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 20,
    marginRight: 6,
  },
  editButton: {
    paddingVertical: 0,
    paddingHorizontal: 9,
    backgroundColor: colors.buttoncolor.green,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  otpContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: hp('4%'),
  },
  fourDigitTextStyle: {
    color: colors.lightGrey.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  otpInputContainer: {
    height: hp('10%'),
    paddingHorizontal: wp('10%'),
  },
  otpInputBoxes: {
    borderRadius: 10,
    height: 60,
    width: 60,
    borderColor: colors.darkGreyBorderColor.color,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 28,
  },
  otpInputBoxesFocusedStyles: { borderColor: colors.zonoWhite.color },
  resendCodeText: {
    fontFamily: fontConfig.default.circularStdLight.fontFamily,
    color: colors.christmasBrightGreen.color,
  },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  seperatorStyle: { color: 'white', marginTop: -4 },
  expireText: {
    color: colors.lightGrey.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
  },
  errorText: {
    color: colors.lightGrey.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 14,
    marginBottom: 6,
    paddingHorizontal: wp('20%'),
  },
  continueButton: { width: wp('90%'), marginBottom: hp(1) },
});
