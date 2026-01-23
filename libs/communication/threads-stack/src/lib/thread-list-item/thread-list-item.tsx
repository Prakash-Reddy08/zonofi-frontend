import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useAddChannelMemberMutation,
  getSelectedPrincipalAccount,
  useChangeChannelMemberRoleMutation,
  useLeaveChannelMutation,
  LeaveChannelRequest,
  useGetLoggedInUserType,
  useRemoveChannelMemberMutation,
  RemoveChannelMemberRequest,
  getThreadTabNavigationValue,
  useCreateThreadMutation,
  actionToastContent,
  dispatch,
  updateActionToastData,
  MultiToastType,
  getActionToastData,
  updateActionToastDataVisibility,
  useLazyTeamsSearchQuery,
  teamsSearchResponse,
  ChannelTypeEnum,
  ThreadTypeEnum,
  updateNonPlatformCustomerData,
  updateNonPlatformTeamMemberData,
} from '@zonofi/seller-rtk-store';
import Clipboard from '@react-native-clipboard/clipboard';
import {
  Button,
  CustomPopUp,
  SHARED_SVGS,
  WarningModal,
  colors,
  fontConfig,
  Avatar as AvatarNew,
  SelectedTabEnum,
  ALL_ROUTES,
} from '@zonofi/shared';
import { ThemeContext, globalStyles } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import './styles.scss';
import Popup from 'reactjs-popup';
import { TextField } from '@mui/material';
import { MultiToast, ToastType, Z_SVGS } from '@zonofi/seller-design-system';
import { appendCountryCode, titleTruncate } from '@zonofi/common';
import { Avatar } from '@zonofi/chats-web';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { MemberChip, MemberType } from './member-chip';
import { useLocation } from 'react-router-dom';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

interface OpenMemberDrawerProps {
  open: boolean;
  drawer: 'New' | 'Edit';
}

interface threadListItemProps {
  userType: string;
  teamMember: ChannelTeamMember;
  setSelectedTeamMember: React.Dispatch<
    React.SetStateAction<ChannelTeamMember>
  >;
  setSelectedCustomer: React.Dispatch<
    React.SetStateAction<ChannelCustomer | undefined>
  >;
  customer: ChannelCustomer;
  setSelectedTab: React.Dispatch<React.SetStateAction<SelectedTabEnum>>;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  isActive: boolean;
  channelType?: ChannelTypeEnum;
  openSalesTeamMemberDrawer?: (
    displayName: string,
    phoneNumber: string
  ) => void;
  onAddCustomer?: (
    id?: string,
    displayName?: string,
    phoneNumber?: string
  ) => void;
  onAddMembersClick?: () => void;
}

interface Member {
  id: string;
  nameCode: string;
  userType: string;
  name: string;
  role: string;
  roleType: string;
  self: boolean;
  cursor: 'pointer' | 'text';
  onClick: () => void;
  phone?: string;
}

interface TeamMember {
  id: string;
  name: string;
  mobile: string;
  userRole: string;
  profilePic: string;
}

interface warningModal {
  warningMsg: any;
  action: () => void;
}

