import { SHARED_PNGS, SHARED_SVGS } from '@zonofi/shared';
import React, { useEffect } from 'react';
import './mobile-whatsapp-simulator.scss';
import { ZoInputTextArea } from '@zonofi/zo-components';
import { WhatsappChatSimulator } from '../whatspp-chat-simulator/whatsapp-chat-simulator';
import { useMobileWhatsappSimulator } from './hooks/use-mobile-whatsapp-simulator';
import { isEmpty } from 'lodash';
import { usePublishMessage } from '@zonofi/chats-common';

export const MobileWhatsappSimulator: React.FC = () => {
  const {
    chatContainerRef,
    chatInputBorderRadius,
    customer,
    firmName,
    groupedMessages,
    msgText,
    scrollToBottom,
    setMsgText,
  } = useMobileWhatsappSimulator();

  const { publishWhatsappMessage } = usePublishMessage();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter') {
      if (e.shiftKey) {
        return;
      } else {
        e.preventDefault();
        if (!isEmpty(msgText.trim())) {
          publishWhatsappMessage({
            name: customer?.name || '',
            customerPhone: customer?.mobile?.slice(1) || '',
            text: msgText.trim(),
          });
          setMsgText('');
        }
      }
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [groupedMessages]);

  return (
    <div className="mobile-whatsapp-simulator primary-font-regular">
      <div className="mobile-whatsapp-simulator-header">
        <div className="status-bar">
          <div className="status-bar-left">
            <span className="status-bar-left-time primary-font-semibold">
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
                <span className="details-heading primary-font-semibold">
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
      >
        <WhatsappChatSimulator
          chatContainerRef={chatContainerRef}
          groupedMessages={groupedMessages}
        />
      </div>
      <div className="mobile-whatsapp-simulator-footer">
        <div className="chat-bar">
          <img src={SHARED_SVGS.AddMediaIcon} alt="" className="chat-bar-add" />
          <div className="chat-bar-input">
            <ZoInputTextArea
              value={msgText}
              onChange={(e) => {
                setMsgText(e.target.value);
              }}
              minRows={1}
              maxRows={4}
              inputTextAreaStyle={{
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
    </div>
  );
};
