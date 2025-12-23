import {
  DateRangeFilter,
  DispatchNoteListContent,
  FilterModal,
  NetworkStatus,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../layout';
import {
  DateRangeState,
  FilterRoute,
  getExtraDetails,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useMemo, useState } from 'react';

export const CustomerProfileDispatchNoteScreen = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [showFilter, setShowFilter] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();

  const searchProps = useMemo(
    () => ({
      enabled: showSearch,
      onSearchAction: () => setShowSearch(false),
    }),
    [showSearch]
  );

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Dispatch Note',
        subtitle: customerDetails?.customerName ?? '',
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
      disableScroll
    >
      <DispatchNoteListContent
        searchConfig={searchProps}
        setShowSearch={setShowSearch}
        setShowFilter={setShowFilter}
      />
      <FilterModal
        route={FilterRoute.Dispatch}
        onClose={() => setShowFilter(false)}
        open={showFilter}
        filterPage={filterPage}
      />
    </ScreenWrapper>
  );
};
