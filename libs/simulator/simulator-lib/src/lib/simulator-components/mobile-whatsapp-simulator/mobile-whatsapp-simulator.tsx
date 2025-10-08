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
import { ReplyView } from '@zonofi/simulator-chats-web/message-template/reply-view';
import { ZonoMoneySimulator } from '../../zono-money-simulator/zono-money-simulator';
import { SimulatorScreenEnum } from '../../common/interface';

export const MobileWhatsappSimulator: React.FC = () => {
  const {
    changeToZonoMoneySimulator,
    chatContainerRef,
    clickOnReplyMessage,
    closeReplyToMessage,
    containerRef,
    firmName,
    groupedMessages,
    handleKeyDown,
    hideInput,
    inputRef,
    menuItems,
    msgText,
    onCloseMenu,
    onCloseWelcomeMenu,
    onMenuClick,
    onMenuItemClick,
    // onOpenWelcomeMenu,
    onSendMenuClick,
    onSendWelcomeMenuOption,
    openMenu,
    openWelcomeMenu,
    publishChatMessage,
    publishQuickReply,
    replyData,
    scrollToItem,
    sendWhatsappMessage,
    setMsgText,
    setSimulatorScreen,
    simulatorScreen,
    quickReply,
    zonoMoneyUrl,
    chatWidgetTheme,
  } = useMobileWhatsappSimulator();

  return (
    <div className="mobile-whatsapp-simulator tertiary-font-regular">
      <div
        className="profile-bar"
        style={{ background: chatWidgetTheme?.branding?.primaryColor }}
      >
        <img
          src={
            chatWidgetTheme?.branding?.homeScreenLogo ?? JTBD_PNGS.ProfileIcon
          }
          alt=""
          className="profile-bar-icon"
        />
        <div className="profile-bar-details">
          <span className="details-heading tertiary-font-bold">{firmName}</span>
        </div>
      </div>
      <div
        className="mobile-whatsapp-simulator-body"
        style={{
          background: chatWidgetTheme?.colors?.chatBackgroundColor,
        }}
        ref={containerRef}
      >
        <WhatsappChatSimulator
          changeToZonoMoneySimulator={changeToZonoMoneySimulator}
          chatContainerRef={chatContainerRef}
          clickOnReplyMessage={clickOnReplyMessage}
          groupedMessages={groupedMessages}
          onMenuClick={onMenuClick}
          publishInputMessage={publishChatMessage}
          publishQuickReply={publishQuickReply}
          scrollToItem={scrollToItem}
        />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        {replyData && (
          <div className="reply-view-container">
            <ReplyView
              envelope={replyData?.replyForMessage}
              replyData={replyData?.replyForMessage}
              key={replyData?.key}
              scrollToItem={scrollToItem}
              msgId={replyData?.msgId}
            />
            <img
              src={JTBD_SVGS.CloseBlackIcon}
              alt=""
              className="reply-view-container-close"
              onClick={closeReplyToMessage}
            />
          </div>
        )}
        <div
          className="chat-bar"
          style={{
            background: chatWidgetTheme?.colors?.senderTextColor,
          }}
        >
          {!hideInput && (
            <>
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
                    background:
                      chatWidgetTheme?.colors?.inputTextAreaBackgroundColor,
                    resize: 'none',
                    overflow: 'hidden',
                    outline: 'none',
                    lineHeight: '24px',
                    letterSpacing: '0.2px',
                    // marginLeft: '10px !important',
                    margin: '0px !important',
                    // padding: '0px 12px',
                    borderRadius: '21px',
                  }}
                  inputFieldProps={{
                    onKeyDown: handleKeyDown,
                  }}
                  placeholder="Ask me anything"
                  ref={inputRef}
                />
              </div>
              <div
                className="chat-bar-send"
                onClick={() => sendWhatsappMessage()}
                style={{
                  backgroundColor: chatWidgetTheme?.branding?.primaryColor,
                }}
              >
                <img
                  src={JTBD_SVGS.SendIcon}
                  alt=""
                  width={16}
                  height={18}
                  className="chat-bar-send-icon"
                />
              </div>
            </>
          )}
        </div>
      </div>
      {openMenu && (
        <CustomSwipeableDrawer
          open={openMenu}
          onClose={onCloseMenu}
          maxHeight="80%"
          height="80%"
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
          height="70%"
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
      <ZonoMoneySimulator
        onClose={() => {
          setSimulatorScreen(SimulatorScreenEnum.WHATSAPP);
        }}
        open={simulatorScreen === SimulatorScreenEnum.ZONOMONEY}
        zonoMoneyUrl={zonoMoneyUrl}
      />
    </div>
  );
};
