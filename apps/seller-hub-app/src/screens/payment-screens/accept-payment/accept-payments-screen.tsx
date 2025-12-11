import React, { useState } from 'react';
import './accept-payment-screen.scss';
import {
  AcceptPaymentScreenContent,
  DateRangeFilter,
  FilterButton,
  FilterModal,
  useCustomDateRange,
  useUrlDateRange,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';

export const AcceptPaymentsScreen: React.FC = () => {
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  const [showSearch, setShowSearch] = useState<boolean>(false);
  const [filterPage, setFilterPage] = useState<string>();
  const [showFilter, setShowFilter] = useState<boolean>(false);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Accept Payments',
          rightIcons: [
            {
              icon: <SearchIcon color="#ffffff" />,
              onPress: () => setShowSearch(true),
            },
            {
              icon: <FilterButton route={FilterRoute.Payment} />,
              onPress: () => {
                setFilterPage('');
                setShowFilter(true);
              },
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
            placeholderText: 'Search for Payments',
            onSearchAction: () => {
              setShowSearch(false);
            },
          },
        }}
        screenProps={{ disableScroll: true }}
      >
        <AcceptPaymentScreenContent />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Payment}
        open={showFilter}
        onClose={() => setShowFilter(false)}
        filterPage={filterPage}
      />
    </>
  );
};
