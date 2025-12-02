import { Button } from '@mui/material';
import { chatStyles, useGetMessageData } from '@zonofi/chats-common';
import { MessageLabel } from '@zonofi/chats-web/message-template/message-label';
import { ReplyView } from '@zonofi/chats-web/message-template/reply-view';
import { TemplateComponents } from '@zonofi/chats-web/message-template/template-components';
// import { MessageLabel, ReplyView, TemplateComponents } from '@zonofi/chats-web';
import {
  MessageEnvelope,
  MessageType,
  TemplateButtonTypeEnum,
  theme,
  useRenderTemplateUi,
} from '@zonofi/common';
import React, { useState } from 'react';
import LaunchIcon from '@mui/icons-material/Launch';
import ReplyIcon from '@mui/icons-material/Reply';
import ListIcon from '@mui/icons-material/List';
import './whatsapp-chat-item.scss';
// import { MenuItem } from '../../../../common/interface';
import {
  dispatch,
  getIsTourActive,
  getWorkspace,
  InfoModalEnum,
  updateActiveTourTooltipIndex,
  updateInfoModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';
import { isEmpty } from 'lodash';

interface WhatsappChatItemProps {
  changeToZonoMoneySimulator: (url: string) => void;
  envelope: MessageEnvelope;
  key: number;
  onMenuClick: (val: any[], msgId: string) => void;
  publishQuickReply: (contextId: string, text: string) => void;
  publishReaction: (contextId: string, text: string) => void;
  scrollToItem: (key: string) => void;
  firmName: string;
}

const erpPaymentNudgeWarningVars = [
  'Ledger balance',
  'Invoice records',
  'Outstanding records',
];

// Then, use the enum value conditionally

export const WhatsappChatItem: React.FC<WhatsappChatItemProps> = ({
  changeToZonoMoneySimulator,
  envelope,
  key,
  onMenuClick,
  publishQuickReply,
  publishReaction,
  scrollToItem,
  firmName,
}) => {
  const workspace = useAppSelector(getWorkspace);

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
    getPaymentErpNudgeButtonWarningText,
    getWarningVarName,
  } = useGetMessageData(envelope);

  console.log(
    'envelope?.message?.sellerDetails?.spaceName : ',
    envelope?.message?.sellerDetails?.spaceName
  );

  const ERPMessageType = {
    ledger: 'no ledger records found',
    invoice: 'no invoice records found',
    outstanding_qa:
      'i cannot find any outstanding information for your company',
    outstanding_prod: `📋 Outstanding Status\n\nI can not find any outstanding information for your company Shree Ram Traders\n\nTeam \n${
      envelope?.message?.sellerDetails?.spaceName || ''
    }\n`,
  };

  const outstandingMessage =
    process.env.NX_APP_ENV === 'QA'
      ? ERPMessageType.outstanding_qa
      : ERPMessageType.outstanding_prod;

  const renderedComponents = useRenderTemplateUi({
    messageId: msgId,
    template,
    bannerData,
    templateUI: TemplateComponents(variant),
  });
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
          isEmpty(envelope?.message?.template) &&
          Object.values(ERPMessageType).some((erpVal) =>
            envelope?.message?.text
              ?.toLowerCase()
              .includes(erpVal?.toLowerCase())
          ) && (
            <div className="whatsapp-chat-item-erp">
              <div className="whatsapp-chat-item-erp-warning">
                <img
                  src={SHARED_SVGS.ErrorInfo}
                  alt="error info icon"
                  width={12}
                  height={12}
                />
                <span className="whatsapp-chat-item-erp-warning-text primary-font-regular">
                  {getPaymentErpNudgeButtonWarningText(
                    envelope?.message?.text?.toLowerCase() || ''
                  )}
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
