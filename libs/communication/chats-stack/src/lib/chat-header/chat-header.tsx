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
import { ThemeContext, SHARED_SVGS, InputText } from '@zonofi/shared';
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

const searchIcon = () => {
  return (
    <img
      alt="search-icon"
      src={SHARED_SVGS.searchIcon}
      width={'26px'}
      height={'26px'}
      style={{ marginLeft: '6px' }}
    />
  );
};

export const ChatHeader: React.FC<ChatHeaderProps> = ({ setDetailsDrawer }) => {
  const [showDropDown, setShowDropDown] = useState(false);
  const [channelData, setChannelData] = useState<DropDownOptionProps[]>([]);
  const [searchText, setSearchText] = React.useState('');
  const [assigne, setAssigne] = useState({ assign: 0, removed: 0 });
  const [selectedMember, setSelectedMember] = useState<{
    firstMember: string;
    memberLength: number;
  }>({ firstMember: '', memberLength: 0 });
  const [searchMemberData, setSearchMemberData] = useState<
    DropDownOptionProps[]
  >([]);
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
    setAssigne({assign:0, removed:0});
    setSearchText('')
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
  }, [channel, showDropDown]);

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
      setSearchMemberData(UpdatedData);
      let name = 'Select Member';
      let isFirstNameFound = true;
      let selectedMemberCount = 0;
      for (let i = 0; i < UpdatedData.length; i++) {
        if (UpdatedData[i].isClicked && isFirstNameFound) {
          name = UpdatedData[i].name;
          isFirstNameFound = false;
        }

        if (UpdatedData[i].isClicked) {
          selectedMemberCount++;
        }
      }

      setSelectedMember({
        firstMember: name,
        memberLength:
          selectedMemberCount === 0 || selectedMemberCount === 1
            ? 0
            : selectedMemberCount - 1,
      });
    }
  }, [customerListRes]);

  const onClickCheckBox = (id?: string) => {
    const data = [...channelData];
    data.filter((item) => item.id === id)[0].isClicked = !data.filter(
      (item) => item.id === id
    )[0].isClicked;
    setChannelData(data);

    let assigneCount = 0;
    let removeCount = 0;

    for (let i = 0; i < searchMemberData.length; i++) {
      const { isPreviouslyAssign, isClicked } = searchMemberData[i];
      if (isPreviouslyAssign && !isClicked) {
        removeCount++;
      }
      if (!isPreviouslyAssign && isClicked) {
        assigneCount++;
      }
    }

    setAssigne({
      assign: assigneCount,
      removed: removeCount,
    });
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
        text: 'Remove',
      };
    } else if (!isPreviouslyAssigned && isClicked) {
      return {
        fontColor: 'green',
        text: 'Assign',
      };
    }
    return null;
  };
  const searchTeamMember = (value: string) => {
    if (value.length > 2) {
      const data = channelData.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase())
      );
      setSearchMemberData(data);
    } else {
      setSearchMemberData(channelData);
    }
  };

  const getButtonText = () => {
    if(assigne.assign !== 0 && assigne.removed !== 0) {
      return `Assign ${assigne.assign} & Remove ${assigne.removed}`
    } else if (assigne.assign !== 0) {
      return `Assign ${assigne.assign}`
    } else if(assigne.removed !== 0) {
      return `Remove ${assigne.removed}`
    }
    return 'Assign';
  }
  return (
    <div className="pn-header">
      <div
        className="pn-header__left"
        onClick={() => {
          setDetailsDrawer();
        }}
      >
        <Avatar
          size="small"
          title={title}
          id={id}
          emoji={emojiId}
          imgUrl={
            isActive || selectedCustomer?.isLoading ? '' : SHARED_SVGS.LockIcon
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
            <div style={{ position: 'relative', marginRight: '8px' }}>
              <div
                className="header-drop-down-main-con"
                onClick={() => {
                  setShowDropDown(!showDropDown);
                  setAssigne({assign:0, removed:0});
                  setSearchText('')
                }}
              >
                <Avatar
                  size="mini"
                  fontClass="NA"
                  title={selectedMember.firstMember}
                  id={id}
                />
                <CustomEllipsis
                  content={selectedMember.firstMember}
                  customTextStyle={{
                    ...theme.fontConfig.regular,
                    fontSize: '12px',
                  }}
                  maxLength={14}
                />
                {selectedMember.memberLength !== 0 && (
                  <span
                    style={{
                      ...theme.fontConfig.semiBold,
                      fontSize: '12px',
                      position: 'absolute',
                      right: '26px',
                    }}
                  >
                    {`+${selectedMember.memberLength}`}
                  </span>
                )}
                <img
                  alt=""
                  width="12px"
                  height="6px"
                  style={{ position: 'absolute', right: '12px' }}
                  src={showDropDown ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon}
                />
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
                    Assign team member to
                  </span>
                  <InputText
                    placeholder="Search Team Member"
                    name={'search'}
                    borderColor="#DCDFE4"
                    startAdornment={searchIcon()}
                    value={searchText}
                    textFeildStyleProps={{
                      padding: '0px 12px',
                      height: '36px',
                    }}
                    onBlur={() => {}}
                    inputFieldProps={{
                      style: { padding: '0px 8px' },
                      onChange: (e) => {
                        setSearchText(e.target.value);
                        searchTeamMember(e.target.value);
                      },
                    }}
                    endAdornment={
                      <div
                        onClick={() => {
                          setSearchText('');
                          searchTeamMember('');
                        }}
                      >
                        {searchText?.length !== 0 && (
                          <COMMS_SVGS.CloseCross
                            color="#808285"
                            width={13}
                            height={13}
                            style={{ cursor: 'pointer' }}
                          />
                        )}
                      </div>
                    }
                  />
                  <div style={{ maxHeight: '18rem', overflow: 'scroll' }}>
                    {searchMemberData.map((item, index) => (
                      <>
                        <div
                          className="header-drop-down-option"
                          onClick={() => onClickCheckBox(item.id)}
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
                              style={{ marginRight: '12px' }}
                            />
                            <Avatar
                              id=""
                              fontClass="NA"
                              size="mini"
                              title={item.name}
                            />
                            <div
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                marginLeft: '4px',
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
                                  fontSize: '12px',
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
                    {getButtonText()}
                  </button>
                </div>
              )}
            </div>
          )}
          <span
            style={{ cursor: 'pointer' }}
            className="pn-header__right__button"
            onClick={() => setDetailsDrawer()}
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
