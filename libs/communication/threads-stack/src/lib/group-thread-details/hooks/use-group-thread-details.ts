import {
  ChannelTypeEnum,
  getCurrentChannel,
  getWorkspaceId,
  GroupSubTypeEnum,
  GroupTypeEnum,
  useAppSelector,
  useCreateGroupThreadMutation,
  useLazyDeleteCustomerContactQuery,
  useLazySearchCustomerQuery,
  useUpdateGroupMembersMutation,
} from '@zonofi/seller-rtk-store';
import { SelectedTabEnum, SHARED_SVGS } from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { SelectedCustomer } from './interface';
import { useGetChannelDetails } from '@zonofi/chats-common';

interface useGroupThreadDetailsProps {
  setGroupCreationToast: (val: { display: boolean; message: string }) => void;
  selectedTab: SelectedTabEnum;
  setOpenTabContent: (open: boolean) => void;
  setSelectedTab: (tab: SelectedTabEnum) => void;
  setTagCustomerWarningData: ({
    open,
    content,
    isLoading,
    onConfirm,
  }: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  }) => void;
  tagCustomerWarningData: {
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  };
}

export const useGroupThreadDetails = ({
  setGroupCreationToast,
  selectedTab,
  setOpenTabContent,
  setSelectedTab,
  setTagCustomerWarningData,
  tagCustomerWarningData,
}: useGroupThreadDetailsProps) => {
  const channel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [channelSubtype, setChannelSubtype] = useState<GroupSubTypeEnum | null>(
    null
  );
  const [selectedCustomer, setSelectedCustomer] =
    useState<SelectedCustomer | null>(null);
  const [showSubtypeEdit, setShowSubtypeEdit] = useState<boolean>(false);
  const [openBusinessGroupConfirmation, setOpenBusinessGroupConfirmation] =
    useState<boolean>(false);
  const [updateGroupReq, updateGroupRes] = useCreateGroupThreadMutation();
  const [updateGroupMembersReq, updateGroupMembersRes] =
    useUpdateGroupMembersMutation();
  const [contactDeleteRequest, contactDeleteResponse] =
    useLazyDeleteCustomerContactQuery();
  const [subTypeError, setSubTypeError] = useState<string>('');
  const [selectedDetailsTab, setSelectedDetailsTab] = useState<number>(0);

  const { getChannelDetails } = useGetChannelDetails({});
  const [openCustomerContactDrawer, setOpenCustomerContactDrawer] = useState<{
    isOpen: boolean;
    status: string;
  }>({
    isOpen: false,
    status: 'new',
  });

  const subTypeLabels: Record<string, string> = {
    null: 'Thread',
    THT: 'Issue Group',
    THG: 'Internal Platform',
    INT: 'Internal',
    CUST: 'Customer',
    MKTG: 'Marketing',
    BROD: 'Broadcast',
    CAPI: 'CloudAPI',
    NONB: 'Non-Business',
  };

  const tabs = [
    {
      tabName: 'Summary',
      tabIcon: SHARED_SVGS.otherInfoBlue,
    },
    {
      tabName: 'Details',
      tabIcon: SHARED_SVGS.detailsBlue,
    },
  ];

  const bottomListItems = [
    {
      icon: SHARED_SVGS.Media,
      name: 'Media, Links & Docs',
      action: () => {
        setOpenTabContent(true);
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

  const topListItems = [
    {
      icon: SHARED_SVGS.Order,
      name: 'Order',
      action: () => {
        setOpenTabContent(true);
        setSelectedTab(SelectedTabEnum.ORDERS);
      },
    },
    {
      icon: SHARED_SVGS.Invoice,
      name: 'Invoices',
      action: () => {
        setOpenTabContent(true);
        setSelectedTab(SelectedTabEnum.INVOICES);
      },
    },
    {
      icon: SHARED_SVGS.Payment,
      name: 'Payments',
      action: () => {
        setOpenTabContent(true);
        setSelectedTab(SelectedTabEnum.PAYMENTS);
      },
    },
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
          deleteMembers: [{ id: id }],
        },
      },
    });
  };

  const onDeleteContact = (id: string) => {
    contactDeleteRequest({
      id: id,
      params: {
        sellerWorkspaceId: workspaceId,
      },
    });
  };

  const onUpdateChannelSubtype = () => {
    if (
      channelSubtype &&
      ((channelSubtype === GroupSubTypeEnum.CUST && selectedCustomer) ||
        (channelSubtype !== GroupSubTypeEnum.CUST &&
          channelSubtype !== GroupSubTypeEnum.NONB))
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

    if (channelSubtype && channelSubtype === GroupSubTypeEnum.NONB) {
      setOpenBusinessGroupConfirmation(true);
    }

    if (channelSubtype !== GroupSubTypeEnum.CUST) {
      setSelectedCustomer(null);
    }
  };

  const confirmNonBusinessGroup = () => {
    if (channelSubtype) {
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
    setSelectedCustomer({
      id: channel?.customerId || '',
      name: channel?.customerName || '',
      phone: channel?.phoneNumber || '',
    });
  }, [channel]);

  useEffect(() => {
    setChannelSubtype(channel?.channelSubType as GroupSubTypeEnum);
  }, [showSubtypeEdit]);

  useEffect(() => {
    setSelectedCustomer(null);
    setShowSubtypeEdit(false);
  }, []);

  useEffect(() => {
    if (updateGroupMembersRes.isSuccess || contactDeleteResponse?.isSuccess) {
      setTagCustomerWarningData?.({
        open: false,
        content: '',
        isLoading: false,
        onConfirm: () => {},
      });
      setGroupCreationToast?.({
        display: true,
        message: 'Member removed successfully',
      });
      getChannelDetails(channel?.id ?? '');
    } else if (
      updateGroupMembersRes.isLoading ||
      contactDeleteResponse?.isLoading
    ) {
      setTagCustomerWarningData?.({
        open: tagCustomerWarningData.open,
        content: tagCustomerWarningData.content,
        isLoading: true,
        onConfirm: tagCustomerWarningData.onConfirm,
      });
    } else if (
      updateGroupMembersRes.isError ||
      contactDeleteResponse?.isError
    ) {
      setTagCustomerWarningData?.({
        open: tagCustomerWarningData?.open,
        content: tagCustomerWarningData?.content,
        isLoading: false,
        onConfirm: tagCustomerWarningData?.onConfirm,
      });
    }
  }, [updateGroupMembersRes, contactDeleteResponse]);

  useEffect(() => {
    if (updateGroupRes.isError) {
      const err = updateGroupRes.error as any;
      if (err?.status === 422) {
        setSubTypeError(err?.data?.message);
      } else {
        setTagCustomerWarningData?.({
          open: true,
          content:
            (updateGroupRes.error as any)?.data?.warnings?.[0] ||
            'Are you sure you want to tag this customer to this group?',
          isLoading: false,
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
                ...(selectedCustomer &&
                  channelSubtype === 'CUST' && {
                    customerId: selectedCustomer?.id,
                  }),
                forceUpdate: true,
              },
            });
          },
        });
      }
    } else if (updateGroupRes.isSuccess) {
      setSubTypeError('');
      setTagCustomerWarningData?.({
        open: false,
        content: '',
        isLoading: false,
        onConfirm: () => {},
      });
      setGroupCreationToast?.({
        display: true,
        message: 'Subtype added successfully',
      });
      setShowSubtypeEdit(false);
      getChannelDetails(channel?.id ?? '');
      setSelectedDetailsTab(1);
      setOpenBusinessGroupConfirmation(false);
    } else if (updateGroupRes.isLoading) {
      setTagCustomerWarningData?.({
        open: tagCustomerWarningData.open,
        content: tagCustomerWarningData.content,
        isLoading: true,
        onConfirm: tagCustomerWarningData.onConfirm,
      });
    }
  }, [updateGroupRes]);

  useEffect(() => {
    if (
      channel?.channelSubType === GroupSubTypeEnum.CUST &&
      channel?.customerId
    ) {
      setSelectedCustomer({
        id: channel?.customerId || '',
        name: channel?.customerName || '',
        phone: channel?.phoneNumber || '',
      });
    }
  }, [channel?.channelSubType]);

  return {
    bottomListItems,
    channelId: channel?.id || '',
    channelSubtype,
    channelType: channel?.channelType || ChannelTypeEnum.GROUPTHREAD,
    companyTeamMembers: channel?.companyTeamMembers || [],
    confirmNonBusinessGroup,
    customers: channel?.customers || [],
    description: channel?.description,
    groupName: channel?.channelName || '',
    isUpdating: updateGroupRes?.isLoading,
    nonPlatformMembers: channel?.nonPlatformMembers || [],
    contacts: channel?.contacts || [],
    onRemoveCustomerFromGroup,
    onDeleteContact,
    onUpdateChannelSubtype,
    openBusinessGroupConfirmation,
    profilePic: channel?.profilePic,
    selectedCustomer,
    selectedDetailsTab,
    setChannelSubtype,
    setOpenBusinessGroupConfirmation,
    setSelectedCustomer,
    setSelectedDetailsTab,
    setShowSubtypeEdit,
    showSubtypeEdit,
    tabs,
    taggedCustomerId: channel?.customerId || '',
    teamMembers: channel?.teamMembers || [],
    topListItems,
    subTypeLabels,
    subTypeError,
    channel,
    existenChannelSubType: channel?.channelSubType,
    setOpenCustomerContactDrawer,
    openCustomerContactDrawer,
  };
};
