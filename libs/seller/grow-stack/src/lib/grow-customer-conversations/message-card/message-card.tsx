import React from 'react';
import { Avatar } from '../../components';
import './message-card.scss';
import { useRenderTemplateUi } from '@zonofi/common/hooks/render-template-ui';
import {
  ConversationMessageProps,
  useGetConversationMessage,
} from '../hooks/get-conversation-message';
import { SHARED_SVGS } from '@zonofi/shared';
import { TemplateComponents } from './template-component-ui';
import { renderTextWithLinks } from './helpers';
import { v4 as uuidV4 } from 'uuid';

export const MessageCard: React.FC<ConversationMessageProps> = ({
  stats,
  isInternalNote = false,
  internalNoteMessages = false,
  summary,
  internalNoteMessage = {} as {
    text: string;
    actionBy?: { email: string; firstName: string };
  },
  isWidgetChat,
  chatId,
  ...props
}) => {
  const { userId, userName, msgTime, isWhatsapp, isSeller, template, msgId } =
    useGetConversationMessage(props);
  const renderedComponents = useRenderTemplateUi({
    messageId: msgId,
    template,
    templateUI: TemplateComponents,
  });

  return (
    <div
      className={`message-card ${
        isInternalNote
          ? 'internal-note'
          : internalNoteMessages
            ? 'internal-notes-tab'
            : ''
      } primary-font-regular`}
    >
      <div className="msg-avatar">
        {isWhatsapp ? (
          <img
            src={SHARED_SVGS.WhatsappIcon}
            alt="wa-msg"
            height={32}
            width={32}
          />
        ) : (
          <Avatar
            id={userId !== '-' && userId !== undefined ? userId : uuidV4()}
            title={
              userName !== '-' && userName !== undefined
                ? userName
                : internalNoteMessage?.actionBy?.firstName
            }
            size={32}
          />
        )}
      </div>
      <div className="msg-contents">
        <div className="msg-contents-header">
          <div className="msg-contents-header-info">
            <span
              className={`msg-contents-header-info-name ${
                isSeller ? 'seller' : ''
              } primary-font-semibold seller-font-size-regular`}
            >
              {userName !== '-' && userName !== undefined
                ? userName
                : internalNoteMessage?.actionBy?.firstName}
              {isWhatsapp && <div className="customer-tag">Customer</div>}
              {isSeller && '(You)'}
            </span>
            <span className="msg-contents-header-info-time primary-font-regular">
              {msgTime}
            </span>
          </div>
          {isInternalNote && (
            <div className="msg-contents-header-internal-note">
              <span className="primary-font-regular seller-font-size-small">
                Internal Note
              </span>
            </div>
          )}
        </div>
        {isInternalNote || isWidgetChat ? (
          <span className="msg-contents-node-body primary-font-regular">
            {renderTextWithLinks(internalNoteMessage?.text || '')}
          </span>
        ) : !props?.message && internalNoteMessage ? (
          <span className="msg-contents-node-body primary-font-regular">
            {internalNoteMessage?.text}
          </span>
        ) : (
          renderedComponents
        )}
        {internalNoteMessages && summary && (
          <span className="conversation-info primary-font-regular seller-font-size-small">
            Conversation : {summary}
          </span>
        )}
        {stats && stats?.error && (
          <div className="msg-contents-error">
            <img
              src={SHARED_SVGS.ErrorInfoIcon}
              width={16}
              height={16}
              alt="failed to send info icon"
              className="message-contents-error-icon"
            />
            <span className="msg-contents-error-description primary-font-regular">
              <span className="primary-font-semibold">
                Message failed to send :
              </span>{' '}
              {stats?.error?.description}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
