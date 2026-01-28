import React, { useState } from 'react';
import { BaseLayout } from '../../layout';
import {
  DateRangeFilter,
  DispatchNoteListContent,
  FilterModal,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';

export const DispatchNotesScreen: React.FC = () => {
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [filterPage, setFilterPage] = useState<string>('');
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [showSearch, setShowSearch] = useState<boolean>(false);

  return (
    <BaseLayout
      headerProps={{
        title: 'Dispatch Notes',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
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
        search: {
          enabled: showSearch,
          onSearchAction: () => setShowSearch(false),
        },
      }}
      screenProps={{ disableScroll: true }}
    >
      <DispatchNoteListContent />
      <FilterModal
        route={FilterRoute.Dispatch}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </BaseLayout>
  );
};
