import React, { useContext, useEffect, useMemo, useState } from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  ALL_ROUTES,
  Button,
  Environment,
  SHARED_SVGS,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
  Strings,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { StyleSheet, View, Text } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import _ from 'lodash';
import { EditCodeField } from './edit-code-field';
import { VerifiedCodeField } from './verified-code-field';
import {
  TeamInvite,
  authenticate,
  dispatch,
  getCustomerInvite,
  getEmailOtp,
  getIsAuthenticated,
  getOtp,
  getResendOtp,
  updateLoginTime,
  updateUserRoles,
  useAppSelector,
  useGetMappedWorkspacesForSupportUserMutation,
  useLazyGetUserPermissionsQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetWorkspaceQuery,
  useResendOTPMutation,
  useVerifyOTPMutation,
  TrackEventType,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { useLocation, useNavigate } from 'react-router-dom';
import { TourEnabledLogins } from '../default-tour-enabled-logins';
import moment from 'moment';
import { getConfigValue } from '@zonofi/common';

const CELL_COUNT = 4;

interface DualOtpForm {
  navigateFunction: (url: string, state?: {}) => void;
  navigateToFirmDetails: () => void;
  navigateToLogin?: (state?: boolean) => void;
  navigateToAddMobile?: (val: string) => void;
  navigateToTeamInviteAccept?: (inviteDetails: TeamInvite) => void;
  navigateToGetStarted?: () => void;
}

export const DualOtpForm: React.FC<DualOtpForm> = ({
  navigateFunction,
  navigateToFirmDetails,
  navigateToLogin,
  navigateToAddMobile,
  navigateToTeamInviteAccept,
  navigateToGetStarted,
}) => {
  const { theme } = useContext(ThemeContext);
  const isFocused = true;
  const [otp, setOtp] = useState('');
  const [firstContactVerified, setFirstContactVerified] = useState(false);
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });
  const [resendCodeEnabled, setResendCodeEnabled] = useState(false);
  const [error, setError] = useState('');
  const [key, setKey] = useState(0);
  const [animationClass, setAnimationClass] = useState('fade-in-bottom');
  const location = useLocation();

  const value = location?.state?.value;
  const isMobile = location?.state?.isMobile;
  const fromURL = location?.state?.from;
  const mfaStatus = location?.state?.mfaStatus;

  const [verifyFirstContact, verifyFirstContactResponse] =
    useVerifyOTPMutation();
  const [verifySecondContact, verifySecondContactResponse] =
    useVerifyOTPMutation();
  const [resendOtp, resendOTPResponse] = useResendOTPMutation();
  const [fetchWorkspaces, workspacesResponse] = useLazyGetWorkspaceQuery();
  const [getTeamInvites] = useLazyGetTeamInviteQuery();
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [trackEventAPI] = useTrackEventMutation();

  const resendOtpValue: string = useAppSelector(getResendOtp);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const invite = useAppSelector(getCustomerInvite);
  const customerMobile = invite?.isMobile;
  const mobileOtpFromStore = useAppSelector(getOtp);
  const emailOtpFromStore = useAppSelector(getEmailOtp);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });
  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const resendOTPInput = () => {
    if (firstContactVerified) {
      if (verifyFirstContactResponse?.data?.mfaAuthChannel === 'mobile') {
        resendOtp({
          authChannel: 'mobile',
          mobile: `${verifyFirstContactResponse?.data?.mobile}`,
        });
      } else {
        resendOtp({
          authChannel: 'email',
          email: verifyFirstContactResponse?.data?.email,
        });
      }
    } else {
      if (isMobile) {
        resendOtp({ authChannel: 'mobile', mobile: `091${value}` });
      } else {
        resendOtp({ authChannel: 'email', email: value });
      }
    }
    setOtp('');
    setError('');
    setKey(key + 1);
  };

  const onSubmit = () => {
    if (!firstContactVerified) {
      if (isMobile) {
        verifyFirstContact({
          authChannel: 'mobile',
          mobile: `091${value}`,
          otp: otp,
          mfaStatus: mfaStatus,
        });
      } else {
        verifyFirstContact({
          authChannel: 'email',
          email: value,
          otp: otp,
          mfaStatus: mfaStatus,
        });
      }
    } else {
      if (verifyFirstContactResponse?.data?.mfaAuthChannel === 'mobile') {
        verifySecondContact({
          authChannel: 'mobile',
          mobile: verifyFirstContactResponse?.data?.mobile,
          otp: otp,
          mfaStatus: mfaStatus,
        });
      } else {
        verifySecondContact({
          authChannel: 'email',
          email: verifyFirstContactResponse?.data?.email,
          otp: otp,
          mfaStatus: mfaStatus,
        });
      }
    }
  };

  useEffect(() => {
    if (!firstContactVerified) {
      setOtp(isMobile ? mobileOtpFromStore : emailOtpFromStore);
    } else {
      setOtp(
        verifyFirstContactResponse?.data?.mfaAuthChannel === 'mobile'
          ? mobileOtpFromStore
          : emailOtpFromStore
      );
    }
  }, [mobileOtpFromStore, emailOtpFromStore, firstContactVerified]);

  useEffect(() => {
    if ((isMobile && !customerMobile) || isFocused) {
      setResendCodeEnabled(false);
      setKey(key + 1);
    }
  }, [isMobile, customerMobile, isFocused]);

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
      verifyFirstContactResponse?.isError &&
      verifyFirstContactResponse?.error &&
      (verifyFirstContactResponse?.error as any)?.data?.statusCode === 401
    ) {
      navigateFunction('/login', {
        state: { error: Strings.SESSION_EXPIRED },
      });
    }
    if (
      verifyFirstContactResponse.isSuccess &&
      verifyFirstContactResponse.data
    ) {
      const attemptsLeft = verifyFirstContactResponse?.data?.attemptsLeft;
      const message = verifyFirstContactResponse?.data?.message;
      const timeLeft = verifyFirstContactResponse?.data?.timeLeft;
      const alertMessage = verifyFirstContactResponse?.data?.alertMessage;
      const uom = verifyFirstContactResponse?.data?.uom ?? 'minutes';
      if (message) {
        setError(
          `${message}\n${verifyFirstContactResponse?.data?.loginAttemptsLeftmessage}`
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
        setLocked(false);
        setError('');
        setTimeLeft({ time: 0, uom: 'minutes' });
        setResendCodeEnabled(false);
        setKey(key + 1);
        setFirstContactVerified(true);
      }
    } else if (
      verifyFirstContactResponse.isError &&
      verifyFirstContactResponse?.error
    ) {
      // @ts-ignore
      setError(verifyFirstContactResponse?.error?.data?.message ?? '');
    }
  }, [verifyFirstContactResponse]);

  useEffect(() => {
    if (
      verifySecondContactResponse?.isError &&
      verifySecondContactResponse?.error &&
      (verifySecondContactResponse?.error as any)?.data?.statusCode === 401
    ) {
      navigateFunction('/login', {
        state: { error: Strings.SESSION_EXPIRED },
      });
    }
    if (
      verifySecondContactResponse.isSuccess &&
      verifySecondContactResponse.data
    ) {
      const attemptsLeft = verifySecondContactResponse?.data?.attemptsLeft;
      const message = verifySecondContactResponse?.data?.message;
      const timeLeft = verifySecondContactResponse?.data?.timeLeft;
      const alertMessage = verifySecondContactResponse?.data?.alertMessage;
      const uom = verifySecondContactResponse?.data?.uom ?? 'minutes';
      if (message) {
        setError(
          `${message}\n${verifySecondContactResponse?.data?.loginAttemptsLeftmessage}`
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
        // Update user roles
        !_.isEmpty(verifySecondContactResponse?.data?.workspaceRoles) &&
          dispatch(
            updateUserRoles(verifySecondContactResponse?.data?.workspaceRoles)
          );
        dispatch(updateLoginTime(moment().valueOf()));

        if (verifySecondContactResponse?.data?.role === 'support') {
          getMappedWorkspacesForSupportUser({
            supportUserId: verifySecondContactResponse?.data?.id,
          });
          dispatch(authenticate());
          navigateFunction(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
        } else if (verifySecondContactResponse?.data?.role === 'admin') {
          dispatch(authenticate());

          navigateFunction(SUPER_ADMIN_ROUTES.ROLES_LIST);
        } else {
          if (
            !['support', 'admin'].includes(
              verifySecondContactResponse?.data?.role
            )
          ) {
            getUserPermissions();
          }
          fetchWorkspaces();
        }
      }
    } else if (
      verifySecondContactResponse.isError &&
      verifySecondContactResponse.error
    ) {
      // @ts-ignore
      setError(verifySecondContactResponse?.error?.data?.message ?? '');
    }
  }, [verifySecondContactResponse]);

  useEffect(() => {
    if (workspacesResponse.isSuccess && workspacesResponse.data) {
      if (!_.isEmpty(workspacesResponse.data)) {
        dispatch(authenticate());
      } else {
        getTeamInvites()
          .unwrap()
          .then((response) => {
            if (response && !_.isEmpty(response)) {
              navigateToTeamInviteAccept &&
                navigateToTeamInviteAccept(response?.[0]);
            } else {
              // navigateToGetStarted && navigateToGetStarted();
              navigateToFirmDetails();
            }
          })
          .catch((e) => {
            navigateToFirmDetails();
          });
      }
    }
  }, [workspacesResponse]);

  useEffect(() => {
    if (isAuthenticated) {
      if (fromURL) {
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
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (resendOtpValue) {
      setOtp(resendOtpValue);
    }
  }, [resendOtpValue]);

  useEffect(() => {
    if (resendOTPResponse.isSuccess && resendOTPResponse?.data) {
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
      //@ts-ignore
      setError(resendOTPResponse?.error?.data?.message);
    }
  }, [resendOTPResponse]);

  useEffect(() => {
    if (value === undefined) {
      navigateFunction('/login');
    }
  }, []);

  useEffect(() => {
    const submitOnEnter = (event: any) => {
      if (event.key === 'Enter' && !isBtnDisabled) {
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
    firstContactVerified,
    verifyFirstContactResponse,
    otp,
  ]);

  const isBtnDisabled = useMemo(() => {
    return (
      isOTPInputEmpty ||
      locked ||
      verifyFirstContactResponse?.isLoading ||
      verifySecondContactResponse?.isLoading ||
      workspacesResponse?.isLoading
    );
  }, [
    isOTPInputEmpty,
    locked,
    verifyFirstContactResponse,
    verifySecondContactResponse,
    workspacesResponse,
  ]);

  return (
    <View style={styles.root}>
      <View style={styles.container}>
        <View style={styles.alignItemCenter}>
          {/* <img src={Z_SVGS.PharmarackVertical} style={styles.svg} alt="" /> */}
          <img
            src={isPharmConnect ? SHARED_SVGS.brandLogo : Z_SVGS.ZonoLogo}
            // @ts-ignore
            style={{
              ...styles.brandLogo,
              width: isPharmConnect ? '15vw' : '8vw',
            }}
            alt="logo"
          />
          <Text
            style={[
              styles.regular14,
              styles.textCenter,
              { flexWrap: 'wrap', paddingTop: hp(3) },
            ]}
          >
            {Strings.MFA_IS_ENABLED}
          </Text>
        </View>

        <View style={styles.codeFieldArea}>
          {firstContactVerified ? (
            <>
              <VerifiedCodeField
                codeFieldProps={props}
                CELL_COUNT={CELL_COUNT}
                contact={value}
                getCellOnLayoutHandler={getCellOnLayoutHandler}
                isMobile={isMobile}
              />
              <EditCodeField
                key={key}
                codeFieldProps={props}
                isMobile={
                  verifyFirstContactResponse?.data?.mfaAuthChannel === 'mobile'
                }
                ref={ref}
                otp={otp}
                setOtp={setOtp}
                CELL_COUNT={CELL_COUNT}
                numberRegexCheck={numberRegexCheck}
                getCellOnLayoutHandler={getCellOnLayoutHandler}
                contact={
                  verifyFirstContactResponse?.data?.mfaAuthChannel === 'mobile'
                    ? verifyFirstContactResponse?.data?.mobile?.slice(3)
                    : verifyFirstContactResponse?.data?.email || ''
                }
                error={error}
                locked={locked}
                timeLeft={timeLeft}
                setError={setError}
                setLocked={setLocked}
                setResendCodeEnabled={setResendCodeEnabled}
                resendOTPInput={resendOTPInput}
                loginAttemptsLeftmessage={
                  verifySecondContactResponse?.data?.loginAttemptsLeftmessage ||
                  ''
                }
                resendCodeEnabled={resendCodeEnabled}
              />
            </>
          ) : (
            <>
              <EditCodeField
                key={key}
                codeFieldProps={props}
                ref={ref}
                isMobile={isMobile}
                otp={otp}
                setOtp={setOtp}
                CELL_COUNT={CELL_COUNT}
                numberRegexCheck={numberRegexCheck}
                getCellOnLayoutHandler={getCellOnLayoutHandler}
                contact={value}
                error={error}
                locked={locked}
                timeLeft={timeLeft}
                setError={setError}
                setLocked={setLocked}
                setResendCodeEnabled={setResendCodeEnabled}
                resendOTPInput={resendOTPInput}
                loginAttemptsLeftmessage={
                  verifyFirstContactResponse?.data?.loginAttemptsLeftmessage ||
                  ''
                }
                resendCodeEnabled={resendCodeEnabled}
              />
            </>
          )}
        </View>
      </View>

      <Button
        disabled={isBtnDisabled}
        variant={isBtnDisabled ? 'plain' : 'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        text={
          verifyFirstContactResponse?.isLoading ||
          verifySecondContactResponse?.isLoading ||
          workspacesResponse?.isLoading
            ? 'Verifying...'
            : 'Continue'
        }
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
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white.color,
    borderRadius: 22,
    // @ts-ignore
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  container: {
    width: 400,
    justifyContent: 'center',
    alignItems: 'center',
  },
  svg: {
    maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '14vw',
  },
  textCenter: {
    textAlign: 'center',
  },
  alignItemCenter: {
    alignItems: 'center',
  },
  paddingVertical: {
    paddingVertical: hp(2),
  },
  rowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  regular16: {
    fontSize: 16,
    lineHeight: 20,
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
  },
  regular24: {
    fontSize: 24,
    lineHeight: 28,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    color: colors.eerieBlack.teritiary,
    lineHeight: 20,
  },
  regular14Light: {
    fontSize: 14,
    lineHeight: 19,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  buttonContainer: {
    paddingTop: hp(2),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  codeFieldArea: {
    minHeight: 320,
    justifyContent: 'center',
  },
  brandLogo: {
    // maxWidth: 180,
    height: 'auto',
    // @ts-ignore
    width: '15vw',
  },
});
