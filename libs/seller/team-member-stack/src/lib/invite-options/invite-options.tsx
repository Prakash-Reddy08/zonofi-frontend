import {
  CustomerGroup,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  useLazyGetChannelMembersSentInviteQuery,
  useReinviteTeamMemberMutation,
  useRevokeTeamMemberMutation,
  useUpdateInviteStatusMutation,
  useUpdateTeamMemberRoleMutation,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  fontConfig,
  StatusVariants,
  Strings,
  TeamInviteStatus,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface InviteOptionsProps {
  closeModal: () => void;
  inviteStatus: string;
  id: string;
  userId: string;
  mobile: string;
  name: string;
  routes: CustomerGroup[];
}

interface InviteOptionProperties {
  text: string;
  onPress: () => void;
  colors: ButtonColors;
}

interface ButtonColors {
  backgroundColor: string;
  textColor: string;
}

export const InviteOptions: React.FC<InviteOptionsProps> = ({
  closeModal,
  inviteStatus,
  id,
  userId,
  mobile,
  name,
  routes,
}) => {
  const dispatch = useDispatch();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [invite, inviteResponse] = useUpdateInviteStatusMutation();
  const [reInvite, reInviteResponse] = useReinviteTeamMemberMutation();
  const [revoke, revokeResponse] = useRevokeTeamMemberMutation();
  const [updateRole, updateRoleResponse] = useUpdateTeamMemberRoleMutation();
  const [fetch] = useLazyGetChannelMembersSentInviteQuery();

  const formattedMobile = `+${mobile.slice(1, 3)} ${mobile.slice(3)}`;

  const onInvite = () => {
    invite(id);
    fetch({ workspaceId: workspaceId });
    closeModal();
  };

  const onReinvite = () => {
    reInvite({ phone: mobile, senderWorkspaceId: workspaceId });
    fetch({ workspaceId: workspaceId });
    closeModal();
  };

  const onRevoke = () => {
    revoke({ workspaceId: workspaceId, userId: userId });
    fetch({ workspaceId: workspaceId });
    closeModal();
  };

  const onPromote = () => {
    updateRole({ workspaceId: workspaceId, userId: userId, userRole: 'admin' });
    fetch({ workspaceId: workspaceId });
    closeModal();
  };

  useEffect(() => {
    if (inviteResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Team member invited succeessfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (inviteResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error in inviting the team member',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [inviteResponse]);

  useEffect(() => {
    if (reInviteResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: reInviteResponse.data,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (reInviteResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error in re-inviting the team member',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [reInviteResponse]);

  useEffect(() => {
    if (revokeResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Team member removed succeessfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (revokeResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error in removing the team member',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [revokeResponse]);

  useEffect(() => {
    if (updateRoleResponse.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Team member promoted succeessfully',
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
    } else if (updateRoleResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Error in promoting the team member',
          responseStatus: 'ERROR',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [updateRoleResponse]);

  const getColors = (type?: string): ButtonColors => {
    switch (type) {
      case StatusVariants.ERROR:
        return {
          backgroundColor: colors.venetianRed.opacity10,
          textColor: colors.venetianRed.color,
        };
      case StatusVariants.SUCCESS:
        return {
          backgroundColor: colors.japaneseIndigo.primary,
          textColor: colors.munsellGreen.color,
        };
      case StatusVariants.NEUTRAL:
        return {
          backgroundColor: colors.manatee.opacity10,
          textColor: colors.manatee.color,
        };
      default:
        return {
          backgroundColor: colors.transparent.color,
          textColor: colors.white.color,
        };
    }
  };

  const optionButtons = (): InviteOptionProperties[] => {
    switch (inviteStatus) {
      case TeamInviteStatus.NOTINVITED:
        return [
          {
            text: Strings.INVITE,
            onPress: onInvite,
            colors: getColors(StatusVariants.SUCCESS),
          },
          { text: Strings.CANCEL, onPress: closeModal, colors: getColors() },
        ];
      case TeamInviteStatus.PENDING:
        return [
          {
            text: Strings.REINVITE,
            onPress: onReinvite,
            colors: getColors(StatusVariants.SUCCESS),
          },
          { text: Strings.CANCEL, onPress: closeModal, colors: getColors() },
        ];
      case TeamInviteStatus.ACCEPTED:
        return [
          {
            text: Strings.PROMOTE_AS_ADMIN,
            onPress: onPromote,
            colors: getColors(StatusVariants.NEUTRAL),
          },
          {
            text: Strings.REVOKE_ACCESS,
            onPress: onRevoke,
            colors: getColors(StatusVariants.ERROR),
          },
          { text: Strings.CANCEL, onPress: closeModal, colors: getColors() },
        ];
      default:
        return [
          { text: Strings.CANCEL, onPress: closeModal, colors: getColors() },
        ];
    }
  };

  const options = optionButtons();

  return (
    <View>
      <Text style={styles.header}>{_.startCase(_.camelCase(name))}</Text>
      <Text style={styles.subHeader}>{formattedMobile}</Text>
      {options.map(({ text, onPress, colors }) => (
        <TouchableOpacity
          onPress={onPress}
          style={[styles.button, { backgroundColor: colors.backgroundColor }]}
        >
          <Text style={[styles.buttonText, { color: colors.textColor }]}>
            {text}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: hp(2),
    borderRadius: 6,
    marginVertical: hp(1),
    marginHorizontal: wp(5),
  },
  buttonText: { ...fontConfig.default.semiBold, fontSize: 16 },
  subHeader: {
    ...fontConfig.default.condensedRegular,
    fontSize: 12,
    color: colors.manatee.color,
    textAlign: 'center',
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
    textAlign: 'center',
  },
});

export default InviteOptions;
