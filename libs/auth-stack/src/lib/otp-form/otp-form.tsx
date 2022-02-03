import {
  ButtonVariants,
  colors,
  fontConfig,
  ZButton,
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
import OTPInputView from '@twotalltotems/react-native-otp-input';
import CountDown from 'react-native-countdown-component';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import _ from 'lodash';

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
              userData?.reset()
            }
            if (userData.data.message) {
              setErrors([...errors, userData.data.message]);
              setIsValid(false);
              userData?.reset()
            }
          } else {
            //navigation
          }
        }
      }
    }
    console.log(userData);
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

  console.log(code, 'code');

  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  return (
    <View
      style={{ flex: 1, alignItems: 'center', justifyContent: 'space-between' }}
    >
      <View style={{ alignItems: 'center' }}>
        <View style={{ flexDirection: 'column', alignItems: 'center' }}>
          <Text
            style={{
              color: colors.lightGrey.color,
              fontFamily: fontConfig.default.circularStdRegular.fontFamily,
              fontSize: 14,
              marginBottom: 6,
            }}
          >
            {Strings.WE_SENT_CODE_ON}
          </Text>
          <View style={{ flexDirection: 'row', alignSelf: 'flex-start' }}>
            <Text
              style={{
                color: colors.zonoWhite.color,
                fontFamily: fontConfig.default.circularStdMedium.fontFamily,
                fontSize: 20,
                marginRight: 6,
              }}
            >
              {`+91 ${mobileNumber}`}
            </Text>

            <ZButton
              variant="color_filled_action"
              text="EDIT"
              onPress={() => {
                navigateToLoginScreen();
              }}
              style={{
                paddingVertical: 0,
                paddingHorizontal: 9,
                backgroundColor: colors.buttoncolor.green,
                borderRadius: 4,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          </View>
        </View>
        <View
          style={{
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: hp('4%'),
          }}
        >
          <Text
            style={{
              color: colors.lightGrey.color,
              fontFamily: fontConfig.default.circularStdRegular.fontFamily,
              fontSize: 14,
            }}
          >
            {Strings.FOUR_DIGIT_BELOW}
          </Text>
          <OTPInputView
            pinCount={4}
            autoFocusOnLoad
            onCodeChanged={(code) => {
              setCode(code);
            }}
            style={{
              height: hp('10%'),
              paddingHorizontal: wp('15%'),
              // alignItems: 'center',
            }}
            code={code}
            codeInputFieldStyle={{
              borderRadius: 10,
              height: 60,
              width: 60,
              borderColor: colors.darkGreyBorderColor.color,
              fontFamily: fontConfig.default.circularStdMedium.fontFamily,
              fontSize: 28,
            }}
            codeInputHighlightStyle={{ borderColor: colors.zonoWhite.color }}
          />
          {!(errors.length > 0) && (resendCodeEnabled ? (
            <TouchableOpacity
              onPress={() => {
                setResendCodeEnabled(false);
                resendOTPInput();
              }}
            >
              <Text
                style={{
                  fontFamily: fontConfig.default.circularStdLight.fontFamily,
                  color: colors.christmasBrightGreen.color,
                }}
              >
                {Strings.RESEND_CODE}
              </Text>
            </TouchableOpacity>
          ) : (
            <View>
              <CountDown
                until={60}
                digitStyle={{
                  backgroundColor: 'transparent',
                  width: 'auto',
                  height: 'auto',
                }}
                digitTxtStyle={{
                  color: colors.zonoWhite.color,
                  fontFamily: fontConfig.default.circularStdRegular.fontFamily,
                  fontSize: 14,
                }}
                onFinish={() => {
                  setResendCodeEnabled(true);
                }}
                separatorStyle={{ color: 'white', marginTop: -4 }}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />

              <Text
                style={{
                  color: colors.lightGrey.color,
                  fontFamily: fontConfig.default.circularStdRegular.fontFamily,
                  fontSize: 14,
                }}
              >
                {Strings.OTP_WILL_EXPIRE}
              </Text>
            </View>
          ))}
        </View>
        <View>
          {errors.length > 0 &&
            errors.map((value) => {
              return (
                <Text
                  key={1}
                  style={{
                    color: colors.lightGrey.color,
                    fontFamily:
                      fontConfig.default.circularStdRegular.fontFamily,
                    fontSize: 14,
                    marginBottom: 6,
                    paddingHorizontal: wp('20%')
                  }}
                >
                  {errors}
                </Text>
              );
            })}
        </View>
      </View>
      <ZButton
        text={
          Strings.CONTINUE[0].toLocaleUpperCase() +
          Strings.CONTINUE.slice(1).toLocaleLowerCase()
        }
        style={{ width: wp('90%') }}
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
          // if(mobileNumber)
          !isOTPInputEmpty &&
            isValid &&
            createUser({ mobileNumber: `091${mobileNumber}`, otp: code });
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardStyle: {
    margin: wp('5%'),
    paddingHorizontal: wp('7%'),
    paddingBottom: hp('6%'),
    color: colors.cardColor.color,
  },
  buttonContainer: {
    paddingTop: hp('3%'),
    marginBottom: hp('3%'),
  },
  prefixTextStlye: { color: colors.zonoWhite.color, textAlign: 'center' },
  inputTextStyle: {
    color: colors.zonoWhite.color,
    textAlign: 'center',
    alignSelf: 'center',
  },
  textStyle: {
    color: colors.zono50OpacityWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    textAlign: 'center',
  },
  containerBox: {
    margin: wp('1%'),
    paddingHorizontal: wp('5%'),
    paddingBottom: hp('7%'),
    color: colors.zono50OpacityWhite.color,
  },
  mobileStyle: {
    fontSize: 20,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    paddingLeft: 20,
    justifyContent: 'space-between',
    textAlignVertical: 'center',
  },
  timeStyle: {
    fontSize: 14,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
  },
  buttonStyle: {
    color: colors.buttoncolor.green,
    textAlign: 'center',
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-end',
    borderRadius: 16,
    height: 35,
    alignItems: 'flex-end',
    paddingRight: 70,
    fontFamily: 'Circular Std',
  },
  otpButtonStyle: { width: 364, height: 58 },
  logoText: {
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
    color: colors.zonoWhite.color,
    fontSize: 17,
    paddingRight: 8,
    paddingLeft: 45,
    justifyContent: 'center',
    letterSpacing: 3,
  },
  logoTextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingBottom: 20,
  },
  rectangle: {
    height: 44,
    width: 44,
    backgroundColor: colors.blackLinearGradient.secondcolor,
    position: 'absolute',
    zIndex: 99,
    // top: '1%',
    left: '30%',
    bottom: '28%',
    borderRadius: 11,
  },
  zButtonStyle: {
    flex: 1,
    paddingRight: 3,
    paddingLeft: 3,
    height: 100,
  },
  logoStyle: {
    alignSelf: 'center',
    paddingTop: 5,
  },
  gradientTextStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 10,
  },
  confirmationTextStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 50,
    paddingRight: 12,
  },
  buttonContentStyle: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 10,
    paddingTop: 5,
    paddingLeft: 48,
    flexDirection: 'row',
    width: '100%',
  },
  editButtonStyle: {
    backgroundColor: colors.buttoncolor.green,
    paddingVertical: 4,
    width: 5,
    // borderRadius: 4,
    // paddingTop: 3,
    // paddingBottom: 3,
    // paddingLeft: 8,
    // paddingRight: 8,
    // justifyContent: 'space-between',
    // alignSelf: 'auto',
    // marginRight: 80,
    // position: 'absolute',
    // left:10,
    // bottom: 0,
    // right: 0,
    // flexDirection: 'row',
    // width:4
  },
  codeTextStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 20,
    paddingRight: 12,
  },
  ZButtonAlignStyle: {
    flex: 1,
    flexDirection: 'row',
    width: '100%',
    paddingRight: 40,
    paddingLeft: 40,
    alignContent: 'center',
  },
  timeAlignStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 10,
    paddingHorizontal: 5,
  },
  otpExpireStyle: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingRight: 12,
    paddingBottom: 150,
  },
});
