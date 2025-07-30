import {
  ConversationCard,
  ConversationList,
  DateRangeFilter,
  useCustomDateRange,
  useGetConversationList,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import React from 'react';
import { DateRangeState } from '@zonofi/zono-money-store';

export const ConversationListScreen: React.FC = () => {
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const { conversationsData } = useGetConversationList();

  return (
    <BaseLayout
      headerProps={{
        title: 'Conversations',
        // rightIcons: [
        //   {
        //     icon: (
        //       <DateRangeFilter
        //         dateRange={appliedDateRange}
        //         setDateRange={(datesRange) => {
        //           applyNewDateRange(datesRange as DateRangeState);
        //         }}
        //         handleCustomRange={() => {
        //           // setFilterIndex(2);
        //           // setShowFilter(true);
        //         }}
        //       />
        //     ),
        //     allowCustomStyle: true,
        //   },
        // ],
      }}
      screenProps={{}}
    >
      <ConversationList data={conversationsData} />
    </BaseLayout>
  );
};
