import React, { useEffect, useState } from 'react';
import {
  ChannelCustomer,
  ChannelTeamMember,
  TeamMember,
  getCurrentChannel,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useAddChannelMemberMutation,
  useLazyGetChannelMembersSentInviteQuery,
  getSelectedPrincipalAccount,
  useChangeChannelMemberRoleMutation,
  useLeaveChannelMutation,
  LeaveChannelRequest,
  useGetLoggedInUserType,
  useLazyGetChannelDetailsQuery,
  useRemoveChannelMemberMutation,
  RemoveChannelMemberRequest,
  getThreadTabNavigationValue,
  useCreateThreadMutation,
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
} from '@zonofi/shared';

import { ThemeContext, globalStyles, titleTruncate } from '@zonofi/shared';
import { Avatar } from '@zonofi/communication-chats-stack';
import Icon from 'react-native-easy-icon';
import './styles.scss';
import Popup from 'reactjs-popup';
import _ from 'lodash';
import { TextField } from '@mui/material';
import { ToastType } from '@zonofi/seller-design-system';

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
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
}) => {
  const channel = useAppSelector(getCurrentChannel);
  const { theme } = React.useContext(ThemeContext);
  const uuid = useAppSelector(getUserData)?.id;
  const userData = useAppSelector(getUserData);

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  // const { id, emojiId, ownerId, customers, teamMembers } = channel;
  const [fetchTeamMember, teamMemberResponse] =
    useLazyGetChannelMembersSentInviteQuery();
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
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  const [filteredTeamMembers, setFilteredTeamMembers] = React.useState<
    TeamMember[]
  >([]);
  const [selectedTeamMemberName, setSelectedTeamMemberName] = useState('');
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;
  const isTeamMemberThread =
    _.isEmpty(channel?.customers) ||
    !channel?.customers?.some((item) => item?.inviteId === channel?.customerId);
  const [createThread, createThreadResponse] = useCreateThreadMutation();

  const threadCustomerId = channel?.customerId;

  const isAllowAddTeamMember =
    (isTeamMemberThread && threadCustomerId === teamMember?.inviteId) ||
    customer?.inviteId === channel?.customerId;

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
  };

  const fetchChannelDetails = () => {
    getChannelDetails({
      channelId: channel?.id,
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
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
      (item) => item?.userId === teamMember?.userId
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
          <AvatarNew
            title={teamMember?.name}
            cfa={true}
            profileUrl={teamMember?.profilePic}
            size={28}
          />
        </div>

        <div
          style={theme.fontConfig.regular}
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
        workspaceId: workspaceId,
        includeInactive: false,
        includePendingInvites: false,
      });
    }
  }, [channel]);

  React.useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const data = teamMemberResponse?.data?.filter((i) => i?.userId !== uuid);
      setFilteredTeamMembers(data);
    }
  }, [teamMemberResponse?.isSuccess]);

  React.useEffect(() => {
    if (searchInput && searchInput?.length > 0) {
      const data = teamMemberResponse?.data?.filter((i) => i?.userId !== uuid);
      const filteredList = searchInput
        ? data?.filter(
            (x) =>
              x.name
                .toLowerCase()
                .includes(searchInput.toLowerCase().replace(' ', '')) ||
              x.mobile
                .toLowerCase()
                .includes(searchInput.toLowerCase().replace(' ', ''))
          )
        : data;
      setFilteredTeamMembers(filteredList ?? []);
    } else {
      const data =
        teamMemberResponse?.data?.filter((i) => i?.userId !== uuid) || [];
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
          sellerWorkspaceId: sellerWorkspaceId || workspaceId,
          members: [{ id, role: rest }],
        });
      },
    },
    {
      icon: SHARED_SVGS.Minus,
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

  const isButtonEnabled = selectedTeamMembers?.length > 0;
  const createTeamMemberPopup = () => (
    <CustomPopUp
      open={createPopup}
      onOpen={() => setCreatePopup(true)}
      onClose={() => setCreatePopup(false)}
      icon={
        <div
          style={{
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.displayFlex,
            cursor: 'pointer',
          }}
        >
          <div className="add-button-container">
            <div
              style={{
                ...theme.fontConfig.regular,
                ...{ fontSize: 28, marginTop: -5 },
              }}
              className="comms-font-size-large add-button-text"
            >
              +
            </div>
          </div>
          <p
            style={theme.fontConfig.medium}
            className="comms-font-size-medium add-button-text"
          >
            Add members
          </p>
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
    return (
      <div className="thread-list-item-container">
        <div className="thread-list-item">
          <div
            style={{
              ...globalStyles.flexRowAlCenter,
              ...globalStyles.displayFlex,
              cursor: 'pointer',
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
                      setSelectedTeamMemberName(teamMember?.employeeName ?? '');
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
                ...theme.fontConfig.medium,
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
          <img src={icon} alt="*" style={{ marginRight: 16 }} />
          <p
            style={theme.fontConfig.regular}
            className="comms-font-size-regular"
          >
            {text}
          </p>
        </div>
        <div className="arrow right" style={{ cursor: 'pointer' }}>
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

  const getMemberItem = (member: Member) => {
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
          <Avatar size="small" title={member?.nameCode} id={channel?.id} />

          <div style={{ ...globalStyles.flexColumn, marginLeft: 7 }}>
            <div
              style={theme.fontConfig.regular}
              className="pn-header__left__text comms-font-size-regular"
            >{`${member?.name}${
              member?.self
                ? loggedInUser === 'distributor'
                  ? ' (You)'
                  : userType === 'seller' && loggedInUser === 'principal'
                  ? ' (You)'
                  : ''
                : ''
            }`}</div>
            <div
              style={{ ...theme.fontConfig.regular, color: '#808285' }}
              className="comms-font-size-regular"
            >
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
                height: member?.self ? 69 : 103,
              }}
            >
              {actions?.map((action) => {
                const role = member?.roleType === 'ADMIN' ? 'member' : 'admin';

                const text_ =
                  action?.text === 'Make as Admin'
                    ? member?.roleType === 'ADMIN'
                      ? 'Remove Admin'
                      : 'Make as Admin'
                    : action?.text;

                return member?.self &&
                  action?.text === 'Remove from Thread' ? null : (
                  <div
                    className="action-Item"
                    onClick={() => {
                      setSelectedTeamMemberName(member?.name);
                      action.action(member?.id, role);
                      setPopup({
                        open: false,
                        id: '',
                      });
                    }}
                  >
                    <img src={action.icon} style={{ marginRight: 10 }} alt="" />
                    <p
                      style={{
                        ...theme.fontConfig.regular,
                        color:
                          action?.text === 'Remove from Thread'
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
      ? teamMember?.employeeName ?? 'NA'
      : customer?.companyName ?? 'NA',
    50
  );

  const topListItems = [];
  // {
  //   icon: SHARED_SVGS.Order,
  //   name: 'Order',
  //   action: () => {
  //     setSelectedTab(SelectedTabEnum.ORDERS);
  //   },
  // },
  // {
  //   icon: SHARED_SVGS.Invoice,
  //   name: 'Invoices',
  //   action: () => {
  //     setSelectedTab(SelectedTabEnum.INVOICES);
  //   },
  // },
  // {
  //   icon: SHARED_SVGS.Payment,
  //   name: 'Payments',
  //   action: () => {
  //     setSelectedTab(SelectedTabEnum.PAYMENTS);
  //   },
  // },
  // ];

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

  return (
    <div className="threads-details-item-root">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexColAlCenterJcCenter,
          ...globalStyles.mB20,
          width: '100%',
        }}
      >
        <Avatar
          size="large"
          title={title}
          id={channel?.id}
          emoji={
            customer?.inviteId === channel?.customerId ? channel?.emojiId : ''
          }
        />
        <div
          style={{ ...theme.fontConfig.semiBold, paddingTop: 6 }}
          className="comms-font-size-regular"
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
      {userType === 'teamMember' && (
        <div className="thread-list-item-container">
          {getListItem(SHARED_SVGS.Message, 'Message', () => {})}
        </div>
      )}
      <div className="thread-list-item-container">
        {topListItems?.map((item, index) => (
          <>
            {getListItem(item?.icon, item?.name, item?.action)}
            {index !== 2 && <div className="hr-line" />}
          </>
        ))}
      </div>

      <div className="thread-list-item-container">
        {bottomListItems?.map((item, index) => (
          <>
            {getListItem(item?.icon, item?.name, item?.action)}
            {index !== 1 && <div className="hr-line" />}
          </>
        ))}
      </div>

      {isAllowAddTeamMember && (
        <div className="thread-list-item-container">
          <div className="thread-list-item">{createTeamMemberPopup()}</div>
          <div className="hr-line" />
          <div className="thread-list-item">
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
                //   navigator.clipboard.writeText(string);
              }}
            >
              <div className="copy-link-button">
                <img
                  src="data:image/png;base64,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"
                  style={{ height: 24, width: 28 }}
                  alt=""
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
          </div>
          <div className="hr-line" />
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
              {getMemberItem({
                name: customer?.companyName ?? '',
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
              })}
              <div className="hr-line" />
              {customer?.team?.map((team) => (
                <>
                  {getMemberItem({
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
                  })}
                  <div className="hr-line" />
                </>
              ))}
            </>
          ))}

          {channel?.companyTeamMembers?.map((member) => (
            <>
              {getMemberItem({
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
              })}
              <div className="hr-line" />
            </>
          ))}

          {channel?.teamMembers?.map((member) => (
            <>
              {getMemberItem({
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
              })}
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
    </div>
  );
};
