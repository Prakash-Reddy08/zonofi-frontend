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

export const MessageCard: React.FC<ConversationMessageProps> = ({
  stats,
  ...props
}) => {
  const { userId, userName, msgTime, isWhatsapp, template } =
    useGetConversationMessage(props);
  const renderedComponents = useRenderTemplateUi(
    template,
    null,
    TemplateComponents
  );
  return (
    <div
      className={`message-with-avatar ${
        props.message?.source === 'system' ? 'right' : 'left'
      }`}
    >
      <div
        className={`message-card primary-font-regular ${
          stats && stats?.error ? 'error' : ''
        }`}
      >
        <div className="msg-avatar">
          {isWhatsapp ? (
            <img
              src={SHARED_SVGS.WhatsappIcon}
              alt="wa-msg"
              height={40}
              width={40}
            />
          ) : (
            <Avatar id={userId} title={userName} />
          )}
        </div>
        <div className="msg-contents">
          <div className="msg-contents-header">
            <span className="msg-contents-header-name primary-font-semibold">
              {userName}
              {isWhatsapp && <div className="customer-tag">Customer</div>}
            </span>
            <span className="msg-contents-header-time primary-font-regular">
              {msgTime}
            </span>
          </div>
          {renderedComponents}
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
    </div>
  );
};
