import {
  ALL_ROUTES,
  Environment,
  SHARED_SVGS,
  Strings,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Button, colors, fontConfig } from '@zonofi/shared';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import Icon from 'react-native-easy-icon';
// import CountDown from 'react-native-countdown-component';
import _ from 'lodash';
import Countdown from 'react-countdown';
import {
  authenticate,
  dispatch,
  getCustomerInvite,
  getIsAuthenticated,
  getOtp,
  getUser,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useSendOTPMutation,
  useVerifyOTPMutation,
  useLazyGetTeamInviteQuery,
  TeamInvite,
  useResendOTPMutation,
  getEmailOtp,
  updateUserRoles,
  updateLoginTime,
  useGetMappedWorkspacesForSupportUserMutation,
  useLazyGetUserPermissionsQuery,
  useLazyGetAllAssignedCustomersQuery,
  useGetLoggedInUserType,
  useLazyGetPrincipalInviteQuery,
  updateUserInviteId,
  useLazyGetConfigDetailsQuery,
  useCreateConfigSettingsMutation,
  ConfigModule,
  Hierarchy,
  CatalogueView,
  OrderSplitBy,
} from '@zonofi/seller-rtk-store';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import { useLocation } from 'react-router-dom';
import { TourEnabledLogins } from '../default-tour-enabled-logins';
import moment from 'moment';
import { getConfigValue } from '@zonofi/common';

/* eslint-disable-next-line */
export interface OtpFormProps {
  navigateFunction: (url: string, state?: {}) => void;
  navigateToFirmDetails: () => void;
  navigateToLogin?: (state?: boolean) => void;
  navigateToAddMobile?: (val: string) => void;
  navigateToTeamInviteAccept?: (inviteDetails: TeamInvite) => void;
  navigateToPrincipalInvite: () => void;
}

const CELL_COUNT = 4;
const RESEND_COUNTER_SECONDS = 120;

