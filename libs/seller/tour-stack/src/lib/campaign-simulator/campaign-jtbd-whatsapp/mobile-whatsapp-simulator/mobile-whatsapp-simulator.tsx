import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './mobile-whatsapp-simulator.scss';
import { ZoInputTextArea } from '@zonofi/zo-components';
import { WhatsappChatSimulator } from '../whatspp-chat-simulator/whatsapp-chat-simulator';
import { useMobileWhatsappSimulator } from './hooks/use-mobile-whatsapp-simulator';
import { CustomSwipeableDrawer, WhatsappChatMenu } from './components';

interface MobileWhatsappSimulatorProps {
  changeToZonoMoneySimulator: (url: string) => void;
}

export const MobileWhatsappSimulator: React.FC<
  MobileWhatsappSimulatorProps
> = ({ changeToZonoMoneySimulator }) => {
  const {
    chatContainerRef,
    chatInputBorderRadius,
    containerRef,
    customer,
    firmName,
    groupedMessages,
    handleKeyDown,
    menuItems,
    msgText,
    onCloseMenu,
    onMenuClick,
    onMenuItemClick,
    onOpenMenu,
    onSendClick,
    openMenu,
    publishQuickReply,
    publishWhatsappMessage,
    setMsgText,
    quickReply,
  } = useMobileWhatsappSimulator();

  return (
    <div className="mobile-whatsapp-simulator tertiary-font-regular">
      <div className="mobile-whatsapp-simulator-header">
        <div className="status-bar">
          <div className="status-bar-left">
            <span className="status-bar-left-time tertiary-font-semibold">
              9:41
            </span>
          </div>
          <div className="status-bar-right">
            <img
              src={SHARED_PNGS.StatusBarIcons}
              alt=""
              className="status-bar-right-icons"
            />
          </div>
        </div>
        <div className="profile-bar">
          <div className="profile-bar-left">
            <img
              src={SHARED_SVGS.BackBlueIcon}
              alt=""
              className="profile-bar-left-back"
            />
            <div className="profile-bar-left-data">
              <img
                src={SHARED_PNGS.ProfileIcon}
                alt=""
                className="profile-bar-left-data-icon"
              />
              <div className="profile-bar-left-data-details">
                <span className="details-heading tertiary-font-semibold">
                  {firmName}
                </span>
                <span className="details-description">
                  tap here for contact info
                </span>
              </div>
            </div>
          </div>
          <div className="profile-bar-right">
            <img
              src={SHARED_SVGS.VideoCallIcon}
              alt=""
              className="profile-bar-right-icon"
            />
            <img
              src={SHARED_SVGS.AudioCallIcon}
              alt=""
              className="profile-bar-right-icon"
            />
          </div>
        </div>
      </div>
      <div
        className="mobile-whatsapp-simulator-body"
        style={{
          background: `url(${SHARED_PNGS.MobileWhatsappBackground})`,
        }}
        ref={containerRef}
      >
        <WhatsappChatSimulator
          changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          chatContainerRef={chatContainerRef}
          groupedMessages={groupedMessages}
          publishQuickReply={publishQuickReply}
          onMenuClick={onMenuClick}
        />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        <div className="chat-bar">
          <img
            src={SHARED_SVGS.AddMediaIcon}
            alt=""
            className="chat-bar-add"
            onClick={onOpenMenu}
          />
          <div className="chat-bar-input">
            <ZoInputTextArea
              value={msgText}
              onChange={(e) => {
                setMsgText(e.target.value);
              }}
              minRows={1}
              maxRows={4}
              inputTextAreaStyle={{
                fontSize: '14px',
                borderRadius: chatInputBorderRadius,
              }}
              inputFieldProps={{
                onKeyDown: handleKeyDown,
              }}
              placeholder="Message"
            />
          </div>
          <img
            src={SHARED_SVGS.SendBlueIcon}
            alt=""
            className="chat-bar-send"
            onClick={() => {
              publishWhatsappMessage({
                name: customer?.name || '',
                customerPhone: customer?.mobile?.slice(1) || '',
                text: msgText.trim(),
              });
              setMsgText('');
            }}
          />
        </div>
        <div className="footer-navigation">
          <div className="footer-navigation-bar" />
        </div>
      </div>
      <CustomSwipeableDrawer
        open={openMenu}
        onClose={onCloseMenu}
        maxHeight="80%"
      >
        <WhatsappChatMenu
          items={menuItems}
          onMenuItemClick={onMenuItemClick}
          onSendClick={onSendClick}
          quickReply={quickReply}
        />
      </CustomSwipeableDrawer>
    </div>
  );
};
