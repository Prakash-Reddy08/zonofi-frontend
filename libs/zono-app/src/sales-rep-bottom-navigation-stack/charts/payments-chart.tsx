import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import moment from 'moment';
import {
  VictoryBar,
  VictoryChart,
  VictoryAxis,
  VictoryGroup,
  VictoryStack,
  VictoryLabel,
} from 'victory-native';
import { colors, globalStyles } from '../../styles';
import { ChartLegend } from './commons';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import {
  checkIfDateIsOfCurrentYear,
  getCalculatedAmount,
  getChartDateLabel,
  getFormattedAmount,
  getFormattedDate,
} from '../../helpers';
import { SalesPaymentsReportRes } from '@zonofi/seller-rtk-store';
import { LoadingChartView } from './commons/loading-chart-view';
import { EmptyChartView } from './commons/empty-chart-view';
import { isEmpty } from 'lodash';

interface Props {
  isLoading: boolean;
  data: SalesPaymentsReportRes;
}

function formatLargeNumber(num: number) {
  const suffixes = ['', 'k', 'm', 'b', 't']; // Add more suffixes as needed
  if (num < 100) {
    return num.toString();
  } else {
    const suffixNum = Math.floor(('' + num).length / 3);
    let shortValue: number | string = parseFloat(
      (suffixNum !== 0 ? num / Math.pow(1000, suffixNum) : num).toPrecision(2)
    );
    if (shortValue % 1 !== 0) {
      shortValue = shortValue.toFixed(2).replace(/\.?0+$/, ''); // Remove trailing zeros
    }
    return shortValue + suffixes[suffixNum];
  }
}

const paymentResponse = {
  paymentsMaid: -18655,
  data: [
    {
      payments_date_range: '31-08-2023 - 04-09-2023',
      paymentsMaid: 0,
    },
    {
      payments_date_range: '05-09-2023 - 09-09-2023',
      paymentsMaid: -16817,
    },
    {
      payments_date_range: '10-09-2023 - 14-09-2023',
      paymentsMaid: -1838,
    },
    {
      payments_date_range: '15-09-2023 - 19-09-2023',
      paymentsMaid: 0,
    },
    {
      payments_date_range: '20-09-2023 - 24-09-2023',
      paymentsMaid: 0,
    },
    {
      payments_date_range: '25-09-2023 - 29-09-2023',
      paymentsMaid: 0,
    },
  ],
};

export const PaymentBarChart: React.FC<Props> = ({ isLoading, data }) => {
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] =
    React.useState(true);

  const maxPayment = isEmpty(data?.data)
    ? 0
    : Math.max(
        ...(data?.data.map((item) => Math.abs(item.paymentsMaid)) || [])
      );

  const chartData = React.useMemo(
    () =>
      data?.data.map((item) => {
        const dateRange = item.payments_date_range.split(' - ');
        return {
          ...item,
          payments_date_range: getChartDateLabel(
            dateRange[0],
            dateRange[1],
            'DD-MM-YYYY',
            isAllDatesOfCurrentYear
          ),
        };
      }) || [],
    [data?.data, isAllDatesOfCurrentYear]
  );

  const chartLegendData = [
    {
      boxFillColor: colors['lightTheme'].lightPurple,
      label: Strings.PAYMENTS_MADE,
    },
  ];

  const yformatTick = (value) => {
    return formatLargeNumber(value);
  };

  React.useEffect(() => {
    if (!isEmpty(data?.data)) {
      setIsAllDatesOfCurrentYear(
        data?.data.every((item) => {
          const dateRange = item.payments_date_range.split(' - ');
          return (
            checkIfDateIsOfCurrentYear(dateRange[0]) ||
            checkIfDateIsOfCurrentYear(dateRange[1])
          );
        })
      );
    }
  }, [data?.data]);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.width100]}
      >
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold24,
              globalStyles.lineHeight24,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {getFormattedAmount(data?.paymentsMade || 0)}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.lineHeight18,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {Strings.PAYMENTS_MADE}
          </Text>
        </View>
      </View>
      {isLoading ? (
        <LoadingChartView />
      ) : maxPayment <= 0 || chartData?.length === 0 ? (
        <EmptyChartView />
      ) : (
        <VictoryChart
          domainPadding={{ x: 10 }}
          width={ACTUAL_WIDTH * 0.9}
          height={ACTUAL_HEIGHT * 0.35}
          domain={{ y: [0, maxPayment] }}
          style={{ background: { fill: 'white' } }} // Set background to transparent
          // animate={{ duration: 500 }}
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.payments_date_range)}
            style={{
              axis: { stroke: colors['lightTheme'].background },
              tickLabels: {
                ...globalStyles.ttHovesMedium12,
                fill: styles.labels.color,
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
            tickFormat={yformatTick}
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
          <VictoryBar
            data={chartData}
            x="payments_date_range"
            y="paymentsMaid"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].lightPurple },
            }}
            cornerRadius={{
              top: 6,
            }}
          />
        </VictoryChart>
      )}
      {!isLoading && maxPayment > 0 && <ChartLegend data={chartLegendData} />}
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
