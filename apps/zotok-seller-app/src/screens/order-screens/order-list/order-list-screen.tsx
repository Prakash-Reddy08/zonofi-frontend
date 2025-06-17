import React, { useEffect, useState } from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
  Header,
  ScreenWrapper,
  SortDirection,
  SVGS,
  View,
} from '@zonofi/zotok-app';
import {
  OrderDataResponse,
  useListOrdersMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { uniqBy } from 'lodash';

export const OrderListScreen: React.FC = () => {
  const [showCalender, setShowCalender] = useState<boolean>(false);
  const [ordersData, setOrdersData] = useState<OrderDataResponse[]>([]);

  const sellerWorkspaceId = '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf';
  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();
  const pageNo = 1;
  const defaultInitialDates = {
    startDate: moment(),
    endDate: moment(),
  };
  const [dateState, setDateState] = useState([
    {
      startDate: defaultInitialDates.startDate.toDate(),
      endDate: defaultInitialDates.endDate.toDate(),
      key: 'selection',
    },
  ]);

  const handleSelect = (ranges: any) => {
    setDateState([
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
        startDate: moment(dateState[0].startDate?.toString())
          .startOf('day')
          .format(),
        endDate: dateState[0].endDate
          ? moment(dateState[0].endDate?.toString())
              .add(1, 'days')
              .startOf('day')
              .format()
          : moment(dateState[0].startDate?.toString())
              .add(1, 'days')
              .startOf('day')
              .format(),
        filterModel: {
          status: ['SubmittedByCustomer'],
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
  }, []);

  return (
    <React.Fragment>
      <ScreenWrapper>
        <Header
          title={'Accept Orders'}
          subtitle={moment(dateState[0].startDate).format('DD MMM YYYY')}
          onLeftPress={() => {}}
          rightIcons={[SVGS.CalenderIcon]}
          onRightPress={(index) => {
            if (index === 0) {
              setShowCalender(true);
            }
          }}
        />
        <View className="order-list-content"></View>
        {showCalender && (
          <CommonModal
            title={'Date Selection'}
            leftText={'Close'}
            onLeftAction={() => setShowCalender(false)}
            rightText={'Reset'}
            onRightAction={() => {}}
            children={
              <DateRangeSelector
                dateState={dateState}
                onDateChange={handleSelect}
              />
            }
            showDivider
            bottomButton={'Apply'}
            onBottomAction={() => {
              setShowCalender(false);
            }}
          />
        )}
      </ScreenWrapper>
    </React.Fragment>
  );
};
