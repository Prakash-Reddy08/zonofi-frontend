import React, { useEffect, useMemo, useState } from 'react';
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
  getTextFromRange,
} from '@zonofi/zotok-app';
import {
  OrderDataResponse,
  useListOrdersMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { uniqBy } from 'lodash';
import { useLocation } from 'react-router-dom';

const today = moment();

const defaultDateRangeValue = {
  startDate: today.toDate(),
  endDate: today.toDate(),
  key: 'selection',
};
const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';

const pageNo = 1;
export const OrderListScreen: React.FC = () => {
  const path = useLocation();
  const { pathname } = path;
  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

  const [showCalender, setShowCalender] = useState<boolean>(false);
  const [ordersData, setOrdersData] = useState<OrderDataResponse[]>([]);

  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();

  const [appliedDateRange, setAppliedDateRange] = useState([
    defaultDateRangeValue,
  ]);
  const [pendingDateRangeSelection, setPendingDateRangeSelection] = useState([
    defaultDateRangeValue,
  ]);

  const handleSelect = (ranges: any) => {
    setPendingDateRangeSelection([
      {
        startDate: moment(ranges.selection.startDate).startOf('day').toDate(),
        endDate: moment(ranges.selection.endDate).utc().endOf('day').toDate(),
        key: 'selection',
      },
    ]);
  };

  useEffect(() => {
    getOrdersApi();
  }, []);

  const getOrdersApi = () => {
    fetchOrdersApi({
      params: {
        workspaceId: sellerWorkspaceId,
      },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: '',
        pageNo: pageNo,
        pageSize: 20,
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
      },
    });
  };

  useEffect(() => {
    if (!ordersApiResponse.isLoading && ordersApiResponse?.data) {
      let ordersData = (ordersApiResponse.data.order ??
        []) as OrderDataResponse[];

      setOrdersData((prevData) => {
        const mergedOrders =
          pageNo === 1 ? ordersData : [...prevData, ...ordersData];
        return uniqBy(mergedOrders, 'id');
      });
    }
  }, [ordersApiResponse]);

  return (
    <React.Fragment>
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
        <View className="order-list-content">
          {ordersData.map((orderItem, index) => (
            <View key={index}>
              <OrderCard orderItem={orderItem} />
            </View>
          ))}
        </View>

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
            onBottomAction={() => {
              setAppliedDateRange(pendingDateRangeSelection);
              setShowCalender(false);
            }}
          />
        )}
      </ScreenWrapper>
    </React.Fragment>
  );
};
