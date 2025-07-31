import { ConversationData } from '@zonofi/zono-money-store';
import React from 'react';
import { ConversationCard } from '../conversation-card/conversation-card';
import './conversation-list.scss';
import { ListSkeleton, SpinnerLoader } from '../../components';

interface ConversationListProps {
  data: ConversationData[];
  onAssignTeamMemberPress: (payload: ConversationData) => void;
  onScroll: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  isPageLoading: boolean;
  isLoading: boolean;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  data,
  onAssignTeamMemberPress,
  onScroll,
  lastItemRef,
  isLoading,
  isPageLoading,
}) => {
  return (
    <div className="conversation-list" onScroll={onScroll}>
      {isLoading ? (
        <ListSkeleton />
      ) : (
        data.map((item) => (
          <ConversationCard
            key={item.conversationId}
            {...item}
            onAssignTeamMember={() => onAssignTeamMemberPress(item)}
          />
        ))
      )}
      <div ref={lastItemRef} />
      {isPageLoading && <SpinnerLoader />}
    </div>
  );
};
