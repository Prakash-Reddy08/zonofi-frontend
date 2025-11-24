import React, { useEffect } from 'react';
import { ZONOAPPROUTES } from '../constants';
import {
  User,
  authenticate,
  dispatch,
  getUserData,
  updateUser,
  useAcceptTeamInviteMutation,
  useAppSelector,
  useLazyGetPrincipalInviteQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useRegenerateTokenMutation,
  useUpdateFCMTokenMutation,
  useVerifyOTPMutation,
} from '@zonofi/seller-rtk-store';
import { AuthErrorState, AuthState } from '../types';
import _, { upperCase } from 'lodash';
import { GradientButton } from '../common';
import { colors } from '../styles';
import { getApp } from '@react-native-firebase/app';
import { getMessaging, getToken } from '@react-native-firebase/messaging';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../navigation';
import { Strings } from '../locales';
import { Platform } from 'react-native';
import { appendCountryCode, AppName, DevicePlatform } from '@zonofi/common';

interface VerifyOtpButtonProps {
  mfaStatus: boolean;
  error: AuthErrorState;
  setError: (val: AuthErrorState) => void;
  authState: AuthState;
  setAuthState: (val: AuthState) => void;
}

export const VerifyOtpButton: React.FC<VerifyOtpButtonProps> = ({
  mfaStatus,
  error,
  setError,
  authState,
  setAuthState,
}) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<AuthStackParamList>>();
  const { channel, inputValue, firstVerified, otp } = authState;

  const [verifyOtp, verifyUserResponse] = useVerifyOTPMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [fetchWorkspaces, workspaces] = useLazyGetWorkspaceQuery();
  const [fetchTeamInvite] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvite] = useLazyGetPrincipalInviteQuery();
  const [acceptTeamInvite, acceptTeamInviteResponse] =
    useAcceptTeamInviteMutation();
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const [regenerateToken] = useRegenerateTokenMutation();

  const user = useAppSelector(getUserData);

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
        mobile: appendCountryCode(inputValue),
      });
    } else {
      verifyOtp({
        ...payload,
        email: inputValue,
      });
    }
  };

  const updateFCMTokenCall = async (data: User) => {
    const app = getApp();
    const messaging = getMessaging(app);

    const fcmtoken = await getToken(messaging);
    updateFCMToken({
      appName: AppName.SELLER,
      devicePlatform: upperCase(Platform.OS) as DevicePlatform,
      token: fcmtoken,
      userId: data?.id,
      deviceId: fcmtoken,
      sellerWorkspaceId: data?.workspaceId,
    });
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
        } else {
          getUserPermissions();
          fetchWorkspaces();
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
        fetchPrincipalInvite();
        dispatch(authenticate());
      } else {
        fetchTeamInvite().then(({ data: response }) => {
          if (response && !_.isEmpty(response)) {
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
        regenerateToken({
          token: user.token,
          refreshToken: user.refreshToken,
        }).then(() => {
          fetchWorkspaces();
          getUserPermissions();
        });
      }
    }
  }, [acceptTeamInviteResponse]);

  return (
    <GradientButton
      onPress={onSubmit}
      text={mfaStatus && !firstVerified ? Strings.CONTINUE : Strings.LOG_IN}
      isLoading={verifyUserResponse.isLoading || workspaces.isFetching}
      disabled={error?.disabled}
      gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
    />
  );
};
