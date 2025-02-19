import { isEmpty } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryLabel,
} from 'victory-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { checkIfDateIsOfCurrentYear, getChartDateLabel } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { PaymentsChartData } from '../../types';
import { Box } from './commons';
import { EmptyChartView } from './commons/empty-chart-view';
import { LoadingChartView } from './commons/loading-chart-view';
import { Text } from '../../common';
import { Strings } from '../../locales';
interface Props {
  data: PaymentsChartData;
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

export const PaymentBarChart: React.FC<Props> = ({ data }) => {
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] =
    React.useState(true);

  const maxPayment = isEmpty(data?.data)
    ? 0
    : Math.max(
        ...(data?.data.map((item) => Math.abs(item.paymentsMade)) || [])
      );

  const chartData = React.useMemo(
    () =>
      data?.data?.map((item) => {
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
        globalStyles.flex1,
        globalStyles.pT18,
        globalStyles.flexColAlCenterJcCenter,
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
            {data?.paymentsMade || 0}
          </Text>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            <Box fillColor={colors['lightTheme'].lightPurple} size={10} />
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
      </View>
      {data?.isLoading ? (
        <LoadingChartView />
      ) : maxPayment <= 0 || chartData?.length === 0 ? (
        <EmptyChartView />
      ) : (
        <VictoryChart
          domainPadding={{ x: 10 }}
          width={ACTUAL_WIDTH * 0.9}
          height={ACTUAL_HEIGHT * 0.4}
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
                fill: colors['lightTheme'].textPrimaryGrey,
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
                fill: colors['lightTheme'].textPrimaryGrey,
                ...globalStyles.ttHovesMedium12,
              },
            }}
          />
          <VictoryBar
            data={chartData}
            x="payments_date_range"
            y="paymentsMade"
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
    </View>
  );
};
