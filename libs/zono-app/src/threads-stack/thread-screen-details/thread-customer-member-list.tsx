import React, { useCallback, useEffect, useState } from 'react';
import {
  dispatch,
  IssueRole,
  showToast,
  ErrorVariants,
  useAppSelector,
  ChannelCustomer,
  ChannelDetails,
  allCommonTheads,
  ChannelTeamMember,
  updateModalNumber,
  RemoveThreadAction,
  AddChannelMemberRequest,
  getAllSelectedMemberItems,
  updateAllSelectedMemberItem,
  getSearchKey,
  TeamMember,
} from '@zonofi/seller-rtk-store';
import { Avatar } from '../../common';
import { hasValue, usePagination } from '../../helpers';
import { getConfigValue } from '@zonofi/common';
import { camelCase, isEmpty, startCase, uniqBy } from 'lodash';
import { ZONOAPPROUTES } from '../../constants';
import { useChannelDetails } from '../useChannelDetails';
import { useThreadApiCalls } from '../useThreadApiCalls';
import { useNavigation } from '@react-navigation/native';
import Clipboard from '@react-native-clipboard/clipboard';
import { ThreadDetailSection } from '../thread-detail-section';
import { AdminType, ThreadDetailsModalRef } from '../../types';
import { createCustomerMemberList } from '../get-member-customer';
import { ThreadDetailsModalGroup } from '../thread-details-modal-group';
import { createBottomThreadOptions } from '../get-bottom-thread-actions';
import { generateCustomerMemeberDetails } from '../get-all-customer-member-details';
import { Strings } from '../../locales';

