import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  Modal,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
  CustomFilters,
  FilterOption,
  CustomSvg,
} from '@zonofi/shared';
import { ThreadsSidePanelSearch } from './threads-side-panel-search';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  TrackEventType,
  dispatch,
  openZoeyDrawer,
  useAppSelector,
  useTrackEventMutation,
  useGetLoggedInUserType,
  useLazyTeamsSearchQuery,
  getUserData,
  OrderAction,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  getIssueThreads,
  IssueStatus,
  ChannelDetails,
  getCustomerThreads,
  getGroupThreads,
  ThreadsFitlers,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Tooltip,
} from '@mui/material';
import { getConfigValue } from '@zonofi/common';
import { AssignTeamMembersThreadsDrawer } from '../assign-team-members-threads-drawer/assign-team-members-threads-drawer';
import { isEmpty, isUndefined, uniqBy } from 'lodash';
import { ThreadsFilter } from '../threads-filter/threads-filter';

interface ThreadsSidePanelHeaderProps {
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedIds: string[];
  orderTags: OrderAction[];
}

export const ThreadsSidePanelHeader: React.FC<ThreadsSidePanelHeaderProps> = ({
  selectedIds,
  setSelectedIds,
  orderTags,
}) => {
  const { theme } = useContext(ThemeContext);
  const [openModal, setOpenModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [tagsList, setTagsList] = useState<FilterOption[]>([]);
  const [teamsList, setTeamsList] = useState<FilterOption[]>([]);
  const [customersList, setCustomersList] = useState<FilterOption[]>([]);
  const [transactionTypesList, setTransactionTypesList] = useState<
    FilterOption[]
  >([]);
  const userData = useAppSelector(getUserData);
  const [fetchTeamMember, teamMemberResponse] = useLazyTeamsSearchQuery();
  const loggedInUserType = useGetLoggedInUserType();
  const selectedThreadTabValue = useAppSelector(getThreadTabNavigationValue);
  const customerThreads = Object.values(useAppSelector(getCustomerThreads));
  const allIssueThreads = Object.values(useAppSelector(getIssueThreads));
  const issueThreads = allIssueThreads.filter(
    (thread) =>
      thread.issueStatus !== IssueStatus.CLOSED || (thread.unreadCount || 0) > 0
  );
  const groupThreads = Object.values(useAppSelector(getGroupThreads));
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = useRef(open);

  const [assignTeamMembersDrawerOpen, setAsssignTeamMembersDrawerOpen] =
    useState(false);

  const tabItems = useMemo(() => {
    const customerThreadsFilterTabs = [
      { tabName: 'Status', tabIcon: '' },
      { tabName: 'Team Members', tabIcon: '' },
    ];
    const issueThreadsFilterTabs = [
      { tabName: 'Transaction Type', tabIcon: '' },
      { tabName: 'Status', tabIcon: '' },
      { tabName: 'Customers', tabIcon: '' },
    ];
    const groupThreadsFilterTabs = [
      { tabName: 'Status', tabIcon: '' },
      { tabName: 'Team Members', tabIcon: '' },
    ];
    switch (selectedThreadTabValue) {
      case ChannelTypeEnum.CUSTOMERTHREAD:
        return customerThreadsFilterTabs;
      case ChannelTypeEnum.ISSUETHREAD:
        return issueThreadsFilterTabs;
      case ChannelTypeEnum.GROUPTHREAD:
        return groupThreadsFilterTabs;
      default:
        return customerThreadsFilterTabs;
    }
  }, [selectedThreadTabValue]);

  const CustomFiltersActiveOptions = useMemo(() => {
    const customerThreadFilters = [tagsList, teamsList];
    const issueThreadFilters = [transactionTypesList, tagsList, customersList];
    const groupThreadFilters = [tagsList, teamsList];

    switch (selectedThreadTabValue) {
      case ChannelTypeEnum.CUSTOMER:
        return customerThreadFilters[selectedTab];
      case ChannelTypeEnum.ISSUETHREAD:
        return issueThreadFilters[selectedTab];
      case ChannelTypeEnum.GROUPTHREAD:
        return groupThreadFilters[selectedTab];
      default:
        return customerThreadFilters[selectedTab];
    }
  }, [selectedTab, selectedThreadTabValue, tagsList, teamsList]);

  const [trackEventAPI] = useTrackEventMutation();

  const wapp_platform_number = getConfigValue('WAPP_PLATFORM_NUMBER');
  // const invite_url = `${client_base_url}/wa-invite?wa=${encodeURIComponent(
  //   wapp_platform_number || ''
  // )}&token=${token}`;
  const invite_url = `https://api.whatsapp.com/send/?phone=${encodeURIComponent(
    wapp_platform_number || ''
  )}&text=hi`;

  const onClick = () => {
    dispatch(openZoeyDrawer());
  };

  const filterShowTextWithImage = useMemo(() => {
    if (
      selectedThreadTabValue === ChannelTypeEnum.ISSUETHREAD &&
      selectedTab === 2
    ) {
      return true;
    } else if (
      selectedThreadTabValue !== ChannelTypeEnum.ISSUETHREAD &&
      selectedTab === 1
    ) {
      return true;
    }
    return false;
  }, [selectedTab, selectedThreadTabValue]);

  const threadsData: Partial<Record<ChannelTypeEnum, ChannelDetails[]>> =
    useMemo(
      () => ({
        [ChannelTypeEnum.CUSTOMERTHREAD]: customerThreads,
        [ChannelTypeEnum.ISSUETHREAD]: issueThreads,
        [ChannelTypeEnum.GROUPTHREAD]: groupThreads,
      }),
      [customerThreads, groupThreads, issueThreads]
    );

  const activeTabThreads: ChannelDetails[] = useMemo(
    () =>
      threadsData?.[selectedThreadTabValue]
        ?.map((thread) => ({
          ...thread,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
          action: thread.action,
        }))
        ?.sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ) || [],
    [selectedThreadTabValue, threadsData]
  );

  useEffect(() => {
    if (activeTabThreads) {
      const allCustomers = activeTabThreads
        ?.filter((i) => !isUndefined(i?.customerId))
        ?.map((i) => {
          return {
            id: i?.customerId || '',
            text: `${i?.companyName} (${i?.customerName})` || '',
          };
        });

      const uniqueCustomers = uniqBy(allCustomers, (i) => {
        return i?.id;
      });

      setCustomersList(() => {
        return uniqueCustomers;
      });
    }
  }, [activeTabThreads?.length, selectedThreadTabValue]);

  useEffect(() => {
    if (activeTabThreads) {
      const allTransactionTypes = activeTabThreads
        ?.filter(
          (i) => !isUndefined(i?.customerId) && !isEmpty(i?.transactionType)
        )
        ?.map((i) => {
          return {
            id: i?.transactionType || '',
            text: i?.transactionType || '',
          };
        });

      const uniqueTransactionTypes = uniqBy(allTransactionTypes, (i) => {
        return i?.id;
      });

      setTransactionTypesList(() => {
        return uniqueTransactionTypes;
      });
    }
  }, [activeTabThreads?.length, selectedThreadTabValue]);

  useEffect(() => {
    if (selectedThreadTabValue === ChannelTypeEnum.CUSTOMERTHREAD) {
      const allTagTypes = activeTabThreads
        ?.filter((i) => !isUndefined(i?.customerId) && !isEmpty(i?.action))
        ?.map((i) => {
          return {
            id: i?.action || '',
            text: i?.action || '',
          };
        });
      const uniqueTagTypes = uniqBy(allTagTypes, (i) => {
        return i?.id;
      });
      setTagsList(uniqueTagTypes);
    } else if (selectedThreadTabValue === ChannelTypeEnum.ISSUETHREAD) {
      setTagsList([]);
    } else {
      const tagsData = orderTags.map((x) => ({
        id: x,
        text: x === OrderAction.orderToBeApproved ? 'Order To Be Accepted' : x,
      }));
      setTagsList(tagsData);
    }
  }, [activeTabThreads?.length, selectedThreadTabValue]);

  useEffect(() => {
    fetchTeamMember({
      key: '',
      channel: '',
      invite: userData?.inviteId ?? '',
    });
  }, []);

  useEffect(() => {
    if (teamMemberResponse?.isSuccess) {
      const data = teamMemberResponse?.data?.map((x) => ({
        id: x?.id,
        text: x?.name,
        avatarName: x?.name?.slice(0, 2),
        avatarUrl: '',
        subText: x?.userType ?? '',
      }));
      setTeamsList(data);
    }
  }, [teamMemberResponse]);

  useEffect(() => {
    if (copied) {
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    }
  }, [copied]);

  useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }

    prevOpen.current = open;
  }, [open]);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        borderBottom: '1px solid #DFE0E0',
        maxHeight: 60,
      }}
    >
      <ThreadsSidePanelSearch />
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.alignItemsCenter,
          gap: 8,
        }}
      >
        {(loggedInUserType === 'principal' || loggedInUserType === 'cfa') && (
          // <CustomFilters
          //   multiSelection={true}
          //   options={CustomFiltersActiveOptions}
          //   setSelectedIds={setSelectedIds}
          //   selectedIds={selectedIds}
          //   searchInput={{
          //     isSearchIncludes: filterShowTextWithImage,
          //     placeholderText: filterShowTextWithImage
          //       ? 'Search team member'
          //       : '',
          //   }}
          //   textWithImage={filterShowTextWithImage}
          //   tabs={{
          //     tabButtonStyle: {
          //       minWidth: 130,
          //       marginLeft: 5,
          //       marginRight: 5,
          //     },
          //     tabItems: tabItems,
          //     selectedTab,
          //     setSelectedTab,
          //   }}
          // />
          <ThreadsFilter />
        )}

        {loggedInUserType !== 'distributor' ? (
          <div className="thread-left-panel-zoey-btn-container">
            <Button
              className="thread-left-panel-zoey-btn comms-font-size-regular"
              variant="contained"
              onClick={onClick}
              style={{ ...theme.fontConfig.medium }}
            >
              <COMMS_SVGS.ZoeyIcon className="thread-left-panel-zoey-icon" />
              ZöAI
            </Button>
          </div>
        ) : null}

        {loggedInUserType === 'principal' && (
          <>
            <Tooltip title="Settings">
              <Button
                ref={anchorRef}
                id="composition-button"
                aria-controls={open ? 'composition-menu' : undefined}
                aria-expanded={open ? 'true' : undefined}
                aria-haspopup="true"
                onClick={handleToggle}
                style={{ minWidth: 'unset' }}
                sx={
                  open
                    ? {
                        '&.MuiButton-root:hover': {
                          background: '#DCF0FB 0% 0% no-repeat padding-box',
                        },
                        background: '#DCF0FB 0% 0% no-repeat padding-box',
                        padding: '0px 0px',

                        minWidth: '32px',
                      }
                    : {
                        '&.MuiButton-root:hover': {
                          background: '#DCF0FB 0% 0% no-repeat padding-box',
                        },
                        padding: '0px 0px',
                        minWidth: '32px',
                      }
                }
              >
                {/* <img
                src={SHARED_SVGS.KebabMenuIcon2}
                style={{ width: 30, height: 30 }}
              /> */}
                <CustomSvg
                  svg={SHARED_SVGS.KebabMenuIcon2}
                  height={30}
                  width={30}
                  colors={{
                    fill: open ? theme.filter.highlight : theme.filter.text,
                  }}
                />
                {/* <MoreVertIcon /> */}
              </Button>
            </Tooltip>
            <Popper
              open={open}
              anchorEl={anchorRef.current}
              role={undefined}
              placement="bottom-start"
              transition
              disablePortal
              sx={{ zIndex: 9999999 }}
            >
              {({ TransitionProps, placement }) => (
                <Grow
                  {...TransitionProps}
                  style={{
                    transformOrigin:
                      placement === 'bottom-start' ? 'left top' : 'left bottom',
                  }}
                >
                  <Paper>
                    <ClickAwayListener onClickAway={handleClose}>
                      <MenuList
                        autoFocusItem={open}
                        id="composition-menu"
                        aria-labelledby="composition-button"
                        onKeyDown={handleListKeyDown}
                      >
                        <MenuItem
                          onClick={(e) => {
                            handleClose(e);
                            setAsssignTeamMembersDrawerOpen(true);
                          }}
                          className="comms-font-size-regular"
                          sx={{
                            '&.MuiMenuItem-root:hover': {
                              background: '#DCF0FB 0% 0% no-repeat padding-box',
                            },
                            ...theme.fontConfig.regular,
                          }}
                        >
                          <img
                            src={SHARED_SVGS.AssignTeamMemberIcon}
                            width={27}
                            height={27}
                            style={{ marginRight: 6 }}
                            alt="assignTeam"
                          />{' '}
                          Assign Team Members
                        </MenuItem>
                        <MenuItem
                          onClick={(e) => {
                            handleClose(e);
                            setOpenModal(true);
                          }}
                          className="comms-font-size-regular"
                          sx={{
                            '&.MuiMenuItem-root:hover': {
                              background: '#DCF0FB 0% 0% no-repeat padding-box',
                            },
                            ...theme.fontConfig.regular,
                          }}
                        >
                          <img
                            src={SHARED_SVGS.WhatsAppIcon}
                            width={27}
                            height={27}
                            style={{ marginRight: 6 }}
                            alt="inviteCustomer"
                          />{' '}
                          Invite Customers
                        </MenuItem>
                      </MenuList>
                    </ClickAwayListener>
                  </Paper>
                </Grow>
              )}
            </Popper>
          </>
          // <div
          //   className="thread-left-wapp-container"
          //   onClick={() => setOpenModal(true)}
          // >
          //   <img src={SHARED_SVGS.WhatsAppIcon} width={27} height={27} />
          // </div>
        )}

        <div />
      </div>
      <AssignTeamMembersThreadsDrawer
        open={assignTeamMembersDrawerOpen}
        setOpen={setAsssignTeamMembersDrawerOpen}
      />

      <Modal
        open={openModal}
        onClickClose={() => setOpenModal(false)}
        customModalStyle={{
          width: '28%',
          paddingTop: '2%',
          paddingBottom: '2%',
        }}
        modalContent={
          <div className="threads-wapp-invite-modal">
            <div className="threads-wapp-invite-modal-section-1">
              <img
                src={SHARED_SVGS.WhatsAppIcon}
                width={80}
                height={80}
                style={{ marginBottom: 15 }}
              />
              <span
                className="wapp-invite-modal-heading comms-font-size-heading"
                style={{ ...theme.fontConfig.medium }}
              >
                WhatsApp Ordering Invitation
              </span>
              <span
                className="wapp-invite-modal-description comms-font-size-regular"
                style={{ ...theme.fontConfig.regular }}
              >
                Share the link below to your customers to encourage them to
                begin using WhatsApp for placing orders.
              </span>
            </div>
            {/* <div
              className="threads-wapp-invite-modal-section-2"
              onClick={() =>
                window.open('https://web.whatsapp.com/', '_blank').focus()
              }
            >
              <div>
                <COMMS_SVGS.Globe
                  width={28}
                  height={28}
                  className="threads-wapp-invite-globe-icon"
                />
              </div>
              <div className="invite-modal-section-2-text">
                <span
                  className="wapp-invite-modal-sub-heading-2 comms-font-size-medium"
                  style={{ ...theme.fontConfig.regular }}
                >
                  Open WhatsApp
                  <COMMS_SVGS.Redirect style={{ marginLeft: 5 }} />
                </span>
                <span
                  className="wapp-invite-modal-description comms-font-size-regular"
                  style={{ ...theme.fontConfig.regular }}
                >
                  Click here to open WhatsApp web or application to invite
                  customers.
                </span>
              </div>
            </div> */}
            <div
              className="threads-wapp-invite-modal-section-3"
              onClick={() => {
                trackEventAPI({
                  eventType: TrackEventType.WAPP_INVITE_SHARED,
                });
                navigator.clipboard.writeText(invite_url || '');
                setCopied(true);
              }}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div>
                <CustomSvg
                  colors={
                    hovered
                      ? {
                          fill: '#4481b4',
                          stroke: '4481b4',
                        }
                      : {}
                  }
                  svg={SHARED_SVGS.InviteLinkIconComponent}
                  width={26}
                  height={26}
                />
              </div>
              <div className="invite-modal-section-3-text">
                <span
                  className="wapp-invite-modal-sub-heading-3 comms-font-size-medium"
                  style={{ ...theme.fontConfig.regular }}
                >
                  Share URL
                </span>
                <span
                  className="wapp-invite-modal-description comms-font-size-regular"
                  style={{ ...theme.fontConfig.regular }}
                >
                  Copy the link and share it with in your WhatsApp groups.
                </span>
              </div>
              <div className="wapp-invite-modal-copy-container">
                {/* <span
                    className="wapp-invite-modal-mobile comms-font-size-regular"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    {invite_url}
                  </span> */}
                {copied ? (
                  <COMMS_SVGS.TickCircle
                    width={30}
                    height={30}
                    className="wapp-invite-modal-mobile-copy"
                  />
                ) : (
                  <COMMS_SVGS.CopyIcon
                    width={30}
                    height={30}
                    className="wapp-invite-modal-link-copy"
                  />
                )}
              </div>
            </div>
          </div>
        }
      />
    </div>
  );
};
