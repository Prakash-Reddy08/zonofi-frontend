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
  DailyInvoicesReportResponse,
  DailyPaymentsReportResponse,
  ReceivedOrdersReportResponse,
  SalesInvoicesReportRes,
  SalesOrdersReportRes,
  SalesPaymentsReportRes,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  NavigationState,
  SceneMap,
  SceneRendererProps,
  TabView,
} from 'react-native-tab-view';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { InvoicesBarChart, OrdersBarChart, PaymentBarChart } from './charts';

interface AllCustomersChartCardProps {
  dateRange: DateRangeInString;
  receivedOrdersReport?: ReceivedOrdersReportResponse[];
  dailyPaymentsReport?: DailyPaymentsReportResponse;
  dailyInvoicesReport?: DailyInvoicesReportResponse;
  isLoading?: boolean;
  salesOrderReport?: SalesOrdersReportRes;
  salesInvoicesReport?: SalesInvoicesReportRes;
  paymentsOrderReport?: SalesPaymentsReportRes;
}

export const AllCustomersChartCard: React.FC<AllCustomersChartCardProps> = ({
  dateRange,
  receivedOrdersReport,
  dailyPaymentsReport,
  dailyInvoicesReport,
  isLoading,
  salesOrderReport,
  salesInvoicesReport,
  paymentsOrderReport,
}) => {

  // local or store data
  const loggedInUser = useGetLoggedInUserType();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.PAYMENTS },
    { key: 'third', title: Strings.INVOICES },
  ]);

  const getOrderData = React.useCallback((): OrderChartData => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: Boolean(isLoading),
        data:
          salesOrderReport?.map((item) => ({
            order_date_range: item.order_date_range,
            cfaOrderCount: 0,
            customerOrderCount: item.totalOrderByCustomer,
            salesmenOrdersCount: item.totalOrdersBySalesman,
          })) || [],
      };
    }

    return {
      isLoading: Boolean(isLoading),
      data: receivedOrdersReport,
    };
  }, [salesOrderReport, receivedOrdersReport]);

  const getPaymentData = React.useCallback((): PaymentsChartData => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: Boolean(isLoading),
        paymentsMade: Number(paymentsOrderReport?.paymentsMade),
        data: paymentsOrderReport?.data,
      };
    } else {
      return {
        isLoading: Boolean(isLoading),
        paymentsMade: Number(dailyPaymentsReport?.paymentCount),
        data: dailyPaymentsReport?.data?.map((item) => ({
          payments_date_range: item.payment_date_range,
          paymentsMade: item.paymentCount,
        })),
      };
    }
  }, [dailyPaymentsReport, paymentsOrderReport]);

  const getInvoiceData = React.useCallback((): InvoiceChartData => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: Boolean(isLoading),
        invoicesRaised: Number(salesInvoicesReport?.invoicesRaised),
        data: salesInvoicesReport?.data,
      };
    } else {
      return {
        isLoading: Boolean(isLoading),
        invoicesRaised: Number(dailyInvoicesReport?.invoiceCount),
        data: dailyInvoicesReport?.data?.map((item) => ({
          invoice_date_range: item.invoice_date_range,
          invoicesRaised: item.invoiceCount,
        })),
      };
    }
  }, [salesInvoicesReport, dailyInvoicesReport]);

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
