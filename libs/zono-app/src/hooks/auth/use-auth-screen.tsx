import { useState } from 'react';
import {
  getEmailOtp,
  getOtp,
  useAppSelector,
  useSendOTPMutation,
  useResendOTPMutation,
  useVerifyOTPMutation,
  getUserData,
  User,
  authenticate,
  dispatch,
  updateUser,
  useAcceptTeamInviteMutation,
  useLazyGetPrincipalInviteQuery,
  useLazyGetTeamInviteQuery,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useRegenerateTokenMutation,
  useUpdateFCMTokenMutation,
} from '@zonofi/seller-rtk-store';
import { getApp } from '@react-native-firebase/app';
import { getMessaging, getToken } from '@react-native-firebase/messaging';
import { isEmpty, upperCase } from 'lodash';
import { AppName, DevicePlatform } from '@zonofi/common';
import { Platform } from 'react-native';
import { ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';

export const useAuthScreen = () => {
  const navigation = useNavigation();
  const emailOtp = useAppSelector(getEmailOtp);
  const mobileOtp = useAppSelector(getOtp);
  const user = useAppSelector(getUserData);

  const [sendOTPApiReq, sendOTPApiRes] = useSendOTPMutation();
  const [resendOTPApiReq, resendOTPApiRes] = useResendOTPMutation();
  const [verifyOTPApiReq, verifyOTPApiRes] = useVerifyOTPMutation();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [fetchWorkspaces] = useLazyGetWorkspaceQuery();
  const [fetchTeamInvite] = useLazyGetTeamInviteQuery();
  const [fetchPrincipalInvite] = useLazyGetPrincipalInviteQuery();
  const [acceptTeamInvite] = useAcceptTeamInviteMutation();
  const [updateFCMToken] = useUpdateFCMTokenMutation();
  const [regenerateToken] = useRegenerateTokenMutation();

  const [allAPILoading, setAllAPILoading] = useState<boolean>(false);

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

  const onVerifyOTPPress = (data: User) => {
    setAllAPILoading(true);
    const { token, workspaceId, role } = data;

    if (token && workspaceId) {
      updateFCMTokenCall(data);
    }

    if (!['support', 'admin'].includes(role)) {
      getUserPermissions();
      fetchWorkspaces()
        .unwrap()
        .then((data) => {
          if (!isEmpty(data)) {
            fetchPrincipalInvite();
            dispatch(authenticate());
          } else {
            fetchTeamInvite().then(({ data: response }) => {
              if (response && !isEmpty(response)) {
                const invite = response[0];
                dispatch(
                  updateUser({
                    ...user,
                    firstName: invite?.name,
                    inviteUserType: invite?.userType,
                    newUser: true,
                  })
                );
                acceptTeamInvite(invite?.id).then(() => {
                  regenerateToken({
                    token: user.token,
                    refreshToken: user.refreshToken,
                  }).then(() => {
                    fetchWorkspaces();
                    getUserPermissions();
                  });
                });
              } else {
                fetchPrincipalInvite().then(({ data: response }) => {
                  if (!isEmpty(response)) {
                    // @ts-ignore
                    navigation.navigate(ZONOAPPROUTES.PRINCIPLE_INVITE_SCREEN);
                  }
                });
              }
            });
          }
        });
    }
  };

  return {
    emailOtp,
    mobileOtp,
    sendOTPApiReq,
    sendOTPApiRes,
    resendOTPApiReq,
    resendOTPApiRes,
    verifyOTPApiReq,
    verifyOTPApiRes,
    onVerifyOTPPress,
  };
};
