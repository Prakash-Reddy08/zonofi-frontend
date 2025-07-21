import React from 'react';
import './accept-payment-screen.scss';
import {
  ChipFilters,
  DateRangeFilter,
  FilterButton,
  FilterModal,
  useCustomDateRange,
  usePaymentList,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';

export const AcceptPaymentsScreen: React.FC = () => {
  const {
    filterIndex,
    showFilter,
    showSearch,
    setFilterIndex,
    setShowFilter,
    setShowSearch,
    appliedDateRange,
    chips,
    paymentsData,
    onScroll,
    pageNo,
    lastItemRef,
    isPageLoading,
  } = usePaymentList();
  const { applyNewDateRange } = useCustomDateRange();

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
                setFilterIndex(0);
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
                    setFilterIndex(2);
                    setShowFilter(true);
                  }}
                />
              ),
              allowCustomStyle: true,
            },
          ],
          showSearch,
          placeholderText: 'Search for Payments',
          onSearchLeft: () => {
            setShowSearch(false);
          },
        }}
        screenProps={{ onScroll }}
      >
        <ChipFilters sections={chips} />
      </BaseLayout>
      <FilterModal
        route={FilterRoute.Payment}
        open={showFilter}
        onClose={() => setShowFilter(false)}
        openAtIndex={filterIndex}
      />
    </>
  );
};
