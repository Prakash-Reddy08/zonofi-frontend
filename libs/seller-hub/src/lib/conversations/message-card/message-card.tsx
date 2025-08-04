import React from 'react';
import { Avatar } from '../../components';
import './message-card.scss';
import { MessageEnvelope } from '@zonofi/common/schema/message/inferface';
import { useRenderTemplateUi } from '@zonofi/common/hooks/render-template-ui';
import { useGetConversationMessage } from '../hooks/get-conversation-message';
import { ConversationData } from '@zonofi/zono-money-store';
import { SVGS } from '../../assets';
import { TemplateComponents } from './template-component-ui';

type MessageCardProps = ConversationData & {
  envelope: MessageEnvelope;
};

export const MessageCard: React.FC<MessageCardProps> = ({ envelope }) => {
  const { userId, userName, msgTime, isWhatsapp, template } =
    useGetConversationMessage(envelope);
  const renderedComponents = useRenderTemplateUi(
    template,
    null,
    TemplateComponents
  );
  return (
    <div className="message-card font-regular">
      {isWhatsapp ? (
        <img src={SVGS.Whatsapp} alt="wa-msg" />
      ) : (
        <Avatar id={userId} title={userName} />
      )}
      {/* Content */}
      <div className="msg-contents">
        <div className="msg-contents-header font-semibold">
          <span className="msg-contents-header-name">{userName}</span>
          <span className="msg-contents-header-time">{msgTime}</span>
        </div>
        {renderedComponents}
      </div>
    </div>
  );
};
