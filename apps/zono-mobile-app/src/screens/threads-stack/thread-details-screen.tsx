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
  generateContactDetails,
  generateTransactionDetails,
  ThreadDetailsModalGroup,
  ThreadDetailsModalRef,
  ThreadToast,
  ErrorVariants,
  AdminType,
  ChannelMmeberInfo,
} from '@zonofi/zono-app';
import React, { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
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
  hideToast,
  showToast,
  useLazyGetCommonThreadsQuery,
  allCommonTheads,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { ThreadsStackNavProps } from '../../navigation';
import { getConfigValue } from '@zonofi/common';
import Clipboard from '@react-native-clipboard/clipboard';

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
    channelName,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
  } = channel || {};
  const workSpaceId = useAppSelector(getWorkspaceId);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);
  const userData = useAppSelector(getUserData);

  const { principalWorkspaceId: sellerWorkSpaceId } = selectedPrincipalAccount;
  const { inviteId, id: userId } = userData;

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();

  const loggedInUserType = useGetLoggedInUserType();
  const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;
  const isPrincipal = loggedInUserType === InviteUserType.PRINCIPAL;

  const resetSelectedData = React.useCallback(() => {
    setCustomerSelected({} as ChannelCustomer);
    setMemberSelected({} as ChannelTeamMember);
  }, []);

  // const [snapPoints, setSnapPoints] = useState<string[]>([]);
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
  >(customers?.find((item) => item?.inviteId === channel?.customerId));

  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
    ChannelTypeEnum.GROUPTHREAD,
  ] as string[];

  const isThread = threadTypes.includes(type);
  const showArchive = isThread && userId === ownerId;

  useEffect(() => {
    if (!isEmpty(customers)) {
      const foundCustomer = customers?.find(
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
        spaceName: channelName,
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
    if (!isPrincipal) {
      fetchChannelDetails();
    }
  }, []);

  //Various api respnse success
  useEffect(() => {
    if (response.isSuccess) {
      setChannelRole(channel?.channelRole);
    }
    if (leaveChannelResponse.isSuccess) {
      navigateToThreadScreen();
    }
    if (
      removeChannelMemberResponse.isSuccess ||
      changeMemberCustomerRoleResponse.isSuccess
    ) {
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
    //@ts-ignore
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
      setCustomerSelected(item as ChannelCustomer);
    } else if (typeOf === RemoveThreadAction.TeamMEMBER) {
      setMemberSelected(item as ChannelTeamMember);
    }
    ref.current?.customerMemberModal();
  };

  const customerObj = !isEmpty(customers)
    ? createContactDetailObj(
        customers,
        'name',
        'name',
        'companyName',
        handlePress,
        'customer'
      )
    : [];

  const customerTeamObj = !isEmpty(customers)
    ? customers.flatMap((customer) => {
        const teamWithCompanyName = customer?.team
          ? customer.team.map((teamMember) => ({
              ...teamMember,
              companyName: customer.companyName,
            }))
          : [];
        return createContactDetailObj(
          teamWithCompanyName,
          'employeeName',
          'employeeName',
          'companyName',
          handlePress,
          'customer'
        );
      })
    : [];

  const teamMemberObj = !isEmpty(teamMembers)
    ? createContactDetailObj(
        teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember'
      )
    : [];

  const companyTeamMembersObj = !isEmpty(companyTeamMembers)
    ? createContactDetailObj(
        companyTeamMembers,
        'employeeName',
        'employeeName',
        'companyName',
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
    })
      .unwrap()
      .then((data) => {
        setloading(false);
        if (!isEmpty(data)) {
          const dataIds = new Set(data.map(({ id }) => id));
          const matchingInviteIds = [];
          teamMembers.forEach(({ inviteId }) => {
            if (dataIds.has(inviteId)) {
              matchingInviteIds.push(inviteId);
            }
          });
          setMemberList(data);
          setInitialSelectedIds(matchingInviteIds);
        }
      });
  };

  const onAddMembers = () => {
    ref.current?.addmemberModalModal();
    addMembersApiCall();
  };

  const onInviteMembers = () => {
    Clipboard.setString(
      `${getConfigValue(
        'API_ENDPOINT'
      )}channels/invite?channelId=${channelId}&principalWorkspaceId=${workSpaceId}`
    );
    dispatch(
      showToast({
        message: `${Strings.LINK_COPIED}`,
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'Success',
      })
    );
  };

  const [showAll, setShowAll] = useState(false);
  const ContactDetails = generateContactDetails({
    channelRole,
    onAddMembers,
    customerObj,
    customerTeamObj,
    teamMemberObj,
    companyTeamMembersObj,
    onInviteMembers,
  });

  // ----- Order and invoice fucntionality -----
  const onOrderPress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.ORDERS_SCREEN,
      params: {
        isThread: true,
      },
    });
  };

  const onInvoicePress = () => {
    onUpdateSelectedPrincipal();
    //@ts-ignore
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
              ? customerSelected?.name || customerSelected?.employeeName || ''
              : memberSelected?.employeeName || ''
          }
          styles={{ marginHorizontal: 0 }}
        />
      ),
      descText: hasValue(customerSelected)
        ? customerSelected?.name || customerSelected?.employeeName || 'NA'
        : memberSelected?.employeeName || 'NA',
      subDescText: hasValue(customerSelected)
        ? customerSelected?.companyName || 'NA'
        : memberSelected?.role || memberSelected?.companyName || Strings.MEMBER,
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
    let role = isSalesOrPricipal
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

  const [getCommonThreadsApi] = useLazyGetCommonThreadsQuery();

  const handleViewInfo = () => {
    setloading(true);

    getCommonThreadsApi({
      customerInviteId: hasValue(customerSelected)
        ? null
        : customerSelected?.inviteId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      userInviteId: inviteId,
      teamMemberInviteId: hasValue(memberSelected)
        ? memberSelected?.inviteId
        : null,
    })
      .unwrap()
      .then(({ channels }) => {
        ref.current?.customerMemberModalClose();
        ref.current?.addmemberModalModalClose();
        dispatch(allCommonTheads(channels));
        navigation.navigate(ZONOAPPROUTES.MEMBER_INFO_SCREEN, {
          data: {
            channelId,
            sellerWorkspaceId: sId,
            userId: userId,
            workSpaceId: workSpaceId,
            channelRole: channelRole,
            customerSelected: customerSelected,
            memberSelected: memberSelected,
          },
        });
        setloading(false);
        resetSelectedData();
      });
  };

  const isLoading = changeMemberCustomerRoleResponse.isLoading;
  const infoLoader = loading;
  const bottomOptions = createBottomThreadOptions({
    type,
    channelRole,
    memberSelected,
    customerSelected,
    isLoading,
    infoLoader,
    setModalNum,
    ChangeMemberRole,
    handleViewInfo,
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
      if (
        channelRole === AdminType.ADMIN ||
        channelRole === AdminType.CUSTOMERADMIN
      ) {
        dispatch(
          showToast({
            message: `${Strings.LEAVE_THREAD_WARNING}`,
            type: ErrorVariants.DANGER,
            canDisplay: true,
            responseStatus: 'Success',
          })
        );
        ref.current?.customerMemberModalClose();
      } else {
        const payload = {
          workspaceId: workSpaceId,
          channelId: channelId,
          sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
          inviteId: inviteId,
        };
        leaveChannel(payload);
      }
    }
  };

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

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText =
    customers.length +
    allTeamMembers.length +
    teamMembers.length +
    companyTeamMembers.length;

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader headerText={Strings.THREAD_DETAILS} onGoBack={onGoBack} />
      <ThreadToast onCrossPress={() => dispatch(hideToast())} />

      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
      >
        <ChannelMmeberInfo
          channelName={channel?.channelName}
          profilePic={channel?.profilePic}
          membersCount={subHeaderText}
          distributorCode={selectedCustomer?.distributorCode}
        />
        {type === ChannelTypeEnum.CUSTOMERTHREAD && (
          <ThreadDetailSection items={TransactionDetailsObj} />
        )}
        <ThreadDetailSection items={MediaDetailObj} />
        {!isEmpty(ContactDetails) && (
          <ThreadDetailSection
            items={ContactDetails}
            showAll={showAll}
            onShowAllToggle={() => setShowAll((prevShowAll) => !prevShowAll)}
          />
        )}

        {isSalesOrPricipal ? (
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
          resetSelectedData={resetSelectedData}
          onRightPress={onRightPress}
          initialSelectedIds={initialSelectedIds}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          dataloading={loading}
          list={memberList}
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
