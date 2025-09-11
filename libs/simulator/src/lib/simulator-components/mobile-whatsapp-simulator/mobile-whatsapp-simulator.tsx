import React from 'react';
import './mobile-whatsapp-simulator.scss';
import { useMobileWhatsappSimulator } from './hooks/use-mobile-whatsapp-simulator';
import {
  CustomInputTextArea,
  CustomSwipeableDrawer,
  WelcomeMenu,
  WhatsappChatMenu,
} from './components';
import { JTBD_PNGS, JTBD_SVGS } from '../../assets';
import { WhatsappChatSimulator } from './components/whatspp-chat-simulator/whatsapp-chat-simulator';

interface MobileWhatsappSimulatorProps {
  changeToZonoMoneySimulator?: (url: string) => void;
}

export const MobileWhatsappSimulator: React.FC<
  MobileWhatsappSimulatorProps
> = ({ changeToZonoMoneySimulator }) => {
  const {
    chatContainerRef,
    containerRef,
    firmName,
    groupedMessages,
    handleKeyDown,
    inputRef,
    menuItems,
    msgText,
    onCloseMenu,
    onCloseWelcomeMenu,
    onMenuClick,
    onMenuItemClick,
    onOpenWelcomeMenu,
    onSendMenuClick,
    onSendWelcomeMenuOption,
    openMenu,
    openWelcomeMenu,
    publishQuickReply,
    publishReaction,
    sendSampleQuestion,
    sendWhatsappMessage,
    setMsgText,
    quickReply,
  } = useMobileWhatsappSimulator();

  return (
    <div className="mobile-whatsapp-simulator tertiary-font-regular">
      <div className="mobile-whatsapp-simulator-header">
        <div className="profile-bar">
          <div className="profile-bar-left">
            {/* <img
              src={JTBD_SVGS.BackBlackIcon}
              alt=""
              className="profile-bar-left-back"
              onClick={() => {
                openConfirmationModal?.();
              }}
            /> */}
            <div className="profile-bar-left-data">
              <img
                src={JTBD_PNGS.ProfileIcon}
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
          background: `url(${JTBD_PNGS.MobileWhatsappBackground})`,
        }}
        ref={containerRef}
      >
        <WhatsappChatSimulator
          changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          chatContainerRef={chatContainerRef}
          groupedMessages={groupedMessages}
          onMenuClick={onMenuClick}
          publishQuickReply={publishQuickReply}
          publishReaction={publishReaction}
          sendSampleQuestion={sendSampleQuestion}
        />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        <div className="chat-bar">
          <img
            src={JTBD_SVGS.AddGreenIcon}
            alt=""
            className="chat-bar-add"
            onClick={onOpenWelcomeMenu}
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
                fontSize: '16px',
                resize: 'none',
                overflow: 'hidden',
                outline: 'none',
                lineHeight: '24px',
                letterSpacing: '0.2px',
              }}
              inputFieldProps={{
                onKeyDown: handleKeyDown,
              }}
              placeholder="Ask me anything"
              ref={inputRef}
            />
          </div>
          <img
            src={JTBD_SVGS.SendGreenIcon}
            alt=""
            className="chat-bar-send"
            height={38}
            onClick={() => sendWhatsappMessage()}
          />
        </div>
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
      {openWelcomeMenu && (
        <CustomSwipeableDrawer
          open={openWelcomeMenu}
          onClose={onCloseWelcomeMenu}
          maxHeight="70%"
          showHandle={false}
        >
          <WelcomeMenu
            onClose={onCloseWelcomeMenu}
            onMenuItemClick={onMenuItemClick}
            onSendClick={onSendWelcomeMenuOption}
            quickReply={quickReply}
          />
        </CustomSwipeableDrawer>
      )}
    </div>
  );
};
