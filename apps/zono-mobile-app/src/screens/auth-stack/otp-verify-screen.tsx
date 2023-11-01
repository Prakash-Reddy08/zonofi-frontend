import { StyleSheet, Text, View } from 'react-native';
import { AuthStackNavProps } from '../../navigation';
import {
  OtpLockMessage,
  SVGS,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import _ from 'lodash';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {
  authenticate,
  dispatch,
  getCustomerInvite,
  getEmailOtp,
  getOtp,
  getUser,
  logOut,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useLogoutMutation,
  useSendOTPMutation,
  useUserSendOtpMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ActivityIndicator } from 'react-native-paper';
import CountDown from 'react-native-countdown-component';
import Icon from 'react-native-easy-icon';
const CELL_COUNT = 4;
export const OtpVerifyScreen: React.FC<AuthStackNavProps<'OtpScreen'>> = ({
  navigation,
  route,
}) => {
  const { inputValue, isMobile } = route?.params;
  const [otp, setOtp] = React.useState('');
  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });
  const storeOTP = useAppSelector(getOtp);
  const storeOTPEmail = useAppSelector(getEmailOtp);

  const [error, setError] = React.useState({
    errorString: '',
    disabled: false,
    resendCode: false,
    locked: { time: 0, uom: 'minutes' },
  });
  const [verifyUser, verifyUserResponse] = useVerifyOTPMutation();
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const [sendOtp, sendOTPResponse] = useSendOTPMutation();
  const [sendUserOtp, sendUserOTPResponse] = useUserSendOtpMutation();
  const [logout] = useLogoutMutation();

  const userId = useAppSelector(getUser).id;
  const customerInvite = useAppSelector(getCustomerInvite);
  const customerInviteIsMobile = customerInvite?.isMobile ?? true;

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: (text) => {
      setOtp(text);
    },
  });

  React.useEffect(() => {
    const codearr = otp?.split('');
    ref?.current?.focus();
    if (codearr.length === 4) {
      setError({
        ...error,
        errorString: '',
        disabled: false,
      });
    } else if (!error.locked && codearr.length >= 1) {
      setError({
        ...error,
        errorString: Strings.OTP_VALIDATION,
        disabled: true,
      });
    }
  }, [otp]);

  React.useEffect(() => {
    if (isMobile && storeOTP) {
      setOtp(storeOTP);
    } else if (storeOTPEmail) {
      setOtp(storeOTPEmail);
    }
  }, [storeOTP]);

  const onSubmit = () => {
    isMobile
      ? verifyUser({
          authChannel: 'mobile',
          mobile: `091${inputValue}`,
          otp: otp,
        })
      : verifyUser({ authChannel: 'email', email: inputValue, otp: otp });
  };

  const resendOTPInput = () => {
    isMobile
      ? customerInviteIsMobile
        ? sendOtp({ authChannel: 'mobile', mobile: `091${inputValue}` })
        : sendUserOtp({
            authChannel: 'mobile',
            mobile: `091${inputValue}`,
            userId: userId,
          })
      : sendOtp({ authChannel: 'email', email: inputValue });

    setError({ ...error, resendCode: false });
  };

  React.useEffect(() => {
    if (verifyUserResponse.isSuccess && verifyUserResponse.data) {
      const attemptsLeft = verifyUserResponse.data.attemptsLeft;
      const message = verifyUserResponse.data.message;
      const timeLeft = verifyUserResponse.data.timeLeft;
      const alertMessage = verifyUserResponse.data.alertMessage;
      const uom = verifyUserResponse.data.uom ?? 'minutes';
      if (message) {
        setError({
          ...error,
          disabled: false,
          errorString: `${message}\n${verifyUserResponse.data.loginAttemptsLeftmessage}`,
        });
        if (attemptsLeft === 0 && timeLeft) {
          setOtp('');
          setError({
            disabled: true,
            errorString: message,
            resendCode: false,
            locked: { time: timeLeft, uom: uom },
          });
        }
      } else if (alertMessage) {
        setError({
          ...error,
          errorString: alertMessage,
        });
        setOtp('');
      } else {
        if (!isMobile && !customerInviteIsMobile) {
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_MOBILE_ONBOARDING_SCREEN, {
            email: inputValue,
          });
        } else {
          fetchWorkspaces();
        }
      }
    } else if (verifyUserResponse.isError && verifyUserResponse.error) {
      setError({
        ...error,
        disabled: false,
        // @ts-ignore
        errorString: verifyUserResponse.error?.data?.message,
      });
    }
  }, [verifyUserResponse]);

  React.useEffect(() => {
    const response = isMobile
      ? customerInviteIsMobile
        ? sendOTPResponse
        : sendUserOTPResponse
      : sendOTPResponse;
    if (response.isSuccess && response.data) {
      if (response.data.sendOtp) {
        setError({
          errorString: response.data.message,
          disabled: false,
          ...error,
        });
      } else {
        const resendAttemptsLeft = response.data.resendAttemptsLeft;
        const message = response.data.message;
        const timeLeft = response.data.timeLeft;
        const uom = response.data.uom;
        if (message) {
          setError({
            errorString: message,
            disabled: false,
            ...error,
          });
          if (resendAttemptsLeft === 0 && timeLeft) {
            setOtp('');
            setError({
              disabled: true,
              errorString: message,
              resendCode: false,
              locked: { time: timeLeft, uom: uom },
            });
          }
        }
      }
    } else if (response.isError) {
      setError({
        ...error,
        disabled: true,
        // @ts-ignore
        errorString: verifyUserResponse.error?.data?.message,
      });
    }
  }, [sendOTPResponse, sendUserOTPResponse]);

  React.useEffect(() => {
    if (workspaces.isSuccess && workspaces.data) {
      if (!_.isEmpty(workspaces.data)) {
        const workspace = workspaces.data[0];
        const linkedWorkSpaces = workspace?.principal?.filter(
          (x) => x.clientWorkspaceId === workspace.id
        );
        const isCfa = verifyUserResponse.data.inviteUserType === 'CFA';
        const isPrincipal =
          _.isEmpty(workspace) || (workspace.isSeller && !workspace.isBuyer);

        if (!_.isEmpty(linkedWorkSpaces)) {
          dispatch(
            updateSelectedPrincipal({
              customerName: linkedWorkSpaces[0].spaceName,
              id: linkedWorkSpaces[0].id,
              inviteId: linkedWorkSpaces[0].inviteId,
              principalWorkspaceId: linkedWorkSpaces[0].principalWorkspaceId,
              spaceName: linkedWorkSpaces[0].spaceName,
              workspaceId: linkedWorkSpaces[0].clientWorkspaceId,
              referenceNumber: 0,
              profilePic: linkedWorkSpaces[0].profilePic,
            })
          );
        }

        if (isCfa || isPrincipal) {
          navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN, {
            errorState: {
              errorString: 'Permission Restricted!',
            },
          });
          logout();
          dispatch(logOut());
        } else {
          dispatch(authenticate());
        }
      }
    }
  }, [workspaces]);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexColAlCenterJcSpaceArnd,
        globalStyles.pH16,
        { backgroundColor: 'white' },
      ]}
    >
      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <SVGS.PharmarackVertical />
        <Text
          style={[
            globalStyles.poppinRegular12,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.REAL_TIME_INFO}
        </Text>
      </View>

      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <Text
          style={[
            globalStyles.poppinMedium12,
            { color: colors['lightTheme'].grey87Opacity },
          ]}
        >
          {Strings.WE_SENT_FOUR_DIGIT}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular24,
            globalStyles.mT4,
            globalStyles.mB24,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {isMobile ? `${Strings.MOBILE_NUM_PREFIX} ${inputValue}` : inputValue}
        </Text>
        <CodeField
          {...props}
          ref={ref}
          value={otp}
          onChangeText={(code: string) => {
            setOtp(numberRegexCheck(code));
          }}
          cellCount={CELL_COUNT}
          rootStyle={[globalStyles.mT2, globalStyles.pH30]}
          keyboardType="number-pad"
          textContentType="oneTimeCode"
          renderCell={({ index, symbol, isFocused }) => (
            <Text
              key={index}
              onLayout={getCellOnLayoutHandler(index)}
              style={[
                globalStyles.poppinRegular24,
                globalStyles.borderRd8,
                {
                  color: colors['lightTheme'].textPrimary,
                },
                styles.cell,
                isFocused && { borderColor: colors['lightTheme'].black },
                error.disabled && {
                  borderColor: colors['lightTheme'].darkRed,
                },
                { marginLeft: index === 0 ? 0 : 10 },
              ]}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT24]}>
          <View style={[globalStyles.flexRowAlCenter]}>
            <Text
              style={[
                globalStyles.poppinRegular10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.RESENT_OTP_IN}
            </Text>

            {
              //@ts-ignore
              <CountDown
                key={storeOTP}
                until={error.locked.time ? 0 : 30}
                digitStyle={styles.digitStyle}
                digitTxtStyle={[
                  globalStyles.poppinRegular12,
                  { color: colors['lightTheme'].grey },
                ]}
                onFinish={() => {
                  if (!error.disabled && !error.locked.time) {
                    setError({
                      ...error,
                      resendCode: true,
                    });
                  }
                  setOtp('');
                }}
                separatorStyle={[
                  globalStyles.poppinRegular12,
                  {
                    color: colors['lightTheme'].grey,
                    marginTop: -4,
                  },
                ]}
                timeToShow={['M', 'S']}
                showSeparator
                timeLabels={{ m: '', s: '' }}
              />
            }
          </View>

          <TouchableOpacity
            style={[globalStyles.flexRowAlCenter, globalStyles.mL40]}
            disabled={!error.resendCode}
            onPress={resendOTPInput}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold12,
                {
                  color: error.resendCode
                    ? colors['lightTheme'].cashyGreen
                    : colors['lightTheme'].grey,
                },
              ]}
            >
              {Strings.RESEND_CODE}
            </Text>
            <Icon
              name="reload"
              color={
                error.resendCode
                  ? colors['lightTheme'].cashyGreen
                  : colors['lightTheme'].grey
              }
              size={18}
              type="material-community"
            />
          </TouchableOpacity>
        </View>
      </View>
      <View>
        {error.errorString &&
          (error.locked.time ? (
            <OtpLockMessage
              timeLeft={error.locked.time}
              uom={error.locked.uom}
              error={error.errorString}
              onFinish={() => {
                setError({
                  ...error,
                  errorString: '',
                  disabled: false,
                });
              }}
            />
          ) : (
            <Text
              style={[
                globalStyles.poppinSemiBold14,

                { color: colors['lightTheme'].darkRed },
              ]}
            >
              {error.errorString}
            </Text>
          ))}
      </View>
      <TouchableOpacity
        onPress={onSubmit}
        disabled={error.disabled}
        style={[
          globalStyles.alignSelfStretch,
          { opacity: error.disabled ? 0.6 : 1 },
        ]}
      >
        <LinearGradient
          colors={[
            colors['lightTheme'].steelBlue,
            colors['lightTheme'].japaneseIndigo,
          ]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 1 }}
          style={[
            globalStyles.alignItemsCenter,
            globalStyles.borderRd8,
            globalStyles.pV16,
          ]}
        >
          {verifyUserResponse.isLoading || workspaces.isFetching ? (
            <ActivityIndicator
              size={'small'}
              color={colors['lightTheme'].white}
            />
          ) : (
            <Text
              style={[
                globalStyles.poppinBold16,
                { color: colors['lightTheme'].textTertiary },
              ]}
            >
              {Strings.VERIFY_OTP}
            </Text>
          )}
        </LinearGradient>
      </TouchableOpacity>
      <View style={[globalStyles.flexRow, globalStyles.alignItemsCenter]}>
        <Text
          style={[
            globalStyles.poppinRegular10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.POWERED_BY}{' '}
        </Text>
        <SVGS.PharmarackHorizontal height={80} width={80} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    textAlignVertical: 'center',
    height: 50,
    flex: 1,
    borderColor: colors['lightTheme'].grey75Opacity,
    paddingTop: 8,
  },
  digitStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
});
