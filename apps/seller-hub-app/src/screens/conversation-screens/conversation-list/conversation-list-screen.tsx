import {
  ChipFilters,
  ConversationList,
  ConversationsModalGroup,
  DateRangeFilter,
  useGetConversationList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import React from 'react';
import { DateRangeState } from '@zonofi/zono-money-store';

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
    chips,
    appliedDateRange,
    applyNewDateRange,
    filterPage,
    setFilterPage,
    showFilter,
    setShowFilter,
  } = useGetConversationList();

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
    >
      <ChipFilters sections={chips} />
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
        filterState={{
          open: showFilter,
          page: filterPage ?? '',
          close: () => setShowFilter(false),
        }}
      />
    </BaseLayout>
  );
};
