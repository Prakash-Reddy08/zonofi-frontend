import React from 'react';
import './order-list-screen-content.scss';
import {
  APP_TYPE,
  CustomerData,
  FilterRoute,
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
  WrapperdFilterButton,
  searchComponents,
} from '../../components';
import { OrderCard } from '../order-card';
import { useOrderList } from '../hooks';
import { SearchConfig } from '../../constants';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';

export interface OrderListScreenContentProps {
  searchResult?:
    | OrderDataResponse[]
    | CustomerData[]
    | TeamMember[]
    | Product[];
  setShowSearch?: (val: boolean) => void;
  searchConfig?: SearchConfig;
  setShowFilter?: (val: boolean) => void;
}

export const OrderListScreenContent: React.FC<OrderListScreenContentProps> = ({
  searchResult = [],
  setShowSearch = () => {},
  searchConfig = {} as SearchConfig,
  setShowFilter = () => {},
}) => {
  const path = useLocation().pathname;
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

  const filter =
    appState === APP_TYPE.FIELDS_OPS
      ? {
          icon: (
            <div className="filter">
              <WrapperdFilterButton
                key={path}
                route={FilterRoute.Order}
                color="#000000"
                onClick={() => setShowFilter(true)}
              />
            </div>
          ),
        }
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
        filter={filter}
        {...(searchProp && searchProp)}
      />
      {isLoading ? (
        <ListSkeleton className="order-list-screen-skeleton" />
      ) : isEmpty(dataToRender) ? (
        <EmptyStateView
          imageSrc={emptyStateMap[lastPath as string]?.image}
          message={emptyStateMap[lastPath as string]?.message}
        />
      ) : (
        <>
          {(dataToRender as OrderDataResponse[])?.map(
            (orderItem: OrderDataResponse) => (
              <OrderCard
                key={orderItem.id}
                orderItem={orderItem}
                onOrderItemPress={onOrderItemPress}
              />
            )
          )}
          <div ref={lastItemRef} />
          {!isEndOfList && <SpinnerLoader />}
          {isEndOfList && <EndListView />}
        </>
      )}
    </div>
  );
};
