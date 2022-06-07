import {
  ButtonVariants,
  colors,
  fontConfig,
  Button,
  ToastComponent,
} from '@zonofi/design-system';
import { ErrorVariants, OtpStatus, Strings } from '@zonofi/helpers';
import React, { useEffect, useState } from 'react';
import {
  useCreateUserMutation,
  useLazySendOtpQuery,
  getCustomerInvite,
  store,
  updateBuyerWorkSpaceId,
  showToast,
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
import { isWeb } from '@zonofi/helpers';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

/* eslint-disable-next-line */
export interface OtpCardFormProps {
  mobileNumber: string;
  otpCode: string;
  isInvited: string | null;
  navigateToMobileNumberChangeScreen: () => void;
  navigateToVendorInvoiceListOrHomeScreen?: () => void;
  navigateToOtpLockScreen: () => void;
  navigateToLoginScreen?: () => void;
}

const THREE_MINUTES = 180;
const CELL_COUNT = 4;

export const OtpCardForm: React.FC<OtpCardFormProps> = ({
  mobileNumber,
  otpCode,
  navigateToMobileNumberChangeScreen,
  navigateToVendorInvoiceListOrHomeScreen,
  navigateToOtpLockScreen,
  navigateToLoginScreen,
  isInvited,
}) => {
  const [code, setCode] = useState('');
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState(ErrorVariants.DANGER);
  const [openToast, setOpenToast] = useState(false);

  const [createUser, userData] = useCreateUserMutation();
  const [sendOtp, otpResponse] = useLazySendOtpQuery();
  const [otpAttempts, setOtpAttempts] = useState(0);
  const dispatch = useDispatch();
  const custInviteData = getCustomerInvite(store.getState());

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
        if (userData.data.alertMessage) {
          if (
            userData.data.alertMessage ===
            'The OTP you have entered is incorrect, Please try again.'
          ) {
            dispatch(
              showToast({
                canDisplay: true,
                message: variantToContent(ErrorVariants.WARNING).bodyText,
                responseStatus: variantToContent(ErrorVariants.WARNING)
                  .headerText,
                type: ErrorVariants.WARNING,
              })
            );
            if (userData.data.attemptsLeft) {
              setOtpAttempts(userData.data.attemptsLeft);
            }
          }
        } else {
          isWeb() &&
            userData.data.workspace &&
            dispatch(updateBuyerWorkSpaceId(userData.data.workspace?.id));
          navigateToVendorInvoiceListOrHomeScreen &&
            navigateToVendorInvoiceListOrHomeScreen();
        }
      } else if (userData.isError) {
        //@ts-ignore
        if (userData.error.status === 422) {
          //@ts-ignore
          if (userData.error.data) {
            if (
              //@ts-ignore
              userData.error.data.message === Strings.ACCOUNT_LOCKED_RESPONSE
            ) {
              navigateToOtpLockScreen();
            }
          }
          dispatch(
            showToast({
              canDisplay: true,
              message: variantToContent(ErrorVariants.DANGER).bodyText,
              responseStatus: variantToContent(ErrorVariants.DANGER).headerText,
              type: ErrorVariants.DANGER,
            })
          );
        }

        setIsValid(false);
      } else {
      }
    }
  }, [userData]);

  useEffect(() => {
    const codearr = code.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [code]);

  const resendOTPInput = () => {
    dispatch(
      showToast({
        canDisplay: true,
        message: variantToContent(ErrorVariants.SUCCESS).bodyText,
        responseStatus: variantToContent(ErrorVariants.SUCCESS).headerText,
        type: ErrorVariants.SUCCESS,
      })
    );
    sendOtp({ mobileNumber: `091${mobileNumber}`, isResend: true });
    setCode('');
  };

  const sendOtpInputForInvitedNumbers = () => {
    sendOtp({ mobileNumber: `091${mobileNumber}`, isResend: false });
  };

  useEffect(() => {
    if (isInvited) {
      sendOtpInputForInvitedNumbers();
    }
  }, [mobileNumber, isInvited]);

  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const ref = useBlurOnFulfill({ value: code, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: code,
    setValue: setCode,
  });

  const numberRegexCheck = (code: string) => {
    const numbers = code.match(/\d+/g);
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
          bodyText: Strings.ATTEMPTS_REMAINING.replace(
            'x',
            otpAttempts.toString()
          ),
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
      <View style={styles.alignCenter}>
        <View style={styles.mobileDetailsContainer}>
          <Text style={styles.codeSentTextStyle}>
            {Strings.WE_SENT_CODE_ON}
          </Text>
          <Text style={styles.mobileNumberTextStyle}>
            {`+91 ${mobileNumber}`}
          </Text>

          <View style={styles.mobileNumberContainer}>
            <Text style={styles.changeNumberStyle}>
              {Strings.CHANGE_NUMBER}
            </Text>
            <Text
              onPress={() => {
                custInviteData && custInviteData.inviteId
                  ? navigateToMobileNumberChangeScreen()
                  : navigateToLoginScreen && navigateToLoginScreen();
              }}
              style={styles.clickHereStyle}
            >
              {Strings.CLICK_HERE}
            </Text>
          </View>
        </View>
        <View style={styles.otpContainer}>
          <Text style={styles.fourDigitTextStyle}>
            {Strings.FOUR_DIGIT_BELOW}
          </Text>
          <CodeField
            ref={ref}
            {...props}
            value={code}
            onChangeText={(code) => {
              setCode(numberRegexCheck(code));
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
                  name="reload"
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
                  setCode('');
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
                createUser({
                  mobile: `091${mobileNumber}`,
                  otp: code,
                  inviteId: custInviteData?.inviteId,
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
