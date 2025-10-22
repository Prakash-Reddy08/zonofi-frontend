import {
  ChipFilters,
  ConversationList,
  ConversationsModalGroup,
  DateRangeFilter,
  useGetCommonConverationFunctions,
  useGetConversationList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import React from 'react';
import { DateRangeState } from '@zonofi/zono-money-store';

export const ConversationListScreen: React.FC = () => {
  const {
    conversationsData,
    onScroll,
    lastItemRef,
    isPageLoading,
    isLoading,
    updateConversations,
    chips,
    appliedDateRange,
    applyNewDateRange,
    filterPage,
    setFilterPage,
    showFilter,
    setShowFilter,
    isEndOfList,
  } = useGetConversationList();

  const {
    findStatusCategory,
    onActionPress,
    modalState,
    onCloseModal,
    findTagType,
  } = useGetCommonConverationFunctions();

  return (
    <BaseLayout
      headerProps={{
        title: 'Conversations',
        rightIcons: [
          {
            icon: (
              <DateRangeFilter
                dateRange={appliedDateRange}
                setDateRange={(datesRange) => {
                  applyNewDateRange(datesRange as DateRangeState);
                }}
                handleCustomRange={() => {
                  setFilterPage('DateRange');
                  setShowFilter(true);
                }}
              />
            ),
            allowCustomStyle: true,
          },
        ],
      }}
      screenProps={{ onScroll }}
      filterProps={{
        chipFilters: <ChipFilters sections={chips} />,
      }}
    >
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
    </BaseLayout>
  );
};
