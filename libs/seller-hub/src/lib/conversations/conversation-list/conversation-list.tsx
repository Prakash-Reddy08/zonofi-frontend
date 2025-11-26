import {
  ConversationData,
  ConversationStatusGroup,
  dispatch,
  getWorkspaceId,
  updateWaConfig,
  useAppSelector,
  useLazyGetWhatsappConfigQuery,
} from '@zonofi/zono-money-store';
import React, { useEffect } from 'react';
import { ConversationCard } from '../conversation-card/conversation-card';
import './conversation-list.scss';
import {
  ChipFilters,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { ChipFilterSection, ConvervationModalVariant } from '../../types';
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
  chips?: ChipFilterSection[];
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
  chips = [] as ChipFilterSection[],
}) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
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
      {chips && (
        <ChipFilters
          sections={chips}
          chipFilterStyles={{
            marginTop: '-12px',
            marginLeft: 0,
            marginBottom: '12px',
            alignSelf: 'flex-start',
            width: 'calc(100% + 32px)',
            position: 'sticky',
            top: 0,
            left: 0,
          }}
        />
      )}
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
