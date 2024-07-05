import React, { useEffect } from 'react';
import { Strings, ZONOAPPROUTES } from '../constants';
import {
  AppName,
  DevicePlatform,
  User,
  authenticate,
  dispatch,
  getCustomerInvite,
  getEmailOtp,
  getFCMToken,
  getOtp,
  getUserData,
  store,
  storeFCMToken,
  updateUser,
  useAcceptTeamInviteMutation,
  useAppSelector,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetPrincipalInviteQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useUpdateFCMTokenMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { AuthErrorState, AuthState, InviteUserType } from '../types';
import _ from 'lodash';
import { GradientButton } from '../common';
import { colors } from '../styles';
import messaging from '@react-native-firebase/messaging';

interface VerifyOtpButtonProps {
  mfaStatus: boolean;
  error: AuthErrorState;
  setError: (val: AuthErrorState) => void;
  navigation: any;
  authState: AuthState;
  setAuthState: (val: AuthState) => void;
  onVerifyOtpSuccessCustomNavigation?: () => void;
  forPrincipalInvite: boolean;
}

export const VerifyOtpButton: React.FC<VerifyOtpButtonProps> = ({
  mfaStatus,
  error,
  setError,
  navigation,
  authState,
  setAuthState,
  onVerifyOtpSuccessCustomNavigation,
}) => {
  const { channel, inputValue, firstVerified, otp } = authState;

  const [verifyOtp, verifyUserResponse] = useVerifyOTPMutation();
  const [fetchAllAssignedCustomer] = useLazyGetAllAssignedCustomersQuery();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const [fetchTeamInvite] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvite] = useLazyGetPrincipalInviteQuery();
  const [acceptTeamInvite, acceptTeamInviteResponse] =
    useAcceptTeamInviteMutation();
  const [updateFCMToken] = useUpdateFCMTokenMutation();

  const customerInvite = useAppSelector(getCustomerInvite);
  const user = useAppSelector(getUserData);
  const customerInviteIsMobile = customerInvite?.isMobile ?? true;
  const fcmReduxToken = getFCMToken(store.getState());

  const clearOtp = () => {
    setAuthState({ ...authState, otp: '' });
  };

  const onSubmit = () => {
    const payload = {
      mfaStatus: mfaStatus,
      otp: otp,
      authChannel: channel,
    };
    if (channel === 'mobile') {
      verifyOtp({
        ...payload,
        mobile: inputValue,
      });
    } else {
      verifyOtp({
        ...payload,
        email: inputValue,
      });
    }
  };

  const updateFCMTokenCall = async (data: User) => {
    const fcmtoken = await messaging().getToken();
    if (fcmtoken !== fcmReduxToken) {
      dispatch(
        updateFCMToken({
          appName: AppName.SELLER,
          devicePlatform: DevicePlatform.ANDROID,
          token: fcmtoken,
          userId: data?.id,
          deviceId: fcmtoken,
          sellerWorkspaceId: data?.workspaceId,
        })
      );
      dispatch(storeFCMToken(fcmtoken));
    }
  };

  React.useEffect(() => {
    if (verifyUserResponse.isSuccess && verifyUserResponse.data) {
      const attemptsLeft = verifyUserResponse.data.attemptsLeft;
      const message = verifyUserResponse.data.message;
      const timeLeft = verifyUserResponse.data.timeLeft;
      const alertMessage = verifyUserResponse.data.alertMessage;
      const uom = verifyUserResponse.data.uom ?? 'minutes';

      if (
        verifyUserResponse.data?.token &&
        verifyUserResponse.data?.workspaceId
      ) {
        updateFCMTokenCall(verifyUserResponse.data);
      }

      if (message) {
        setError({
          ...error,
          disabled: false,
          errorMessage: `${message}\n${verifyUserResponse.data.loginAttemptsLeftmessage}`,
        });
        if (attemptsLeft === 0 && timeLeft) {
          clearOtp();
          setError({
            disabled: true,
            errorMessage: message,
            resendCode: false,
            locked: { timeLeft, uom },
          });
        }
      } else if (alertMessage) {
        setError({
          ...error,
          errorMessage: alertMessage,
        });
        clearOtp();
      } else {
        if (['support', 'admin'].includes(verifyUserResponse?.data?.role)) {
          navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN, {
            errorState: {
              errorMessage: Strings.NO_PERMISSION,
            },
          });
        }
        if (channel === 'email' && !customerInviteIsMobile) {
          navigation.navigate(ZONOAPPROUTES.CUSTOMER_MOBILE_ONBOARDING_SCREEN, {
            email: inputValue,
          });
        } else if (firstVerified || !mfaStatus) {
          if (!['support', 'admin'].includes(verifyUserResponse?.data?.role)) {
            getUserPermissions();
          }
          fetchWorkspaces();
        } else if (authState.channelNotAvailable !== 'none') {
          navigation.navigate(ZONOAPPROUTES.ADD_AUTH_CHANNEL_SCREEN, {
            channel: authState.channelNotAvailable,
            existingContact:
              authState.channel === 'email'
                ? verifyUserResponse?.data?.email
                : verifyUserResponse?.data?.mobile,
          });
        } else {
          if (authState.channel === 'email') {
            setAuthState({
              firstVerified: true,
              channel: 'mobile',
              inputValue: verifyUserResponse?.data?.mobile,
              otp: getOtp(store.getState()),
              channelNotAvailable: authState.channelNotAvailable,
            });
          } else {
            setAuthState({
              firstVerified: true,
              channel: 'email',
              inputValue: verifyUserResponse?.data?.email,
              otp: getEmailOtp(store.getState()),
              channelNotAvailable: authState.channelNotAvailable,
            });
          }
        }
      }
    } else if (verifyUserResponse.isError && verifyUserResponse.error) {
      setError({
        ...error,
        disabled: false,
        // @ts-ignore
        errorMessage: verifyUserResponse.error?.data?.message,
      });
    }
  }, [verifyUserResponse]);

  React.useEffect(() => {
    if (
      !(
        workspaces.isFetching ||
        workspaces.isLoading ||
        workspaces.isUninitialized
      ) &&
      workspaces.isSuccess &&
      workspaces.data
    ) {
      if (!_.isEmpty(workspaces.data)) {
        const workspace = workspaces.data[0];
        const isCfa = user.inviteUserType === InviteUserType.CFA;
        const isPrincipal =
          _.isEmpty(workspace) || (workspace.isSeller && !workspace.isBuyer);
        const isSalesGuy = user.inviteUserType === InviteUserType.SALES;

        if (isSalesGuy) {
          fetchAllAssignedCustomer({
            teamMemberId: user.inviteId,
            workspaceId: workspace.id,
          });
        }

        // if (!_.isUndefined(onVerifyOtpSuccessCustomNavigation)) {
        //   onVerifyOtpSuccessCustomNavigation();
        // } else {
        //   fetchPrincipalInvite();
        //   dispatch(authenticate());
        // }
        if ((isCfa || isPrincipal) && !isSalesGuy) {
          navigation.navigate(ZONOAPPROUTES.LOGIN_SCREEN, {
            errorState: {
              errorMessage: 'Permission Restricted!',
            },
          });
        } else {
          if (!_.isUndefined(onVerifyOtpSuccessCustomNavigation)) {
            onVerifyOtpSuccessCustomNavigation();
          } else {
            fetchPrincipalInvite();
            dispatch(authenticate());
          }
        }
      } else {
        fetchTeamInvite().then(({ data: response }) => {
          if (!_.isEmpty(response)) {
            const invite = response[0];
            acceptTeamInvite(invite?.id);
            dispatch(
              updateUser({
                ...user,
                firstName: invite?.name,
                inviteUserType: invite?.userType,
                newUser: true,
              })
            );
          } else {
            fetchPrincipalInvite().then(({ data: response }) => {
              if (!_.isEmpty(response)) {
                navigation.navigate(ZONOAPPROUTES.PRINCIPLE_INVITE_SCREEN);
              }
            });
          }
        });
      }
    }
  }, [workspaces]);

  useEffect(() => {
    if (acceptTeamInviteResponse?.isSuccess) {
      if (acceptTeamInviteResponse?.data?.success) {
        fetchWorkspaces();
      }
    }
  }, [acceptTeamInviteResponse]);

  return (
    <>
      <GradientButton
        onPress={onSubmit}
        text={mfaStatus && !firstVerified ? Strings.CONTINUE : Strings.LOG_IN}
        isLoading={verifyUserResponse.isLoading || workspaces.isFetching}
        disabled={error?.disabled}
        gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
      />
    </>
  );
};
