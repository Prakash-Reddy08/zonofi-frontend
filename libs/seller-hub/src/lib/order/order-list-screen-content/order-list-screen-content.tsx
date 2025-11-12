import React from 'react';
import './order-list-screen-content.scss';
import {
  APP_TYPE,
  CustomerData,
  OrderDataResponse,
  Product,
  TeamMember,
  getAppState,
  getSearchParameter,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useScroll } from '../../hooks';
import {
  ChipFilters,
  EmptyStateView,
  EndListView,
  ListSkeleton,
  SpinnerLoader,
  searchComponents,
} from '../../components';
import { OrderCard } from '../order-card';
import { useOrderList } from '../hooks';
import { SearchConfig } from '../../constants';

export interface OrderListScreenContentProps {
  searchResult?:
    | OrderDataResponse[]
    | CustomerData[]
    | TeamMember[]
    | Product[];
  setShowSearch?: (val: boolean) => void;
  searchConfig?: SearchConfig;
}

export const OrderListScreenContent: React.FC<OrderListScreenContentProps> = ({
  searchResult = [],
  setShowSearch = () => {},
  searchConfig = {} as SearchConfig,
}) => {
  const {
    ordersData,
    onOrderItemPress,
    lastItemRef,
    emptyStateMap,
    lastPath,
    isLoading,
    onScroll,
    isEndOfList,
    chips,
  } = useOrderList();

  const appState = useAppSelector(getAppState);
  const searchParameter = useAppSelector(getSearchParameter);

  const dataToRender =
    searchParameter?.parameterId === 'searchKeyword' &&
    searchResult &&
    searchResult?.length > 0
      ? searchResult
      : ordersData;

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  const searchProp =
    appState === APP_TYPE.FIELDS_OPS
      ? { search: searchComponents({ searchConfig, setShowSearch }) }
      : undefined;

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
          ...(appState === APP_TYPE.FIELDS_OPS &&
            searchConfig?.enabled && { padding: 0 }),
        }}
        setShowSearch={setShowSearch}
        {...(searchProp && searchProp)}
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
      {!isEndOfList && <SpinnerLoader />}
      {isEndOfList && <EndListView />}
    </div>
  );
};
