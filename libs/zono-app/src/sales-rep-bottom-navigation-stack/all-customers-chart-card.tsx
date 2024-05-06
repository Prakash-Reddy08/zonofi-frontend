import {
  getUserData,
  useAppSelector,
  useGetSalesInvoicesReportMutation,
  useGetSalesOrdersReportMutation,
  useGetSalesPaymentsReportMutation,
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
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { InvoicesBarChart, OrdersBarChart, PaymentBarChart } from './charts';
import { SalesChartHeader } from './sales-chart-header';

interface Props {}

export const AllCustomersChartCard: React.FC<Props> = () => {
  const [fetchSalesOrderReport, salesOrdersReportRes] =
    useGetSalesOrdersReportMutation();
  const [fetchSalesInvoicesReport, salesInvoicesReportRes] =
    useGetSalesInvoicesReportMutation();
  const [fetchPaymentsOrderReport, salesPaymentsReportRes] =
    useGetSalesPaymentsReportMutation();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('week').toString(),
    endDate: moment().endOf('day').toString(),
  });
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.PAYMENTS },
    { key: 'third', title: Strings.INVOICES },
  ]);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const onOpenDatePicker = React.useCallback(() => {
    setOpenDateRange(true);
  }, [setOpenDateRange]);

  const FirstRoute = React.useCallback(
    () => (
      <OrdersBarChart
        key="first"
        isLoading={
          salesOrdersReportRes.isLoading || salesOrdersReportRes.isError
        }
        data={salesOrdersReportRes?.data}
      />
    ),
    [salesOrdersReportRes]
  );
  const SecondRoute = React.useCallback(
    () => (
      <PaymentBarChart
        key="second"
        isLoading={
          salesPaymentsReportRes.isLoading || salesPaymentsReportRes.isError
        }
        data={salesPaymentsReportRes?.data}
      />
    ),
    [salesPaymentsReportRes]
  );
  const ThirdRoute = React.useCallback(
    () => (
      <InvoicesBarChart
        key="third"
        isLoading={
          salesInvoicesReportRes.isLoading || salesInvoicesReportRes.isError
        }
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

  React.useEffect(() => {
    const payload = {
      startDate: moment(dateRange.startDate).format().toString(),
      endDate: moment(dateRange.endDate).format().toString(),
      teamMemberId,
      sellerWorkspaceId,
    };

    fetchSalesOrderReport({
      startDate: moment(dateRange.startDate).format('DD-MM-YYYY'),
      endDate: moment(dateRange.endDate).format('DD-MM-YYYY'),
      teamMemberId,
      sellerWorkspaceId,
    });

    fetchSalesInvoicesReport(payload);
    fetchPaymentsOrderReport(payload);
  }, [dateRange]);

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.borderRd16,
        globalStyles.gap16,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <SalesChartHeader
        headerText={Strings.ALL_CUSTOMERS}
        datePicker={{
          startDate: dateRange.startDate,
          endDate: dateRange.endDate,
          onOpenDatePicker,
          openDateRange,
          onConfirm,
          onDismiss,
        }}
      />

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
