import {
  ALL_ROUTES,
  Button,
  InputField,
  SUPER_ADMIN_ROUTES,
  SUPPORT_USER_ROUTES,
  Strings,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from 'react-native-confirmation-code-field';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useLocation, useNavigate } from 'react-router-dom';
import OtpLockMessage from '../otp-lock-message/otp-lock-message';
import {
  TeamInvite,
  authenticate,
  dispatch,
  getIsAuthenticated,
  getOtp,
  updateLoginTime,
  updateOtp,
  updateToken,
  updateUserRoles,
  useAddMfaChannelMutation,
  useAppSelector,
  useGetMappedWorkspacesForSupportUserMutation,
  useLazyGetUserPermissionsQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetWorkspaceQuery,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { TourEnabledLogins } from '../default-tour-enabled-logins';
import moment from 'moment';
import {
  emailValidate,
  mobileNumberValidate,
  valueRequired,
} from '@zonofi/common';

const TIMEOUT = 30;
const CELL_COUNT = 4;

export const AddAuthChannelForm: React.FC<any> = () => {
  const theme = useContext(ThemeContext).theme;

  const [empty, setEmpty] = useState(true);
  const [isValid, setIsValid] = useState(false);
  const [newContact, setNewContact] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isOTPInputEmpty, setIsOTPInputEmpty] = useState(true);
  const [locked, setLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ time: 0, uom: 'minutes' });

  const otpFromStore = useAppSelector(getOtp);
  const isAuthenticated = useAppSelector(getIsAuthenticated);

  const [addChannelAPI, addChannelAPIResponse] = useAddMfaChannelMutation();
  const [verifyOtp, verifyOtpResponse] = useVerifyOTPMutation();
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const [getTeamInvites] = useLazyGetTeamInviteQuery();

  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();

  const ref = useBlurOnFulfill({ value: otp, cellCount: CELL_COUNT });

  const location = useLocation();
  const navigateToFunc = useNavigate();

  const isMobile = location?.state?.isMobile;
  const fromURL = location?.state?.fromURL;
  const mfaStatus = location?.state?.mfaStatus;
  const availableContact = location?.state?.availableContact;
  const isEmailAvailable = location?.state?.isEmailAvailable;

  const [props, getCellOnLayoutHandler] = useClearByFocusCell({
    value: otp,
    setValue: setOtp,
  });

  const numberRegexCheck = (otpCode: string) => {
    const numbers = otpCode.match(/\d+/g);
    const validCode = Array.isArray(numbers) ? numbers.join('') : '';
    return validCode;
  };

  const addChannel = () => {
    // If logged-in through mobile, then verify new email
    if (isMobile) {
      addChannelAPI({
        email: newContact,
        mobile: `091${availableContact}`,
      });
    } else {
      addChannelAPI({
        email: availableContact,
        mobile: `091${newContact}`,
      });
    }
  };

  const verifyNewChannel = () => {
    if (isMobile) {
      verifyOtp({
        otp: otp,
        mfaStatus: mfaStatus,
        authChannel: 'email',
        email: newContact,
      });
    } else {
      verifyOtp({
        otp: otp,
        mfaStatus: mfaStatus,
        authChannel: 'mobile',
        mobile: `091${newContact}`,
      });
    }
  };

  const navigateToFirmDetails = () => {
    navigateToFunc('/firmDetails');
  };

  const navigateToTeamInviteAccept = (inviteDetails: TeamInvite) => {
    navigateToFunc('/team-member-accept-invite', {
      state: { inviteDetails: inviteDetails },
    });
  };

  const isBtnDisabled = useMemo(() => {
    const mobileNumberRegex = /^[0-9]{10}$/;
    return (
      addChannelAPIResponse?.isLoading ||
      locked ||
      (isMobile ? !isValid : !mobileNumberRegex.test(newContact))
    );
  }, [addChannelAPIResponse, locked, newContact, isValid]);

  useEffect(() => {
    if (mfaStatus === undefined) {
      navigateToFunc('/login');
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      if (fromURL) {
        navigateToFunc(fromURL);
      } else {
        console.log('number: ', availableContact);
        if (TourEnabledLogins.includes(availableContact)) {
          console.log('run tour');
          navigateToFunc(ALL_ROUTES.HOME_PAGE.path, {
            state: { runTour: true },
          });
        } else {
          navigateToFunc(ALL_ROUTES.HOME_PAGE.path);
        }
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    setOtp(otpFromStore);
  }, [otpFromStore]);

  useEffect(() => {
    if (otp) {
      const codearr = otp?.split('');
      if (codearr?.length === 4) {
        setIsOTPInputEmpty(false);
      } else {
        setIsOTPInputEmpty(true);
      }
    }
  }, [otp]);

  useEffect(() => {
    if (addChannelAPIResponse?.isSuccess) {
      dispatch(updateToken(addChannelAPIResponse?.data?.tempToken));
      dispatch(updateOtp(addChannelAPIResponse?.data?.otp?.toString()));
      setOtpSent(true);
    } else {
      if ((addChannelAPIResponse?.error as any)?.data?.message) {
        setError((addChannelAPIResponse?.error as any)?.data?.message);
      }
    }
  }, [addChannelAPIResponse]);

  useEffect(() => {
    if (
      verifyOtpResponse?.isError &&
      verifyOtpResponse?.error &&
      (verifyOtpResponse?.error as any)?.data?.statusCode === 401
    ) {
      navigateToFunc('/login', {
        state: { error: Strings.SESSION_EXPIRED },
      });
    }
    if (verifyOtpResponse?.isSuccess) {
      // Update user roles
      !_.isEmpty(verifyOtpResponse?.data?.workspaceRoles) &&
        dispatch(updateUserRoles(verifyOtpResponse?.data?.workspaceRoles));
      dispatch(updateLoginTime(moment().valueOf()));

      if (verifyOtpResponse.data.role === 'support') {
        getMappedWorkspacesForSupportUser({
          supportUserId: verifyOtpResponse?.data?.id,
        });
        dispatch(authenticate());
        navigateToFunc(SUPPORT_USER_ROUTES.CUSTOMERS_LIST);
      } else if (verifyOtpResponse.data.role === 'admin') {
        dispatch(authenticate());
        navigateToFunc(SUPER_ADMIN_ROUTES.ROLES_LIST);
      } else {
        if (!['support', 'admin'].includes(verifyOtpResponse?.data?.role)) {
          getUserPermissions();
        }
        fetchWorkspaces();
      }
    } else {
      if ((verifyOtpResponse?.error as any)?.data?.message) {
        setError((verifyOtpResponse?.error as any)?.data?.message);
      }
    }
  }, [verifyOtpResponse]);

  useEffect(() => {
    if (workspaces.isSuccess && workspaces.data) {
      if (!_.isEmpty(workspaces.data)) {
        dispatch(authenticate());
      } else {
        getTeamInvites()
          .unwrap()
          .then((response: TeamInvite[]) => {
            if (response && !_.isEmpty(response)) {
              navigateToTeamInviteAccept &&
                navigateToTeamInviteAccept(response?.[0]);
            } else {
              navigateToFirmDetails();
            }
          })
          .catch((e: any) => {
            navigateToFirmDetails();
          });
      }
    }
  }, [workspaces]);

  return (
    <View style={styles.root}>
      <View style={styles.container}>
        <View style={styles.alignItemCenter}>
          <Text
            style={[
              styles.semiBold20,
              styles.textCenter,
              { flexWrap: 'wrap', paddingTop: hp(2) },
            ]}
          >
            2-Step Authentication
          </Text>
          <View style={{ flexWrap: 'wrap', paddingTop: hp(4) }}>
            <Text
              style={[
                styles.semiBold22,
                styles.textCenter,
                { flexWrap: 'wrap', paddingTop: hp(2) },
              ]}
            >
              {Strings.MFA_CHANNEL_NOT_ADDED.replace(
                'X',
                isEmailAvailable ? 'phone number' : 'email'
              )}
            </Text>
            <Text
              style={[
                styles.regular16,
                styles.textCenter,
                { flexWrap: 'wrap', paddingTop: hp(2) },
              ]}
            >
              {Strings.MFA_CHANNEL_MANDATORY.replace(
                'X',
                isEmailAvailable ? 'Phone Number' : 'Email'
              ).replace('x', isEmailAvailable ? 'phone number' : 'email')}
            </Text>
          </View>
        </View>

        <View style={styles.codeFieldArea}>
          {otpSent ? (
            <View
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <View style={styles.columnCenter}>
                <Text style={styles.regular14Light}>
                  {Strings.WE_SENT_CODE_ON}
                </Text>
                <Text style={[styles.regular24, { paddingVertical: 10 }]}>
                  {isEmailAvailable
                    ? `${Strings.MOBILE_PREFIX} ${newContact.slice(
                        0,
                        5
                      )} ${newContact.slice(5)}`
                    : newContact}
                </Text>
                <Text style={styles.regular14Light}>
                  Enter the 4 digit code below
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
                    onClearError={() => {
                      setError('');
                      setLocked(false);
                    }}
                  />
                ) : !_.isEmpty(error) ? (
                  <Text style={styles.error}>{error}</Text>
                ) : null}
              </View>
            </View>
          ) : isEmailAvailable ? (
            <View style={styles.center}>
              <InputField
                label={'Mobile Number'}
                initialValue={newContact}
                validationRules={[valueRequired, mobileNumberValidate]}
                prefix={!_.isEmpty(newContact) ? Strings.MOBILE_PREFIX : ''}
                onValidate={(isValid, text) => {
                  setNewContact(text);
                  setLocked(false);
                  setError('');
                  setIsValid(isValid);
                }}
                maxLength={10}
                width={wp(20)}
                displayError={false}
                onSubmitEditing={() => {}}
              />
              <Text style={styles.regular12}>
                {Strings.FOUR_DIGIT_CODE_SENT}
              </Text>
              {!_.isEmpty(error) ? (
                <Text style={styles.error}>{error}</Text>
              ) : null}
            </View>
          ) : (
            <View style={styles.center}>
              <InputField
                label={'Email Id'}
                initialValue={newContact}
                validationRules={[valueRequired, emailValidate]}
                onValidate={(isValid, text) => {
                  setNewContact(text);
                  setLocked(false);
                  setError('');
                  setIsValid(isValid);
                }}
                width={wp(20)}
                displayError={false}
                onSubmitEditing={() => {}}
              />
              <Text style={styles.regular12}>
                {Strings.FOUR_DIGIT_CODE_SENT}
              </Text>
              {!_.isEmpty(error) ? (
                <Text style={styles.error}>{error}</Text>
              ) : null}
            </View>
          )}
        </View>
      </View>

      {otpSent ? (
        <Button
          disabled={isOTPInputEmpty || locked}
          variant={!isOTPInputEmpty && !locked ? 'gradient' : 'plain'}
          gradientColors={Object.values(theme.gradientButton)}
          text={'Enable Authentication & Login'}
          plainColor={colors.chineseWhite.primary}
          outerStyle={styles.buttonContainer}
          textStyle={[
            styles.buttonText,
            {
              color:
                !isOTPInputEmpty && !locked
                  ? colors.white.color
                  : colors.gray.primary,
            },
          ]}
          onPress={verifyNewChannel}
        />
      ) : (
        <Button
          disabled={isBtnDisabled}
          variant={isBtnDisabled ? 'plain' : 'gradient'}
          gradientColors={Object.values(theme.gradientButton)}
          text={addChannelAPIResponse.isLoading ? 'Sending OTP...' : 'Continue'}
          plainColor={colors.chineseWhite.primary}
          outerStyle={styles.buttonContainer}
          textStyle={[
            styles.buttonText,
            {
              color: isBtnDisabled ? colors.gray.primary : colors.white.color,
            },
          ]}
          onPress={addChannel}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  root: {
    paddingVertical: hp(4),
    paddingHorizontal: wp(4),
    backgroundColor: colors.white.color,
    borderRadius: 22,
    boxShadow: 'rgba(0, 0, 0, 0.05) 0px 0px 20px 20px',
  },
  container: {
    width: 400,
    justifyContent: 'center',
    alignItems: 'center',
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
  columnCenter: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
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
  semiBold22: {
    fontSize: 22,
    lineHeight: 28,
    ...fontConfig.default.segoeSemiBold,
    color: colors.eerieBlack.teritiary,
  },
  semiBold20: {
    fontSize: 20,
    lineHeight: 28,
    ...fontConfig.default.segoeSemiBold,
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
  regular12: {
    fontSize: 12,
    lineHeight: 16,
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
  center: {
    alignItems: 'center',
    paddingVertical: hp(1.5),
  },
  codeFieldRoot: {
    marginTop: hp(2),
  },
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
  error: {
    ...fontConfig.default.segoeBold,
    fontSize: 14,
    lineHeight: 16,
    color: colors.venetianRed.color,
    textAlign: 'center',
    paddingVertical: hp(1),
  },
});
