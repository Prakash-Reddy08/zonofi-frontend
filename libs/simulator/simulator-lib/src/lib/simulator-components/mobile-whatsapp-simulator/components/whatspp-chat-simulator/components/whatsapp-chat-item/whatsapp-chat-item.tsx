import { Button } from '@mui/material';
import { chatStyles } from '@zonofi/simulator-chats-common/styles';
import { useGetMessageData } from '@zonofi/simulator-chats-common/hooks/get-message-data';
import { TemplateComponents } from '@zonofi/simulator-chats-web/message-template/template-components';
import { MessageEnvelope } from '@zonofi/simulator-common/schema/message/inferface';
import { MessageType } from '@zonofi/simulator-common/schema/message/enum';
import { TemplateButtonTypeEnum } from '@zonofi/simulator-common/schema/message/enum';
import { theme } from '@zonofi/simulator-common/theme/theme';
import { useRenderTemplateUi } from '@zonofi/simulator-common/hooks/render-template-ui';

import React, { useState } from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';
import {
  dispatch,
  getIsTourActive,
  updateActiveTourTooltipIndex,
  useAppSelector,
} from '@zonofi/simulator-store';
import { ReplyView } from '@zonofi/simulator-chats-web/message-template/reply-view';
import { MessageLabel } from '@zonofi/simulator-chats-web/message-template/message-label';
import { JTBD_SVGS } from '../../../../../../assets';

interface WhatsappChatItemProps {
  changeToZonoMoneySimulator?: (url: string) => void;
  clickOnReplyMessage: (val: {
    key: string;
    msgId: string;
    replyForMessage: MessageEnvelope;
  }) => void;
  envelope: MessageEnvelope;
  key: string;
  onMenuClick: (val: any[], msgId: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  scrollToItem: (key: string) => void;
}

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  changeToZonoMoneySimulator,
  clickOnReplyMessage,
  envelope,
  key,
  onMenuClick,
  publishQuickReply,
  scrollToItem,
}) => {
  const {
    variant,
    msgTime,
    buttons,
    template,
    isForwarded,
    repliedForMessage,
    userName,
    label,
    msgId,
    bannerData,
    repliedForMessageData,
    msgType,
    deleted,
    intent,
  } = useGetMessageData(envelope);

  const renderedComponents = useRenderTemplateUi(
    template,
    bannerData,
    TemplateComponents(variant)
  );
  const isTourActive = useAppSelector(getIsTourActive);
  const [msgHover, setMsgHover] = useState<boolean>(false);

  if (deleted || msgType === MessageType.CHANNEL_UPDATE) return null;

  return (
    <div
      className={`whatsapp-chat-item ${
        variant === 'sender' ? 'flexColumnAlStart sender' : 'flexColumnAlEnd'
      } primary-font-regular`}
      data-key={msgId}
      onMouseEnter={() => setMsgHover(true)}
      onMouseLeave={() => setMsgHover(false)}
    >
      {msgHover && variant === 'sender' && (
        <div
          className="chat-item-action"
          onClick={() => {
            clickOnReplyMessage({
              key: key,
              msgId: msgId,
              replyForMessage: envelope,
            });
          }}
        >
          <img
            src={JTBD_SVGS.ReplyIcon}
            alt=""
            className="chat-item-action-icon"
          />
          <span className="chat-item-action-text tertiary-font-regular">
            Reply
          </span>
        </div>
      )}
      <div
        className={`message-template tertiary-font-regular whatsapp-chat-item-body ${
          variant === 'sender' ? 'sender-chat-item' : 'receiver-chat-item'
        }`}
        style={variant !== 'sender' ? { paddingTop: '2px' } : {}}
      >
        {isForwarded && (
          <div
            className="forwarded-msg comms-font-size-small"
            style={chatStyles.fontRegular10SecondaryItalic}
          >
            {/* <ChatSVGS.Forward
              height={16}
              width={16}
              color={theme.text.secondary}
            /> */}
            Forwarded
          </div>
        )}
        {(repliedForMessage || repliedForMessageData) && (
          <ReplyView
            envelope={repliedForMessage}
            replyData={repliedForMessage}
            key={key}
            scrollToItem={scrollToItem}
            msgId={msgId}
          />
        )}
        <MessageLabel text={label} />
        {variant === 'sender' && (
          <span className="whatsapp-chat-item-name tertiary-font-semibold">
            {userName}
          </span>
        )}
        {renderedComponents}
        <span className="whatsapp-chat-item-time tertiary-font-regular">
          {msgTime}
        </span>
        <div className="button-container">
          {buttons?.map(
            (
              { text, color, isLoading = false, navigateTo, type, menuItems },
              index
            ) => {
              let isDisabled = !(
                type === TemplateButtonTypeEnum.QUICK_REPLY ||
                type === TemplateButtonTypeEnum.URL ||
                type === TemplateButtonTypeEnum.INTERACTIVE
              );
              if (
                intent === MessageType.TRIAL &&
                type === TemplateButtonTypeEnum.INTERACTIVE
              )
                return null;
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    color: isDisabled ? theme.text.secondary : color,
                  }}
                  onClick={() => {
                    if (navigateTo) {
                      // window.open(navigateTo, '_target');
                      changeToZonoMoneySimulator?.(navigateTo);
                    }
                    if (type === TemplateButtonTypeEnum.QUICK_REPLY) {
                      if (text === 'Know More' && isTourActive) {
                        dispatch(updateActiveTourTooltipIndex(12));
                      }
                      publishQuickReply(msgId, text);
                      isDisabled = true;
                    } else if (type === TemplateButtonTypeEnum.URL) {
                      if (text === 'Order Now' && isTourActive) {
                        dispatch(updateActiveTourTooltipIndex(13));
                      }
                    } else if (
                      type === TemplateButtonTypeEnum.INTERACTIVE &&
                      menuItems
                    ) {
                      onMenuClick(menuItems, msgId);
                    }
                  }}
                  className={`template-button comms-font-size-regular tertiary-font-semibold ${
                    isDisabled ? 'disabled' : ''
                  } ${text?.toLowerCase().replace(/\s+/g, '-')}`}
                  disabled={isDisabled}
                  startIcon={
                    type === TemplateButtonTypeEnum.QUICK_REPLY ? (
                      <ReplyIcon fontSize="small" />
                    ) : type === TemplateButtonTypeEnum.URL ? (
                      <LaunchIcon fontSize="small" />
                    ) : type === TemplateButtonTypeEnum.INTERACTIVE ? (
                      <ListIcon fontSize="small" />
                    ) : null
                  }
                >
                  {isLoading ? 'Please Wait...' : text}
                </Button>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
};
