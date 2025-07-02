import React from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
  SVGS,
  View,
  OrderCard,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  defaultDateRangeValue,
  useOrderList,
  StatusFilters,
} from '@zonofi/seller-hub';
import { isEmpty } from 'lodash';
import { OrderDataResponse } from '@zonofi/zono-money-store';
import { BaseLayout } from '../../../layout';

export const OrderListScreen: React.FC = () => {
  const {
    showCalender,
    setShowCalender,
    appliedDateRange,
    dateRangeSelection,
    setDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    ordersData,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    lastPath,
    onOrderItemPress,
    titleMap,
    emptyStateMap,
    statusFilters,
    updateStatusFilter,
  } = useOrderList();

  return (
    <>
      <BaseLayout
        headerProps={{
          title: titleMap[lastPath as string],
          subtitle: getTextFromRange(appliedDateRange),
          onLeftPress: () => {},
          rightIcons: [SVGS.CalenderIcon],
          onRightPress: (index) => {
            if (index === 0) setShowCalender(true);
          },
        }}
        screenProps={{ onScroll }}
      >
        <StatusFilters
          items={statusFilters}
          onItemPress={({ id }) => updateStatusFilter(id)}
        />

        <View className="order-list-content">
          {isEmpty(ordersData) && (
            <EmptyStateView
              imageSrc={emptyStateMap[lastPath as string]?.image}
              message={emptyStateMap[lastPath as string]?.message}
            />
          )}

          {ordersData.map((orderItem: OrderDataResponse) => (
            <OrderCard
              key={orderItem.id}
              orderItem={orderItem}
              onOrderItemPress={onOrderItemPress}
            />
          ))}

          <View ref={lastItemRef} />
          {pageNo > 1 && isPageLoading && <SpinnerLoader />}
        </View>
      </BaseLayout>

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          onRightAction={() => {
            setDateRangeSelection(defaultDateRangeValue);
          }}
          children={
            <DateRangeSelector
              dateState={[dateRangeSelection]}
              onDateChange={handleSelect}
            />
          }
          showDivider
          bottomButton={'Apply'}
          onBottomAction={applyNewDateRange}
        />
      )}
    </>
  );
};
