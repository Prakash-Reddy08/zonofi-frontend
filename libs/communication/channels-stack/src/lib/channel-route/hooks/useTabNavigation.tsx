import React, { useEffect, useState } from 'react';
import {
  actionToastContent,
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  MultiToastType,
  updateActionToastData,
  useAddChannelMemberMutation,
  useAppSelector,
  useCreateChannelMutation,
} from '@zonofi/seller-rtk-store';
import { IChannelDetails } from '../views/tab-navigation';

export const useTabNavigation = ({
  tabs,
  onCloseActionDrawer,
  tab,
  setTab,
  setChannelDetails,
  channelDetails,
  folderId,
}: {
  tabs: { tabName: string }[];
  onCloseActionDrawer: () => void;
  tab: number;
  setTab: React.Dispatch<React.SetStateAction<number>>;
  setChannelDetails: React.Dispatch<React.SetStateAction<IChannelDetails>>;
  channelDetails: IChannelDetails;
  folderId: string;
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const { inviteId, id: userId } = useAppSelector(getUserData);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [refreshChannelData, setRefreshChannelData] = useState(false);
  const sellerWorkspaceId = selectedPrincipal.workspaceId;
  const [selectedCustomerIds, setSelectedCustomerIds] = React.useState<
    string[]
  >([]);
  const [selectedMemberIds, setSelectedMemberIds] = React.useState<string[]>(
    []
  );
  const [createChannel, createChannelResponse] = useCreateChannelMutation();
  const [addChannelMembers, addMembersResponse] = useAddChannelMemberMutation();

  const { footerLabel, showIcon } = React.useMemo(() => {
    return tabs[tab].tabName === 'About'
      ? { showIcon: true, footerLabel: 'Create & Assign Members' }
      : tabs[tab].tabName === 'Members'
      ? { showIcon: false, footerLabel: 'Assign To Channel' }
      : {};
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
        folderId: channelDetails.folder.value || folderId,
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
      const actionToastContentData = actionToastContent({
        actionPerformed: 'created',
        entity: 'channel',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: `"${
            channelDetails.name
          }" Channel has been successfully created & added ${
            channelDetails.folder?.label &&
            'to ' + channelDetails.folder?.label + ' Folder'
          }  in the Routes Section`,
          type: MultiToastType.SUCCESS,
        })
      );
    }
  }, [createChannelResponse]);

  useEffect(() => {
    if (addMembersResponse.isSuccess) {
      setRefreshChannelData(true);
      const actionToastContentData = actionToastContent({
        actionPerformed: 'created',
        entity: 'channel',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: `"${
            channelDetails.name
          }" Channel has been successfully created ${
            channelDetails.folder?.label &&
            ' & added to ' + channelDetails.folder?.label + ' Folder'
          }  in the Routes Section`,
          type: MultiToastType.SUCCESS,
        })
      );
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
