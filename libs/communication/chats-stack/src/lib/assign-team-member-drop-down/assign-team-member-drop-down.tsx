import React, { useContext, useEffect, useRef, useState } from 'react';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import {
  CustomSvg,
  InputText,
  SHARED_SVGS,
  ThemeContext,
  Tooltip,
} from '@zonofi/shared';
import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../assets';
import { Avatar } from '@zonofi/chats-web';
import './header-drop-down.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

interface DropDownOptionProps {
  id: string;
  name: string;
  role: string;
  assigned: number;
  isClicked: boolean;
  isPreviouslyAssign: boolean;
}
const searchIcon = () => {
  return (
    <img
      alt="search-icon"
      src={SHARED_SVGS.searchIcon}
      width={'24px'}
      height={'24px'}
      color="#454545"
      style={{ marginLeft: '6px' }}
    />
  );
};

export const AssignTeamMemberDropDown: React.FC = () => {
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const { theme } = useContext(ThemeContext);
  const [showDropDown, setShowDropDown] = useState(false);
  const [channelData, setChannelData] = useState<DropDownOptionProps[]>([]);
  const [isUserIconHover, setIsUserIconHover] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [selectedMember, setSelectedMember] = useState<{
    firstMember: string;
    memberLength: number;
  }>({ firstMember: '', memberLength: 0 });
  const [assigne, setAssigne] = useState({ assign: 0, removed: 0 });
  const [searchMemberData, setSearchMemberData] = useState<
    DropDownOptionProps[]
  >([]);
  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { customerId = '', customerInfo } = channel || {};
  const [assignTeamMemberReq] = useAssignTeamMemberOrCustomerMutation();
  const [deleteTeamMeberReq] = useDeleteTeamMemberOrCustomerMutation();
  const [fetchTeamMembers, teamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();
  const getButtonText = () => {
    if (assigne.assign !== 0 && assigne.removed !== 0) {
      return `Assign ${assigne.assign} & Remove ${assigne.removed}`;
    } else if (assigne.assign !== 0) {
      return `Assign ${assigne.assign}`;
    } else if (assigne.removed !== 0) {
      return `Remove ${assigne.removed}`;
    }
    return 'Assign';
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropDown(false);
      }
    }

    if (showDropDown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    // Cleanup event listener
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showDropDown]);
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
        customerIds: [customerId],
        teamMemberIds: newAssignedTeam,
      });
    }

    if (unAssignedTeam.length !== 0) {
      deleteTeamMeberReq({
        customerIds: [customerId],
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

  useEffect(() => {
    if (customerInfo) {
      const customerIds =
        customerInfo?.teamMembers?.map((item) => item.id) || [];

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
  }, [customerInfo]);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    setShowDropDown(false);
    setAssigne({ assign: 0, removed: 0 });
    setSearchText('');
    fetchTeamMembers({
      workspaceId: workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
      userType: ['TeamOwner', 'CFA', 'M'],
    });
  }, [channel?.id]);

  useEffect(() => {
    if (teamMembersResponse.isSuccess) {
      const data = teamMembersResponse?.data?.data.map((item) => ({
        id: item.id,
        name: item.name,
        role: item.userType,
        assigned: item.teamCustomers ?? 0,
        isClicked: false,
        isPreviouslyAssign: false,
      }));
      setChannelData(data);
    }
  }, [teamMembersResponse]);

  return (
    <div style={{ position: 'relative' }}>
      {viewportWidth ? (
        // <Tooltip title="Assign Member">
        //   <div
        //     className={`addhoverIcon ${showDropDown ? 'addhoverIcon--active' : ''}`}
        //   >
        //     <SHARED_SVGS.AddMember
        //       style={{ height: 32, width: 32, cursor: 'pointer' }}
        //       color="#808285"
        //       onClick={() => {
        //         setShowDropDown(!showDropDown);
        //         setAssigne({ assign: 0, removed: 0 });
        //         setSearchText('');
        //       }}
        //     />
        //   </div>
        // </Tooltip>
        <Tooltip title="Assign Member" arrow>
          <div
            className={`addhoverIcon ${
              showDropDown ? 'addhoverIcon--active' : ''
            }`}
            onMouseEnter={() => setIsUserIconHover(true)}
            onMouseLeave={() => setIsUserIconHover(false)}
            onClick={() => {
              setShowDropDown(!showDropDown);
              setAssigne({ assign: 0, removed: 0 });
              setSearchText('');
            }}
            style={{ cursor: 'pointer' }}
          >
            <CustomSvg
              svg={SHARED_SVGS.UserCheckIcon}
              colors={{
                fill: showDropDown || isUserIconHover ? '#33A7E8' : '#454545',
              }}
              width={26}
              height={26}
            />
          </div>
        </Tooltip>
      ) : (
        <div
          className="header-drop-down-main-con"
          onClick={() => {
            setShowDropDown(!showDropDown);
            setAssigne({ assign: 0, removed: 0 });
            setSearchText('');
          }}
        >
          <Avatar
            id={channel?.id ?? ''}
            size="mini"
            title={selectedMember.firstMember}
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
      )}

      {showDropDown && (
        <div ref={dropdownRef} className="header-drop-down-drop-down-con">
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
            borderColor={isSearchFocused ? '#32A7E8' : '#DCDFE4'}
            startAdornment={searchIcon()}
            value={searchText}
            textFeildStyleProps={{
              padding: '0px 12px',
              height: '36px',
            }}
            onBlur={() => {}}
            inputFieldProps={{
              style: { padding: '0px 8px', height: '32px' },
              onFocus: () => setIsSearchFocused(true),
              onBlur: () => setIsSearchFocused(false),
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
                      style={{ marginRight: '8px' }}
                    />
                    {/* <Avatar id={item.id} size="mini" title={item.name} /> */}
                    <ZoAvatar
                      title={item.name}
                      shape="round"
                      variant={AvatarSizeVariants.MEDIUM}
                    />
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        marginLeft: '8px',
                      }}
                    >
                      <span
                        style={{
                          ...theme.fontConfig.regular,
                          fontSize: '14px',
                          color: '#414854',
                          textTransform: 'capitalize',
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
                        )?.text ?? `${item.role} • ${item.assigned} Assigned`}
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
  );
};

export default AssignTeamMemberDropDown;