export const ThreadCustomerMemberList: React.FC = () => {
  const {
    channel,
    workSpaceId,
    userData,
    selectedPrincipalAccount,
    loggedInUserType,
    isSalesOrPricipal,
  } = useChannelDetails();

  const {
    addChannelMembers,
    addChannelMembersResponse,
    changeMemberCustomerRole,
    changeMemberCustomerRoleResponse,
    getCommonThreadsApi,
    leaveChannel,
    leaveChannelResponse,
    removeChannelMember,
    removeChannelMemberResponse,
    updateIssueRoleToMember,
    updateIssueRoleToMemberResponse,
    fetchTeamMembers,
    fetchTeamMembersResponse,
  } = useThreadApiCalls();

  const navigation = useNavigation();
  const ref = React.useRef<ThreadDetailsModalRef>(null);

  const selectedMmeberIds = useAppSelector(getAllSelectedMemberItems);
  const searchText = useAppSelector(getSearchKey);

  const [showAllStatus, setShowAllStatus] = useState(false);
  const [loadingState, setLoadingState] = useState({
    viewInfo: false,
  });

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [membersList, setMembersList] = useState<TeamMember[]>([]);

  const {
    id: channelId,
    sellerWorkspaceId: sId,
    customers = [],
    teamMembers = [],
    companyTeamMembers = [],
    channelRole,
    type: channelType,
  } = channel || {};

  const { principalWorkspaceId: sellerWorkSpaceId } =
    selectedPrincipalAccount || {};

  const { inviteId, id: userId } = userData;

  useEffect(() => {
    if (addChannelMembersResponse.isSuccess) {
      ref.current?.addmemberModalModalClose();
      dispatch(updateAllSelectedMemberItem(''));
    }
  }, [addChannelMembersResponse]);

  useEffect(() => {
    if (leaveChannelResponse.isSuccess) {
      ref.current?.customerMemberModalClose();
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.THREAD_SCREEN,
      });
    }
  }, [leaveChannelResponse]);

  useEffect(() => {
    if (
      removeChannelMemberResponse.isSuccess ||
      changeMemberCustomerRoleResponse.isSuccess ||
      updateIssueRoleToMemberResponse.isSuccess
    ) {
      ref.current?.customerMemberModalClose();
      resetSelectedData();
    }
  }, [
    removeChannelMemberResponse,
    changeMemberCustomerRoleResponse,
    updateIssueRoleToMemberResponse,
  ]);

  useEffect(() => {
    fetchTeamMembers({
      sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
      userType: ['TeamOwner', 'CFA', 'M'],
      page: pageNo,
      pageSize: 20,
      ...(searchText ? { searchKey: searchText } : {}),
    });
  }, [pageNo, searchText]);

  useEffect(() => {
    if (
      !config.loading &&
      !config.paginatedLoading &&
      fetchTeamMembersResponse.isSuccess &&
      fetchTeamMembersResponse.data?.data
    ) {
      const { data: teamMember } = fetchTeamMembersResponse.data;
      setMembersList((prevData) => {
        if (pageNo === 1) {
          return uniqBy(teamMember, 'id');
        } else {
          return uniqBy([...prevData, ...teamMember], 'id');
        }
      });
    }
  }, [fetchTeamMembersResponse, config]);

  useEffect(() => {
    paginate(
      fetchTeamMembersResponse,
      fetchTeamMembersResponse?.data?.data,
      () => {},
    );
  }, [fetchTeamMembersResponse]);

  const handleEndReached = () => {
    if (!isEmpty(fetchTeamMembersResponse?.data?.data)) {
      nextPage();
    }
  };

  useEffect(() => {
    resetPageNo();
  }, [searchText]);

  const handlePress = (
    item: React.SetStateAction<ChannelCustomer | ChannelTeamMember>,
    typeOf: string,
  ) => {
    if (typeOf === RemoveThreadAction.CUSTOMER) {
      setCustomerSelected(item as ChannelCustomer);
    } else if (typeOf === RemoveThreadAction.TeamMEMBER) {
      setMemberSelected(item as ChannelTeamMember);
    }
    dispatch(updateModalNumber(1));
    ref.current?.customerMemberModal();
  };

  const resetSelectedData = useCallback(() => {
    setCustomerSelected({} as ChannelCustomer);
    setMemberSelected({} as ChannelTeamMember);
  }, []);

  const customerList = !isEmpty(customers)
    ? createCustomerMemberList(
        customers,
        'name',
        'name',
        'companyName',
        handlePress,
        'customer',
      )
    : [];

  const customerTeamList = !isEmpty(customers)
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
          'role',
        );
      })
    : [];

  const teamMemberList = !isEmpty(teamMembers)
    ? createCustomerMemberList(
        teamMembers,
        'employeeName',
        'employeeName',
        'role',
        handlePress,
        'teamMember',
        'issueRole',
      )
    : [];

  const companyTeamMembersList = !isEmpty(companyTeamMembers)
    ? createCustomerMemberList(
        companyTeamMembers,
        'employeeName',
        'employeeName',
        'companyName',
        handlePress,
        'teamMember',
        'issueRole',
      )
    : [];

  const OnAddMembersPress = () => {
    ref.current?.addmemberModalModal();
  };

  const OnInviteMembersPress = () => {
    Clipboard.setString(
      `${getConfigValue(
        'API_ENDPOINT',
      )}channels/invite?channelId=${channelId}&principalWorkspaceId=${workSpaceId}`,
    );
    dispatch(
      showToast({
        message: 'Copied',
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'Success',
      }),
    );
  };

  const AllCustomerMemberList = generateCustomerMemeberDetails({
    channelRole: channelRole ?? '',
    onAddMembers: OnAddMembersPress,
    customerList,
    customerTeamList,
    teamMemberList,
    companyTeamMembersList,
    onInviteMembers: OnInviteMembersPress,
    loggedInUserType,
  });

  const OnAddMemberFromListPress = () => {
    const payload = {
      channelId: String(channelId),
      workspaceId: workSpaceId,
      userId: userId,
      customerIds: [],
      members: selectedMmeberIds.map((id) => ({
        id: id,
        role: RemoveThreadAction.MEMBER,
      })),
      inviteId,
      sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
      numOfMember: selectedMmeberIds.length,
      showToast: true,
    };
    addChannelMembers(payload);
  };

  const OnMemberItemPress = (id: string) => {
    dispatch(updateAllSelectedMemberItem(id));
  };

  const CustomerMmeberMainDetails = [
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
        ? customerSelected?.name || customerSelected?.employeeName || 'N.A.'
        : memberSelected?.employeeName || 'N.A.',
      subDescText: hasValue(customerSelected)
        ? customerSelected?.companyName || 'N.A.'
        : startCase(camelCase(memberSelected?.role)) ||
          memberSelected?.companyName ||
          Strings.MEMBER,
      onPress: () => {},
      showRightIcon: false,
    },
  ];

  const ChangeMemberRole = (type: string) => {
    const payload = {
      channelId: String(channelId),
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
            id: String(memberSelected?.inviteId),
            role: role,
          },
        ],
      };
    } else {
      updatedPayload = {
        ...payload,
        members: [
          {
            id: String(memberSelected?.inviteId),
            role: RemoveThreadAction.MEMBER,
          },
        ],
      };
    }
    changeMemberCustomerRole(updatedPayload);
  };

  const HandleViewInfoPress = async () => {
    setLoadingState((prev) => ({ ...prev, viewInfo: true }));
    try {
      const { channels } = await getCommonThreadsApi({
        customerInviteId: hasValue(customerSelected)
          ? undefined
          : customerSelected?.inviteId,
        sellerWorkspaceId: sellerWorkSpaceId || workSpaceId,
        userInviteId: String(inviteId),
        teamMemberInviteId: hasValue(memberSelected)
          ? memberSelected?.inviteId
          : undefined,
      }).unwrap();
      ref.current?.customerMemberModalClose();
      ref.current?.addmemberModalModalClose();
      dispatch(allCommonTheads(channels));
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.MEMBER_INFO_SCREEN, {
        data: {
          channelId,
          sellerWorkspaceId: sellerWorkSpaceId,
          userId,
          workSpaceId,
          userInviteId: inviteId,
          channelType,
        },
      });
    } finally {
      resetSelectedData();
      setLoadingState((prev) => ({ ...prev, viewInfo: false }));
    }
  };

  const HandleIssueThreadRole = (type: IssueRole, id: string) => {
    const payload = {
      channelId: String(channelId),
      workspaceId: workSpaceId,
      userId: userId,
      customerIds: [],
      members: [
        {
          id,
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

  const customerMemberActions = createBottomThreadOptions({
    loggedInUserType,
    type: String(channelType),
    channelRole: String(channelRole),
    memberSelected,
    customerSelected,
    isLoading: changeMemberCustomerRoleResponse.isLoading,
    infoLoader: loadingState.viewInfo,
    ChangeMemberRole,
    handleViewInfo: HandleViewInfoPress,
    handleIssueThreadRole: HandleIssueThreadRole,
    issueRoleLoading: updateIssueRoleToMemberResponse.isLoading,
  });

  const removeFromThreadPress = () => {
    //remove particular channel member
    if (hasValue(customerSelected) || hasValue(memberSelected)) {
      const payload = {
        channelId: String(channelId),
        workspaceId: workSpaceId,
        userId: userId,
        memberIds: hasValue(memberSelected)
          ? [String(memberSelected?.inviteId)]
          : [],
        customerIds: hasValue(customerSelected)
          ? [String(customerSelected?.inviteId)]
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
          }),
        );
        ref.current?.customerMemberModalClose();
      } else {
        const payload = {
          workspaceId: workSpaceId,
          channelId: String(channelId),
          sellerWorkspaceId: sellerWorkSpaceId || sId || workSpaceId,
          inviteId: String(inviteId),
        };
        leaveChannel(payload);
      }
    }
  };

  console.log('membersList-=---=<>>>', membersList);
  return (
    <>
      {!isEmpty(AllCustomerMemberList) && (
        <ThreadDetailSection
          items={AllCustomerMemberList}
          showAll={showAllStatus}
          onShowAllToggle={() =>
            setShowAllStatus((prevShowAll) => !prevShowAll)
          }
          showRemainingText={Strings.MEMBERS2}
        />
      )}

      <ThreadDetailsModalGroup
        ref={ref}
        channel={channel as ChannelDetails}
        //add member
        onItemPress={OnMemberItemPress}
        onRightPress={OnAddMemberFromListPress}
        rightLoader={addChannelMembersResponse.isLoading}
        dataloading={pageNo === 1 && config.loading}
        membersList={membersList}
        onListEnd={handleEndReached}
        pagingLoading={pageNo !== 1 && config.paginatedLoading}
        //customer member actions
        memberSelected={memberSelected}
        customerSelected={customerSelected}
        resetSelectedData={resetSelectedData}
        customerMemberDetails={CustomerMmeberMainDetails}
        customerMemberActions={customerMemberActions}
        removeFromThreadPress={removeFromThreadPress}
        removeLoading={
          leaveChannelResponse?.isLoading ||
          removeChannelMemberResponse?.isLoading
        }
      />
    </>
  );
};
