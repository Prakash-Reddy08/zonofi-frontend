import React, { useEffect } from 'react';
import './order-list-screen-content.scss';
import {
  APP_TYPE,
  CustomerData,
  FilterRoute,
  OrderDataResponse,
  Product,
  TeamMember,
  getSearchParameter,
  useAppSelector,
  getSendType,
  getSelectedItemIds,
  getAppType,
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
import {
  FIELD_OPS_ROUTES,
  SearchConfig,
  SELLER_WEBAPP_ROUTES,
} from '../../constants';
import { CommonButton } from '../../components';
import { useLocation, useNavigate } from 'react-router-dom';
import { isEmpty } from 'lodash';

export interface OrderListScreenContentProps {
  setOrderData?: React.Dispatch<React.SetStateAction<OrderDataResponse[]>>;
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
  setOrderData = () => {},
  searchResult = [],
  setShowSearch = () => {},
  searchConfig = {} as SearchConfig,
  setShowFilter = () => {},
}) => {
  const navigate = useNavigate();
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

  const apptype = useAppSelector(getAppType);
  const searchParameter = useAppSelector(getSearchParameter);
  const sendType = useAppSelector(getSendType);
  const selectedOrderIds = useAppSelector(getSelectedItemIds);

  const dataToRender =
    searchParameter?.parameterId === 'searchKeyword' &&
    searchResult &&
    searchResult?.length > 0
      ? searchResult
      : ordersData;

  useEffect(() => {
    setOrderData((dataToRender as OrderDataResponse[]) ?? []);
  }, [dataToRender]);

  const { scrollRef, handleTouchStart, handleTouchMove, handleTouchEnd } =
    useScroll();

  const searchProp =
    apptype === APP_TYPE.FIELDS_OPS
      ? { search: searchComponents({ searchConfig, setShowSearch }) }
      : undefined;

  const filter =
    apptype === APP_TYPE.FIELDS_OPS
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

  const onContinuePress = () => {
    const routeToNavigate =
      apptype === APP_TYPE.SELLER_HUB ? SELLER_WEBAPP_ROUTES : FIELD_OPS_ROUTES;
    navigate(routeToNavigate.VIEW_SELECTED_ORDERS);
  };

  return (
    <>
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
            ...(apptype === APP_TYPE.FIELDS_OPS &&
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
                  showSelection={sendType?.length !== 0}
                />
              )
            )}
            <div ref={lastItemRef} />
            {!isEndOfList && <SpinnerLoader />}
            {isEndOfList && <EndListView />}
          </>
        )}
      </div>
      {selectedOrderIds?.length > 0 && (
        <div className="continue-bottom-button">
          <CommonButton text="View Selected Orders" onPress={onContinuePress} />
        </div>
      )}
    </>
  );
};
