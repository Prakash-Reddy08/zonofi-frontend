import React, { useState } from 'react';
import './accept-payment-screen.scss';
import {
  DateRangeFilter,
  FilterButton,
  useCustomDateRange,
  useUrlDateRange,
  View,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';

export const AcceptPaymentsScreen: React.FC = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [filterIndex, setFilterIndex] = useState(0);
  const [showSearch, setShowSearch] = useState(false);
  const { dateRangeFromUrl: appliedDateRange } = useUrlDateRange();
  const { applyNewDateRange } = useCustomDateRange();

  return (
    <BaseLayout
      headerProps={{
        title: 'Accept Payments',
        rightIcons: [
          {
            icon: <SearchIcon color="#ffffff" />,
            onPress: () => setShowSearch(true),
          },
          {
            icon: <FilterButton route={FilterRoute.Order} />,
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
      screenProps={{}}
    >
      <View></View>
    </BaseLayout>
  );
};
