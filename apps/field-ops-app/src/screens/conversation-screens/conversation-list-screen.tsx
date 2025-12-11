import React, { useState } from 'react';
import {
  ConversationListContent,
  DateRangeFilter,
  NetworkStatus,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../layout';
import { DateRangeState } from '@zonofi/zono-money-store';

export const ConversationListScreen: React.FC = () => {
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [filterPage, setFilterPage] = useState<string>('');
  const [showFilter, setShowFilter] = useState<boolean>(false);

  return (
    <BaseLayout
      headerProps={{
        title: 'Conversations',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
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
      screenProps={{ disableScroll: true }}
    >
      <ConversationListContent
        filterPage={filterPage}
        setFilterPage={setFilterPage}
        showFilter={showFilter}
        setShowFilter={setShowFilter}
      />
    </BaseLayout>
  );
};
