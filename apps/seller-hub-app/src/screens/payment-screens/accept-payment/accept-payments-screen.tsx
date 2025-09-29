import React from 'react';
import './accept-payment-screen.scss';
import {
  ChipFilters,
  DateRangeFilter,
  EmptyStateView,
  FilterButton,
  FilterModal,
  ListSkeleton,
  PaymentCard,
  SpinnerLoader,
  SVGS,
  useCustomDateRange,
  usePaymentList,
  View,
} from '@zonofi/seller-hub';
import { BaseLayout } from '../../../layout';
import { ReactComponent as SearchIcon } from '@zonofi/svg-icons/search-icon.svg';
import { DateRangeState, FilterRoute } from '@zonofi/zono-money-store';
import { isEmpty } from 'lodash';

export const AcceptPaymentsScreen: React.FC = () => {
  const {
    showFilter,
    showSearch,
    filterPage,
    setFilterPage,
    setShowFilter,
    setShowSearch,
    appliedDateRange,
    chips,
    paymentsData,
    onScroll,
    pageNo,
    lastItemRef,
    isPageLoading,
    isLoading,
    onPaymentCardPress,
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
        screenProps={{ onScroll }}
      >
        {isLoading ? (
          <ListSkeleton />
        ) : (
          <>
            <ChipFilters sections={chips} />
            {isEmpty(paymentsData) && (
              <EmptyStateView
                imageSrc={SVGS.NoPaymentIcon}
                message={'No Payments Found'}
              />
            )}
            <View className="payment-view-content">
              {paymentsData?.map((payment) => (
                <PaymentCard
                  key={payment.id}
                  item={payment}
                  onCardPress={onPaymentCardPress}
                />
              ))}
            </View>
            <View ref={lastItemRef} />
            {pageNo > 1 && isPageLoading && <SpinnerLoader />}
          </>
        )}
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
