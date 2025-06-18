import React, { useEffect, useMemo, useState } from 'react';
import './order-list-screen.scss';
import {
  CommonModal,
  DateRangeSelector,
  Header,
  ScreenWrapper,
  SortDirection,
  SVGS,
  TouchableOpacity,
  View,
  Text,
  getOrderStatus,
  getOrderStatusStyle,
  Divider,
} from '@zonofi/zotok-app';
import {
  OrderDataResponse,
  useListOrdersMutation,
} from '@zonofi/zono-money-store';
import moment from 'moment';
import { camelCase, startCase, uniqBy } from 'lodash';
import { useLocation } from 'react-router-dom';

export const OrderListScreen: React.FC = () => {
  const path = useLocation();
  const { pathname } = path;
  const lastPath = useMemo(() => pathname.split('/').pop(), [pathname]);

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
          .subtract(7, 'days')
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
          subtitle={moment(dateState[0].startDate).format('DD MMM YYYY')}
          onLeftPress={() => {}}
          rightIcons={[SVGS.CalenderIcon]}
          onRightPress={(index) => {
            if (index === 0) {
              setShowCalender(true);
            }
          }}
        />
        <View className="order-list-content">
          {ordersData.map((orderItem, index) => {
            const orderStyle = getOrderStatusStyle(orderItem?.status || '');

            return (
              <View key={index}>
                <TouchableOpacity className="order-card">
                  <View className="order-card-content">
                    <View className="order-card-header" flexDirection="row">
                      <View flexDirection="row">
                        <img src={SVGS.OrderWhatsAppSource} />
                        <View className="order-card-header-first-view">
                          <Text className="order-card-customer-name font-medium">
                            {startCase(
                              camelCase(
                                orderItem?.customerFirmName ||
                                  orderItem?.customerName ||
                                  '<Not Available>'
                              )
                            )}
                          </Text>
                          <Text className="order-card-ref-number font-medium">
                            {`Order ${
                              orderItem?.orderMetaData?.refOrderNumber || 'N/A'
                            }`}
                          </Text>
                        </View>
                      </View>
                      <View
                        className="order-card-status-view"
                        style={{
                          backgroundColor: orderStyle.backgroundColor,
                        }}
                      >
                        <Text
                          style={{ color: orderStyle.text }}
                          className="order-card-status-view-text font-medium"
                        >
                          {getOrderStatus(orderItem?.status as string)}
                        </Text>
                      </View>
                    </View>
                    <Divider
                      dividerColor="#D9D9D9"
                      style={{ margin: '12px 0' }}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </View>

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
