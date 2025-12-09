import React from 'react';
import './conversation-list-content.scss';
import { ConversationsModalGroup } from '../conversations-modal-group/conversations-modal-group';
import { useGetCommonConverationFunctions } from '../hooks/get-common-conversation-functions';
import { useGetConversationList } from '../hooks/get-conversation-list';
import { ConversationList } from './conversation-list';
import { ChipFilters } from '../../components';

interface ConversationListContentProps {
  filterPage?: string;
  setFilterPage?: React.Dispatch<React.SetStateAction<string>>;
  showFilter?: boolean;
  setShowFilter?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const ConversationListContent: React.FC<
  ConversationListContentProps
> = ({
  filterPage = '',
  setFilterPage = () => {},
  showFilter = false,
  setShowFilter = () => {},
}) => {
  const {
    conversationsData,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading,
    updateConversations,
    isEndOfList,
    chips,
  } = useGetConversationList();

  const {
    findStatusCategory,
    onActionPress,
    modalState,
    onCloseModal,
    findTagType,
  } = useGetCommonConverationFunctions();

  return (
    <div className="conversation-list-content">
      {chips && (
        <ChipFilters
          sections={chips}
          chipFilterStyles={{
            alignSelf: 'flex-start',
            width: '100%',
            position: 'sticky',
            top: 0,
            left: 0,
          }}
        />
      )}
      <ConversationList
        data={conversationsData}
        onActionPress={onActionPress}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        isPageLoading={isPageLoading}
        isLoading={isLoading}
        findStatusCategory={findStatusCategory}
        findTagType={findTagType}
        isEndOfList={isEndOfList}
      />
      <ConversationsModalGroup
        modalState={modalState}
        onCloseModal={onCloseModal}
        updateConversations={updateConversations}
        onActionPress={onActionPress}
        findTagType={findTagType}
        filterState={{
          open: showFilter,
          page: filterPage ?? '',
          close: () => setShowFilter(false),
        }}
      />
    </div>
  );
};
