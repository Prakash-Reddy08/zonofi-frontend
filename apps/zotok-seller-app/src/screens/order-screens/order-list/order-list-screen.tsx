import React from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
  Header,
  ScreenWrapper,
  SVGS,
  View,
  OrderCard,
  SpinnerLoader,
  getTextFromRange,
  EmptyStateView,
  defaultDateRangeValue,
  useOrderList,
} from '@zonofi/zotok-app';
import { isEmpty } from 'lodash';
import { OrderDataResponse } from '@zonofi/zono-money-store';

export const OrderListScreen: React.FC = () => {
  const {
    showCalender,
    setShowCalender,
    appliedDateRange,
    pendingDateRangeSelection,
    setPendingDateRangeSelection,
    handleSelect,
    applyNewDateRange,
    ordersData,
    pageNo,
    lastItemRef,
    onScroll,
    isPageLoading,
    lastPath,
    onOrderItemPress,
  } = useOrderList();

  const titleMap: Record<string, string> = {
    submitted: 'Accept Orders',
    draft: 'Draft Orders',
    accepted: 'Approved Orders',
  };

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: titleMap[lastPath as string],
          subtitle: getTextFromRange(appliedDateRange[0]),
          onLeftPress: () => {},
          rightIcons: [SVGS.CalenderIcon],
          onRightPress: (index) => {
            if (index === 0) setShowCalender(true);
          },
        }}
      >
        <View className="order-list-content" onScroll={onScroll}>
          {isEmpty(ordersData) && (
            <EmptyStateView
              imageSrc={
                lastPath === 'submitted'
                  ? SVGS.NoAcceptOrder
                  : SVGS.NoDraftOrder
              }
              message={
                lastPath === 'submitted'
                  ? 'No Orders Found'
                  : 'No Draft Orders Found'
              }
            />
          )}

          {ordersData.map((orderItem: OrderDataResponse) => (
            <OrderCard
              key={orderItem.id}
              orderItem={orderItem}
              onOrderItemPress={onOrderItemPress}
            />
          ))}

          <View ref={lastItemRef} className="last-item-ref" />
          {pageNo > 1 && isPageLoading && <SpinnerLoader />}
        </View>
      </ScreenWrapper>

      {showCalender && (
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          onRightAction={() => {
            setPendingDateRangeSelection([defaultDateRangeValue]);
          }}
          children={
            <DateRangeSelector
              dateState={pendingDateRangeSelection}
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
