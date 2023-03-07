import { ErrorVariants, OtpStatus, Strings } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Icon from 'react-native-easy-icon';
import CountDown from 'react-native-countdown-component';
import {
  getOtp,
  showToast,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLazyGetWorkspaceQuery,
  authenticate,
  useLazyGetTeamInviteQuery,
  useLazyGetPrincipalInviteQuery,
  useLazyGetKycSummaryQuery,
  updateKycSummary,
  useLazyGetKycDetailsQuery,
  showNotificationToast,
} from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@zonofi/seller-utilities';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface OtpFormProps {
  mobileNumber: string;
  // navigateToHomeScreen: () => void;
}

const THREE_MINUTES = 180;
const CELL_COUNT = 4;

export const OtpForm: React.FC<OtpFormProps> = ({
  mobileNumber,
  // navigateToHomeScreen,
}) => {
  const [value, setValue] = useState('');
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [isValid, setIsValid] = useState(true);
  const [verifyUser, verifyUserResponse] = useVerifyOTPMutation();
  const [sendOtp, sendOTPResponse] = useSendOTPMutation();
  const [fetchWorkspace, fetchWorkspaceResponse] = useLazyGetWorkspaceQuery();
  const [fetchTeamInvite, fetchTeamInviteResponse] =
    useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvite, fetchPrincipalInviteResponse] =
    useLazyGetPrincipalInviteQuery();
  const [fetchKycStatus, fetchKycStatusResponse] = useLazyGetKycDetailsQuery();
  const dispatch = useDispatch();
  const otpFromStore = useAppSelector(getOtp);

  useEffect(() => {
    if (otpFromStore) {
      setValue(otpFromStore);
    }
  }, [otpFromStore]);

  useEffect(() => {
    if (
      sendOTPResponse?.isSuccess &&
      sendOTPResponse?.data &&
      //@ts-ignore
      sendOTPResponse?.data?.message === Strings.OTP_MAX_LIMIT_MSG
    ) {
      InitializeToast(
        sendOTPResponse?.data?.loginAttemptsLeftMessage,
        ErrorVariants.WARNING,
        'Warning'
      );
    }
  }, [sendOTPResponse]);

  useEffect(() => {
    if (
      fetchWorkspaceResponse?.isSuccess &&
      fetchTeamInviteResponse?.isSuccess &&
      fetchPrincipalInviteResponse?.isSuccess &&
      ((!_.isEmpty(fetchWorkspaceResponse.data) &&
        fetchKycStatusResponse.isSuccess) ||
        (_.isEmpty(fetchWorkspaceResponse.data) &&
          fetchKycStatusResponse.isUninitialized))
    ) {
      dispatch(authenticate());
    }
  }, [
    fetchWorkspaceResponse,
    fetchTeamInviteResponse,
    fetchPrincipalInviteResponse,
    fetchKycStatusResponse,
  ]);

  useEffect(() => {
    if (
      fetchWorkspaceResponse.data &&
      !_.isEmpty(fetchWorkspaceResponse.data) &&
      !_.isEmpty(fetchWorkspaceResponse.data[0]?.id)
    ) {
      fetchKycStatus({
        workspaceId: fetchWorkspaceResponse.data[0]?.id,
        includeStep: true,
      });
    }
  }, [fetchWorkspaceResponse]);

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
    if (verifyUserResponse) {
      if (verifyUserResponse.isSuccess) {
        if (
          verifyUserResponse.data.alertMessage &&
          verifyUserResponse.data.alertMessage ===
            Strings.INVALID_OTP_MESSAGE &&
          verifyUserResponse.data.attemptsLeft
        ) {
          InitializeToast(
            variantToContent(ErrorVariants.WARNING).bodyText.replace(
              'x',
              verifyUserResponse.data.attemptsLeft.toString()
            ),
            ErrorVariants.WARNING,
            variantToContent(ErrorVariants.WARNING).headerText
          );
          // dispatch(
          //   showNotificationToast({
          //     message: 'display Notification Toast',
          //     canDisplay: true,
          //     customerName: 'Godrej',
          //   })
          // );
        } else {
          fetchTeamInvite();
          fetchPrincipalInvite();
          fetchWorkspace();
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
        InitializeToast(
          //@ts-ignore
          verifyUserResponse.error.data.message.message,
          ErrorVariants.DANGER,
          'Error'
        );
      }
    }
  }, [verifyUserResponse]);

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

  useEffect(() => {
    const codearr = value?.split('');
    if (codearr.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [value]);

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

  const resendOTPInput = () => {
    InitializeToast(
      variantToContent(ErrorVariants.SUCCESS).bodyText,
      ErrorVariants.SUCCESS,
      variantToContent(ErrorVariants.SUCCESS).headerText
    );
    sendOtp({ mobile: `091${mobileNumber}` });
    setValue('');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'space-between' }}>
      <View style={styles.container}>
        <Text style={styles.regularText16}>{Strings.INTRO}</Text>
        <View style={{ paddingVertical: hp(2) }}>
          <Text style={styles.regularText14}>{Strings.WE_SENT_CODE_ON}</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'center' }}>
            <Text style={styles.regularText16}>
              {`${Strings.MOBILE_PREFIX} ${mobileNumber}`}
            </Text>
            <Button
              style={styles.editButtonStyle}
              onPress={() => {}}
              text={Strings.EDIT.toLocaleUpperCase()}
              variant={'plain'}
              textStyle={styles.editButtonText}
            />
          </View>
        </View>
        <View style={styles.otpContainer}>
          <Text style={styles.regularText14}>{Strings.FOUR_DIGIT_BELOW}</Text>
          <CodeField
            ref={ref}
            {...props}
            value={value}
            onChangeText={(code: string) => {
              setValue(numberRegexCheck(code));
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
        </View>
        {resendCodeEnabled ? (
          <TouchableOpacity
            onPress={() => {
              setResendCodeEnabled(false);
              resendOTPInput();
            }}
            style={styles.resendCodeAlignment}
          >
            <Text style={styles.resendCodeText}>{Strings.RESEND_CODE}</Text>
            <Icon
              name="reload"
              color={colors.mediumAquamarine.color}
              size={18}
              type="material-community"
            />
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
            <Text style={styles.expireText}>
              {`(${Strings.OTP_WILL_EXPIRE})`}
            </Text>
          </View>
        )}
      </View>
      <Button
        disabled={isOTPInputEmpty && !(isValid && value)}
        variant={!isOTPInputEmpty && isValid ? 'gradient' : 'plain'}
        text={Strings.CONFIRM_OTP}
        onPress={() =>
          verifyUser({
            mobile: `091${mobileNumber}`,
            otp: value,
          })
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { paddingTop: hp(1), paddingBottom: hp(3) },
  regularText16: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
    textAlign: 'center',
  },
  regularText14: {
    ...fontConfig.default.regular,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    color: colors.manatee.color,
  },
  codeFieldRoot: { marginVertical: wp('2%') },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.white.color,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.arsenic.primary,
    fontSize: 28,
    paddingTop: 10,
    lineHeight: 68,
  },
  focusCell: {
    borderColor: colors.burntSienna.color,
  },
  resendCodeText: {
    ...fontConfig.default.regular,
    color: colors.mediumAquamarine.color,
    textAlign: 'center',
  },
  otpContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  resendCodeAlignment: { flexDirection: 'row', justifyContent: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: { color: colors.white.color },
  seperatorStyle: { color: 'white', marginTop: -4 },
  expireText: {
    fontSize: 12,
    color: colors.white.color,
    textAlign: 'center',
  },
  editButtonStyle: {
    backgroundColor: colors.chalestonGreen.primary,
    paddingHorizontal: wp(1),
    marginHorizontal: wp(1),
    borderRadius: 4,
    paddingVertical: 2,
  },
  editButtonText: {
    ...fontConfig.default.bold,
    fontSize: 10,
    color: colors.manatee.color,
    letterSpacing: 1,
  },
});
export default OtpForm;
