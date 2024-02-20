import {
  LeaveChannelRequest,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useDeleteChannelV2Mutation,
  useLeaveChannelMutation,
} from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import React from 'react';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';

export type channelActions = 'leave' | 'delete';

export interface ChannelActionProps {
  title: string;
  icon: JSX.Element;
  actionButton: () => void;
  actionMessage: JSX.Element;
}

interface Channel {
  id: string;
  name: string;
}

const ChannelActionsMap = (
  channel: Channel,
  onActionSuccess: () => void
): Record<channelActions, ChannelActionProps> => {
  const { theme } = React.useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);
  const inviteId = useAppSelector(getUserData).inviteId;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  const loggedInUser = useGetLoggedInUserType();
  const [leaveChannel, leaveResponse] = useLeaveChannelMutation();
  const [deleteChannnel, deleteChannelResponse] = useDeleteChannelV2Mutation();

  React.useEffect(() => {
    if (leaveResponse.isSuccess) {
      onActionSuccess();
    }
  }, [leaveResponse]);

  React.useEffect(() => {
    if (deleteChannelResponse.isSuccess) {
      onActionSuccess();
    }
  }, [deleteChannelResponse]);

  return {
    leave: {
      title: 'Leave Channel',
      icon: (
        <Icon type="material" name="exit-to-app" color="#808285" size={20} />
      ),
      actionButton: () => {
        let payload: LeaveChannelRequest = {
          workspaceId,
          channelId: channel.id,
          inviteId: inviteId || '',
          sellerWorkspaceId,
        };
        if (loggedInUser === 'distributor') {
          payload = {
            ...payload,
            principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
            sellerWorkspaceId: sellerWorkspaceId,

            inviteId: selectedPrincipal?.inviteId || '',
          };
        }
        leaveChannel(payload);
      },
      actionMessage: (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: 16,
            color: colors.gray.primary,
            paddingTop: 12,
          }}
        >
          Are you sure, you want to leave{' '}
          <span style={{ color: '#1D1D22', ...theme.fontConfig.semiBold }}>
            {channel?.name}
          </span>{' '}
          channel?
          <br />
          This action cannot be undone.
        </span>
      ),
    },
    delete: {
      title: 'Delete Channel',
      icon: <img src={SHARED_SVGS.DeleteIcon} alt="" height={20} />,
      actionButton: () => {
        inviteId &&
          deleteChannnel({
            workspaceId,
            channelId: channel.id,
            inviteId,
            sellerWorkspaceId:
              sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
          });
      },
      actionMessage: (
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: 16,
            color: colors.gray.primary,
            paddingTop: 12,
          }}
        >
          Are you sure, you want to delete{' '}
          <span style={{ color: '#1D1D22', ...theme.fontConfig.semiBold }}>
            {channel?.name}
          </span>{' '}
          channel?
          <br />
          This action cannot be undone.
        </span>
      ),
    },
  };
};

export const getChannelActions = (
  actions: string[],
  channel: Channel,
  onActionSuccess: () => void
): Partial<Record<channelActions, ChannelActionProps>> => {
  const allActions = ChannelActionsMap(channel, onActionSuccess);
  const requiredActions: Partial<Record<channelActions, ChannelActionProps>> =
    {};
  for (const action in allActions) {
    if (actions.includes(action)) {
      const currentAction = action as channelActions;
      requiredActions[currentAction] = allActions[currentAction];
    }
  }
  return requiredActions;
};
