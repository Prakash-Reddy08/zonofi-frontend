import React, { useEffect, useState } from 'react';
import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
} from '@zonofi/design-system';
import {
  ErrorVariants,
  OtpStatus,
  Strings,
  useAppSelector,
} from '@zonofi/helpers';

import {
  showToast,
  getFieldCollectionUserAuthState as userState,
  useVerifyOTPMutation,
  useSendOTPMutation,
  getFieldAgentOTP,
  getFieldAgentId,
  useLazyGetCustomerInviteDeatilsQuery,
} from '@zonofi/store';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CountDown from 'react-native-countdown-component';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

/* eslint-disable-next-line */
export interface OtpCardFormProps {
  mobileNumber: string;
  navigateToOtpLockScreen: () => void;
  navigateToHomeScreen: () => void;
}

const THREE_MINUTES = 180;
const CELL_COUNT = 4;

export const OtpCardForm: React.FC<OtpCardFormProps> = ({
  mobileNumber,
  navigateToOtpLockScreen,
  navigateToHomeScreen,
}) => {
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [isValid, setIsValid] = useState(true);
  const [createUser, userData] = useVerifyOTPMutation();
  const [sendOtp, sendOTPResponse] = useSendOTPMutation();
  const dispatch = useDispatch();
  const otpFromStore = useAppSelector((state) => getFieldAgentOTP(state));
  const teamInviteID = useAppSelector((state) => getFieldAgentId(state));
  const [value, setValue] = useState('');
  const [getSellerData, sellerData] = useLazyGetCustomerInviteDeatilsQuery();

  useEffect(() => {
    if (otpFromStore) {
      setValue(otpFromStore);
    }
  }, [otpFromStore]);

  useEffect(() => {
    if (teamInviteID) {
      getSellerData(teamInviteID);
    }
  }, [teamInviteID]);

  useEffect(() => {
    if (
      sendOTPResponse?.isSuccess &&
      sendOTPResponse?.data &&
      sendOTPResponse?.data?.message === Strings.OTP_MAX_LIMIT_MSG
    ) {
      InitializeToast(
        sendOTPResponse?.data?.message,
        ErrorVariants.WARNING,
        'Warning'
      );
    }
  }, [sendOTPResponse]);

  useEffect(() => {
    if (userData) {
      if (userData.isSuccess) {
        if (
          userData.data.alertMessage &&
          userData.data.alertMessage === Strings.INVALID_OTP_MESSAGE &&
          userData.data.attemptsLeft
        ) {
          InitializeToast(
            variantToContent(ErrorVariants.WARNING).bodyText.replace(
              'x',
              userData.data.attemptsLeft.toString()
            ),
            ErrorVariants.WARNING,
            variantToContent(ErrorVariants.WARNING).headerText
          );
        } else {
          navigateToHomeScreen();
        }
      } else if (
        userData.isError &&
        userData.error.status === 422 &&
        userData.error.data &&
        userData.error.data.message.message === Strings.ACCOUNT_LOCKED_RESPONSE
      ) {
        //TODO : YET TO BE DONE
        navigateToOtpLockScreen();
        setIsValid(false);
      } else if (userData.isError) {
        InitializeToast(
          userData.error.data.message.message,
          ErrorVariants.DANGER,
          'Error'
        );
      }
    }
  }, [userData]);

  const InitializeToast = (
    errorMsg: string,
    errorType: ErrorVariants,
    responseStatus: string
  ) => {
    dispatch(
      showToast({
        message: errorMsg,
        type: errorType,
        canDisplay: true,
        responseStatus: responseStatus,
      })
    );
  };

  useEffect(() => {
    const codearr = value?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [value]);

  const resendOTPInput = () => {
    InitializeToast(
      variantToContent(ErrorVariants.SUCCESS).bodyText,
      ErrorVariants.SUCCESS,
      variantToContent(ErrorVariants.SUCCESS).headerText
    );
    sendOtp({ mobile: `091${mobileNumber}`, loginType: '' });
    setValue('');
  };

  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const ref = useBlurOnFulfill({ value: value, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue,
  });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const variantToContent = (variant: string) => {
    switch (variant) {
      case ErrorVariants.DANGER:
        return {
          headerText: OtpStatus.INCORRECT_OTP,
          bodyText: Strings.INCORRECT_OTP_ENTERED,
        };
      case ErrorVariants.SUCCESS:
        return {
          headerText: OtpStatus.OTP_RESENT,
          bodyText: Strings.NEW_OTP_GENERATED,
        };
      case ErrorVariants.WARNING:
        return {
          headerText: OtpStatus.WARNING_OTP,
          bodyText: Strings.ATTEMPTS_REMAINING,
        };
      default:
        return {
          headerText: OtpStatus.OTP_RESENT,
          bodyText: Strings.NEW_OTP_GENERATED,
        };
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.alignCenter]}>
        <Text
          style={{
            color: 'white',
            fontSize: 27,
            paddingBottom: 30,
          }}
        >
          {sellerData && sellerData?.data?.seller?.name}
        </Text>
        <View style={styles.mobileDetailsContainer}>
          <Text style={styles.codeSentTextStyle}>
            {Strings.WE_SENT_CODE_ON}
          </Text>
          <Text style={styles.mobileNumberTextStyle}>
            {`+91 ${mobileNumber}`}
          </Text>
        </View>
        <View style={styles.otpContainer}>
          <Text style={styles.fourDigitTextStyle}>
            {Strings.FOUR_DIGIT_BELOW}
          </Text>
          <CodeField
            ref={ref}
            {...props}
            value={value}
            onChangeText={(code) => {
              setValue(numberRegexCheck(code));
            }}
            cellCount={CELL_COUNT}
            rootStyle={styles.codeFieldRoot}
            keyboardType='number-pad'
            textContentType='oneTimeCode'
            renderCell={({ index, symbol, isFocused }) => (
              <Text
                key={index}
                style={[
                  styles.cell,
                  isFocused && styles.focusCell,
                  { marginLeft: index === 0 ? 0 : 10 },
                ]}
                onLayout={getCellOnLayoutHandler(index)}
              >
                {symbol || (isFocused ? <Cursor /> : null)}
              </Text>
            )}
          />

          {resendCodeEnabled ? (
            <TouchableOpacity
              onPress={() => {
                setResendCodeEnabled(false);
                resendOTPInput();
              }}
            >
              <View style={styles.resendCodeAlignment}>
                <Text style={styles.resendCodeText}>{Strings.RESEND_CODE}</Text>
                <Icon
                  name='reload'
                  color={colors.christmasBrightGreen.color}
                  size={18}
                />
              </View>
            </TouchableOpacity>
          ) : (
            <View>
              <CountDown
                until={THREE_MINUTES}
                digitStyle={styles.digitBackgroundStyle}
                digitTxtStyle={styles.digitTextStyle}
                onFinish={() => {
                  setResendCodeEnabled(true);
                  setValue('');
                }}
                separatorStyle={styles.seperatorStyle}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />
              <Text style={styles.expireText}>{Strings.OTP_WILL_EXPIRE}</Text>
            </View>
          )}
        </View>
      </View>
      <View style={styles.buttonContainer}>
        <Button
          text={Strings.CONFIRM_OTP}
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
                value &&
                teamInviteID &&
                createUser({
                  mobile: `091${mobileNumber}`,
                  otp: value,
                  inviteId: teamInviteID,
                });
          }}
        />
      </View>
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
    fontSize: 14,
    marginBottom: hp('1%'),
  },
  mobileNumberContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginTop: hp('1%'),
  },
  mobileNumberTextStyle: {
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 20,
  },
  changeNumberStyle: {
    fontSize: 12,
    color: colors.zonoWhite.color,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
  },
  clickHereStyle: {
    color: colors.buttoncolor.green,
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdBold.fontFamily,
    fontWeight: fontConfig.default.circularStdBold.fontWeight,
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
    paddingRight: hp('0.4'),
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
  continueButton: { width: wp('90%'), alignItems: 'center' },
  buttonContainer: {
    marginVertical: hp(1),
    width: wp('90%'),
    alignItems: 'center',
    marginBottom: hp('10%'),
  },
  root: { flex: 1, padding: 20 },
  title: { textAlign: 'center', fontSize: 30 },
  codeFieldRoot: { marginVertical: wp('2%') },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.zonoWhite.color,
    borderRadius: 10,
    height: 60,
    width: 60,
    borderColor: colors.darkGreyBorderColor.color,
    fontFamily: fontConfig.default.circularStdMedium.fontFamily,
    fontSize: 28,
    paddingTop: 10,
  },
  focusCell: {
    borderColor: colors.zonoWhite.color,
  },
  resendCodeAlignment: {
    flexDirection: 'row',
  },
});
