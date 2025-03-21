import { Z_SVGS } from '@zonofi/seller-design-system';
import {
  getCustomerInvite,
  useAppSelector,
  dispatch,
  authenticate,
  useAcceptPrincipalInviteMutation,
  useLazyGetWorkspaceQuery,
  getIsAuthenticated,
  useLazyGetUserPermissionsQuery,
  getUserData,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  colors,
  fontConfig,
  ALL_ROUTES,
  Strings,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface WorkspaceSuccessInfoProps {
  workspaceId: string;
}

export const WorkspaceSuccessInfo: React.FC<WorkspaceSuccessInfoProps> = ({
  workspaceId,
}) => {
  const theme = useContext(ThemeContext).theme;
  const inviteDetails = useAppSelector(getCustomerInvite);
  const companyName = inviteDetails?.seller.shortName;
  const inviteId = inviteDetails?.inviteId ?? '';
  const [acceptInvite, acceptInviteResponse] =
    useAcceptPrincipalInviteMutation();
  const [fetchWorkspace, workspace] = useLazyGetWorkspaceQuery();
  const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  const [submit, setSubmit] = useState(false);
  const isAuthenticated = useAppSelector(getIsAuthenticated);
  const navigate = useNavigate();
  const user = useAppSelector(getUserData);

  const onAccept = () => {
    if (inviteId) {
      acceptInvite({
        inviteId: inviteId,
        workspaceId: workspaceId,
        phoneNumber: user?.mobile,
      });
    } else {
      setSubmit(true);
    }
  };

  useEffect(() => {
    if (
      (acceptInviteResponse.isSuccess && acceptInviteResponse.data) ||
      submit
    ) {
      fetchWorkspace();
      getUserPermissions();
    }
  }, [submit, acceptInviteResponse]);

  useEffect(() => {
    if (workspace.isSuccess && workspace.data) {
      dispatch(authenticate());
    }
  }, [workspace]);

  useEffect(() => {
    if (isAuthenticated) {
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path, { state: { runTour: true } });
    }
  }, [isAuthenticated]);

  return (
    <View style={styles.container}>
      <View style={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <img
          src={Z_SVGS.SuccessTick}
          style={{
            height: 120,
            width: 120,
            paddingBottom: hp(2),
          }}
        />
        <Text style={[styles.bold22, { paddingVertical: hp(1) }]}>
          {Strings.CONGRATULATIONS}
        </Text>
        <View style={{ paddingTop: hp(1), paddingBottom: hp(5) }}>
          {companyName && (
            <>
              <Text style={styles.regular16}>
                {Strings.YOU_ARE_SUCCESSFULLY_CONNECTED}
              </Text>
              <Text style={styles.bold16}>{companyName}</Text>
            </>
          )}
        </View>
      </View>
      <Button
        variant="gradient"
        gradientColors={Object.values(theme.gradientButton)}
        text={Strings.GO_TO_HOME}
        onPress={onAccept}
        textStyle={styles.buttonText}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: hp(3),
    paddingHorizontal: wp(5),
    backgroundColor: colors.white.color,
    alignSelf: 'center',
    borderRadius: 22,
    justifyContent: 'space-between',
  },
  bold22: {
    ...fontConfig.default.segoeBold,
    fontSize: 22,
    lineHeight: 25,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  regular16: {
    ...fontConfig.default.segoeRegular,
    fontSize: 16,
    lineHeight: 19,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  bold16: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    lineHeight: 19,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  regular14: {
    ...fontConfig.default.segoeRegular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.eerieBlack.teritiary,
    textAlign: 'center',
  },
  buttonText: {
    ...fontConfig.default.segoeBold,
    fontSize: 16,
    textAlign: 'center',
    color: colors.white.color,
  },
});

export default WorkspaceSuccessInfo;
