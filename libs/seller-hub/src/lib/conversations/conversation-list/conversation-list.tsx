import { ConversationData } from '@zonofi/zono-money-store';
import React from 'react';
import { ConversationCard } from '../conversation-card/conversation-card';
import './conversation-list.scss';

interface ConversationListProps {
  data: ConversationData[];
}

export const ConversationList: React.FC<ConversationListProps> = ({ data }) => {
  return (
    <div className="conversation-list">
      {data.map((item) => (
        <ConversationCard key={item.conversationId} {...item} />
      ))}
    </div>
  );
};
