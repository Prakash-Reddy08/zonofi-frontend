import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Modal,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
  Tooltip,
  CustomSvg,
  ALL_ROUTES,
} from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  TrackEventType,
  dispatch,
  openZoeyDrawer,
  useGetLoggedInUserType,
  useAppSelector,
  getWorkspaceId,
  getWorkspace,
  getAllConnectedWabaAccounts,
  GetConnectedUsersApiResponse,
  finService,
  ThreadTypeEnum,
  ChannelTypeEnum,
  getThreadTabNavigationValue,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
} from '@mui/material';
import { getConfigValue } from '@zonofi/common';
import { AssignTeamMembersThreadsDrawer } from '../assign-team-members-threads-drawer/assign-team-members-threads-drawer';
import { ThreadsFilter } from '../threads-filter/threads-filter';
import { ThreadsSpotlightSearch } from '../threads-spotlight-search/threads-spotlight-search';
import { ChannelCustomType } from '@zonofi/chats-common';
import { ThreadNewCustomerDrawer } from '../thread-search-view/thread-new-customer';
import { useLocation } from 'react-router-dom';

interface ThreadsSidePanelHeaderProps {
  onOpenCreateGroupDrawer: () => void;
}

export const ThreadsSidePanelHeader: React.FC<ThreadsSidePanelHeaderProps> = ({
  onOpenCreateGroupDrawer,
}) => {
  const location = useLocation();
  const { theme } = useContext(ThemeContext);
  const [openModal, setOpenModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);
  const loggedInUserType = useGetLoggedInUserType();
  const [open, setOpen] = useState(false);
  const [isSpotlightSearchOpen, setIsSpotlightSearchOpen] =
    useState<boolean>(false);
  const [createCustomerDrawerOpen, setCreateCustomerDrawerOpen] =
    useState<boolean>(false);
  const anchorRef = useRef<HTMLButtonElement>(null);
  // const [generateShortUrlAPI, generateShortUrlAPIResponse] =
  //   useGenerateShortUrlMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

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

  const openSpotlightSearch = () => {
    setIsSpotlightSearchOpen(true);
  };

  const closeSpotlightSearch = () => {
    setIsSpotlightSearchOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const [isZoeyIconHover, setIsZoeyIconHover] = React.useState(false);

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = useRef(open);

  const [assignTeamMembersDrawerOpen, setAsssignTeamMembersDrawerOpen] =
    useState(false);

  const wapp_platform_number = getConfigValue('WAPP_PLATFORM_NUMBER');
  const workspaceData = useAppSelector(getWorkspace);
  const firmName = workspaceData?.businessDetails?.legalName;
  const connectedWabaAccounts = useAppSelector(getAllConnectedWabaAccounts);
  const defaultWabaAccountNumber = connectedWabaAccounts.find(
    (account: GetConnectedUsersApiResponse) => account.isDefault
  )?.whatsappPhoneNo;
  console.log(
    defaultWabaAccountNumber,
    'defaultWabaAccountNumber',
    connectedWabaAccounts
  );
  const invite_url = `https://api.whatsapp.com/send/?phone=${
    defaultWabaAccountNumber ??
    connectedWabaAccounts?.[0]?.whatsappPhoneNo ??
    ''
  }&text=hi`;

  const onClick = () => {
    // fetchChannelMetadata();
    dispatch(openZoeyDrawer());
  };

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

  // React.useEffect(() => {
  //   generateShortUrlAPI({
  //     body: { type: 'CUSTOMER_INVITE', url: invite_url },
  //     sellerWorkspaceId: workspaceId,
  //   });
  // }, [invite_url]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.ctrlKey && event.key === 'f') {
        event.preventDefault();
        setIsSpotlightSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        borderBottom: '1px solid #DFE0E0',
        maxHeight: 60,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <span
        className="primary-font-semibold comms-font-size-sub-heading"
        style={{ padding: '25px' }}
      >
        Threads
      </span>

      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.alignItemsCenter,
          gap: 2,
          marginRight: '4px',
        }}
      >
        <div className="thread-left-spotlight-tooltip-container">
          <Tooltip title="Spotlight search (Ctrl + F)" arrow>
            <button
              onClick={() => openSpotlightSearch()}
              className="thread-left-spotlight-icon-btn"
            >
              <COMMS_SVGS.Search className="thread-left-spotlight-icon-btn-svg" />
            </button>
          </Tooltip>
          {/* <span className="tooltip-text comms-font-size-medium primary-font-regular">
            Spotlight search (Ctrl + F)
          </span> */}
        </div>
        <ThreadsSpotlightSearch
          isSpotlightSearchOpen={isSpotlightSearchOpen}
          closeSpotlightSearch={closeSpotlightSearch}
          createCustomerDrawerOpen={createCustomerDrawerOpen}
          setCreateCustomerDrawerOpen={setCreateCustomerDrawerOpen}
        />
        {(loggedInUserType === 'principal' || loggedInUserType === 'cfa') && (
          <ThreadsFilter />
        )}
        {loggedInUserType !== 'distributor' ? (
          <div className="thread-left-panel-zoey-btn-container">
            <Tooltip title="ZöAI" arrow>
              <Button
                className="thread-left-panel-zoey-btn comms-font-size-regular"
                variant="contained"
                onClick={onClick}
                style={{ ...theme.fontConfig.medium }}
                onMouseEnter={() => setIsZoeyIconHover(true)}
                onMouseLeave={() => setIsZoeyIconHover(false)}
              >
                {/* <COMMS_SVGS.ZoeyIcon className="thread-left-panel-zoey-icon" />
              ZöAI */}
                <CustomSvg
                  svg={SHARED_SVGS.ZoaiIcon}
                  colors={{
                    fill: isZoeyIconHover ? '#8C3CFF' : '#8C3CFF',
                  }}
                  width={32}
                  height={32}
                  className="thread-left-panel-zoey-icon-new"
                />
              </Button>
            </Tooltip>
          </div>
        ) : null}
        {loggedInUserType === 'principal' && (
          <Tooltip title="Settings" arrow>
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
              <CustomSvg
                svg={SHARED_SVGS.KebabMenuIcon2}
                height={32}
                width={32}
                colors={{
                  fill: open ? theme.filter.highlight : '#454545',
                }}
              />
            </Button>
          </Tooltip>
        )}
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
                        onOpenCreateGroupDrawer();
                      }}
                      className="comms-font-size-regular"
                      sx={{
                        '&.MuiMenuItem-root:hover': {
                          background: '#DCF0FB 0% 0% no-repeat padding-box',
                        },
                        ...theme.fontConfig.regular,
                      }}
                    >
                      <SHARED_SVGS.AddCircleUnfilled
                        width={20}
                        height={20}
                        style={{ marginLeft: 4, marginRight: 8 }}
                        color="#808285"
                      />
                      Create New Group
                    </MenuItem>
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
                      <SHARED_SVGS.AddMember
                        width={27}
                        height={27}
                        style={{ marginRight: 6 }}
                        color="#808285"
                      />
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
                alt=""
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
            <div
              className="threads-wapp-invite-modal-section-3"
              onClick={() => {
                finService.trackEvent(TrackEventType.WAPP_INVITE_SHARED);
                // navigator.clipboard.writeText(
                //   generateShortUrlAPIResponse.data?.short_url || ''
                // );
                setCopied(true);
              }}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <div style={{ display: 'flex', flexDirection: 'row' }}>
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
                <div
                  style={{ marginLeft: 16 }}
                  className="invite-modal-section-3-text"
                >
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
                    {/* {generateShortUrlAPIResponse.data?.short_url} */}
                  </span>
                </div>
              </div>
              <div className="wapp-invite-modal-copy-container">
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
      {createCustomerDrawerOpen && (
        <ThreadNewCustomerDrawer
          isOpen={createCustomerDrawerOpen}
          onClose={() => setCreateCustomerDrawerOpen(false)}
        />
      )}
    </div>
  );
};
