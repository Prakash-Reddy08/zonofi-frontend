import React, { useRef, useState } from 'react';
import './order-list-screen.scss';
import {
  View,
  Text,
  OrderCard,
  SpinnerLoader,
  EmptyStateView,
  useScroll,
} from '@zonofi/seller-hub';
import { useOrderList } from '@zonofi/seller-hub';
import { OrderDataResponse } from '@zonofi/zono-money-store';

export interface OrderListScreenContentProps {}

export const OrderListScreenContent: React.FC<
  OrderListScreenContentProps
> = () => {
  const {
    ordersData,
    onOrderItemPress,
    lastItemRef,
    emptyStateMap,
    searchParameter,
    searchResult,
    lastPath,
    isLoading,
    onScroll: childOnScroll,
    isEndOfList,
  } = useOrderList();

  const dataToRender =
    searchParameter?.parameterId === 'searchKeyword' &&
    searchResult &&
    searchResult?.length > 0
      ? searchResult
      : ordersData;

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  return (
    <View
      className="order-list-content"
      ref={scrollRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onScroll={childOnScroll}
    >
      {isLoading ? (
        <SpinnerLoader />
      ) : dataToRender?.length ? (
        (dataToRender as OrderDataResponse[])?.map(
          (orderItem: OrderDataResponse) => (
            <OrderCard
              key={orderItem.id}
              orderItem={orderItem}
              onOrderItemPress={onOrderItemPress}
            />
          )
        )
      ) : (
        <EmptyStateView
          imageSrc={emptyStateMap[lastPath as string]?.image}
          message={emptyStateMap[lastPath as string]?.message}
        />
      )}
      <div ref={lastItemRef} />
      {isEndOfList && <Text>No more orders</Text>}
    </View>
  );
};
