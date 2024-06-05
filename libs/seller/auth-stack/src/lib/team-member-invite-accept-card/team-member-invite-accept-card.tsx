import { getConfigValue } from '@zonofi/common';
import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  TeamInvite,
  authenticate,
  useAcceptTeamInviteMutation,
  useLazyGetWorkspaceQuery,
  useAppSelector,
  getToken,
  useRegenerateTokenMutation,
  getRefreshToken,
  useLazyGetUserPermissionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  Button,
  Environment,
  ThemeContext,
  colors,
  fontConfig,
} from '@zonofi/shared';
import _ from 'lodash';

import React, { useContext, useEffect, useMemo } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

interface TeamMemberInviteAcceptCardParams {
  inviteDetails: TeamInvite;
}
export const TeamMemberInviteAcceptCard: React.FC<
  TeamMemberInviteAcceptCardParams
> = ({ inviteDetails }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const [acceptInvite, acceptInviteResponse] = useAcceptTeamInviteMutation();
  const [fetchWorkspaces, workspaceResponse] = useLazyGetWorkspaceQuery();
  const [regenerateToken, regenerateTokenResponse] =
    useRegenerateTokenMutation();
  const [getUserPermissions, getUserPermissionsResponse] =
    useLazyGetUserPermissionsQuery();
  const token = useAppSelector(getToken);
  const refreshToken = useAppSelector(getRefreshToken);

  const onAccept = async () => {
    await acceptInvite(inviteDetails?.id);
  };

  useEffect(() => {
    if (acceptInviteResponse?.isSuccess && acceptInviteResponse?.data) {
      if (token && refreshToken) {
        regenerateToken({
          token: token,
          refreshToken: refreshToken,
        });
      }
    }
  }, [acceptInviteResponse]);

  useEffect(() => {
    if (regenerateTokenResponse?.isSuccess) {
      fetchWorkspaces();
      getUserPermissions();
    }
  }, [regenerateTokenResponse]);

  useEffect(() => {
    if (workspaceResponse?.isSuccess && !_.isEmpty(workspaceResponse)) {
      dispatch(authenticate());
      navigate(ALL_ROUTES.HOME_PAGE.path, { replace: true });
    }
  }, [workspaceResponse]);

  const disabled = useMemo(() => {
    return (
      acceptInviteResponse?.isLoading ||
      workspaceResponse?.isLoading ||
      getUserPermissionsResponse?.isLoading ||
      regenerateTokenResponse?.isLoading
    );
  }, [
    acceptInviteResponse,
    workspaceResponse,
    getUserPermissionsResponse,
    regenerateTokenResponse,
  ]);

  return (
    <View style={styles.outerContainer}>
      <img
        width="33vw"
        style={{ width: '33vw', alignSelf: 'center' }}
        src={Z_SVGS.TeamMemberInviteCardBg}
        alt="TeamMemberInviteCardBg"
      />

      <View style={styles.container}>
        <View style={styles.center}>
          <Text style={styles.regular16}>
            You have been invited to the firm
          </Text>
          <Text style={styles.bold20}>
            {inviteDetails?.senderWorkspace?.spaceName}
          </Text>
          <Text style={styles.regular16}>
            {inviteDetails?.senderWorkspace?.userName}
          </Text>
        </View>
        <View style={styles.center}>
          <Text style={styles.regular16}>
            {`${
              isPharmConnect ? 'PharmConnect 2.0' : 'Zono Digital 2.0'
            } work best when you are a part of a team. Accept the
            invite and start collaborating with your team members from`}{' '}
            {inviteDetails?.senderWorkspace?.spaceName}.
          </Text>
        </View>
      </View>
      <Button
        disabled={disabled}
        variant={disabled ? 'plain' : 'gradient'}
        gradientColors={Object.values(theme.gradientButton)}
        plainColor={colors.chineseWhite.primary}
        outerStyle={styles.buttonContainer}
        text={disabled ? 'Loading...' : 'Accept the Invite'}
        textStyle={[
          {
            fontSize: 16,
            textAlign: 'center',
            ...theme.fontConfig.regular,
            color: disabled ? colors.gray.primary : colors.white.color,
          },
        ]}
        onPress={onAccept}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    paddingBottom: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
    // @ts-ignore
    width: '33vw',
  },
  container: { flex: 1, justifyContent: 'space-between', alignItems: 'center' },
  center: { alignItems: 'center', paddingVertical: hp(1.5) },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  digitBackgroundStyle: {
    backgroundColor: 'transparent',
    width: 'auto',
    height: 16,
  },
  regular16: {
    fontSize: 16,
    lineHeight: 21,
    ...fontConfig.default.segoeRegular,
    color: colors.eerieBlack.teritiary,
    paddingVertical: hp(1),
    textAlign: 'center',
  },
  bold20: {
    fontSize: 20,
    lineHeight: 26,
    ...fontConfig.default.segoeBold,
    color: colors.eerieBlack.teritiary,
  },
  regular12: {
    fontSize: 12,
    lineHeight: 16,
    ...fontConfig.default.segoeRegular,
    color: colors.manatee.color,
  },
  error: {
    fontSize: 14,
    color: colors.venetianRed.color,
    ...fontConfig.default.segoeBold,
    textAlign: 'center',
    lineHeight: 16,
    paddingVertical: hp(1),
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
  },
  buttonContainer: { paddingTop: hp(2) },
});

export default TeamMemberInviteAcceptCard;
