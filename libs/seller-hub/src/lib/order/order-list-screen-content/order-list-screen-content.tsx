import React from 'react';
import './order-list-screen-content.scss';
import { OrderDataResponse } from '@zonofi/zono-money-store';
import { useScroll } from '../../hooks';
import { Text } from '../../common';
import {
  ChipFilters,
  EmptyStateView,
  ListSkeleton,
  SpinnerLoader,
} from '../../components';
import { OrderCard } from '../order-card';
import { useOrderList } from '../hooks';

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
    onScroll,
    isEndOfList,
    chips,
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
    <div
      className="order-list-content"
      ref={scrollRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onScroll={onScroll}
    >
      <ChipFilters
        sections={chips}
        chipFilterStyles={{
          marginTop: '-12px',
          marginLeft: '-16px',
          alignSelf: 'flex-start',
          width: 'calc(100% + 32px)',
          position: 'sticky',
          top: '-16px',
          left: '-16px',
        }}
      />
      {isLoading ? (
        <ListSkeleton className="order-list-screen-skeleton" />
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
    </div>
  );
};
