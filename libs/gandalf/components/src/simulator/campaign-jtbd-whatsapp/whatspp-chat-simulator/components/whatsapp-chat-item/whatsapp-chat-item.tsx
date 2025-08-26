import { Button } from '@mui/material';
import { chatStyles } from '@zonofi/chats-common/styles';
import { useGetMessageData } from '@zonofi/chats-common/hooks/get-message-data';
import { TemplateComponents } from '@zonofi/chats-web/message-template/template-components';
import { MessageEnvelope } from '@zonofi/common/schema/message/inferface';
import { MessageType } from '@zonofi/common/schema/message/enum';
import { TemplateButtonTypeEnum } from '@zonofi/common/schema/message/enum';
import { theme } from '@zonofi/common/theme/theme';
import { useRenderTemplateUi } from '@zonofi/common/hooks/render-template-ui';

import React, { useState } from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';
// import { MenuItem } from '../../../../common/interface';
import {
  dispatch,
  getIsTourActive,
  updateActiveTourTooltipIndex,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface WhatsappChatItemProps {
  changeToZonoMoneySimulator?: (url: string) => void;
  envelope: MessageEnvelope;
  key: string;
  onMenuClick: (val: any[], msgId: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  publishReaction: (contextId: string, text: string) => void;
  scrollToItem: (key: string) => void;
}

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  changeToZonoMoneySimulator,
  envelope,
  key,
  onMenuClick,
  publishQuickReply,
  publishReaction,
  scrollToItem,
}) => {
  const {
    variant,
    msgTime,
    buttons,
    template,
    isForwarded,
    repliedForMessage,
    label,
    msgId,
    bannerData,
    repliedForMessageData,
    msgType,
    deleted,
  } = useGetMessageData(envelope);

  const renderedComponents = useRenderTemplateUi(
    template,
    bannerData,
    TemplateComponents(variant)
  );
  const isTourActive = useAppSelector(getIsTourActive);
  const [feedback, setFeedback] = useState<'good' | 'bad'>();
  const [showFeedbackButtons, setShowFeedbackButtons] = useState<boolean>(true);

  if (deleted || msgType === MessageType.CHANNEL_UPDATE) return null;

  return (
    <div
      className={`whatsapp-chat-item ${
        variant === 'sender' ? 'flexColumnAlStart sender' : 'flexColumnAlEnd'
      } primary-font-regular`}
      data-key={msgId}
    >
      <div
        className={`message-template tertiary-font-regular whatsapp-chat-item-body ${
          variant === 'sender' ? 'sender-chat-item' : 'receiver-chat-item'
        }`}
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
        {/* {(repliedForMessage || repliedForMessageData) && (
          <ReplyView
            envelope={repliedForMessage}
            replyData={repliedForMessage}
            key={key}
            scrollToItem={scrollToItem}
            msgId={msgId}
          />
        )} */}
        {/* <MessageLabel text={label} /> */}
        {variant === 'sender' && (
          <span className="whatsapp-chat-item-name tertiary-font-semibold">
            {envelope?.message?.actionBy?.firstName || ''}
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
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    color: isDisabled ? theme.text.secondary : color,
                  }}
                  onClick={() => {
                    if (navigateTo) {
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
      {variant === 'sender' && showFeedbackButtons && (
        <div className="whatsapp-chat-item-feedback">
          <div
            className="feedback-button"
            style={
              feedback === 'bad'
                ? { display: 'none' }
                : feedback === 'good'
                ? { backgroundColor: '#2ABB7F', color: '#ffffff' }
                : {}
            }
            onClick={() => {
              if (!feedback) {
                console.log('test: msgId: ', msgId);
                setFeedback('good');
                publishReaction(msgId, '👍');
              }
            }}
          >
            <span
              className="feedback-button-emoji"
              role="img"
              aria-label="thumbs-up"
            >
              👍
            </span>
            <span className="feedback-button-text">Good</span>
          </div>
          <div
            className="feedback-button"
            style={
              feedback === 'good'
                ? { display: 'none' }
                : feedback === 'bad'
                ? { backgroundColor: '#E35A38', color: '#ffffff' }
                : {}
            }
            onClick={() => {
              if (!feedback) {
                console.log('test: msgId: ', msgId);
                setFeedback('bad');
                publishReaction(msgId, '👎');
              }
            }}
          >
            <span
              className="feedback-button-emoji thumbs-down"
              role="img"
              aria-label="thumbs-down"
            >
              👎
            </span>
            <span className="feedback-button-text">Poor</span>
          </div>
        </div>
      )}
    </div>
  );
};
