import React from 'react';
import { Avatar } from '../../components';
import './message-card.scss';
import { MessagePayload } from '@zonofi/common/schema/message/inferface';
import { useRenderTemplateUi } from '@zonofi/common/hooks/render-template-ui';
import { useGetConversationMessage } from '../hooks/get-conversation-message';
import { SVGS } from '../../assets';
import { TemplateComponents } from './template-component-ui';

type MessageCardProps = {
  message: MessagePayload;
  timetoken: string;
};

export const MessageCard: React.FC<MessageCardProps> = ({
  message,
  timetoken,
}) => {
  const { userId, userName, msgTime, isWhatsapp, template } =
    useGetConversationMessage({ message, timetoken });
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