export const ThreadListItem: React.FC<threadListItemProps> = ({
  userType,
  teamMember,
  customer,
  setSelectedTeamMember,
  setSelectedCustomer,
  setSelectedTab,
  setToastMsg,
  isActive,
  channelType,
  openSalesTeamMemberDrawer,
  onAddCustomer,
  onAddMembersClick,
}) => {
  const location = useLocation();
  const channel = useAppSelector(getCurrentChannel);
  const { theme } = React.useContext(ThemeContext);
  const userData = useAppSelector(getUserData);
  const uuid = userData?.id;

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchTeamMember, teamMemberResponse] = useLazyTeamsSearchQuery();
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningModal, setWarningModal] = useState<warningModal>({
    warningMsg: '',
    action: () => {},
  });

  const loggedInUser = useGetLoggedInUserType();
  const [changeChannelMemberRole, channelMmeberRoleResponse] =
    useChangeChannelMemberRoleMutation();
  const [addChannelMembers, addMembersResponse] = useAddChannelMemberMutation();
  const [deleteTeamMember, deleteTeamMemberRes] =
    useRemoveChannelMemberMutation();
  const [leaveThread, leaveThreadResponse] = useLeaveChannelMutation();
  const { getChannelDetails } = useGetChannelDetails({});
  const [filteredTeamMembers, setFilteredTeamMembers] = React.useState<
    TeamMember[]
  >([]);
  const [selectedTeamMemberName, setSelectedTeamMemberName] = useState('');
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const isTeamMemberThread =
    channel?.customers?.some(
      (item) => item?.inviteId === channel?.customerId
    ) || filteredTeamMembers?.some((item) => item?.id === channel?.customerId);
  const [createThread, createThreadResponse] = useCreateThreadMutation();
  const actionToastData = useAppSelector(getActionToastData);

  const threadCustomerId = channel?.customerId;

  const isAllowAddTeamMember = true;
  // (isTeamMemberThread && threadCustomerId === teamMember?.inviteId) ||
  // customer?.inviteId === channel?.customerId;

  const getInitialValue = (): ThreadTypeEnum => {
    if (location.pathname === ALL_ROUTES.THREAD_GROUPS_ROUTE.path) {
      return ChannelTypeEnum.GROUPTHREAD;
    }
    // For /admin/thread, use Redux state if it's a valid ThreadTypeEnum, otherwise default to CUSTOMERTHREAD
    if (
      threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD ||
      threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD ||
      threadTabNavigationValue === ChannelTypeEnum.GROUPTHREAD
    ) {
      return threadTabNavigationValue as ThreadTypeEnum;
    }
    return ChannelTypeEnum.CUSTOMERTHREAD;
  };

  const onAddMember = (teamMemberIds: string[]) => {
    addChannelMembers({
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: uuid,
      inviteId: userData?.inviteId,
      customerIds: [],
      members: teamMemberIds.map((id) => ({
        id: id,
        role: 'member',
      })),
      showToast: false,
      sellerWorkspaceId: sellerWorkspaceId || workspaceId,
    });
  };

  const onRemoveMember = (teamMemberId: string) => {
    const removePayload: RemoveChannelMemberRequest = {
      channelId: channel?.id,
      workspaceId: workspaceId,
      userId: uuid,
      memberIds: [teamMemberId],
      customerIds: [],
      inviteId: userData?.inviteId,
      showToast: false,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    };
    deleteTeamMember(removePayload);
  };

  const [selectedTeamMembers, setSelectedTeamMembers] = useState<TeamMember[]>(
    []
  );

  const [popup, setPopup] = useState({
    id: '',
    open: false,
  });
  const [searchInput, setSearchInput] = useState('');

  const [createPopup, setCreatePopup] = useState(false);

  const handleCopy = async (text: string) => {
    Clipboard.setString(text);
    const actionToastContentData = actionToastContent({
      actionPerformed: 'copied',
      entity: 'link',
    });
    dispatch(
      updateActionToastData({
        visibility: true,
        title: actionToastContentData.title,
        description: actionToastContentData.description,
        type: MultiToastType.SUCCESS,
      })
    );
  };

  const fetchChannelDetails = () => {
    getChannelDetails(channel?.id);
  };

  useEffect(() => {
    if (addMembersResponse?.isSuccess) {
      setPopup({ id: '', open: false });
      fetchChannelDetails();
      setCreatePopup(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Member Created Successfully.',
        title: ToastType.SUCCESS,
      });
    } else if (addMembersResponse?.isError) {
      setPopup({ id: '', open: false });
      setCreatePopup(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Something went wrong.',
        title: ToastType.ERROR,
      });
    }
  }, [addMembersResponse]);

  useEffect(() => {
    if (createThreadResponse?.isSuccess) {
      setCreatePopup(false);
      fetchChannelDetails();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'New Thread Created Successfully.',
        title: ToastType.SUCCESS,
      });
    } else if (addMembersResponse?.isError) {
      setCreatePopup(false);
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Something went wrong.',
        title: ToastType.ERROR,
      });
    }
  }, [createThreadResponse]);

  useEffect(() => {
    if (deleteTeamMemberRes?.isSuccess) {
      fetchChannelDetails();
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `${selectedTeamMemberName} removed from the ${channel?.channelName} Successfully.`,
        title: ToastType.SUCCESS,
      });
    } else if (deleteTeamMemberRes?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Something went wrong.',
        title: ToastType.ERROR,
      });
    }
  }, [deleteTeamMemberRes]);

  useEffect(() => {
    if (channelMmeberRoleResponse?.isSuccess) {
      setToastMsg((prevState) => ({
        ...prevState,
        toast: true,
        toastType: ToastType.SUCCESS,
      }));
    } else if (channelMmeberRoleResponse?.isError) {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Something went wrong.',
        title: ToastType.ERROR,
      });
    }
  }, [channelMmeberRoleResponse]);

  useEffect(() => {
    if (leaveThreadResponse?.isSuccess) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: `you Left from the thread Successfully.`,
        title: ToastType.SUCCESS,
      });
      fetchChannelDetails();
    }
  }, [leaveThreadResponse]);

  const renderTeamMemberItem = (teamMember: TeamMember) => {
    const alreadyAdded = channel?.teamMembers?.some(
      (item) => item?.inviteId === teamMember?.id
    );
    return (
      <div className="team-member-list-item">
        <img
          src={
            alreadyAdded
              ? SHARED_SVGS.ChechBoxGreySVG
              : selectedTeamMembers?.some((item) => item?.id === teamMember?.id)
                ? SHARED_SVGS.CheckBoxBlueSVG
                : SHARED_SVGS.CheckBoxDefault
          }
          style={{
            height: 15,
            width: 15,
            zIndex: 932432424,
            marginRight: 5,
            cursor: alreadyAdded ? 'auto' : 'pointer',
          }}
          alt=""
          onClick={() => {
            if (!alreadyAdded) {
              const isMemberIncludes = selectedTeamMembers?.some(
                (item) => item?.id === teamMember?.id
              );
              if (isMemberIncludes) {
                setSelectedTeamMembers(
                  selectedTeamMembers?.filter((x) => x?.id !== teamMember?.id)
                );
              } else {
                setSelectedTeamMembers([...selectedTeamMembers, teamMember]);
              }
            }
          }}
        />
        <div style={{ ...globalStyles.mL4, ...globalStyles.mR4 }}>
          {/* <AvatarNew
            title={teamMember?.name}
            cfa={true}
            profileUrl={teamMember?.profilePic}
            size={28}
          /> */}
          <ZoAvatar
            title={teamMember?.name ?? 'NA'}
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />
        </div>

        <div
          style={{
            ...theme.fontConfig.regular,
            textTransform: 'capitalize',
          }}
          className="comms-font-size-regular"
        >
          {`${teamMember?.name ?? '-'} • ${teamMember?.mobile ?? '-'} • ${
            teamMember?.userRole ?? '-'
          }`}
        </div>
      </div>
    );
  };

  React.useEffect(() => {
    if (isAllowAddTeamMember) {
      fetchTeamMember({
        key: '',
        channel: channel?.id,
        invite: userData?.inviteId ?? '',
      });
    }
  }, [channel?.id]);

  const getSortedData = (data: teamsSearchResponse[]) => {
    return data?.map((x) => ({
      id: x?.id,
      mobile: x?.phone ?? '-',
      userRole: x?.userType,
      name: x?.name,
      profilePic: x?.profilePic,
    }));
  };

  React.useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const data = getSortedData(
        teamMemberResponse?.data?.filter((i) => i?.id !== uuid)
      );
      setFilteredTeamMembers(data);
    }
  }, [teamMemberResponse?.isSuccess]);

  React.useEffect(() => {
    if (searchInput && searchInput?.length > 0) {
      const data = getSortedData(
        teamMemberResponse?.data?.filter((i) => i?.id !== uuid) ?? []
      );
      const filteredList = searchInput
        ? data?.filter(
            (x) =>
              x?.name
                ?.toLowerCase()
                ?.includes(searchInput?.toLowerCase()?.replace(' ', '')) ||
              x?.mobile
                ?.toLowerCase()
                ?.includes(searchInput?.toLowerCase()?.replace(' ', ''))
          )
        : data;
      setFilteredTeamMembers(filteredList ?? []);
    } else {
      const data =
        getSortedData(
          teamMemberResponse?.data?.filter((i) => i?.id !== uuid) ?? []
        ) || [];
      setFilteredTeamMembers(data ?? []);
    }
  }, [searchInput]);

  const actions = [
    {
      icon: SHARED_SVGS.Info,
      text: 'View Info',
      action: (id: string, rest?: string) => {
        const member = channel?.teamMembers?.find((x) => x?.inviteId === id);
        if (userType === 'customer' && member) {
          setSelectedTeamMember(member);
          setSelectedCustomer(undefined);
        } else {
          channel?.customers?.length &&
            channel?.customers?.length > 0 &&
            setSelectedCustomer(channel?.customers[0]);
        }
      },
    },
    {
      icon: SHARED_SVGS.AddMember,
      text: 'Make as Admin',
      action: (id: string, rest: string) => {
        const memberName = channel?.teamMembers?.find(
          (x) => x?.inviteId === id
        )?.employeeName;
        setToastMsg({
          toast: false,
          toastType: ToastType.SUCCESS,
          msg: `${memberName} is now ${rest} of ${channel?.channelName} customer thread.`,
          title: `Made as thread ${rest}`,
        });
        changeChannelMemberRole({
          channelId: channel.id,
          workspaceId: workspaceId,
          userId: uuid,
          inviteId: userData?.inviteId,
          customerIds: [],
          showToast: false,
          sellerWorkspaceId: sellerWorkspaceId || workspaceId,
          members: [{ id, role: rest }],
        });
      },
    },
    {
      icon: SHARED_SVGS.DeleteNewIcon,
      text: 'Remove from Thread',
      action: (id: string, rest?: string) => {
        setOpenWarningModal(true);
        setWarningModal({
          warningMsg:
            'Are you sure you want to remove this team member from the list',
          action: () => {
            onRemoveMember(id);
          },
        });
      },
    },
  ];

  const groupActions = [
    {
      icon: SHARED_SVGS.AddCircleIcon,
      text: 'Add as Team Member',
      action: (id: string, displayName?: string, phoneNumber?: string) => {
        dispatch(
          updateNonPlatformTeamMemberData({
            id: id,
            displayName: displayName,
            phoneNumber: phoneNumber,
          })
        );
        openSalesTeamMemberDrawer?.(
          displayName ?? '',
          appendCountryCode(phoneNumber ?? '')
        );
      },
    },
    {
      icon: SHARED_SVGS.AddCustomersIcon,
      text: 'Add as Customer',
      action: (id: string, displayName?: string, phoneNumber?: string) => {
        dispatch(
          updateNonPlatformCustomerData({
            id: id,
            displayName: displayName,
            phoneNumber: phoneNumber,
          })
        );
        onAddCustomer?.(id, displayName, phoneNumber);
      },
    },
    {
      icon: SHARED_SVGS.Minus,
      text: 'Remove from Group',
      action: (id: string, displayName?: string, phoneNumber?: string) => {
        setOpenWarningModal(true);
        setWarningModal({
          warningMsg:
            'Are you sure you want to remove this team member from the list',
          action: () => {
            onRemoveMember(id);
          },
        });
      },
    },
  ];

  const isButtonEnabled = selectedTeamMembers?.length > 0;
  const createTeamMemberPopup = () => (
    <CustomPopUp
      open={createPopup}
      onOpen={() => setCreatePopup(true)}
      onClose={() => setCreatePopup(false)}
      topContainerStyles={{ width: '100%' }}
      icon={
        <div
          style={{
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.displayFlex,
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            alignSelf: 'stretch',
            width: '100%',
            justifyContent: 'space-between',
          }}
        >
          <p className=" addMember-container">
            Add members (
            {(channel?.teamMembers?.length ?? 0) +
              (channel?.customers?.length ?? 0) +
              (channel?.nonPlatformMembers?.length ?? 0)}
            )
          </p>
          <div className="add-button-container">
            {/* <span className="add-button-container-icon">+</span> */}
            <span style={{ display: 'flex', alignItems: 'center' }}>
              <img src={SHARED_SVGS.AddCircleBlueOutlined} />
            </span>
            <span className="add-button-container-text">Add</span>
          </div>
        </div>
      }
      iconStyles={{
        fontFamily: theme.fontConfig.bold.fontFamily,
        color: colors.steelBlue.color,
      }}
      event="click"
      arrow={false}
      position={['bottom center', 'bottom right']}
      content={
        <div
          className="create-modal-container"
          style={{
            borderColor: colors.chineseWhite.primary,
          }}
        >
          <div
            style={{ ...theme.fontConfig.medium, marginBottom: 10 }}
            className="comms-font-size-medium"
          >
            Add Team Member
          </div>
          <div style={{ marginBottom: 16 }}>
            <TextField
              variant="outlined"
              inputProps={{
                style: { fontSize: 13 },
                maxLength: 100,
              }}
              InputLabelProps={{ style: { fontSize: 13 } }}
              InputProps={{
                sx: { borderRadius: '10px' },
              }}
              label={''}
              id={'team-member'}
              key={'team-member'}
              placeholder={'Search By Name & Mobile Number'}
              required={false}
              onChange={(e) => setSearchInput(e?.target?.value)}
              value={searchInput}
              disabled={false}
              style={{
                width: '100%',
                borderRadius: 6,

                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              error={false}
              helperText={null}
            />
          </div>
          <div className="team-member-list-item-container">
            {filteredTeamMembers?.map((member: TeamMember) =>
              renderTeamMemberItem(member)
            )}
          </div>

          <div className="add-member-button-container">
            <Button
              variant={'gradient'}
              text={'Add'}
              onPress={() => {
                if (
                  threadTabNavigationValue === 'THG' &&
                  channel?.teamMembers &&
                  channel?.teamMembers?.length > 0 &&
                  channel?.teamMembers?.length <= 2
                ) {
                  const ids = channel?.teamMembers?.map((x) => x?.inviteId);
                  const selectedIds = selectedTeamMembers?.map((x) => x?.id);
                  createThread({
                    sellerWorkspaceId: sellerWorkspaceId || workspaceId,
                    inviteIds: [...ids, ...selectedIds],
                  });
                } else {
                  onAddMember(selectedTeamMembers?.map((x) => x?.id));
                }
              }}
              disabled={!isButtonEnabled}
              style={{
                borderRadius: 6,
                height: 42,
                width: 364,
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                marginHorizontal: 12,
              }}
              gradientColors={
                isButtonEnabled
                  ? Object.values(theme.gradientButton)
                  : ['#999', '#999']
              }
              textStyle={{
                ...fontConfig.default.semiBold,
                color: colors.white.color,
                fontSize: 16,
                textAlign: 'center',
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            />
          </div>
        </div>
      }
    />
  );

  const renderLeaveThreadData = (
    string: string,
    type: string,
    actionType: string
  ) => {
    if (channelType !== ChannelTypeEnum.GROUPTHREAD) {
      return (
        <div
          className="thread-list-item-container leaveThread"
          style={{ backgroundColor: 'transparent' }}
        >
          <div className="thread-list-item">
            <div
              style={{
                ...globalStyles.flexRowAlCenter,
                ...globalStyles.displayFlex,
                cursor: 'pointer',
                justifyContent: 'center',
                margin: 'auto',
                backgroundColor: '#FCEBE7',
                border: '1px solid #F7CFC5',
                borderRadius: 6,
                padding: '8px 16px 8px 0px',
              }}
              onClick={() => {
                setOpenWarningModal(true);

                setWarningModal({
                  warningMsg: (
                    <span
                      style={{
                        ...theme.fontConfig.regular,
                        fontSize: 16,
                        color: colors.gray.primary,
                        paddingTop: 12,
                      }}
                    >
                      {`Are you sure, you want to ${type} `}
                      <span
                        style={{
                          color: '#1D1D22',
                          ...theme.fontConfig.semiBold,
                        }}
                      >
                        {channel?.channelName}
                      </span>{' '}
                      thread?
                      <br />
                      This action cannot be undone.
                    </span>
                  ),
                  action: () => {
                    if (actionType === 'self') {
                      leaveFromThread();
                    } else {
                      if (type === 'remove') {
                        setSelectedTeamMemberName(
                          teamMember?.employeeName ?? ''
                        );
                      }
                      onRemoveMember(teamMember?.inviteId);
                    }
                  },
                });
              }}
            >
              <img
                src={
                  customer?.inviteId === channel?.customerId
                    ? SHARED_SVGS.ArrowRight
                    : SHARED_SVGS.Minus
                }
                alt=""
                style={{ marginRight: 16, marginLeft: 10, height: 28 }}
              />
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: 'rgb(213 64 27)',
                  marginTop: -4,
                }}
                className="comms-font-size-medium add-button-text"
              >
                {string}
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  const getListItem = (icon: any, text: string, action: () => void) => {
    return (
      <div className="thread-list-item" onClick={action}>
        <div
          style={{
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.displayFlex,
          }}
        >
          <img src={icon} alt="*" style={{ marginRight: 16, width: 20 }} />
          <p
            style={theme.fontConfig.regular}
            className="comms-font-size-regular"
          >
            {text}
          </p>
        </div>
        <div
          className="arrow right"
          style={{ cursor: 'pointer', ...globalStyles.mR14 }}
        >
          <Icon
            type="entypo"
            name="chevron-thin-right"
            size={24}
            color={'#808285'}
            onPress={action}
          />
        </div>
      </div>
    );
  };

  const getMemberItem = (member: Member, memberType?: MemberType) => {
    return (
      <div className="thread-list-item">
        <div
          style={{
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.displayFlex,
            cursor: member?.cursor,
          }}
          onClick={() => {
            member?.onClick();
          }}
        >
          {/* <Avatar size="small" title={member?.nameCode} id={channel?.id} /> */}
          <ZoAvatar
            title={member?.nameCode ?? ''}
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />

          <div
            style={{ ...globalStyles.flexColumn, marginLeft: 7, gap: '2px' }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '8px',
                alignItems: 'center',
                ...theme.fontConfig.regular,
                textTransform: 'capitalize',
              }}
              className="pn-header__left__text comms-font-size-regular"
            >
              <span className="membername">
                {member?.name
                  ? `${member.name}${
                      member.self
                        ? loggedInUser === 'distributor'
                          ? ' (You)'
                          : userType === 'seller' &&
                              loggedInUser === 'principal'
                            ? ' (You)'
                            : ''
                        : ''
                    }`
                  : '-'}
              </span>
              <MemberChip memberType={memberType} />
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                color: '#808285',
                textTransform: 'capitalize',
              }}
              className="comms-font-size-regular"
            >
              {member?.phone && (
                <>
                  <span>{`+${member.phone}`}</span>
                  <span style={{ margin: '0 6px' }}>•</span>
                </>
              )}
              {member?.userType}
            </div>
          </div>
        </div>

        {customer?.inviteId !== member?.id && (
          <Popup
            open={popup?.id === member?.id?.toString() && popup.open}
            onOpen={() => {
              setPopup({
                open: true,
                id: member?.id,
              });
            }}
            onClose={() => {
              setPopup({
                open: false,
                id: '',
              });
            }}
            trigger={
              <div
                className="kabab-icon-container"
                style={{
                  ...(popup?.id === member?.id?.toString()
                    ? { ...theme.filterButton.selected }
                    : {}),
                  ...globalStyles.mR12,
                }}
              >
                <Icon
                  type={'entypo'}
                  name={'dots-three-vertical'}
                  size={16}
                  color={
                    popup?.id === member?.id
                      ? theme.filterButton.selected.borderColor
                      : theme.filter.text
                  }
                />
              </div>
            }
            arrowStyle={{
              color: 'transparent',
            }}
            position={['bottom right', 'bottom left', 'top center']}
          >
            <div
              className="popup-action-container"
              style={{
                borderColor: theme.enableEdit ? '#474747' : '#C9CCD680',
                backgroundColor: theme.enableEdit ? '#21222b' : theme.primary,
                height: 'auto',
                width: '200px',
              }}
            >
              {channelType !== ChannelTypeEnum.GROUPTHREAD ||
              (channelType === ChannelTypeEnum.GROUPTHREAD &&
                memberType !== 'guest')
                ? actions?.map(({ action, icon: Icon, text }) => {
                    const role =
                      member?.roleType === 'ADMIN' ? 'member' : 'admin';

                    const text_ =
                      text === 'Make as Admin'
                        ? member?.roleType === 'ADMIN'
                          ? 'Remove Admin'
                          : 'Make as Admin'
                        : text;

                    return member?.self &&
                      text === 'Remove from Thread' ? null : (
                      <div
                        key={text}
                        className="action-Item"
                        onClick={() => {
                          setSelectedTeamMemberName(member?.name);
                          action(member?.id, role);
                          setPopup({
                            open: false,
                            id: '',
                          });
                        }}
                      >
                        {typeof Icon === 'string' ? (
                          <img src={Icon} style={{ marginRight: 10 }} alt="" />
                        ) : (
                          <Icon style={{ marginRight: 10 }} color="#808285" />
                        )}
                        <p
                          style={{
                            ...theme.fontConfig.regular,
                            color:
                              text === 'Remove from Thread'
                                ? '#DD360C'
                                : theme.text.primary,
                          }}
                          className="comms-font-size-regular"
                        >
                          {text_}
                        </p>
                      </div>
                    );
                  })
                : groupActions?.map(({ action, icon: Icon, text }) => {
                    const text_ =
                      text === 'Make as Admin'
                        ? member?.roleType === 'ADMIN'
                          ? 'Remove Admin'
                          : 'Make as Admin'
                        : text;

                    return member?.self &&
                      text === 'Remove from Thread' ? null : (
                      <div
                        key={text}
                        className="action-Item"
                        onClick={() => {
                          setSelectedTeamMemberName(member?.name);
                          action(member?.id, member?.name, member?.phone);
                          setPopup({
                            open: false,
                            id: '',
                          });
                        }}
                      >
                        <img src={Icon} style={{ marginRight: 10 }} alt="" />
                        <p
                          style={{
                            ...theme.fontConfig.regular,
                            color:
                              text === 'Remove from Thread'
                                ? '#DD360C'
                                : theme.text.primary,
                          }}
                          className="comms-font-size-regular"
                        >
                          {text_}
                        </p>
                      </div>
                    );
                  })}
            </div>
          </Popup>
        )}
      </div>
    );
  };
  const leaveFromThread = () => {
    if (channel?.teamMembers?.map((x) => x?.role)?.includes('ADMIN')) {
      let payload: LeaveChannelRequest = {
        workspaceId: workspaceId,
        channelId: channel?.id || '',
        inviteId: userData?.inviteId || '',
        sellerWorkspaceId: sellerWorkspaceId || workspaceId,
      };

      if (loggedInUser === 'distributor') {
        payload = {
          ...payload,
          principalWorkspaceId: selectedPrincipal?.principalWorkspaceId,
          inviteId: selectedPrincipal?.inviteId || channel?.customerId || '',
        };
      }
      leaveThread(payload);
    } else {
      setToastMsg({
        toast: true,
        toastType: ToastType.ERROR,
        msg: 'Atleast one admin should be in the thread.',
        title: ToastType.ERROR,
      });
    }
  };

  const title = titleTruncate(
    userType === 'teamMember'
      ? (teamMember?.employeeName ?? 'NA')
      : (customer?.companyName ?? 'NA'),
    50
  );

  const topListItems = [
    {
      icon: SHARED_SVGS.OrderIconNew,
      name: 'Order',
      action: () => {
        setSelectedTab(SelectedTabEnum.ORDERS);
      },
    },
    {
      icon: SHARED_SVGS.InvoiceIconNew,
      name: 'Invoices',
      action: () => {
        setSelectedTab(SelectedTabEnum.INVOICES);
      },
    },
    {
      icon: SHARED_SVGS.PaymentIconNew,
      name: 'Payments',
      action: () => {
        setSelectedTab(SelectedTabEnum.PAYMENTS);
      },
    },
  ];

  const bottomListItems = [
    {
      icon: SHARED_SVGS.MediaIconNew,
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

  return (
    <div className="threads-details-item-root">
      {channelType === ChannelTypeEnum.GROUPTHREAD ? (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
            border: '1px solid #D9D9D9',
            borderRadius: '8px',
            backgroundColor: '#fff',
            padding: '12px',
            ...globalStyles.mB8,
          }}
        >
          <Avatar
            size="medium"
            title={title}
            id={channel?.id}
            variant={isActive ? 'user' : 'locked'}
            emojiId={
              customer?.inviteId === channel?.customerId ? channel?.emojiId : ''
            }
          />
          <div
            style={{ ...theme.fontConfig.regular, color: '#000' }}
            className="comms-font-size-regular"
          >
            {title}
          </div>

          {channel?.description && (
            <div
              style={{ ...theme.fontConfig.regular, color: '#8C8C8C' }}
              className="comms-font-size-regular"
            >
              {channel?.description}
            </div>
          )}

          <div
            style={{
              ...theme.fontConfig.regular,
              color: '#000',
              marginTop: 12,
            }}
            className="comms-font-size-regular"
          >
            Group Type
          </div>

          <div
            style={{ ...theme.fontConfig.regular, color: '#8C8C8C' }}
            className="comms-font-size-regular"
          >
            {channel?.channelSubType === 'THG' ||
            channel?.channelSubType === 'BROD'
              ? 'Internal Group'
              : 'WAHA'}
          </div>
        </div>
      ) : (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
            // ...globalStyles.mB20,
            marginBottom: 12,
            width: '100%',
          }}
        >
          <Avatar
            size="medium"
            title={title}
            id={channel?.id}
            variant={isActive ? 'user' : 'locked'}
            emojiId={
              customer?.inviteId === channel?.customerId ? channel?.emojiId : ''
            }
          />
          <div
            style={{
              ...theme.fontConfig.regular,
              paddingTop: 6,
              ...globalStyles.font14,
            }}
          >
            {title}
          </div>
          <div
            style={{ ...theme.fontConfig.regular, paddingTop: 6 }}
            className="comms-font-size-regular"
          >
            {userType === 'teamMember'
              ? `Team Member • ${teamMember?.role}`
              : `${customer?.distributorCode} • ${
                  channel?.teamMembers?.length
                    ? channel?.teamMembers?.length
                    : 0 +
                      (channel?.customers?.length
                        ? channel?.customers?.length
                        : 0)
                } Members`}
          </div>
        </div>
      )}
      {/* {userType === 'teamMember' && (
        <div className="thread-list-item-container">
          {getListItem(SHARED_SVGS.Message, 'Message', () => {})}
        </div>
      )} */}
      <div
        className="thread-list-item-container"
        style={{
          ...(channelType === ChannelTypeEnum.GROUPTHREAD
            ? { border: '1px solid #D9D9D9', borderRadius: '8px' }
            : {}),
        }}
      >
        {getInitialValue() !== ChannelTypeEnum.GROUPTHREAD &&
          topListItems?.map((item, index) => (
            <>
              {getListItem(item?.icon, item?.name, item?.action)}
              {index !== 2 && <div className="hr-line" />}
            </>
          ))}
      </div>

      <div
        className="thread-list-item-container"
        style={{
          ...(channelType === ChannelTypeEnum.GROUPTHREAD
            ? { border: '1px solid #D9D9D9', borderRadius: '8px' }
            : {}),
        }}
      >
        {bottomListItems?.map((item, index) => (
          <>
            {getListItem(item?.icon, item?.name, item?.action)}
            {/* {index !== 1 && <div className="hr-line" />} */}
          </>
        ))}
      </div>

      {isAllowAddTeamMember && (
        <div
          className="thread-list-item-container addMember"
          style={{
            ...globalStyles.pB10,
            ...(channelType === ChannelTypeEnum.GROUPTHREAD
              ? { border: '1px solid #D9D9D9', borderRadius: '8px' }
              : {}),
          }}
        >
          <div className="thread-list-item">
            {getInitialValue() === ChannelTypeEnum.GROUPTHREAD ? (
              <div
                style={{
                  ...globalStyles.flexRowAlCenter,
                  ...globalStyles.displayFlex,
                  backgroundColor: '#F5F5F5',
                  cursor: 'default',
                  display: 'flex',
                  alignItems: 'center',
                  alignSelf: 'stretch',
                  width: '100%',
                  justifyContent: 'space-between',
                }}
              >
                <p
                  className=" addMember-container"
                  style={{ ...globalStyles.mL12 }}
                >
                  {channelType === ChannelTypeEnum.GROUPTHREAD
                    ? 'Members'
                    : 'Add members'}{' '}
                  (
                  {(channel?.teamMembers?.length ?? 0) +
                    (channel?.customers?.length ?? 0) +
                    (channel?.nonPlatformMembers?.length ?? 0)}
                  )
                </p>
                <div
                  className="add-button-container"
                  onClick={() => onAddMembersClick?.()}
                  style={{ cursor: 'pointer' }}
                >
                  <img
                    src={Z_SVGS.Add}
                    style={{ height: 16, width: 16, ...globalStyles.mR2 }}
                    alt="add"
                  />
                  <span className="add-button-container-text">Add</span>
                </div>
              </div>
            ) : (
              createTeamMemberPopup()
            )}
          </div>
          <div className="hr-line" />
          {/* <div className="thread-list-item">
            <div
              style={{
                cursor: 'pointer',
                ...globalStyles.displayFlex,
                ...globalStyles.alignItemsCenter,
              }}
              onClick={() => {
                const protocol =
                  window.location.hostname === 'localhost' ? 'http' : 'https';
                const string = `${protocol}://${window.location.host}/channels/invite?channelId=${channel?.id}&principalWorkspaceId=${workspaceId}`;
                handleCopy(string);
              }}
            >
              <div className="copy-link-button">
                <CustomSvg
                  svg={COMMS_SVGS.SendPaymentLinkIcon}
                  height={24}
                  width={28}
                  colors={{ fill: '#000' }}
                />
              </div>
              <div
                style={{
                  ...globalStyles.flexColumn,
                  ...globalStyles.displayFlex,
                }}
              >
                <div
                  style={theme.fontConfig.regular}
                  className="comms-font-size-regular"
                >
                  Invite members via link
                </div>
                <div
                  style={{ ...theme.fontConfig.regular, color: '#808285' }}
                  className="comms-font-size-regular"
                >
                  Click to copy the link.
                </div>
              </div>
            </div>
          </div> */}
          {/* <div className="hr-line" /> */}
          {/* {loggedInUser === 'principal' &&
            getMemberItem({
              name: userData?.firstName ?? '',
              userType: 'seller',
              role: 'seller',
              roleType: userData?.role,
              self: true,
              cursor: 'text',
              id: customer?.inviteId,
              nameCode: userData?.firstName ?? 'NA',
              onClick: () => {},
            })}
          {loggedInUser === 'distributor' &&
            getMemberItem({
              name: selectedPrincipal?.customerName ?? '',
              userType: 'seller',
              role: 'seller',
              roleType: 'admin',
              self: false,
              cursor: 'text',
              id: customer?.inviteId,
              nameCode: selectedPrincipal?.customerName ?? 'NA',
              onClick: () => {},
            })} */}
          {channel?.customers?.map((customer) => (
            <>
              {getMemberItem(
                {
                  name: customer?.companyName ?? customer?.name ?? '',
                  userType: 'customer',
                  role:
                    uuid === channel?.ownerId ||
                    customer?.inviteId === channel?.customerId
                      ? 'Owner • Admin'
                      : 'Sales Person',
                  roleType: '',
                  cursor: 'text',
                  self: customer?.inviteId === channel?.customerId,
                  id: customer?.inviteId,
                  nameCode: customer?.companyName ?? 'NA',
                  onClick: () => {
                    setSelectedCustomer(customer);
                  },
                  phone: customer?.phoneNumber ?? '',
                },
                'customer'
              )}
              <div className="hr-line" />
              {customer?.team?.map((team) => (
                <>
                  {getMemberItem(
                    {
                      name: team.employeeName ?? '',
                      userType: team?.role
                        ? team?.role?.toLocaleLowerCase()
                        : 'member',
                      role: `Team Member • ${team.role}`,
                      roleType: team.role,
                      cursor: 'pointer',
                      self: false,
                      id: team?.id,
                      nameCode: team.employeeName ?? 'NA',
                      onClick: () => {
                        const member = {
                          inviteId: team?.id,
                          employeeName: team?.employeeName ?? '',
                          isActive: team?.isActive === 1 ? true : false,
                          role: team?.role ?? 'MEMBER',
                        };
                        setSelectedCustomer(undefined);
                        setSelectedTeamMember(member);
                      },
                      phone: team?.phoneNumber ?? '',
                    },
                    'customer'
                  )}
                  <div className="hr-line" />
                </>
              ))}
            </>
          ))}

          {channel?.companyTeamMembers?.map((member) => (
            <>
              {getMemberItem(
                {
                  name: member?.employeeName ?? '',
                  userType: member?.role
                    ? member?.role?.toLocaleLowerCase()
                    : 'member',
                  role: `Team Member • ${member?.role}`,
                  roleType: member?.role ?? '',
                  self: false,
                  id: member?.inviteId,
                  cursor: 'pointer',
                  nameCode: member?.employeeName ?? 'NA',
                  onClick: () => {
                    setSelectedTeamMember(member);
                    setSelectedCustomer(undefined);
                  },
                  phone: member?.phoneNumber ?? '',
                },
                'member'
              )}
              <div className="hr-line" />
            </>
          ))}

          {channel?.teamMembers?.map((member) => (
            <>
              {getMemberItem(
                {
                  name: member?.employeeName ?? '',
                  userType: member?.role
                    ? member?.role?.toLocaleLowerCase()
                    : 'member',
                  role: `Team Member • ${member?.role}`,
                  roleType: member?.role ?? '',
                  self: false,
                  id: member?.inviteId,
                  cursor: 'pointer',
                  nameCode: member?.employeeName ?? 'NA',
                  onClick: () => {
                    setSelectedTeamMember(member);
                    setSelectedCustomer(undefined);
                  },
                  phone: member?.phoneNumber ?? '',
                },
                member?.userType === 'M' || member?.userType === 'Member'
                  ? 'member'
                  : member?.userType === 'Sales' || member?.userType === 's'
                    ? 'sales'
                    : member?.userType === 'CFA'
                      ? 'cfa'
                      : undefined
              )}
              <div className="hr-line" />
            </>
          ))}

          {channel?.nonPlatformMembers?.map((member) => (
            <>
              {getMemberItem(
                {
                  name: member?.displayName ?? '',
                  userType: member?.role
                    ? member?.role?.toLocaleLowerCase()
                    : 'member',
                  role: `Team Member • ${member?.role}`,
                  roleType: member?.role ?? '',
                  self: false,
                  id: member?.id,
                  cursor: 'pointer',
                  nameCode: member?.displayName ?? 'NA',
                  onClick: () => {
                    setSelectedCustomer(undefined);
                  },
                  phone: member?.phoneNumber ?? '',
                },
                'guest'
              )}
              <div className="hr-line" />
            </>
          ))}
        </div>
      )}

      {customer?.inviteId !== channel?.customerId &&
      teamMember?.inviteId !== channel?.customerId
        ? renderLeaveThreadData('Remove from Thread', 'remove', 'member')
        : renderLeaveThreadData('Leave Thread', 'leave', 'self')}

      <WarningModal
        open={openWarningModal}
        onClose={() => setOpenWarningModal(false)}
        heading={'Warning!'}
        content={warningModal.warningMsg}
        cancelButton={{
          text: 'Discard',
          onPress: () => setOpenWarningModal(false),
        }}
        primaryButton={{
          text: 'Remove',
          onPress: () => {
            warningModal?.action();
            setOpenWarningModal(false);
          },
        }}
      />
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
    </div>
  );
};
