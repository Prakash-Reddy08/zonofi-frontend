import { Button } from '@mui/material';
import {
  TemplateButtonTypeEnum,
  useGetMessageData,
  useRenderComponent,
} from '@zonofi/chats-common';
import { TemplateComponents } from '@zonofi/chats-web';
import { MessageEnvelope, MessageType, theme } from '@zonofi/common';
import React from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';

interface WhatsappChatItemProps {
  envelope: MessageEnvelope;
}

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  envelope,
}) => {
  const {
    variant,
    userName,
    userNameColor,
    msgTime,
    buttons,
    template,
    isForwarded,
    repliedForMessage,
    label,
    msgId,
    actionButton,
    connectedThread,
    failedToSend,
    bannerData,
    messageTag,
    waConfigName,
    waGroup,
    handleGetWaGroupMessages,
    repliedForMessageData,
    tagValue,
    subTagValue,
    channelId,
    msgType,
    timetoken,
    deleted,
    generateFileUrlPayload,
    text,
    customerId,
  } = useGetMessageData(envelope);

  const renderedComponents = useRenderComponent(
    template,
    bannerData,
    TemplateComponents(variant)
  );

  if (deleted || msgType === MessageType.CHANNEL_UPDATE) return null;

  return (
    <div
      className={`whatsapp-chat-item ${
        variant === 'sender' ? 'flexColumnAlStart sender' : 'flexColumnAlEnd'
      }`}
    >
      <div className="message-template">
        {renderedComponents}
        <span className="whatsapp-chat-item-time primary-font-regular">
          {msgTime}
        </span>
        <div className="button-container">
          {buttons?.map(
            (
              {
                text,
                color,
                isLoading = false,
                disabled = false,
                navigateTo,
                type,
              },
              index
            ) => {
              return (
                <Button
                  variant="text"
                  key={index}
                  style={{
                    color: disabled ? theme.text.secondary : color,
                  }}
                  onClick={() => {
                    if (navigateTo) window.open(navigateTo, '_target');
                  }}
                  className={`template-button comms-font-size-regular primary-font-semibold ${
                    disabled ? 'disabled' : ''
                  }`}
                  disabled={disabled}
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
