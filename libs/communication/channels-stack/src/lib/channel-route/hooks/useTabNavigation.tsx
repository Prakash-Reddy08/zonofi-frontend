import React, { useEffect, useState } from 'react';
import {
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAddChannelMemberMutation,
  useAppSelector,
  useCreateChannelMutation,
} from '@zonofi/seller-rtk-store';
import { IChannelDetails } from '../views/tab-navigation';

export const useTabNavigation = ({
  onCloseActionDrawer,
}: {
  onCloseActionDrawer: () => void;
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId, id: userId } = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [refreshChannelData, setRefreshChannelData] = useState(false);
  const sellerWorkspaceId = selectedPrincipal.workspaceId;
  const [tab, setTab] = React.useState(0);
  const [channelDetails, setChannelDetails] = React.useState<IChannelDetails>({
    id: '',
    name: '',
    folder: {
      label: '',
      value: '',
    },
    description: '',
    emojiId: '',
  });
  const [selectedCustomerIds, setSelectedCustomerIds] = React.useState<
    string[]
  >([]);
  const [selectedMemberIds, setSelectedMemberIds] = React.useState<string[]>(
    []
  );
  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const [addChannelMembers, addMembersResponse] = useAddChannelMemberMutation();

  const { footerLabel, showIcon } = React.useMemo(() => {
    return tab === 0
      ? { showIcon: true, footerLabel: 'Create & Assign Members' }
      : { showIcon: false, footerLabel: 'Assign To Channel' };
  }, [tab]);
  const clearSelectedMembers = () => {
    setSelectedCustomerIds([]);
    setSelectedMemberIds([]);
  };
  const handleFooterBtnClick = () => {
    if (tab === 0) {
      createChannel({
        workspaceId,
        inviteId: inviteId || '',
        channelName: channelDetails.name,
        emojiId: channelDetails.emojiId,
        folderId: channelDetails.folder.value,
        sellerWorkspaceId:
          sellerWorkspaceId === '' ? workspaceId : sellerWorkspaceId,
      });
    } else {
      const payload = {
        channelId: channelDetails.id,
        workspaceId: workspaceId,
        userId: userId,
        customerIds: selectedCustomerIds,
        showToast: true,
        members: selectedMemberIds.map((id) => ({
          role: 'MEMBER',
          id,
        })),
        inviteId,
        sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      };
      addChannelMembers(payload);
    }
  };
  useEffect(() => {
    if (createChannelResponse.isSuccess) {
      setChannelDetails((prev) => ({
        ...prev,
        id: createChannelResponse.data.id,
      }));
      setTab(1);
    }
  }, [createChannelResponse]);

  useEffect(() => {
    if (addMembersResponse.isSuccess) {
      setRefreshChannelData(true);
      setSelectedCustomerIds([]);
      setSelectedMemberIds([]);
    }
  }, [addMembersResponse]);
  return {
    channelDetails,
    setChannelDetails,
    footerLabel,
    showIcon,
    handleFooterBtnClick,
    setTab,
    tab,
    selectedCustomerIds,
    setSelectedCustomerIds,
    selectedMemberIds,
    setSelectedMemberIds,
    refreshChannelData,
    setRefreshChannelData,
    createChannelResponse,
    addMembersResponse,
    clearSelectedMembers,
  };
};
