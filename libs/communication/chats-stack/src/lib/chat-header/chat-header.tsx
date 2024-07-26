import React, { useContext, useEffect, useState } from 'react';
import './chat-header.scss';
import { Avatar } from '../avatar';
import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useUpdateThreadStateMutation,
  ChannelTypeEnum,
  useLazyGetChannelMembersSentInviteQuery,
  useLazyGetCustomerListSearchQuery,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
  getSelectedThreadCustomer,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  Avatar as SharedAvatar,
  SHARED_SVGS,
  CustomerListStatusTag,
  globalStyles,
} from '@zonofi/shared';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { Tooltip } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { titleTruncate } from '@zonofi/common';
import _ from 'lodash';

interface ChatHeaderProps {
  setDetailsDrawer: (val?: boolean) => void;
}

interface DropDownOptionProps {
  id: string;
  name: string;
  role: string;
  assigned: number;
  isClicked: boolean;
  isPreviouslyAssign: boolean;
}

function toTitleCase(str = '') {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

export const ChatHeader: React.FC<ChatHeaderProps> = ({ setDetailsDrawer }) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [channelData, setChannelData] = useState<DropDownOptionProps[]>([]);
  const channel = useAppSelector(getCurrentChannel);
  const uuid = useAppSelector(getUserData).id;
  const selectedCustomer = useAppSelector(getSelectedThreadCustomer);
  const { id, emojiId, channelName, type, customers, teamMembers, ownerId } =
    channel;
  const title = titleTruncate(channelName, 50);
  const isApp = type !== ChannelTypeEnum.APP;
  const threadTypes = [
    ChannelTypeEnum.THREAD,
    ChannelTypeEnum.ISSUETHREAD,
    ChannelTypeEnum.CUSTOMERTHREAD,
  ] as string[];

  const isThread = threadTypes.includes(type);

  const isActive = selectedCustomer?.data
    ? selectedCustomer?.data?.isActive === 1
      ? true
      : false
    : true;

  console.log('selectedCustomer', selectedCustomer?.data)  

  const namesString = customers
    ?.map((obj, index, array) =>
      index === array.length - 1 && teamMembers?.length === 0
        ? toTitleCase(obj?.name?.toLowerCase())
        : toTitleCase(obj?.name?.toLowerCase()) + ', '
    )
    .join('');

  const namesString2 = teamMembers
    ?.map((obj, index, array) =>
      index === array.length - 1
        ? toTitleCase(obj?.employeeName?.toLowerCase())
        : toTitleCase(obj?.employeeName?.toLowerCase()) + ', '
    )
    .join('');

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const workspaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  const [updateThread] = useUpdateThreadStateMutation();

  const onPress = () => {
    updateThread({
      sellerWorkspaceId,
      channelId: id,
      isActive: !channel?.isActive,
    });
  };

  const { theme } = useContext(ThemeContext);
  const [customerListReq, customerListRes] =
    useLazyGetCustomerListSearchQuery();
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const [assignTeamMemberReq] = useAssignTeamMemberOrCustomerMutation();
  const [deleteTeamMeberReq] = useDeleteTeamMemberOrCustomerMutation();

  useEffect(() => {
    setShowDropDown(false);
    fetchTeamMembers({
      workspaceId: workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  }, [channel]);

  const customerPayload = {
    workspaceId: workspaceId,
    includeCustomerGroupAssignments: 1,
    includeWorkspaceMembers: 1,
    searchKey: '',
    inviteIds: [channel?.customerId],
    includeTeamCustomersMapping: true,
  };

  useEffect(() => {
    if (channel.customerId) {
      customerListReq(customerPayload);
    }
  }, [showDropDown]);

  useEffect(() => {
    if (teamMembersResponse.isSuccess) {
      const data = teamMembersResponse?.data?.map((item) => ({
        id: item.id,
        name: item.name,
        role: item.userType,
        assigned: item.teamCustomers?.length ?? 0,
        isClicked: false,
        isPreviouslyAssign: false,
      }));
      setChannelData(data);
    }
  }, [teamMembersResponse]);

  useEffect(() => {
    if (customerListRes?.isSuccess) {
      const customerIds =
        //@ts-ignore
        customerListRes?.data?.customers[0]?.teamCustomers?.map(
          (item) => item.id
        ) || [];

      const UpdatedData = channelData.map((item) => ({
        ...item,
        isClicked: customerIds.includes(item.id) ? true : false,
        isPreviouslyAssign: customerIds.includes(item.id) ? true : false,
      }));
      setChannelData(UpdatedData);
    }
  }, [customerListRes]);

  const onClickCheckBox = (index: number) => {
    const data = [...channelData];
    data[index].isClicked = !data[index].isClicked;
    setChannelData(data);
  };

  const onAssignClick = () => {
    setShowDropDown(false);
    const newAssignedTeam = channelData
      .filter((item) => !item.isPreviouslyAssign && item.isClicked)
      .map((item) => item.id);
    const unAssignedTeam = channelData
      .filter((item) => item.isPreviouslyAssign && !item.isClicked)
      .map((item) => item.id);
    if (newAssignedTeam.length !== 0) {
      assignTeamMemberReq({
        workspaceId: workspaceId,
        customerIds: [channel.customerId],
        teamMemberIds: newAssignedTeam,
      });
    }

    if (unAssignedTeam.length !== 0) {
      deleteTeamMeberReq({
        customerIds: [channel.customerId],
        teamMemberIds: unAssignedTeam,
        workspaceId: workspaceId,
      });
    }
  };

  const getOptionDetails = (
    isPreviouslyAssigned: boolean,
    isClicked: boolean
  ) => {
    if (isPreviouslyAssigned && !isClicked) {
      return {
        fontColor: 'red',
        text: 'Removing...',
      };
    } else if (!isPreviouslyAssigned && isClicked) {
      return {
        fontColor: 'green',
        text: 'Assining...',
      };
    }
    return null;
  };

  return (
    <div className="pn-header" onClick={() => {}}>
      <div className="pn-header__left">
        <Avatar
          size="small"
          title={title}
          id={id}
          emoji={emojiId}
          imgUrl={
            isActive ||
            selectedCustomer?.isLoading
              ? ''
              : SHARED_SVGS.LockIcon
          }
        />
        <div>
          <div
            style={theme.fontConfig.semiBold}
            className="pn-header__left__text comms-font-size-regular"
          >
            {title}
          </div>

          {isApp && (
            <div
              style={theme.fontConfig.regular}
              className="pn-header__left__about"
            >
              {typeof (namesString + namesString2) === 'string' && (
                <CustomEllipsis
                  content={`${namesString}${namesString2}`}
                  maxLength={28}
                  disableHoverText={true}
                  customTextStyle={{
                    color: 'var(--chat--light__color--2)',
                    fontWeight: 400,
                    marginTop: 4,
                  }}
                  customClass={'comms-font-size-small'}
                />
              )}
            </div>
          )}
        </div>
      </div>
      {isApp && (
        <div className="pn-header__right">
          {isThread && uuid === ownerId && (
            <span className="pn-header__right__action" onClick={onPress}>
              {channel?.isActive ? 'End Thread' : 'Re-open Thread'}
            </span>
          )}
          {type === ChannelTypeEnum.CUSTOMERTHREAD && (
            <div style={{ position: 'relative' }}>
              <div
                className="header-drop-down-main-con"
                onClick={() => {
                  setShowDropDown(!showDropDown);
                }}
              >
                <SharedAvatar cfa={true} title={title} size={20} />
                <span style={{ ...theme.fontConfig.regular, fontSize: '12px' }}>
                  {title}
                </span>
              </div>
              {showDropDown && (
                <div className="header-drop-down-drop-down-con">
                  <span
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: '12px',
                      color: '#808285',
                      marginBottom: '8px',
                      padding: '0px 12px',
                    }}
                  >
                    Assign customer to
                  </span>
                  <div style={{ maxHeight: '18rem', overflow: 'scroll' }}>
                    {channelData.map((item, index) => (
                      <>
                        <div
                          className="header-drop-down-option"
                          onClick={() => onClickCheckBox(index)}
                        >
                          <div className="header-drop-down-option-item">
                            <img
                              alt="svg"
                              src={
                                item.isClicked
                                  ? SHARED_SVGS.CheckBoxZonoBlue
                                  : SHARED_SVGS.CheckBoxDefault
                              }
                              width="12px"
                              height="12px"
                            />
                            <SharedAvatar
                              cfa={true}
                              title={item.name}
                              size={20}
                            />
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                              }}
                            >
                              <span
                                style={{
                                  ...theme.fontConfig.regular,
                                  fontSize: '14px',
                                  color: '#414854',
                                }}
                              >
                                {item.name}
                              </span>
                              <span
                                style={{
                                  ...theme.fontConfig.regular,
                                  fontSize: '10px',
                                  color:
                                    getOptionDetails(
                                      item.isPreviouslyAssign,
                                      item.isClicked
                                    )?.fontColor ?? '#8590A2',
                                }}
                              >
                                {getOptionDetails(
                                  item.isPreviouslyAssign,
                                  item.isClicked
                                )?.text ??
                                  `${item.role} • ${item.assigned} Assigned`}
                              </span>
                            </div>
                          </div>
                        </div>
                        {index !== channelData.length - 1 && (
                          <div className="header-drop-down-divider" />
                        )}
                      </>
                    ))}
                  </div>
                  <button
                    className="header-drop-down-button"
                    onClick={() => onAssignClick()}
                  >
                    Assign
                  </button>
                </div>
              )}
            </div>
          )}
          <span
            style={{ cursor: 'pointer' }}
            className="pn-header__right__button"
            onClick={() => setDetailsDrawer(true)}
          >
            <Tooltip title="Info">
              <COMMS_SVGS.InfoIcon style={{ transform: 'translateY(2px)' }} />
            </Tooltip>
          </span>
        </div>
      )}
    </div>
  );
};
