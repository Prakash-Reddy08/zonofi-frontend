import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import moment from 'moment';
import {
  VictoryBar,
  VictoryChart,
  VictoryAxis,
  VictoryGroup,
} from 'victory-native';
import { colors, globalStyles } from '../../styles';
import { ChartLegend } from './commons';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { SalesOrdersReportRes } from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { getFormattedDate } from '../../helpers';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {
  isLoading: boolean;
  data: SalesOrdersReportRes;
}

const mockData = {
  summary: { totalOrdersBySalesman: 20, totalOrderByCustomer: 30 },
  data: [
    {
      orderDate: 'Sun',
      noOfOrders: 15,
      TotalCustomerOrders: 32,
    },
    {
      orderDate: 'Mon',
      noOfOrders: 22,
      TotalCustomerOrders: 24,
    },
    {
      orderDate: 'Tues',
      noOfOrders: 20,
      TotalCustomerOrders: 15,
    },
    {
      orderDate: 'Wed',
      noOfOrders: 5,
      TotalCustomerOrders: 35,
    },
    {
      orderDate: 'Thur',
      noOfOrders: 0,
      TotalCustomerOrders: 0,
    },
    {
      orderDate: 'Frid',
      noOfOrders: 0,
      TotalCustomerOrders: 0,
    },
    {
      orderDate: 'Sat',
      yourOrders: 0,
      TotalCustomerOrders: 0,
    },
  ],
};

export const OrdersBarChart: React.FC<Props> = ({ isLoading, data }) => {
  const chartData = React.useMemo(() => {
    let tempData = [...(data?.data || [])];
    return (
      tempData
        .sort((a, b) => moment(a?.orderDate).diff(moment(b?.orderDate)))
        .map((item) => ({
          ...item,
          TotalCustomerOrders: Number(item.TotalCustomerOrders),
          orderDate:
            tempData.length > 6
              ? getFormattedDate(item.orderDate, 'short-simple')
                  .split(' ')
                  .join('\n')
              : getFormattedDate(item.orderDate, 'short-simple'),
        })) || []
    );
  }, [data]);

  const maxOrders =
    Math.max(
      ...(chartData.map((item) =>
        Math.max(item.noOfOrders, item.TotalCustomerOrders)
      ) || [])
    ) || 0;

  const headingData = React.useMemo(
    () => [
      {
        label: 'Total Your Orders',
        value: data?.summary?.totalOrdersBySalesman || 0,
      },
      {
        label: 'Total Customer Orders',
        value: data?.summary?.totalOrderByCustomer || 0,
      },
    ],
    [data?.summary]
  );

  const chartLegendData = [
    {
      boxFillColor: colors['lightTheme'].brandiesBlue,
      label: Strings.YOUR_ORDERS,
    },
    {
      boxFillColor: colors['lightTheme'].limeGreen,
      label: Strings.CUSTOMER_ORDERS,
    },
  ];
  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.width100,
          globalStyles.mV12,
        ]}
      >
        {headingData.map((data, index) => (
          <View key={index}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold24,
                globalStyles.lineHeight24,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {data.value}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.lineHeight18,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {data.label}
            </Text>
          </View>
        ))}
      </View>
      {isLoading ? (
        <ShimmerView
          height={ACTUAL_HEIGHT * 0.35}
          width={ACTUAL_WIDTH * 0.84}
          visible={false}
          shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
        />
      ) : chartData?.length === 0 ? (
        <View
          style={[
            globalStyles.flex1,
            globalStyles.flexColAlCenterJcCenter,
            globalStyles.pV24,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {Strings.NO_DATA_FOUND}
          </Text>
        </View>
      ) : (
        <VictoryChart
          domainPadding={{ x: [10, 0] }}
          width={ACTUAL_WIDTH * 0.9}
          height={ACTUAL_HEIGHT * 0.35}
          domain={{ y: [0, maxOrders] }}
          style={{ background: { fill: 'white' } }} // Set background to transparent
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.orderDate)}
            style={{
              axis: { stroke: colors['lightTheme'].background },
              tickLabels: {
                ...globalStyles.ttHovesMedium12,
                fill: styles.labels.color,
                // angle: 45,
              },
            }}
          />

          <VictoryAxis
            dependentAxis
            tickFormat={(t) => `${t}`}
            style={{
              grid: {
                stroke: colors['lightTheme'].background,
                strokeWidth: 1,
              },
              axis: { stroke: 'transparent' },
              ticks: { stroke: 'transparent' },
              tickLabels: {
                fill: styles.labels.color,
                ...globalStyles.ttHovesMedium12,
              },
            }}
          />
          <VictoryGroup offset={8}>
            <VictoryBar
              data={chartData}
              x="orderDate"
              y="noOfOrders"
              barWidth={15}
              style={{
                data: { fill: colors['lightTheme'].brandiesBlue },
              }}
              cornerRadius={{
                top: 6,
              }}
            />
            <VictoryBar
              data={chartData}
              x="orderDate"
              y="TotalCustomerOrders"
              barWidth={15}
              style={{
                data: { fill: colors['lightTheme'].limeGreen },
              }}
              cornerRadius={{
                top: 6,
              }}
              alignment="start"
            />
          </VictoryGroup>
        </VictoryChart>
      )}
      {!isLoading && <ChartLegend data={chartLegendData} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  labels: {
    color: '#8590A2',
  },
});
