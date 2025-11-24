import React from 'react';
import { ConversationsModalGroup } from '../conversations-modal-group/conversations-modal-group';
import { useGetCommonConverationFunctions } from '../hooks/get-common-conversation-functions';
import { useGetConversationList } from '../hooks/get-conversation-list';
import { ConversationList } from './conversation-list';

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
    <>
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
        chips={chips}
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
    </>
  );
};
