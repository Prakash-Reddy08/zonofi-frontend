import React from 'react';
import { StyleSheet, View } from 'react-native';
import {
  DateRangeInString,
  InviteUserType,
  InvoiceChartData,
  OrderChartData,
  PaymentsChartData,
} from '../types';
import { Text } from '../common';
import {
  getUserData,
  useAppSelector,
  useDailyInvoicesReportMutation,
  useDailyPaymentsReportMutation,
  useGetLoggedInUserType,
  useGetSalesInvoicesReportMutation,
  useGetSalesOrdersReportMutation,
  useGetSalesPaymentsReportMutation,
  useReceivedOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import {
  NavigationState,
  SceneMap,
  SceneRendererProps,
  TabView,
} from 'react-native-tab-view';
import { ACTUAL_HEIGHT } from '../constants';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { InvoicesBarChart, OrdersBarChart, PaymentBarChart } from './charts';
import { Strings } from '../locales';

interface Props {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

export const AllCustomersChartCard: React.FC<Props> = ({
  dateRange,
  isRefetch,
}) => {
  // sales apis
  const [fetchSalesOrderReport, salesOrdersReportRes] =
    useGetSalesOrdersReportMutation();
  const [fetchSalesInvoicesReport, salesInvoicesReportRes] =
    useGetSalesInvoicesReportMutation();
  const [fetchPaymentsOrderReport, salesPaymentsReportRes] =
    useGetSalesPaymentsReportMutation();

  // principal apis
  const [fetchReceivedOrders, receivedOrdersRes] =
    useReceivedOrdersReportMutation();
  const [fetchDailyPayments, dailyPaymentsRes] =
    useDailyPaymentsReportMutation();
  const [fetchDailyInvoices, dailyInvoicesRes] =
    useDailyInvoicesReportMutation();

  // local or store data
  const loggedInUser = useGetLoggedInUserType();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.PAYMENTS },
    { key: 'third', title: Strings.INVOICES },
  ]);

  const getOrderData = React.useCallback((): OrderChartData => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: salesOrdersReportRes.isLoading,
        isError: salesOrdersReportRes.isError,
        data:
          salesOrdersReportRes?.data?.map((item) => ({
            order_date_range: item.order_date_range,
            cfaOrderCount: 0,
            customerOrderCount: item.totalOrderByCustomer,
            salesmenOrdersCount: item.totalOrdersBySalesman,
          })) || [],
      };
    }

    return {
      isLoading: receivedOrdersRes.isLoading,
      isError: receivedOrdersRes.isError,
      data: receivedOrdersRes?.data?.data,
    };
  }, [salesOrdersReportRes, receivedOrdersRes]);

  const getPaymentData = React.useCallback((): PaymentsChartData => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: salesPaymentsReportRes.isLoading,
        isError: salesPaymentsReportRes.isError,
        paymentsMade: Number(salesPaymentsReportRes.data?.paymentsMade),
        data: salesPaymentsReportRes.data?.data,
      };
    } else {
      return {
        isLoading: dailyPaymentsRes.isLoading,
        isError: dailyPaymentsRes.isError,
        paymentsMade: Number(dailyPaymentsRes.data?.paymentCount),
        data: dailyPaymentsRes.data?.data?.map((item) => ({
          payments_date_range: item.payment_date_range,
          paymentsMade: item.paymentCount,
        })),
      };
    }
  }, [dailyPaymentsRes, salesPaymentsReportRes]);

  const getInvoiceData = React.useCallback((): InvoiceChartData => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: salesInvoicesReportRes.isLoading,
        isError: salesInvoicesReportRes.isError,
        invoicesRaised: Number(salesInvoicesReportRes.data?.invoicesRaised),
        data: salesInvoicesReportRes.data?.data,
      };
    } else {
      return {
        isLoading: dailyInvoicesRes.isLoading,
        isError: dailyInvoicesRes.isError,
        invoicesRaised: Number(dailyInvoicesRes.data?.invoiceCount),
        data: dailyInvoicesRes.data?.data?.map((item) => ({
          invoice_date_range: item.invoice_date_range,
          invoicesRaised: item.invoiceCount,
        })),
      };
    }
  }, [salesInvoicesReportRes, dailyInvoicesRes]);

  const FirstRoute = React.useCallback(
    () => <OrdersBarChart key="first" data={getOrderData()} />,
    [getOrderData]
  );
  const SecondRoute = React.useCallback(
    () => <PaymentBarChart key="second" data={getPaymentData()} />,
    [getPaymentData]
  );
  const ThirdRoute = React.useCallback(
    () => <InvoicesBarChart key="third" data={getInvoiceData()} />,
    [getInvoiceData]
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
    third: ThirdRoute,
  });

  const getData = () => {
    const payload = {
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: String(teamMemberId),
      sellerWorkspaceId: String(sellerWorkspaceId),
    };
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      fetchSalesOrderReport(payload);
      fetchSalesInvoicesReport(payload);
      fetchPaymentsOrderReport(payload);
    } else {
      fetchReceivedOrders({ ...payload, viewField: 'count' });
      fetchDailyPayments(payload);
      fetchDailyInvoices(payload);
    }
  };

  React.useEffect(() => {
    getData();
  }, [dateRange]);

  React.useEffect(() => {
    if (isRefetch) {
      getData();
    }
  }, [isRefetch]);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd16,
        globalStyles.gap16,
        globalStyles.pH20,
        globalStyles.pT18,
        globalStyles.mH16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <SalesChartHeader headerText={Strings.SUMMARY} dateRange={dateRange} />
      <TabView
        renderTabBar={(props) => <TabBar {...props} />}
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        // onLayout={onLayoutChange}
        style={[
          globalStyles.flex1,
          {
            height: ACTUAL_HEIGHT * 0.5,
          },
        ]}
      />
    </View>
  );
};

type TabBarProps = SceneRendererProps & {
  navigationState: NavigationState<any>;
};

const TabBar: React.FC<TabBarProps> = (props) => {
  const tabBarData = [
    {
      headerText: Strings.ORDERS,
      route: 'first',
    },
    {
      headerText: Strings.PAYMENTS,
      route: 'second',
    },
    {
      headerText: Strings.INVOICES,
      route: 'third',
    },
  ];

  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      {tabBarData.map((item, index) => (
        <Text
          key={item.route}
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.textAlignCenter,
            index === 0 && styles.borderLeftRadius,
            index === 2 && styles.borderRightRadius,
            props.navigationState.index === index
              ? styles.selectedTab
              : styles.tab,
          ]}
          onPress={() => props.jumpTo(item.route)}
        >
          {item.headerText}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'green',
  },
  labels: {
    color: '#8590A2',
  },
  selectedTab: {
    backgroundColor: '#000000',
    color: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 6,
    textAlign: 'center',
    alignSelf: 'center',
  },
  tab: {
    color: colors['lightTheme'].textPrimaryGrey,
    paddingHorizontal: 16,
    paddingVertical: 4,
    backgroundColor: colors['lightTheme'].background,
  },
  borderLeftRadius: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  borderRightRadius: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
});
