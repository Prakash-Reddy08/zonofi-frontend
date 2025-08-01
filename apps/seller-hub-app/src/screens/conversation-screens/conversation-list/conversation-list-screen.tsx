import {
  ConversationList,
  ConversationsModalGroup,
  useGetConversationList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import React from 'react';

export const ConversationListScreen: React.FC = () => {
  const {
    conversationsData,
    modalState,
    onCloseModal,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading,
    updateConversations,
    findStatusCategory,
    onActionPress,
  } = useGetConversationList();

  return (
    <BaseLayout
      headerProps={{ title: 'Conversations' }}
      screenProps={{ onScroll }}
    >
      <ConversationList
        data={conversationsData}
        onActionPress={onActionPress}
        onScroll={onScroll}
        lastItemRef={lastItemRef}
        isPageLoading={isPageLoading}
        isLoading={isLoading}
        findStatusCategory={findStatusCategory}
      />
      <ConversationsModalGroup
        modalState={modalState}
        onCloseModal={onCloseModal}
        updateConversations={updateConversations}
        onActionPress={onActionPress}
      />
    </BaseLayout>
  );
};
