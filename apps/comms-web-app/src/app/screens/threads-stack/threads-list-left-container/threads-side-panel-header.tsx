import * as React from 'react';
import { Modal, SHARED_SVGS, ThemeContext, globalStyles } from '@zonofi/shared';
import { ThreadsSidePanelSearch } from './threads-side-panel-search';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { dispatch, openZoeyDrawer } from '@zonofi/seller-rtk-store';
import { Button } from '@mui/material';

export const ThreadsSidePanelHeader: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const [openModal, setOpenModal] = React.useState(false);

  const onClick = () => {
    dispatch(openZoeyDrawer());
  };
  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        borderBottom: '1px solid #BFC0C2',
        minHeight: 60,
      }}
    >
      <ThreadsSidePanelSearch />
      <div className="thread-left-panel-zoey-btn-container">
        <Button
          className="thread-left-panel-zoey-btn comms-font-size-regular"
          variant="contained"
          onClick={onClick}
          style={{ ...theme.fontConfig.medium }}
        >
          <COMMS_SVGS.ZoeyIcon className="thread-left-panel-zoey-icon" />
          Zoey Ai
        </Button>
      </div>
      <div
        className="thread-left-wapp-container"
        onClick={() => setOpenModal(true)}
      >
        <img src={SHARED_SVGS.WhatsAppIcon} width={27} height={27} />
      </div>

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
                <img src={SHARED_SVGS.InviteLinkIcon} width={28} height={28} />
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
            </div>
          </div>
        }
      />
    </div>
  );
};
