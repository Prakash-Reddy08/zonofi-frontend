import { Button } from '@mui/material';
import { chatStyles, useGetMessageData } from '@zonofi/chats-common';
import { MessageLabel, ReplyView, TemplateComponents } from '@zonofi/chats-web';
import {
  MessageEnvelope,
  MessageType,
  TemplateButtonTypeEnum,
  theme,
  useRenderTemplateUi,
} from '@zonofi/common';
import React from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';
import { MenuItem } from '../../../../common/interface';
import {
  dispatch,
  getIsTourActive,
  InfoModalEnum,
  updateActiveTourTooltipIndex,
  updateInfoModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface WhatsappChatItemProps {
  changeToZonoMoneySimulator: (url: string) => void;
  envelope: MessageEnvelope;
  key: number;
  onMenuClick: (val: MenuItem[], msgId: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  scrollToItem: (key: string) => void;
}

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  changeToZonoMoneySimulator,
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

  if (deleted || msgType === MessageType.CHANNEL_UPDATE) return null;

  return (
    <div
      className={`whatsapp-chat-item ${
        variant === 'sender' ? 'flexColumnAlStart sender' : 'flexColumnAlEnd'
      }`}
      data-key={msgId}
    >
      {/* <div className="message-template tertiary-font-regular"> */}
      <div
        className={`message-template tertiary-font-regular ${
          repliedForMessage || repliedForMessageData ? 'has-reply' : ''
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
        {renderedComponents}
        <span className="whatsapp-chat-item-time tertiary-font-regular">
          {msgTime}
        </span>
        {envelope?.message?.type === MessageType.TEXT &&
          envelope?.message?.text
            ?.toLowerCase()
            .includes('no ledger records found') && (
            <div className="whatsapp-chat-item-erp">
              <div className="whatsapp-chat-item-erp-warning">
                <img
                  src={SHARED_SVGS.ErrorInfo}
                  alt="error info icon"
                  width={12}
                  height={12}
                />
                <span className="whatsapp-chat-item-erp-warning-text primary-font-regular">
                  Ledger balance unavailable as it’s not integrated. Integrate
                  your ERP to view it.
                </span>
              </div>
              <div className="divider" />
              <div className="whatsapp-chat-item-button-container">
                <button
                  className="whatsapp-chat-item-button-container-btn primary-font-regular"
                  onClick={() => {
                    dispatch(updateInfoModal(InfoModalEnum.ZO_SYNC_INFO_MODAL));
                  }}
                >
                  Integrate Your ERP
                </button>
              </div>
            </div>
          )}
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
                      changeToZonoMoneySimulator(navigateTo);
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
                      // <ReplyIcon fontSize="small" />
                      <img src={SHARED_SVGS.ArrowLeftIcon} />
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
