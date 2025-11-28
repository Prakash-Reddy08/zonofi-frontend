import {
  ChannelTypeEnum,
  CustomerData,
  getCurrentChannel,
  getWorkspaceId,
  GroupSubTypeEnum,
  GroupTypeEnum,
  useAppSelector,
  useCreateGroupThreadMutation,
  useLazyGetCustomerListQuery,
  useLazyGetCustomerListSearchQuery,
  useUpdateGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import { SelectedTabEnum, SHARED_SVGS } from '@zonofi/shared';
import { useCallback, useEffect, useState, useRef } from 'react';

interface useGroupThreadDetailsProps {
  setSelectedTab: (tab: SelectedTabEnum) => void;
  setTagCustomerWarningData?: ({
    open,
    content,
    onConfirm,
  }: {
    open: boolean;
    content: string;
    onConfirm: () => void;
  }) => void;
}

export const useGroupThreadDetails = ({
  setSelectedTab,
  setTagCustomerWarningData,
}: useGroupThreadDetailsProps) => {
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [channelSubtype, setChannelSubtype] = useState<GroupSubTypeEnum | null>(
    null
  );
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(
    null
  );
  const [updateGroupReq, updateGroupRes] = useCreateGroupThreadMutation();
  const [updateGroupMembersReq, updateGroupMembersRes] =
    useUpdateGroupMembersMutation();

  const bottomListItems = [
    {
      icon: SHARED_SVGS.Media,
      name: 'Media, Links & Docs',
      action: () => {
        setSelectedTab(SelectedTabEnum.MEDIA_LINKS_DOCS);
      },
    },
    // {
    //   icon: SHARED_SVGS.Star,
    //   name: 'Stared Messages',
    //   action: () => {
    //     setSelectedTab(SelectedTabEnum.STARED_MESSAGES);
    //   },
    // },
  ];

  const onRemoveCustomerFromGroup = (id: string) => {
    updateGroupMembersReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        channelId: channel?.id || '',
        workspaceId: workspaceId,
        groupMembers: {
          removeMembers: [{ id: id }],
        },
      },
    });
  };

  const onUpdateChannelSubtype = () => {
    if (
      channelSubtype &&
      ((channelSubtype === GroupSubTypeEnum.CUST && selectedCustomer) ||
        channelSubtype !== GroupSubTypeEnum.CUST)
    ) {
      updateGroupReq({
        params: {
          sellerWorkspaceId: workspaceId,
        },
        body: {
          workspaceId: workspaceId,
          id: channel?.id,
          channelName: channel?.channelName,
          channelType: channel?.channelType as GroupTypeEnum,
          channelSubType: channelSubtype,
          ...(selectedCustomer && {
            customerId: selectedCustomer?.id,
          }),
        },
      });
    }
  };

  useEffect(() => {
    setChannelSubtype(channel?.channelSubType as GroupSubTypeEnum);
  }, [channel?.channelSubType]);

  useEffect(() => {
    if (updateGroupRes.isError) {
      setTagCustomerWarningData?.({
        open: true,
        content: 'Are you sure you want to tag this customer to this group?',
        onConfirm: () => {
          updateGroupReq({
            params: {
              sellerWorkspaceId: workspaceId,
            },
            body: {
              workspaceId: workspaceId,
              id: channel?.id,
              channelName: channel?.channelName,
              channelType: channel?.channelType as GroupTypeEnum,
              channelSubType: channelSubtype || undefined,
              ...(selectedCustomer && {
                customerId: selectedCustomer?.id,
              }),
              forceUpdate: true,
            },
          });
        },
      });
    } else if (updateGroupRes.isSuccess) {
      setTagCustomerWarningData?.({
        open: false,
        content: '',
        onConfirm: () => {},
      });
    }
  }, [updateGroupRes]);

  return {
    bottomListItems,
    channelId: channel?.id || '',
    channelSubtype,
    channelType: channel?.channelType || ChannelTypeEnum.GROUPTHREAD,
    companyTeamMembers: channel?.companyTeamMembers || [],
    customers: channel?.customers || [],
    description: channel?.description,
    groupName: channel?.channelName || '',
    nonPlatformMembers: channel?.nonPlatformMembers || [],
    onRemoveCustomerFromGroup,
    onUpdateChannelSubtype,
    profilePic: channel?.profilePic,
    selectedCustomer,
    setChannelSubtype,
    setSelectedCustomer,
    taggedCustomerId: channel?.customerId || '',
    teamMembers: channel?.teamMembers || [],
  };
};
