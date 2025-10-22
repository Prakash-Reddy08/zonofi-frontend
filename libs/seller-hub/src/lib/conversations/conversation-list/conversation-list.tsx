import {
  ConversationData,
  ConversationStatusGroup,
  dispatch,
  getSellerWorkspaceId,
  updateWaConfig,
  useAppSelector,
  useLazyGetWhatsappConfigQuery,
} from '@zonofi/zono-money-store';
import React, { useEffect } from 'react';
import { ConversationCard } from '../conversation-card/conversation-card';
import './conversation-list.scss';
import {
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { ConvervationModalVariant } from '../../types';
import { isEmpty } from 'lodash';
import { TagsKey } from '../contstants';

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
  findTagType: (tag: string) => TagsKey;
  isEndOfList?: boolean;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  data,
  onActionPress,
  onScroll,
  lastItemRef,
  isLoading,
  isPageLoading,
  findStatusCategory,
  findTagType,
  isEndOfList,
}) => {
  const sellerWorkspaceId = useAppSelector(getSellerWorkspaceId);
  const [getWaConfig, getWaConfigResponse] = useLazyGetWhatsappConfigQuery();

  useEffect(() => {
    getWaConfig({ sellerWorkspaceId });
  }, []);

  useEffect(() => {
    if (getWaConfigResponse.isSuccess && getWaConfigResponse.data) {
      dispatch(updateWaConfig(getWaConfigResponse.data));
    }
  }, [getWaConfigResponse]);

  return (
    <div className="conversation-list" onScroll={onScroll}>
      {isLoading ? (
        <ListSkeleton />
      ) : isEmpty(data) ? (
        <EmptyStateView message={'No conversations found'} />
      ) : (
        <>
          {data.map((item) => (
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
              findTagType={findTagType}
            />
          ))}
          <div ref={lastItemRef} />
          {isPageLoading && <SpinnerLoader />}
          {isEndOfList && <EndListView />}
        </>
      )}
    </div>
  );
};
