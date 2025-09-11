import React, { ReactElement } from 'react';
import './empty-conversation.scss';
import { SHARED_PNGS } from '@zonofi/shared';

interface EmptyConversationProps {
  message?: string;
  icon?: string | ReactElement;
}
export const EmptyConversation: React.FC<EmptyConversationProps> = ({
  message = '',
  icon = SHARED_PNGS.EmptyConversation,
}) => {
  return (
    <div className="empty-conversation-container">
      <div className="empty-conversation">
        {typeof icon === 'string' ? (
          <img
            src={SHARED_PNGS.EmptyConversation}
            alt="empty conversation icon"
            width={48}
            height={48}
          />
        ) : (
          icon
        )}
        <span className="empty-conversation-message primary-font-regular seller-font-size-regular">
          {message || 'No conversations found'}
        </span>
      </div>
    </div>
  );
};
