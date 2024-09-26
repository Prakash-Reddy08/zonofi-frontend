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
  createCustomerMemberList,
  createBottomThreadOptions,
  getLeaveThreadActions,
  generateCustomerMemeberDetails,
  generateTransactionDetails,
  ThreadDetailsModalGroup,
  ThreadDetailsModalRef,
  ErrorVariants,
  AdminType,
  ChannelMmeberInfo,
  useChannelDetails,
  useThreadApiCalls,
  IssueThreadInfo,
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
  updateSelectedPrincipal,
  showToast,
  allCommonTheads,
  useLazyTeamsSearchQuery,
  IssueRole,
  IssueTransactionType,
  IssueStatus as IssueStatusEnum,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { ThreadsStackNavProps } from '../../navigation';
import { getConfigValue } from '@zonofi/common';
import Clipboard from '@react-native-clipboard/clipboard';
import moment from 'moment';

export const ThreadDetails: React.FC<ThreadsStackNavProps<'ThreadDetails'>> = ({
  navigation,
}) => {
  const {
    channel,
    workSpaceId,
    selectedPrincipalAccount,
    userData,
    isSalesOrPricipal,
    appliedFilters,
    loggedInUserType,
  } = useChannelDetails();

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
    channelRole,
  } = channel || {};

  const {
    principalWorkspaceId: sellerWorkSpaceId,
    inviteId: principalInviteId,
  } = selectedPrincipalAccount || {};
  const { inviteId, id: userId } = userData;

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();
  const [selectedCustomer, setSelectedCustomer] = useState<
    ChannelCustomer | undefined
  >(customers?.find((item) => item?.inviteId === channel?.customerId));

  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
    ChannelTypeEnum.GROUPTHREAD,
  ] as string[];

  const resetSelectedData = React.useCallback(() => {
    setCustomerSelected({} as ChannelCustomer);
    setMemberSelected({} as ChannelTeamMember);
  }, []);

  const [modalNum, setModalNum] = useState<number>(0);
  const [leaveType, setleaveType] = useState<string>('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [memberList, setMemberList] = useState([]);
  const [loading, setloading] = useState(false);
  const [invoiceCount, setInvoiceCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);

  const [fetchAddTeamMember] = useLazyTeamsSearchQuery();

  const {
    getChannelDetails,
    leaveChannel,
    leaveChannelResponse,
    removeChannelMember,
    removeChannelMemberResponse,
    changeMemberCustomerRole,
    changeMemberCustomerRoleResponse,
    archiveChannelThread,
    archiveChannelThreadResponse,
    addChannelMembers,
    addChannelMembersResponse,
    getCommonThreadsApi,
    fetchInvoice,
    fetchInvoiceResponse,
    fetchOrders,
    fetchOrdersResponse,
    updateIssueRoleToMember,
    updateIssueRoleToMemberResponse,
  } = useThreadApiCalls();

  const isThread = threadTypes.includes(type);
  const showArchive = isThread && userId === ownerId;
  const [showAll, setShowAll] = useState(false);
  const sortField = appliedFilters?.sortField;

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  useEffect(() => {
    if (!isEmpty(customers)) {
      const foundCustomer = customers?.find(
        (item) => item?.inviteId === channel?.customerId
      );
      if (foundCustomer) {
        setSelectedCustomer(foundCustomer);
      }
    }
  }, [channel]);

  //doing api call for the thread details
  useEffect(() => {
    if (type === ChannelTypeEnum.CUSTOMERTHREAD) {
      getInvoiceList();
      fetchOrderApi();
    }
    fetchChannelDetails();
  }, []);

  const getInvoiceList = () => {
    fetchInvoice({
      workspaceId: sellerWorkSpaceId || sId || workSpaceId,
      inviteId: principalInviteId || customerId,
      pageNo: 1,
      pageSize: 20,
      endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
      sortBy: sortField.field,
      sortDirection: sortField.direction,
    });
  };

  const fetchChannelDetails = () => {
    getChannelDetails({
      workspaceId: workSpaceId,
      channelId: channelId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
    });
  };

  const fetchOrderApi = () => {
    fetchOrders({
      params: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      },
      body: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
        customerId: customerId,
        pageNo: 1,
        pageSize: 20,
        skip: 1,
        sortBy: sortField.field,
        sortDirection: sortField.direction,
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateRange?.startDate?.toString())
          .startOf('day')
          .format(),
        endDate: moment(dateRange?.endDate?.toString())
          .add(1, 'days')
          .startOf('day')
          .format(),
      },
    });
  };

  //Various api respnse success
  useEffect(() => {
    handleApiResponses();
  }, [
    leaveChannelResponse,
    removeChannelMemberResponse,
    changeMemberCustomerRoleResponse,
    archiveChannelThreadResponse,
    addChannelMembersResponse,
    updateIssueRoleToMemberResponse,
  ]);

  const handleApiResponses = () => {
    if (leaveChannelResponse.isSuccess) {
      navigateToThreadScreen();
    }
    if (
      removeChannelMemberResponse.isSuccess ||
      changeMemberCustomerRoleResponse.isSuccess ||
      updateIssueRoleToMemberResponse.isSuccess
    ) {
      ref.current?.customerMemberModalClose();
      resetSelectedData();
    }
    if (archiveChannelThreadResponse.isSuccess) {
      navigation.goBack();
    }
    if (addChannelMembersResponse.isSuccess) {
      ref.current?.addmemberModalModalClose();
    }
  };

  useEffect(() => {
    if (fetchInvoiceResponse.isSuccess) {
      setInvoiceCount(fetchInvoiceResponse.data?.totalInvoices ?? 0);
    }
    if (fetchOrdersResponse.isSuccess) {
      setOrderCount(fetchOrdersResponse.data?.totalRecords ?? 0);
    }
  }, [fetchInvoiceResponse, fetchOrdersResponse]);

  const onUpdateSelectedPrincipal = () => {
    dispatch(
      updateSelectedPrincipal({
        ...selectedPrincipalAccount,
        inviteId: customerId,
        principalWorkspaceId: sId,
        spaceName: channelName,
      })
    );
  };

  //on Click of goBack
  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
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
    ? createCustomerMemberList(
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
        return createCustomerMemberList(
          teamWithCompanyName,
          'employeeName',
          'employeeName',
          'companyName',
          handlePress,
          'customer',
          'role'
        );
      })
    : [];

  const teamMemberObj = !isEmpty(teamMembers)
    ? createCustomerMemberList(
        teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember',
        'issueRole'
      )
    : [];

  const companyTeamMembersObj = !isEmpty(companyTeamMembers)
    ? createCustomerMemberList(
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
    fetchAddTeamMember({
      key: '',
      channel: channelId,
      invite: inviteId ?? '',
    })
      .unwrap()
      .then((data) => {
        setloading(false);
        if (!isEmpty(data)) {
          setMemberList(data);
        }
      })
      .catch((error) => {
        setloading(false);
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

  const ContactDetails = generateCustomerMemeberDetails({
    channelRole: channelRole ?? '',
    onAddMembers,
    customerList: customerObj,
    customerTeamList: customerTeamObj,
    teamMemberList: teamMemberObj,
    companyTeamMembersList: companyTeamMembersObj,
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
    invoiceCount: invoiceCount,
    orderCount: orderCount,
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
      showToast: true,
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

  // ----- Change  Member Issue Role roles functionality -----
  const handleIssueThreadRole = (type: IssueRole, id: string, role: string) => {
    const payload = {
      channelId: channelId,
      workspaceId: workSpaceId,
      userId: userId,
      customerIds: [],
      members: [
        {
          id,
          role,
          issueRole:
            type === IssueRole.ASSIGNED
              ? IssueRole.WATCHER
              : IssueRole.ASSIGNED,
        },
      ],
      inviteId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      numOfMember: 1,
      showToast: true,
      isIssueRoleChange: true,
    };
    updateIssueRoleToMember(payload);
  };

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
  const issueRoleLoading = updateIssueRoleToMemberResponse.isLoading;
  const bottomOptions = createBottomThreadOptions({
    loggedInUserType,
    type,
    channelRole,
    memberSelected,
    customerSelected,
    isLoading,
    infoLoader,
    setModalNum,
    ChangeMemberRole,
    handleViewInfo,
    handleIssueThreadRole,
    issueRoleLoading,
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
        showToast: true,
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
      showToast: true,
    };
    addChannelMembers(payload);
    setSelectedIds([]);
  };

  const ref = React.useRef<ThreadDetailsModalRef>(null);

  const allTeamMembers = customers?.flatMap((customer) => customer?.team);

  const subHeaderText =
    customers?.length +
    allTeamMembers?.length +
    teamMembers?.length +
    companyTeamMembers?.length;

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={
          type === ChannelTypeEnum.ISSUETHREAD
            ? Strings.ISSUE_DETAILS
            : Strings.THREAD_DETAILS
        }
        onGoBack={onGoBack}
        headerTextStyle={[globalStyles.centerHeaderText]}
      />
      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
      >
        {type === ChannelTypeEnum.ISSUETHREAD ? (
          <IssueThreadInfo
            companyName={channel?.companyName || ''}
            channelName={channel?.channelName}
            issueStatus={
              (channel?.issueStatus as IssueStatusEnum) || IssueStatusEnum.OPEN
            }
            transactionType={channel?.transactionType as IssueTransactionType}
            profilePic={channel?.profilePic || ''}
          />
        ) : (
          <ChannelMmeberInfo
            channelName={channel?.channelName}
            profilePic={channel?.profilePic || ''}
            membersCount={subHeaderText}
            distributorCode={selectedCustomer?.distributorCode}
          />
        )}
        {type === ChannelTypeEnum.CUSTOMERTHREAD && (
          <ThreadDetailSection items={TransactionDetailsObj} />
        )}
        <ThreadDetailSection items={MediaDetailObj} />
        {!isEmpty(ContactDetails) && (
          <ThreadDetailSection
            items={ContactDetails}
            showAll={showAll}
            onShowAllToggle={() => setShowAll((prevShowAll) => !prevShowAll)}
            showRemainingText={Strings.MEMBERS}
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
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          dataloading={loading}
          list={memberList}
          rightLoader={addChannelMembersResponse.isLoading}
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
