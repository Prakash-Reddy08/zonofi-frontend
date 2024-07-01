import {
  getUserData,
  useAppSelector,
  useGetSalesInvoicesReportMutation,
  useGetSalesOrdersReportMutation,
  useGetSalesPaymentsReportMutation,
  useReceivedOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import {
  NavigationState,
  SceneMap,
  SceneRendererProps,
  TabView,
} from 'react-native-tab-view';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { InvoicesBarChart, OrdersBarChart, PaymentBarChart } from './charts';
import { SalesChartHeader } from './sales-chart-header';
import { DateRange } from '../types';

interface Props {
  dateRange: DateRange;
  isRefetch: boolean;
}

export const AllCustomersChartCard: React.FC<Props> = ({
  dateRange,
  isRefetch,
}) => {
  const [fetchSalesOrderReport, salesOrdersReportRes] =
    useGetSalesOrdersReportMutation();
  const [fetchReceivedOrders, receivedOrdersRes] =
    useReceivedOrdersReportMutation();
  const [fetchSalesInvoicesReport, salesInvoicesReportRes] =
    useGetSalesInvoicesReportMutation();
  const [fetchPaymentsOrderReport, salesPaymentsReportRes] =
    useGetSalesPaymentsReportMutation();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.PAYMENTS },
    { key: 'third', title: Strings.INVOICES },
  ]);

  const FirstRoute = React.useCallback(
    () => (
      <OrdersBarChart
        key="first"
        isLoading={receivedOrdersRes.isLoading}
        data={receivedOrdersRes?.data}
      />
    ),
    [receivedOrdersRes]
  );
  const SecondRoute = React.useCallback(
    () => (
      <PaymentBarChart
        key="second"
        isLoading={salesPaymentsReportRes.isLoading}
        data={salesPaymentsReportRes?.data}
      />
    ),
    [salesPaymentsReportRes]
  );
  const ThirdRoute = React.useCallback(
    () => (
      <InvoicesBarChart
        key="third"
        isLoading={salesInvoicesReportRes.isLoading}
        data={salesInvoicesReportRes?.data}
      />
    ),
    [salesInvoicesReportRes]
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
      teamMemberId,
      sellerWorkspaceId,
    };
    fetchReceivedOrders({ ...payload, viewField: 'count' });
    fetchSalesOrderReport(payload);
    fetchSalesInvoicesReport(payload);
    fetchPaymentsOrderReport(payload);
  };

  React.useEffect(() => {
    getData();
  }, [dateRange]);

  React.useEffect(() => {
    getData();
  }, [isRefetch]);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd16,
        globalStyles.gap16,
        globalStyles.pH20,
        globalStyles.pT18,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <SalesChartHeader headerText={Strings.ALL_CUSTOMER} />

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
            globalStyles.lineHeight18,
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
