import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import moment from 'moment';
import {
  VictoryBar,
  VictoryChart,
  VictoryAxis,
  VictoryGroup,
  VictoryLabel,
} from 'victory-native';
import { colors, globalStyles } from '../../styles';
import { ChartLegend } from './commons';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { SalesOrdersReportRes } from '@zonofi/seller-rtk-store';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {
  checkIfDateIsOfCurrentYear,
  getChartDateLabel,
  getFormattedDate,
} from '../../helpers';
import { EmptyChartView } from './commons/empty-chart-view';
import { LoadingChartView } from './commons/loading-chart-view';
import { isEmpty, sumBy } from 'lodash';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {
  isLoading: boolean;
  data: SalesOrdersReportRes;
}

const mockData = [
  {
    order_date_range: '14-04-2024 - 14-04-2024',
    totalOrdersBySalesman: 0,
    totalOrderByCustomer: 0,
  },
  {
    order_date_range: '15-04-2024 - 15-04-2024',
    totalOrdersBySalesman: 3,
    totalOrderByCustomer: 5,
  },
  {
    order_date_range: '16-04-2024 - 16-04-2024',
    totalOrdersBySalesman: 9,
    totalOrderByCustomer: 11,
  },
  {
    order_date_range: '17-04-2024 - 17-04-2024',
    totalOrdersBySalesman: 5,
    totalOrderByCustomer: 8,
  },
  {
    order_date_range: '18-04-2024 - 18-04-2024',
    totalOrdersBySalesman: 2,
    totalOrderByCustomer: 6,
  },
  {
    order_date_range: '19-04-2024 - 19-04-2024',
    totalOrdersBySalesman: 0,
    totalOrderByCustomer: 4,
  },
];

export const OrdersBarChart: React.FC<Props> = ({ isLoading, data }) => {
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] =
    React.useState(true);
  const orderSummary = React.useMemo(
    () => ({
      totalOrdersBySalesman: sumBy(data, 'totalOrdersBySalesman') || 0,
      totalOrderByCustomer: sumBy(data, 'totalOrderByCustomer') || 0,
    }),
    [data]
  );
  const chartData = React.useMemo(
    () =>
      data?.map((item) => {
        const dateRange = item.order_date_range.split(' - ');
        return {
          ...item,
          order_date_range: getChartDateLabel(
            dateRange[0],
            dateRange[1],
            'DD-MM-YYYY',
            isAllDatesOfCurrentYear
          ),
        };
      }) || [],
    [data, isAllDatesOfCurrentYear]
  );

  const maxOrders = isEmpty(chartData)
    ? 0
    : Math.max(
        ...chartData.map((item) =>
          Math.max(item.totalOrdersBySalesman, item.totalOrderByCustomer)
        )
      );

  const headingData = React.useMemo(
    () => [
      {
        label: 'Total Your Orders',
        value: orderSummary.totalOrdersBySalesman,
      },
      {
        label: 'Total Customer Orders',
        value: orderSummary.totalOrderByCustomer,
      },
    ],
    [data]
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

  React.useEffect(() => {
    if (!isEmpty(data)) {
      setIsAllDatesOfCurrentYear(
        data.every((item) => {
          const dateRange = item.order_date_range.split(' - ');
          return (
            checkIfDateIsOfCurrentYear(dateRange[0]) ||
            checkIfDateIsOfCurrentYear(dateRange[1])
          );
        })
      );
    }
  }, [data]);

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
        <LoadingChartView />
      ) : maxOrders <= 0 || chartData?.length === 0 ? (
        <EmptyChartView />
      ) : (
        <VictoryChart
          domainPadding={{ x: [10, 0] }}
          width={ACTUAL_WIDTH * 0.9}
          height={ACTUAL_HEIGHT * 0.35}
          domain={{ y: [0, maxOrders] }}
          style={{ background: { fill: 'white' } }} // Set background to transparent
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.order_date_range)}
            style={{
              axis: { stroke: colors['lightTheme'].background },
              tickLabels: {
                ...globalStyles.ttHovesMedium12,
                fill: styles.labels.color,
                // angle: 45,
              },
            }}
            tickLabelComponent={
              <VictoryLabel
                textAnchor="middle"
                verticalAnchor="start"
                // since date string will be long for different year, so there should be tilted date label,
                // otherwise it will collide with other labels
                angle={isAllDatesOfCurrentYear ? 0 : 45}
                dx={isAllDatesOfCurrentYear ? 0 : 10}
              />
            }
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
              x="order_date_range"
              y="totalOrdersBySalesman"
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
              x="order_date_range"
              y="totalOrderByCustomer"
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
      {!isLoading && maxOrders > 0 && <ChartLegend data={chartLegendData} />}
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
