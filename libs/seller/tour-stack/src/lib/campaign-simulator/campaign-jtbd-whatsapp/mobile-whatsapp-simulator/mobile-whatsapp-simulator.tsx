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
import { ZoButton } from '@zonofi/zo-components';

interface MobileWhatsappSimulatorProps {
  changeToZonoMoneySimulator: (url: string) => void;
  noFrame?: boolean;
  setContentIndex: (val: number) => void;
  showBottomStrip?: boolean;
  showTopStrip?: boolean;
}

export const MobileWhatsappSimulator: React.FC<
  MobileWhatsappSimulatorProps
> = ({
  changeToZonoMoneySimulator,
  noFrame = false,
  setContentIndex,
  showBottomStrip = false,
  showTopStrip = false,
}) => {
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
    publishReaction,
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
        {showTopStrip && (
          <div className="signup-onboarding-screen-body-top-strip">
            <div className="signup-onboarding-screen-body-top-strip-left">
              <SHARED_SVGS.InfoFillIconComponent width={16} height={16} />
              <span className="signup-onboarding-screen-body-top-strip-left-text primary-font-regular">
                Agent is trained with sample file.
              </span>
            </div>
            <div className="signup-onboarding-screen-body-top-strip-right">
              <ZoButton
                onClick={() => {}}
                label={'View'}
                className="view-btn strip-btn"
                size="small"
              />
              <ZoButton
                onClick={() => {}}
                label={'Retrain'}
                className="retrain-btn strip-btn"
                size="small"
              />
            </div>
          </div>
        )}
        <WhatsappChatSimulator
          changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          chatContainerRef={chatContainerRef}
          groupedMessages={groupedMessages}
          onMenuClick={onMenuClick}
          publishQuickReply={publishQuickReply}
          publishReaction={publishReaction}
          firmName={firmName}
        />
        {showBottomStrip && (
          <div className="signup-onboarding-screen-body-bottom-strip">
            <div className="signup-onboarding-screen-body-bottom-strip-left">
              <SHARED_SVGS.InfoFillWhiteIconComponent width={16} height={16} />
              <span className="signup-onboarding-screen-body-bottom-strip-left-text primary-font-regular">
                Your AI Agent is ready to deploy!
              </span>
            </div>
            <div className="signup-onboarding-screen-body-bottom-strip-right">
              <ZoButton
                onClick={() => {}}
                label={'Get it on Whatsapp'}
                className="get-btn"
                size="small"
              />
            </div>
          </div>
        )}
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
