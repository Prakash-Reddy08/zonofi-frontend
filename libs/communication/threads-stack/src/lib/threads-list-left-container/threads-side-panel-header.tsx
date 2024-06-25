import * as React from 'react';
import {
  Modal,
  SHARED_SVGS,
  ThemeContext,
  globalStyles,
  CustomFilters,
  FilterOption,
} from '@zonofi/shared';
import { ThreadsSidePanelSearch } from './threads-side-panel-search';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  TrackEventType,
  dispatch,
  getToken,
  openZoeyDrawer,
  useAppSelector,
  useTrackEventMutation,
  useGetLoggedInUserType,
  useLazyTeamsSearchQuery,
  getWorkspaceId,
  getUserData,
  OrderAction,
  Enquiry,
} from '@zonofi/seller-rtk-store';
import { Button } from '@mui/material';
import { getConfigValue } from '@zonofi/common';

export const orderTags = [
  OrderAction.orderToBeApproved,
  OrderAction.toBeInvoiced,
  OrderAction.sendPaymentRequest,
  OrderAction.paymentReceived,
  Enquiry.priceEnquiry,
];

interface ThreadsSidePanelHeaderProps {
  setSelectedIds: React.Dispatch<React.SetStateAction<string[]>>;
  selectedIds: string[];
}

export const ThreadsSidePanelHeader: React.FC<ThreadsSidePanelHeaderProps> = ({
  selectedIds,
  setSelectedIds,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const [openModal, setOpenModal] = React.useState(false);
  const [copied, setCopied] = React.useState(false);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [tagsList, setTagsList] = React.useState<FilterOption[]>([]);
  const [teamsList, setTeamsList] = React.useState<FilterOption[]>([]);
  const userData = useAppSelector(getUserData);
  const [fetchTeamMember, teamMemberResponse] = useLazyTeamsSearchQuery();
  const uuid = useAppSelector(getUserData)?.id;
  const workspaceId = useAppSelector(getWorkspaceId);
  const token = useAppSelector(getToken);
  const loggedInUserType = useGetLoggedInUserType();

  const tabs = ['Tags', 'Team Members'];



  const [trackEventAPI, trackEventAPIResponse] = useTrackEventMutation();

  const client_base_url = getConfigValue('APP_ENDPOINT');
  const wapp_platform_number = getConfigValue('WAPP_PLATFORM_NUMBER');
  const invite_url = `${client_base_url}/wa-invite?wa=${encodeURIComponent(
    wapp_platform_number || ''
  )}&token=${token}`;

  const onClick = () => {
    dispatch(openZoeyDrawer());
  };

  React.useEffect(() => {
    fetchTeamMember({
      key: '',
      channel: '',
      invite: userData?.inviteId ?? '',
    });
    const tagsData = orderTags.map((x) => ({
      id: x,
      text: x,
    }));
    setTagsList(tagsData);
  }, []);

  React.useEffect(() => {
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

  React.useEffect(() => {
    if (copied) {
      setTimeout(() => {
        setCopied(false);
      }, 1500);
    }
  }, [copied]);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        borderBottom: '1px solid #DFE0E0',
        maxHeight: 60,
        ...globalStyles.alignItemsCenter,
      }}
    >
      <ThreadsSidePanelSearch />
      <CustomFilters
        multiSelection={true}
        options={selectedTab === 0 ? tagsList : teamsList}
        setSelectedIds={setSelectedIds}
        selectedIds={selectedIds}
        searchInput={{
          isSearchIncludes: selectedTab === 1,
          placeholderText: selectedTab === 1 ? 'Search team member' : '',
        }}
        textWithImage={selectedTab === 1}
        tabs={{
          tabs,
          selectedTab,
          setSelectedTab,
        }}
      />
      {loggedInUserType === 'principal' || loggedInUserType === 'cfa' ? (
        <div className="thread-left-panel-zoey-btn-container">
          <Button
            className="thread-left-panel-zoey-btn comms-font-size-regular"
            variant="contained"
            onClick={onClick}
            style={{ ...theme.fontConfig.medium, ...globalStyles.mL4 }}
          >
            <COMMS_SVGS.ZoeyIcon className="thread-left-panel-zoey-icon" />
            ZöAI
          </Button>
        </div>
      ) : null}

      {loggedInUserType === 'principal' && (
        <div
          className="thread-left-wapp-container"
          onClick={() => setOpenModal(true)}
        >
          <img src={SHARED_SVGS.WhatsAppIcon} width={27} height={27} />
        </div>
      )}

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
            <div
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
            </div>
            <div className="threads-wapp-invite-modal-section-3">
              <div>
                <img src={SHARED_SVGS.InviteLinkIcon} width={26} height={26} />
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
                    onClick={() => {
                      trackEventAPI({
                        eventType: TrackEventType.WAPP_INVITE_SHARED,
                      });
                      navigator.clipboard.writeText(invite_url || '');
                      setCopied(true);
                    }}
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
