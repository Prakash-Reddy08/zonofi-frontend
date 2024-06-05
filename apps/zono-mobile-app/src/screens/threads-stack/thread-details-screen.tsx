import {
  SVGS,
  Strings,
  ThreadDetailSection,
  TopHeader,
  colors,
  globalStyles,
  Avatar,
  hasValue,
  ZONOAPPROUTES,
  createContactDetailObj,
  InviteUserType,
  createBottomThreadOptions,
  getLeaveThreadActions,
  Toast,
  ForwardItem,
  generateContactDetails,
  generateTransactionDetails,
  ThreadDetailsModalGroup,
  ThreadDetailsModalRef,
} from '@zonofi/zono-app';
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import {
  AddChannelMemberRequest,
  ChannelCustomer,
  ChannelTeamMember,
  ChannelTypeEnum,
  RemoveThreadAction,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAddChannelMemberMutation,
  updateSelectedPrincipal,
  useAppSelector,
  useChangeChannelMemberRoleMutation,
  useLazyGetChannelDetailsQuery,
  useLazyGetChannelMembersSentInviteQuery,
  useLeaveChannelMutation,
  useRemoveChannelMemberMutation,
  useUpdateThreadStateMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { ThreadsStackNavProps } from '../../navigation';

export const ThreadDetails: React.FC<ThreadsStackNavProps<'ThreadDetails'>> = ({
  navigation,
}) => {
  const [getChannelDetails, response] = useLazyGetChannelDetailsQuery();
  const channel = useAppSelector(getCurrentChannel);
  const {
    id: channelId,
    sellerWorkspaceId: sId,
    isActive,
    type,
    ownerId,
    customerId,
  } = channel || {};
  const workSpaceId = useAppSelector(getWorkspaceId);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const { principalWorkspaceId: sellerWorkSpaceId } = selectedPrincipalAccount;
  const { inviteId, id: userId } = userData;

  const snapPointsmember = React.useMemo(() => ['44%'], []);
  const snapPointsremove = React.useMemo(() => ['30%'], []);
  const snapPointscustomer = React.useMemo(() => ['38%'], []);

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();

  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;

  const resetSelectedData = React.useCallback(() => {
    setCustomerSelected({} as ChannelCustomer);
    setMemberSelected({} as ChannelTeamMember);
  }, []);

  const [snapPoints, setSnapPoints] = useState<string[]>([]);
  const [modalNum, setModalNum] = useState<number>(0);
  const [channelRole, setChannelRole] = useState<string>('');
  const [leaveType, setleaveType] = useState<string>('');
  const [leaveChannel, leaveChannelResponse] = useLeaveChannelMutation();
  const [removeChannelMember, removeChannelMemberResponse] =
    useRemoveChannelMemberMutation();
  const [changeMemberCustomerRole, changeMemberCustomerRoleResponse] =
    useChangeChannelMemberRoleMutation();
  const [archiveChannelThread, archiveChannelThreadResponse] =
    useUpdateThreadStateMutation();
  const [fetchChannelMembers] = useLazyGetChannelMembersSentInviteQuery();
  const [addChannelMembers, addChannleMembersResponse] =
    useAddChannelMemberMutation();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [initialSelectedIds, setInitialSelectedIds] = useState<string[]>([]);
  const [memberList, setMemberList] = useState([]);
  const [loading, setloading] = useState(false);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [selectedCustomer, setSelctedCustomer] = useState<
    ChannelCustomer | undefined
  >(channel?.customers?.find((item) => item?.inviteId === channel.customerId));

  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const isThread = threadTypes.includes(type);
  const showArchive = isThread && userId === ownerId;

  useEffect(() => {
    if (!isEmpty(channel?.customers)) {
      const foundCustomer = channel?.customers?.find(
        (item) => item?.inviteId === channel?.customerId
      );
      if (foundCustomer) {
        setSelctedCustomer(foundCustomer);
      }
    }
  }, [channel]);

  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipal,
        inviteId: customerId,
        principalWorkspaceId: sId,
      })
    );
  };

  const fetchChannelDetails = () => {
    getChannelDetails({
      workspaceId: workSpaceId,
      channelId: channelId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
    });
  };

  //doing api call for the thread details
  useEffect(() => {
    fetchChannelDetails();
  }, []);

  //Various api respnse success
  useEffect(() => {
    if (response.isSuccess) {
      setChannelRole(channel.channelRole);
    }
    if (leaveChannelResponse.isSuccess) {
      navigateToThreadScreen();
    }
    if (
      removeChannelMemberResponse.isSuccess ||
      changeMemberCustomerRoleResponse.isSuccess
    ) {
      fetchChannelDetails();
      ref.current?.customerMemberModalClose();
      resetSelectedData();
    }
    if (archiveChannelThreadResponse.isSuccess) {
      navigation.goBack();
    }
    if (addChannleMembersResponse.isSuccess) {
      ref.current?.addmemberModalModalClose();
    }
  }, [
    response.isSuccess,
    leaveChannelResponse.isSuccess,
    removeChannelMemberResponse.isSuccess,
    changeMemberCustomerRoleResponse.isSuccess,
    archiveChannelThreadResponse.isSuccess,
    addChannleMembersResponse.isSuccess,
  ]);

  //on Click of goBack
  const onGoBack = () => {
    navigation.canGoBack && navigation.goBack();
  };

  //On leveing thread navigation
  const navigateToThreadScreen = () => {
    ref.current?.customerMemberModalClose();
    navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
      screen: ZONOAPPROUTES.THREAD_SCREEN,
    });
  };

  // ----- customerObj and teamMemberObj from channels -----
  const handlePress = (
    item: React.SetStateAction<ChannelCustomer | ChannelTeamMember>,
    typeOf: string
  ) => {
    setModalNum(1);
    if (typeOf === RemoveThreadAction.CUSTOMER) {
      setSnapPoints(
        type === ChannelTypeEnum.CUSTOMERTHREAD
          ? snapPointsremove
          : snapPointsmember
      );
      setCustomerSelected(item as ChannelCustomer);
    } else if (typeOf === RemoveThreadAction.TeamMEMBER) {
      setSnapPoints(snapPointsmember);
      setMemberSelected(item as ChannelTeamMember);
    }
    ref.current?.customerMemberModal();
  };

  const customerObj = channel?.customers
    ? createContactDetailObj(
        channel.customers,
        'companyName',
        'companyName',
        'name',
        handlePress,
        'customer'
      )
    : [];

  const teamMemberObj = channel?.teamMembers
    ? createContactDetailObj(
        channel.teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember'
      )
    : [];

  // ----- Add members listing/functionality and Invite Members functionality -----
  const addMembersApiCall = () => {
    setloading(true);
    fetchChannelMembers({
      workspaceId: workSpaceId,
      includePendingInvites: false,
    }).then(({ data }) => {
      if (!isEmpty(data)) {
        const dataIds = new Set(data.map(({ id }) => id));
        const matchingInviteIds = [];
        channel?.teamMembers.forEach(({ inviteId }) => {
          if (dataIds.has(inviteId)) {
            matchingInviteIds.push(inviteId);
          }
        });
        setloading(false);
        setMemberList(data);
        setInitialSelectedIds(matchingInviteIds);
      }
    });
  };

  const onAddMembers = () => {
    ref.current?.addmemberModalModal();
    addMembersApiCall();
  };

  const onInviteMembers = () => {};

  const [showAll, setShowAll] = useState(false);
  const ContactDetails = generateContactDetails({
    channelRole,
    onAddMembers,
    onInviteMembers,
    customerObj,
    teamMemberObj,
    showAll,
  });

  // ----- Order and invoice fucntionality -----
  const onOrderPress = () => {
    onUpdateSelectedPrincipal();
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.ORDERS_SCREEN,
    });
  };

  const onInvoicePress = () => {
    onUpdateSelectedPrincipal();
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.INVOICE_SCREEN,
    });
  };

  const TransactionDetailsObj = generateTransactionDetails({
    onOrderPress,
    onInvoicePress,
  });

  // -----  Media details obj -----
  const MediaDetailObj = [
    {
      leftIcon: <SVGS.MediaThread />,
      descText: Strings.MEDIA_LINKS_DOCS,
      onPress: () => {
        navigation.navigate(ZONOAPPROUTES.MEDIA_SCREEN);
      },
    },
  ];

  // ----- Leave modal and archive thread functionality -----
  const onLeavePress = () => {
    setModalNum(2);
    setleaveType('main');
    setSnapPoints(snapPointsremove);
    ref.current?.customerMemberModal();
  };
  const onArchiveThread = () => {
    const payload = {
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      channelId: channelId,
      isActive: !isActive,
    };
    archiveChannelThread(payload);
  };

  const LeaveThreadItemObj = getLeaveThreadActions(
    showArchive,
    isActive,
    archiveChannelThreadResponse.isLoading,
    onLeavePress,
    onArchiveThread
  );

  // ----- Customer/member/admin details -----
  const mainOption = [
    {
      leftIcon: (
        <Avatar
          size={42}
          title={
            hasValue(customerSelected)
              ? customerSelected?.companyName || ''
              : memberSelected?.employeeName || ''
          }
          styles={{ marginHorizontal: 0 }}
        />
      ),
      descText: hasValue(customerSelected)
        ? customerSelected?.companyName || 'NA'
        : memberSelected?.employeeName || 'NA',
      subDescText: hasValue(customerSelected)
        ? customerSelected?.name || 'NA'
        : memberSelected?.role || Strings.MEMBER,
      onPress: () => {},
      showRightIcon: false,
    },
  ];

  // ----- Change Member Role roles api and Remove modal functionality -----
  const ChangeMemberRole = (type: string) => {
    const payload = {
      channelId: channelId,
      workspaceId: workSpaceId,
      userId: userId,
      inviteId: inviteId,
      customerIds: [],
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      employeeName: memberSelected?.employeeName,
    };
    let updatedPayload: AddChannelMemberRequest;
    let role = isSalesRoleEnabled
      ? RemoveThreadAction.ADMIN
      : RemoveThreadAction.CUSTOMERADMIN;
    if (type === RemoveThreadAction.MAKEADMIN) {
      updatedPayload = {
        ...payload,
        members: [
          {
            id: memberSelected?.inviteId,
            role: role,
          },
        ],
      };
    } else {
      updatedPayload = {
        ...payload,
        members: [
          { id: memberSelected?.inviteId, role: RemoveThreadAction.MEMBER },
        ],
      };
    }
    changeMemberCustomerRole(updatedPayload);
  };

  const isLoading = changeMemberCustomerRoleResponse.isLoading;
  const bottomOptions = createBottomThreadOptions({
    type,
    channelRole,
    memberSelected,
    customerSelected,
    isLoading,
    setSnapPoints,
    setModalNum,
    snapPoints: snapPointsremove,
    ChangeMemberRole,
  });

  // ----- Remove member/admin/customer(options in modal) from thread apis functionality -----
  const removeFromThreadPress = () => {
    //remove particular channel member
    if (hasValue(customerSelected) || hasValue(memberSelected)) {
      const payload = {
        channelId: channelId,
        workspaceId: workSpaceId,
        userId: userId,
        memberIds: hasValue(memberSelected) ? [memberSelected?.inviteId] : [],
        customerIds: hasValue(customerSelected)
          ? [customerSelected?.inviteId]
          : [],
        inviteId: inviteId,
        employeeName: hasValue(customerSelected)
          ? customerSelected?.companyName
          : memberSelected?.employeeName,
        sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      };
      removeChannelMember(payload);
    }
    //leaving thread
    else if (!(hasValue(customerSelected) || hasValue(memberSelected))) {
      const payload = {
        workspaceId: workSpaceId,
        channelId: channelId,
        sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
        inviteId: inviteId,
      };
      leaveChannel(payload);
    }
  };

  // ----- add members dynamic list -----
  const list: { title: string; data: ForwardItem[] }[] = useMemo(() => {
    return [
      {
        title: Strings.TEAM_MEMBERS,
        data: memberList?.map(({ id, name }, index) => ({
          id: id,
          name: name || '-',
          isFirst: index === 0,
          isLast: index === memberList.length - 1,
          disabled: initialSelectedIds.includes(id),
        })),
      },
    ];
  }, [memberList, initialSelectedIds]);

  // ----- add members modal selected members functionality -----
  const onItemPress = (id: string) => {
    if (selectedIds.includes(id)) {
      const temp = selectedIds.filter((x) => x !== id);
      setSelectedIds(temp);
    } else {
      const temp = [...selectedIds, id];
      setSelectedIds(temp);
    }
  };

  // ----- add members modal add api -----
  const onRightPress = () => {
    const payload = {
      channelId: channelId,
      workspaceId: workSpaceId,
      userId: userId,
      customerIds: [],
      members: selectedIds.map((id) => ({
        id: id,
        role: RemoveThreadAction.MEMBER,
      })),
      inviteId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      numOfMember: selectedIds.length,
    };
    addChannelMembers(payload);
  };

  const ref = React.useRef<ThreadDetailsModalRef>(null);

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText={Strings.THREAD_DETAILS} onGoBack={onGoBack} />
      <Toast
        position={{
          top: 40,
          bottom: 0,
        }}
      />
      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.mB20,
            globalStyles.mT10,
          ]}
        >
          <Avatar
            size={100}
            title={channel?.channelName}
            labelStyles={[globalStyles.ttHovesDemiBold34]}
          />
          <Text
            style={[
              globalStyles.ttHovesDemiBold20,
              globalStyles.mT12,
              {
                color: colors['lightTheme'].primaryTextBlack,
              },
            ]}
          >
            {channel?.channelName}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular16,
              globalStyles.mT8,
              {
                color: colors['lightTheme'].darkGrey,
              },
            ]}
          >
            {`${
              selectedCustomer?.distributorCode
                ? selectedCustomer?.distributorCode +
                  ' ' +
                  Strings.DOT_SEPERATOR_M +
                  ' '
                : ''
            }${channel?.customers.length + channel?.teamMembers.length} ${
              Strings.MEMBER
            }`}
          </Text>
        </View>
        {type === ChannelTypeEnum.CUSTOMERTHREAD && (
          <ThreadDetailSection items={TransactionDetailsObj} />
        )}
        <ThreadDetailSection items={MediaDetailObj} />
        <ThreadDetailSection
          items={ContactDetails}
          showAll={showAll}
          onShowAllToggle={() => setShowAll((prevShowAll) => !prevShowAll)}
        />
        {isSalesRoleEnabled ? (
          <ThreadDetailSection items={LeaveThreadItemObj} />
        ) : (
          (type === ChannelTypeEnum.GROUPTHREAD ||
            type === ChannelTypeEnum.ISSUETHREAD) && (
            <ThreadDetailSection items={LeaveThreadItemObj} />
          )
        )}
        <ThreadDetailsModalGroup
          ref={ref}
          memberSelected={memberSelected}
          customerSelected={customerSelected}
          snapPointscustomer={snapPointscustomer}
          snapPointsremove={snapPointsremove}
          snapPoints={snapPoints}
          resetSelectedData={resetSelectedData}
          onRightPress={onRightPress}
          initialSelectedIds={initialSelectedIds}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          dataloading={loading}
          list={list}
          rightLoader={addChannleMembersResponse.isLoading}
          onItemPress={onItemPress}
          modalNum={modalNum}
          channel={channel}
          leaveType={leaveType}
          removeFromThreadPress={removeFromThreadPress}
          mainOption={mainOption}
          bottomOptions={bottomOptions}
          removeLoading={
            leaveChannelResponse?.isLoading ||
            removeChannelMemberResponse?.isLoading
          }
        />
      </ScrollView>
    </View>
  );
};
