import React, { useCallback, useEffect, useState } from 'react';
import {
  AddChannelMemberRequest,
  ChannelCustomer,
  ChannelTeamMember,
  ErrorVariants,
  IssueRole,
  RemoveThreadAction,
  allCommonTheads,
  dispatch,
  getAllSelectedMemberItems,
  showToast,
  updateAllSelectedMemberItem,
  useAppSelector,
  useLazyTeamsSearchQuery,
} from '@zonofi/seller-rtk-store';
import Clipboard from '@react-native-clipboard/clipboard';
import { createCustomerMemberList } from '../get-member-customer';
import { generateCustomerMemeberDetails } from '../get-all-customer-member-details';
import { ThreadDetailSection } from '../thread-detail-section';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { camelCase, isEmpty, startCase } from 'lodash';
import { getConfigValue } from '@zonofi/common';
import { useChannelDetails } from '../useChannelDetails';
import { useThreadApiCalls } from '../useThreadApiCalls';
import { AdminType, ThreadDetailsModalRef } from '../../types';
import { ThreadDetailsModalGroup } from '../thread-details-modal-group';
import { Avatar } from '../../common';
import { hasValue } from '../../helpers';
import { createBottomThreadOptions } from '../get-bottom-thread-actions';
import { useNavigation } from '@react-navigation/native';

export const CustomerMmeberListComponent: React.FC = () => {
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
    updateIssueRoleToMember,
    updateIssueRoleToMemberResponse,
    leaveChannel,
    leaveChannelResponse,
    removeChannelMember,
    removeChannelMemberResponse,
  } = useThreadApiCalls();

  const navigation = useNavigation();
  const ref = React.useRef<ThreadDetailsModalRef>(null);

  const selectedMmeberIds = useAppSelector(getAllSelectedMemberItems);

  const [showAllStatus, setShowAllStatus] = useState(false);
  const [addMemberLoading, setAddMemberLoading] = useState(false);
  const [addMembersList, setAddMembersList] = useState([]);
  const [modalNum, setModalNum] = useState<number>(0);
  const [viewInfoLoading, setViewInfoLoading] = useState(false);

  const [customerSelected, setCustomerSelected] = useState<
    ChannelCustomer | undefined
  >();
  const [memberSelected, setMemberSelected] = useState<
    ChannelTeamMember | undefined
  >();

  const [fetchAddTeamMember] = useLazyTeamsSearchQuery();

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
      dispatch(updateAllSelectedMemberItem());
    }
  }, [addChannelMembersResponse]);

  useEffect(() => {
    if (leaveChannelResponse.isSuccess) {
      ref.current?.customerMemberModalClose();
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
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
        'customer'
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
          'role'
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
        'teamMember'
      )
    : [];

  const companyTeamMembersList = !isEmpty(companyTeamMembers)
    ? createCustomerMemberList(
        companyTeamMembers,
        'employeeName',
        'employeeName',
        'companyName',
        handlePress,
        'teamMember'
      )
    : [];

  const AddMembersApiCall = () => {
    setAddMemberLoading(true);
    fetchAddTeamMember({
      key: '',
      channel: channelId,
      invite: inviteId ?? '',
    })
      .unwrap()
      .then((data) => {
        if (!isEmpty(data)) {
          setAddMembersList(data);
        }
      })
      .finally(() => setAddMemberLoading(false));
  };

  const OnAddMembersPress = () => {
    ref.current?.addmemberModalModal();
    AddMembersApiCall();
  };

  const OnInviteMembersPress = () => {
    Clipboard.setString(
      `${getConfigValue(
        'API_ENDPOINT'
      )}channels/invite?channelId=${channelId}&principalWorkspaceId=${workSpaceId}`
    );
    dispatch(
      showToast({
        message: 'Copied',
        type: ErrorVariants.SUCCESS,
        canDisplay: true,
        responseStatus: 'Success',
      })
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
      channelId: channelId,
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
        ? customerSelected?.name || customerSelected?.employeeName || 'NA'
        : memberSelected?.employeeName || 'NA',
      subDescText: hasValue(customerSelected)
        ? customerSelected?.companyName || 'NA'
        : startCase(camelCase(memberSelected?.role)) ||
          memberSelected?.companyName ||
          Strings.MEMBER,
      onPress: () => {},
      showRightIcon: false,
    },
  ];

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

  const HandleViewInfoPress = () => {
    setViewInfoLoading(true);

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
        //@ts-ignore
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
      })
      .finally(() => {
        resetSelectedData();
        setViewInfoLoading(false);
      });
  };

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

  const customerMemberActions = createBottomThreadOptions({
    loggedInUserType,
    type: channelType,
    channelRole,
    memberSelected,
    customerSelected,
    isLoading: changeMemberCustomerRoleResponse.isLoading,
    infoLoader: viewInfoLoading,
    setModalNum,
    ChangeMemberRole,
    handleViewInfo: HandleViewInfoPress,
    handleIssueThreadRole,
    issueRoleLoading: updateIssueRoleToMemberResponse.isLoading,
  });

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
        channel={channel}
        //add member
        dataloading={addMemberLoading}
        membersList={addMembersList}
        onItemPress={OnMemberItemPress}
        onRightPress={OnAddMemberFromListPress}
        rightLoader={addChannelMembersResponse.isLoading}
        //customer member actions
        memberSelected={memberSelected}
        customerSelected={customerSelected}
        modalNum={modalNum}
        resetSelectedData={resetSelectedData}
        customerMemberDetails={CustomerMmeberMainDetails}
        customerMemberActions={customerMemberActions}
        removeFromThreadPress={removeFromThreadPress}
        removeLoading={
          leaveChannelResponse?.isLoading ||
          removeChannelMemberResponse?.isLoading
        }
        leaveType={''}
      />
    </>
  );
};
