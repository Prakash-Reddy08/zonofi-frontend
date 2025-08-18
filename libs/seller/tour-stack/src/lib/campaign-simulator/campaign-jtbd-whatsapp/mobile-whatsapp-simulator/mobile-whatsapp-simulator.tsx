import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './mobile-whatsapp-simulator.scss';
import { WhatsappChatSimulator } from '../whatspp-chat-simulator/whatsapp-chat-simulator';
import { useMobileWhatsappSimulator } from './hooks/use-mobile-whatsapp-simulator';
import {
  CustomInputTextArea,
  CustomSwipeableDrawer,
  WhatsappChatMenu,
} from './components';

interface MobileWhatsappSimulatorProps {
  changeToZonoMoneySimulator: (url: string) => void;
  noFrame?: boolean;
  setContentIndex: (val: number) => void;
}

export const MobileWhatsappSimulator: React.FC<
  MobileWhatsappSimulatorProps
> = ({ changeToZonoMoneySimulator, noFrame = false, setContentIndex }) => {
  const {
    chatContainerRef,
    chatInputBorderRadius,
    containerRef,
    firmName,
    groupedMessages,
    handleKeyDown,
    menuItems,
    msgText,
    onCloseMenu,
    onMenuClick,
    onMenuItemClick,
    onSendMenuClick,
    openMenu,
    publishQuickReply,
    sendWhatsappMessage,
    setMsgText,
    quickReply,
  } = useMobileWhatsappSimulator({ setContentIndex });

  return (
    <div
      className={`mobile-whatsapp-simulator tertiary-font-regular ${
        noFrame ? 'no-frame' : ''
      }`}
    >
      <div
        className={`mobile-whatsapp-simulator-header ${
          noFrame ? 'no-frame' : ''
        }`}
      >
        {!noFrame && (
          <div className="status-bar">
            <div className="status-bar-left">
              <span className="status-bar-left-time tertiary-font-semibold">
                9:41
              </span>
            </div>
            <div className="status-bar-right">
              <img
                // src={''}
                src={SHARED_PNGS.StatusBarIcons}
                alt=""
                className="status-bar-right-icons"
              />
            </div>
          </div>
        )}
        <div className="profile-bar">
          <div className="profile-bar-left">
            <img
              // src={''}
              src={SHARED_SVGS.BackBlueIcon}
              alt=""
              className="profile-bar-left-back"
            />
            <div className="profile-bar-left-data">
              <img
                // src={''}
                src={SHARED_PNGS.ProfileIcon}
                alt=""
                className="profile-bar-left-data-icon"
              />
              <div className="profile-bar-left-data-details">
                <span className="details-heading tertiary-font-medium">
                  {firmName}
                </span>
              </div>
            </div>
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
      <div
        className={`mobile-whatsapp-simulator-footer ${
          noFrame ? 'no-frame' : ''
        }`}
      >
        <div className="chat-bar">
          <img
            // src={''}
            src={SHARED_SVGS.AddMediaIcon}
            alt=""
            className="chat-bar-add"
          />
          <div className="chat-bar-input">
            <CustomInputTextArea
              value={msgText}
              onChange={(e) => {
                setMsgText(e.target.value);
              }}
              minRows={1}
              maxRows={4}
              adornmentPosition="bottom"
              inputTextAreaStyle={{
                fontSize: '14px',
                borderRadius: chatInputBorderRadius,
                resize: 'none',
                overflow: 'hidden',
                outline: 'none',
              }}
              endAdornment={
                <img
                  // src={''}
                  src={SHARED_SVGS.StickersBlueIcon}
                  alt=""
                  className=""
                />
              }
              inputFieldProps={{
                onKeyDown: handleKeyDown,
              }}
              placeholder="Message"
            />
          </div>
          <img
            // src={''}
            src={SHARED_SVGS.SendBlueIcon}
            alt=""
            className="chat-bar-send"
            onClick={sendWhatsappMessage}
          />
        </div>
        {!noFrame && (
          <div className="footer-navigation">
            <div className="footer-navigation-bar" />
          </div>
        )}
      </div>
      {openMenu && (
        <CustomSwipeableDrawer
          open={openMenu}
          onClose={onCloseMenu}
          maxHeight="80%"
        >
          <WhatsappChatMenu
            items={menuItems}
            onMenuItemClick={onMenuItemClick}
            onSendClick={onSendMenuClick}
            quickReply={quickReply}
          />
        </CustomSwipeableDrawer>
      )}
    </div>
  );
};