export const OtpForm: React.FC<OtpFormProps> = ({
  navigateFunction,
  navigateToFirmDetails,
  navigateToLogin,
  navigateToAddMobile,
  navigateToTeamInviteAccept,
  navigateToPrincipalInvite,
}) => {
  const { theme } = useContext(ThemeContext);
  const location = useLocation();
  const value = location?.state?.value;
  const isMobile = location?.state?.isMobile;
  const fromURL = location?.state?.from;
  const mfaStatus = location?.state?.mfaStatus;
  const isPhoneAvailable = location?.state?.isPhoneAvailable;
  const isEmailAvailable = location?.state?.isEmailAvailable;

  const isFocused = true;
  const [otp, setOtp] = useState('');
  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [verifyUser, verifyUserResponse] = useVerifyOTPMutation();
  const [sendOtp, sendOTPResponse] = useSendOTPMutation();
  const [resendOtp, resendOTPResponse] = useResendOTPMutation();
  const [error, setError] = useState('');
  const [key, setKey] = useState(0);
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  const [createConfigSettings] = useCreateConfigSettingsMutation();
  const invite = useAppSelector(getCustomerInvite);
  const customerMobile = invite?.isMobile ?? true;
  const userId = useAppSelector(getUser).id;
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const [fetchTeamInvites] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvite] = useLazyGetPrincipalInviteQuery();
  const otpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();
  const [getUserPermissions, getUserPermissionsResponse] =
    useLazyGetUserPermissionsQuery();
  const [getAllAssignedCustomers, getAllAssignedCustomersResponse] =
    useLazyGetAllAssignedCustomersQuery();
  const [getCatalogueConfigDetails] =
    useLazyGetConfigDetailsQuery();
  const [getOrderConfigDetails] =
    useLazyGetConfigDetailsQuery();
  const loggedInUserType = useGetLoggedInUserType();

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  useEffect(() => {
    const codearr = otp?.split('');
    if (codearr?.length === 4) {
      setIsOTPInputEmpty(false);
    } else {
      setIsOTPInputEmpty(true);
    }
  }, [otp]);

  useEffect(() => {
    if (
      verifyUserResponse?.isError &&
      verifyUserResponse?.error &&
      (verifyUserResponse?.error as any)?.data?.statusCode === 401
    ) {
      navigateFunction('/login', {
        state: { error: Strings.SESSION_EXPIRED },
      });
    }
    if (verifyUserResponse.isSuccess && verifyUserResponse.data) {
      const attemptsLeft = verifyUserResponse.data.attemptsLeft;
      const message = verifyUserResponse.data.message;
      const timeLeft = verifyUserResponse.data.timeLeft;
      const alertMessage = verifyUserResponse.data.alertMessage;
      const uom = verifyUserResponse.data.uom ?? 'minutes';
      if (message) {
        setError(
          `${message}\n${verifyUserResponse.data.loginAttemptsLeftmessage}`
        );
        if (attemptsLeft === 0 && timeLeft) {
          setOtp('');
          setResendCodeEnabled(false);
          setKey(key + 1);
          setLocked(true);
          setTimeLeft({ time: timeLeft, uom: uom });
        }
      } else if (alertMessage) {
        setError(alertMessage);
        setOtp('');
      } else {
        // Update user invite Id
        dispatch(updateUserInviteId(verifyUserResponse?.data?.inviteId ?? ''));
        // Update user roles
        !_.isEmpty(verifyUserResponse?.data?.workspaceRoles) &&
          dispatch(
            updateUserRoles(verifyUserResponse?.data?.workspaceRoles ?? [])
          );
        dispatch(updateLoginTime(moment().valueOf()));

        getOrderConfigDetails({
          workspaceId: verifyUserResponse?.data?.workspaceId ?? '',
          module: ConfigModule.ORDER,
          rollback: false,
        })
          ?.unwrap()
          ?.then((res) => {
            const isOrderSplitByIncludes = Object.keys(
              res?.config ?? {}
            )?.includes('orderSplitBy');
            const cfaApprovalRequiredIncludes = Object.keys(
              res?.config ?? {}
            )?.includes('cfaApprovalRequired');

            if (!isOrderSplitByIncludes || !cfaApprovalRequiredIncludes) {
              createConfigSettings({
                //@ts-ignore
                config: {
                  ...(!isOrderSplitByIncludes
                    ? { orderSplitBy: OrderSplitBy.cfa }
                    : {}),
                  ...(!cfaApprovalRequiredIncludes
                    ? { cfaApprovalRequired: 'true' }
                    : {}),
                },
                module: ConfigModule.ORDER,
                hierarchy: Hierarchy.WORKSPACE,
                workspaceId: verifyUserResponse?.data?.workspaceId ?? '',
              });
            }
          });

        // getCatalogueConfigDetails({
        //   workspaceId: verifyUserResponse?.data?.workspaceId ?? '',
        //   module: ConfigModule.CATALOGUE,
        //   rollback: false,
        // })
        //   ?.unwrap()
        //   ?.then((res) => {
        //     const isCatelogueViewIncludes = Object.keys(
        //       res?.config ?? {}
        //     )?.includes('catalogueView');
        //     if (!isCatelogueViewIncludes) {
        //       createConfigSettings({
        //         config: {
        //           catalogueView: CatalogueView.ListView,
        //         },
        //         module: ConfigModule.CATALOGUE,
        //         hierarchy: Hierarchy.WORKSPACE,
        //         workspaceId: verifyUserResponse?.data?.workspaceId ?? '',
        //       });
        //     }
        //   });

        if (mfaStatus) {
          // MFA is enabled, second channel not added, go to add channel
          navigateFunction('/add-mfa-channel', {
            state: {
              isMobile: isMobile,
              availableContact: value,
              fromURL: fromURL,
              mfaStatus: mfaStatus,
              isPhoneAvailable: isPhoneAvailable,
              isEmailAvailable: isEmailAvailable,
            },
          });
        } else if (!isMobile && !customerMobile) {
          navigateToAddMobile && navigateToAddMobile(value);
        } else if (verifyUserResponse.data.role === 'support') {
          getMappedWorkspacesForSupportUser({
            supportUserId: verifyUserResponse?.data?.id,
          });
          dispatch(authenticate());
          navigateFunction(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
        } else if (verifyUserResponse.data.role === 'admin') {
          dispatch(authenticate());
          navigateFunction(SUPER_ADMIN_ROUTES.ROLES_LIST);
        } else {
          if (!['support', 'admin'].includes(verifyUserResponse?.data?.role)) {
            getUserPermissions()?.then((res) => {
              fetchWorkspaces();
            });
          }
          if (loggedInUserType === 'sales') {
            getAllAssignedCustomers({
              teamMemberId: verifyUserResponse?.data?.inviteId || '',
              workspaceId: verifyUserResponse?.data?.workspaceId || '',
            })?.then((res) => {
              fetchWorkspaces();
            });
          } else {
            fetchWorkspaces();
          }
        }
      }
    } else if (verifyUserResponse.isError && verifyUserResponse.error) {
      // @ts-ignore
      setError(verifyUserResponse.error?.data?.message ?? '');
    }
  }, [verifyUserResponse]);

  const resendOTPInput = () => {
    isMobile
      ? resendOtp({ authChannel: 'mobile', mobile: `091${value}` })
      : resendOtp({ authChannel: 'email', email: value });
    setOtp('');
    setError('');
    setKey(key + 1);
  };

  useEffect(() => {
    if (resendOTPResponse.isSuccess && resendOTPResponse.data) {
      if (resendOTPResponse?.data?.sendOtp) {
        setOtp(resendOTPResponse?.data?.otp?.toString());
        //@ts-ignore
        setError(resendOTPResponse?.data?.message);
      } else {
        const resendAttemptsLeft = resendOTPResponse?.data?.resendAttemptsLeft;
        const message = resendOTPResponse?.data?.message;
        const timeLeft = resendOTPResponse?.data?.timeLeft;
        const uom = resendOTPResponse?.data?.uom;
        if (message) {
          setError(message);
          if (resendAttemptsLeft === 0 && timeLeft) {
            setOtp('');
            setResendCodeEnabled(false);
            setKey(key + 1);
            setLocked(true);
            setTimeLeft({ time: timeLeft, uom: uom });
          }
        }
      }
    } else if (resendOTPResponse.isError) {
      console.log('resendOTPResponse: ', resendOTPResponse);
      //@ts-ignore
      if (resendOTPResponse?.error?.status === 404) {
        isMobile
          ? sendOtp({ authChannel: 'mobile', mobile: `091${value}` })
          : sendOtp({ authChannel: 'email', email: value });
      } else {
        //@ts-ignore
        setError(resendOTPResponse?.error?.data?.message);
      }
    }
    // handleOTPResponse(resendOTPResponse);
  }, [resendOTPResponse]);

  useEffect(() => {
    if (sendOTPResponse.isSuccess && sendOTPResponse?.data) {
      if (sendOTPResponse?.data?.sendOtp) {
        setOtp(sendOTPResponse?.data?.otp?.toString());
        //@ts-ignore
        setError(sendOTPResponse?.data?.message);
      } else {
        const resendAttemptsLeft = sendOTPResponse.data.resendAttemptsLeft;
        const message = sendOTPResponse.data.message;
        const timeLeft = sendOTPResponse.data.timeLeft;
        const uom = sendOTPResponse.data.uom;
        if (message) {
          setError(message);
          if (resendAttemptsLeft === 0 && timeLeft && uom) {
            setOtp('');
            setResendCodeEnabled(false);
            setKey(key + 1);
            setLocked(true);
            setTimeLeft({ time: timeLeft, uom: uom });
          }
        }
      }
    } else if (sendOTPResponse.isError) {
      //@ts-ignore
      setError(sendOTPResponse.error.data.message);
    }
  }, [sendOTPResponse]);

  const getPrincipalInvites = () => {
    fetchPrincipalInvite()
      .unwrap()
      .then((response) => {
        if (response && !_.isEmpty(response)) {
          navigateToPrincipalInvite();
        } else {
          navigateToFirmDetails();
        }
      })
      .catch(() => navigateToFirmDetails());
  };

  const getInvites = () => {
    fetchTeamInvites()
      .unwrap()
      .then((response) => {
        if (response && !_.isEmpty(response)) {
          navigateToTeamInviteAccept &&
            navigateToTeamInviteAccept(response?.[0]);
        } else {
          getPrincipalInvites();
        }
      })
      .catch(() => {
        getPrincipalInvites();
      });
  };

  useEffect(() => {
    if (workspacesResponse.isSuccess && workspacesResponse.data) {
      if (!_.isEmpty(workspacesResponse.data)) {
        dispatch(authenticate());
        if (
          fromURL &&
          fromURL !== '/' &&
          verifyUserResponse.data &&
          !['support', 'admin'].includes(verifyUserResponse.data.role)
        ) {
          console.log('here');
          navigateFunction(fromURL);
        } else {
          console.log('number: ', value);
          if (TourEnabledLogins.includes(value)) {
            console.log('run tour');
            navigateFunction(ALL_ROUTES.THREAD_BASE_ROUTE.path, {
              state: { runTour: true },
            });
          } else {
            navigateFunction(ALL_ROUTES.THREAD_BASE_ROUTE.path);
          }
        }
      } else {
        getInvites();
      }
    }
  }, [workspacesResponse]);

  // useEffect(() => {
  //   if (
  //     isAuthenticated &&
  //     verifyUserResponse.data &&
  //     !['support', 'admin'].includes(verifyUserResponse.data.role)
  //   ) {

  //   }
  // }, [isAuthenticated, verifyUserResponse]);

  useEffect(() => {
    const submitOnEnter = (event: any) => {
      if (
        event.key === 'Enter' &&
        !isOTPInputEmpty &&
        !locked &&
        !verifyUserResponse?.isLoading &&
        !workspacesResponse?.isFetching &&
        !getUserPermissionsResponse?.isFetching
      ) {
        onSubmit();
      }
    };
    document.addEventListener('keydown', submitOnEnter);
    return () => {
      document.removeEventListener('keydown', submitOnEnter);
    };
  }, [
    isOTPInputEmpty,
    locked,
    verifyUserResponse,
    workspacesResponse,
    getUserPermissionsResponse,
  ]);

  const onSubmit = () => {
    isMobile === true
      ? verifyUser({
          authChannel: 'mobile',
          mobile: `091${value}`,
          otp: otp,
          mfaStatus: mfaStatus,
        })
      : verifyUser({
          authChannel: 'email',
          email: value,
          otp: otp,
          mfaStatus: mfaStatus,
        });
  };

  useEffect(() => {
    if (value === undefined) {
      navigateFunction('/login');
    }
  }, []);

  useEffect(() => {
    if ((isMobile && !customerMobile) || isFocused) {
      setResendCodeEnabled(false);
      setKey(key + 1);
    }
  }, [isMobile, customerMobile, isFocused]);

  useEffect(() => {
    if (isMobile) {
      setOtp(otpFromStore);
    } else {
      setOtp(emailOtpFromStore);
    }
  }, [otpFromStore, emailOtpFromStore]);

  const isBtnDisabled = useMemo(() => {
    return (
      isOTPInputEmpty ||
      locked ||
      verifyUserResponse?.isLoading ||
      workspacesResponse?.isLoading ||
      workspacesResponse?.isFetching ||
      getUserPermissionsResponse?.isLoading ||
      getUserPermissionsResponse?.isFetching
    );
  }, [
    isOTPInputEmpty,
    locked,
    verifyUserResponse,
    workspacesResponse,
    getUserPermissionsResponse,
  ]);

  const allowEmailLogin =
    invite &&
    invite.buyer.email &&
    customerMobile &&
    isMobile &&
    isOTPInputEmpty &&
    !locked;

  const renderer = ({ hours, minutes, seconds, completed }) => {
    if (completed || locked || resendCodeEnabled) {
      // Render a complete state
      return <>00:00</>;
    } else {
      // Render a countdown
      return (
        <span>
          {minutes}:{seconds}
        </span>
      );
    }
  };
  // }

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
            style={{
              ...styles.brandLogo,
              width: isPharmConnect ? '15vw' : '8vw',
            }}
            alt="logo"
          />
          <Text style={styles.regular16}>
            {isPharmConnect
              ? Strings.WELCOME_MESSAGE_3
              : Strings.WELCOME_MESSAGE_ZONO_DIGITAL}
          </Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.regular14Light}>{Strings.WE_SENT_CODE_ON}</Text>
          <View style={styles.rowCenter}>
            <Text style={[styles.regular24, { paddingVertical: 10 }]}>
              {isMobile === true
                ? `${Strings.MOBILE_PREFIX} ${value?.slice(
                    0,
                    5
                  )} ${value?.slice(5)}`
                : value}
            </Text>
            {isMobile && !customerMobile && (
              <Button
                variant="gradient"
                text="EDIT"
                gradientColors={Object.values(theme.gradientButton)}
                onPress={() =>
                  navigateToAddMobile &&
                  navigateToAddMobile(invite?.buyer.email ?? '')
                }
                style={styles.editButton}
                textStyle={styles.editbuttonText}
              />
            )}
          </View>
          <Text style={styles.regular14Light}>
            {Strings.FOUR_DIGIT_BELOW.replace(
              'X',
              isMobile ? 'mobile number' : 'email'
            )}
          </Text>
        </View>
        <CodeField
          {...props}
          ref={ref}
          value={otp}
          onChangeText={(code: string) => {
            setOtp(numberRegexCheck(code));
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
                !_.isEmpty(error) && {
                  borderColor: colors.venetianRed.color,
                },
                { marginLeft: index === 0 ? 0 : 10 },
              ]}
              onLayout={getCellOnLayoutHandler(index)}
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </Text>
          )}
        />
        <View style={[styles.center, { width: wp(20) }]}>
          {locked ? (
            <OtpLockMessage
              error={error}
              timeLeft={timeLeft.time}
              uom={timeLeft.uom}
              setError={setError}
              setLocked={setLocked}
            />
          ) : !_.isEmpty(error) ? (
            <Text style={styles.error}>{error}</Text>
          ) : null}
        </View>
        <View
          style={[
            styles.rowCenter,
            { justifyContent: 'space-between', width: wp(22) },
          ]}
        >
          <View style={styles.rowCenter}>
            <Text style={styles.expireText}>
              {`${Strings.RESEND_OTP_IN} `}
              {
                <>
                  <Countdown
                    key={key}
                    date={locked ? Date.now() : Date.now() + 120000}
                    renderer={renderer}
                    onComplete={() => {
                      if (!locked) {
                        setResendCodeEnabled(true);
                      }
                      setOtp('');
                    }}
                  />
                  {/* <CountDown untisl={locked ? 0 : RESEND_COUNTER_SECONDS} /> */}
                </>
                // @ts-ignore
                // <CountDown
                //   key={key}
                //   until={locked ? 0 : RESEND_COUNTER_SECONDS}
                //   // @ts-ignore
                //   digitStyle={styles.digitBackgroundStyle}
                //   digitTxtStyle={styles.digitTextStyle}
                //   onFinish={() => {
                //     if (!locked) {
                //       setResendCodeEnabled(true);
                //     }
                //     setOtp('');
                //   }}
                //   separatorStyle={styles.seperatorStyle}
                //   timeToShow={['M', 'S']}
                //   showSeparator
                //   timeLabels={{ m: '', s: '' }}
                // />
              }{' '}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              setResendCodeEnabled(false);
              resendOTPInput();
              setError(
                verifyUserResponse?.data?.loginAttemptsLeftmessage ?? ''
              );
            }}
            style={styles.resendCodeAlignment}
            disabled={!resendCodeEnabled}
          >
            <Text
              style={[
                styles.resendCodeText,
                {
                  color: resendCodeEnabled
                    ? colors.apple.color
                    : colors.gray.primary,
                },
              ]}
            >
              {Strings.RESEND_OTP}
            </Text>
            <Icon
              name="reload"
              color={
                resendCodeEnabled ? colors.apple.color : colors.gray.primary
              }
              size={18}
              type="material-community"
            />
          </TouchableOpacity>
        </View>
      </View>
      <Button
        disabled={isBtnDisabled}
        variant={isBtnDisabled ? 'plain' : 'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        text={isBtnDisabled ? 'Verifying...' : 'Verify OTP'}
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonContainer}
        textStyle={[
          styles.buttonText,
          {
            color: isBtnDisabled ? colors.gray.primary : colors.white.color,
          },
        ]}
        onPress={onSubmit}
      />
      {allowEmailLogin ? (
        <View style={[styles.rowCenter, { justifyContent: 'center' }]}>
          <Text style={styles.regular14}>
            {Strings.UNABLE_TO_RECEIVE_ON_PHONE}
          </Text>
          <Text
            style={styles.bold14Green}
            onPress={() => navigateToLogin && navigateToLogin(false)}
          >
            {Strings.GET_OVER_EMAIL}
          </Text>
        </View>
      ) : (
        <View style={{ height: hp(0.5) }} />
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
    maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '14vw',
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', paddingVertical: hp(2) },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  regular16: {
    fontSize: 16,
    lineHeight: 20,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  regular14Light: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  codeFieldRoot: { marginTop: hp(2) },
  cell: {
    borderWidth: 1,
    textAlign: 'center',
    color: colors.eerieBlack.teritiary,
    borderRadius: 6,
    height: 70,
    width: 70,
    borderColor: colors.lavenderGray.color,
    fontSize: 28,
    lineHeight: 68,
    ...fontConfig.default.segoeBold,
  },
  focusCell: {
    borderColor: colors.indigo.color,
  },
  resendCodeText: {
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
  },
  resendCodeAlignment: { flexDirection: 'row', justifyContent: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 'auto',
  },
  digitTextStyle: {
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  seperatorStyle: { color: colors.eerieBlack.teritiary, marginTop: -4 },
  expireText: {
    fontSize: 14,
    color: colors.manatee.color,
    textAlign: 'center',
    ...fontConfig.default.segoeRegular,
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.eerieBlack.teritiary,
    lineHeight: 20,
  },
  bold14Green: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    color: colors.apple.color,
    lineHeight: 20,
    textDecorationLine: 'underline',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingTop: hp(2) },
  error: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.venetianRed.color,
    textAlign: 'center',
    paddingVertical: hp(1),
  },
  editButton: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginHorizontal: 5,
    borderRadius: 4,
  },
  editbuttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 12,
    letterSpacing: 1.2,
    lineHeight: 20,
    color: colors.white.color,
  },
  brandLogo: {
    // maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '15vw',
  },
});

export default OtpForm;
