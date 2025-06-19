import React, { useMemo, useState } from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
  Header,
  ScreenWrapper,
  SortDirection,
  SVGS,
  View,
  OrderCard,
  SpinnerLoader,
  getTextFromRange,
  usePaginatedList,
  EmptyStateView,
} from '@zonofi/zotok-app';
import {
  OrderDataResponse,
  useListOrdersMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { useLocation } from 'react-router-dom';
import { isEmpty } from 'lodash';

const today = moment().startOf('day');

const defaultDateRangeValue = {
  startDate: today.toDate(),
  endDate: today.toDate(),
  key: 'selection',
};

const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

export const OrderListScreen: React.FC = () => {
  const path = useLocation();
  const { pathname } = path;
  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const [showCalender, setShowCalender] = useState<boolean>(false);

  const [appliedDateRange, setAppliedDateRange] = useState([
    defaultDateRangeValue,
  ]);
  const [pendingDateRangeSelection, setPendingDateRangeSelection] = useState([
    defaultDateRangeValue,
  ]);

  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();

  const handleSelect = (ranges: any) => {
    setPendingDateRangeSelection([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  const fetchOrders = (pageParams: { pageNo: number; pageSize: number }) => {
    fetchOrdersApi({
      params: { workspaceId: sellerWorkspaceId },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: '',
        skip: pageNo,
        sortBy: 'orderPlacedAt',
        sortDirection: SortDirection.ASCENDING,
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(appliedDateRange[0].startDate)
          .startOf('day')
          .format(),
        endDate: moment(appliedDateRange[0].endDate)
          .add(1, 'days')
          .startOf('day')
          .format(),
        filterModel: {
          status:
            lastPath === 'accept' ? ['SubmittedByCustomer'] : ['AddingItems'],
        },
        ...pageParams,
      },
    });
  };

  const {
    data: ordersData,
    pageNo,
    lastItemRef,
    onScroll,
    resetAll,
    isPageLoading,
  } = usePaginatedList<OrderDataResponse>({
    fetchDataApiCall: fetchOrders,
    apiResponseData: ordersApiResponse?.data?.order ?? [],
    isLoading: ordersApiResponse.isLoading,
    uniqueKey: 'id',
    dependencies: [appliedDateRange[0].startDate, appliedDateRange[0].endDate],
  });

  const applyNewDateRange = () => {
    setAppliedDateRange(pendingDateRangeSelection);
    resetAll();
    setShowCalender(false);
  };

  return (
    <>
      <ScreenWrapper>
        <Header
          title={lastPath === 'accept' ? 'Accept Orders' : 'Draft Orders'}
          subtitle={getTextFromRange(appliedDateRange[0])}
          onLeftPress={() => {}}
          rightIcons={[SVGS.CalenderIcon]}
          onRightPress={(index) => {
            if (index === 0) {
              setShowCalender(true);
            }
          }}
        />

        <View className="order-list-content" onScroll={onScroll}>
          {isEmpty(ordersData) && (
            <EmptyStateView
              imageSrc={
                lastPath === 'accept' ? SVGS.NoAcceptOrder : SVGS.NoDraftOrder
              }
              message={
                lastPath === 'accept'
                  ? 'No Orders Found'
                  : 'No Draft Orders Found'
              }
            />
          )}
          {ordersData.map((orderItem, index) => (
            <OrderCard key={orderItem.id} orderItem={orderItem} />
          ))}
          <View ref={lastItemRef} className="last-item-ref" />
          {pageNo > 1 && (ordersApiResponse?.isLoading || isPageLoading) && (
            <SpinnerLoader />
          )}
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
