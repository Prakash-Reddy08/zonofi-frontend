import {
  ConversationData,
  ConversationStatusGroup,
} from '@zonofi/zono-money-store';
import React from 'react';
import { ConversationCard } from '../conversation-card/conversation-card';
import './conversation-list.scss';
import { ListSkeleton, SpinnerLoader } from '../../components';
import { ConvervationModalVariant } from '../../types';

interface ConversationListProps {
  data: ConversationData[];
  onActionPress: (payload: {
    action: ConvervationModalVariant;
    conversation: ConversationData;
  }) => void;
  onScroll: () => void;
  lastItemRef: React.MutableRefObject<HTMLDivElement | null>;
  isPageLoading: boolean;
  isLoading: boolean;
  findStatusCategory: (status: string) => ConversationStatusGroup;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  data,
  onActionPress,
  onScroll,
  lastItemRef,
  isLoading,
  isPageLoading,
  findStatusCategory,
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
            onAssignTeamMember={() =>
              onActionPress({ action: 'assign', conversation: item })
            }
            onMoreAction={() =>
              onActionPress({ action: 'more', conversation: item })
            }
            findStatusCategory={findStatusCategory}
          />
        ))
      )}
      <div ref={lastItemRef} />
      {isPageLoading && <SpinnerLoader />}
    </div>
  );
};
