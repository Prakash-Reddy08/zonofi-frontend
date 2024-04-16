import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import moment from 'moment';
import {
  VictoryBar,
  VictoryChart,
  VictoryAxis,
  VictoryGroup,
  VictoryStack,
} from 'victory-native';
import { colors, globalStyles } from '../../styles';
import { ChartLegend } from './commons';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { getCalculatedAmount, getFormattedAmount } from '../../helpers';

interface Props {}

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
const headingData = [
  { label: 'Total Your Orders', value: 60 },
  { label: 'Total Customer Orders', value: 246 },
];

const paymentResponse = {
  summary: {
    totalPaymentsMaid: 60,
    cash: 2812345,
    cheque: 2900000,
    upi: 230222,
  },

  data: [
    {
      date: '03-01',
      cash: 15,
      cheque: 30,
      upi: 12,
    },
    {
      date: '03-02',
      cash: 15,
      cheque: 10,
      upi: 21,
    },
    {
      date: '03-03',
      cash: 15,
      cheque: 20,
      upi: 21,
    },
    {
      date: '03-04',
      cash: 15,
      cheque: 5,
      upi: 23,
    },
    {
      date: '03-05',
      cash: 15,
      cheque: 32,
      upi: 5,
    },
    {
      date: '03-06',
      cash: 15,
      cheque: 1,
      upi: 23,
    },
    {
      date: '03-07',
      cash: 15,
      cheque: 0,
      upi: 20,
    },
  ],
};

export const PaymentBarChart: React.FC<Props> = () => {
  const maxPayment = Math.max(
    ...paymentResponse.data.map((item) =>
      Math.max(item.cash + item.cheque + item.upi)
    )
  );

  const chartLegendData = [
    {
      boxFillColor: colors['lightTheme'].lightPurple,
      label: Strings.CASH,
    },
    {
      boxFillColor: colors['lightTheme'].orange,
      label: Strings.CHEQUE,
    },
    {
      boxFillColor: colors['lightTheme'].skyBlue,
      label: Strings.UPI,
    },
  ];

  const yformatTick = (value) => {
    return formatLargeNumber(value);
  };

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
            {paymentResponse.summary.totalPaymentsMaid}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.lineHeight18,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {Strings.PAYMENTS_MAID}
          </Text>
        </View>
        <View style={globalStyles.flexColumnAlFlexEnd}>
          <Text
            style={[globalStyles.ttHovesMedium12, globalStyles.lineHeight18]}
          >{`${Strings.CASH}: ₹${formatLargeNumber(
            paymentResponse.summary.cash
          )}`}</Text>
          <Text
            style={[globalStyles.ttHovesMedium12, globalStyles.lineHeight18]}
          >{`${Strings.CHEQUE}: ₹${formatLargeNumber(
            paymentResponse.summary.cheque
          )}`}</Text>
          <Text
            style={[globalStyles.ttHovesMedium12, globalStyles.lineHeight18]}
          >{`${Strings.UPI}: ₹${formatLargeNumber(
            paymentResponse.summary.upi
          )}`}</Text>
        </View>
      </View>
      <VictoryChart
        domainPadding={{ x: 10 }}
        width={ACTUAL_WIDTH * 0.9}
        height={ACTUAL_HEIGHT * 0.35}
        domain={{ y: [0, maxPayment] }}
        style={{ background: { fill: 'white' } }} // Set background to transparent
        // animate={{ duration: 500 }}
      >
        <VictoryAxis
          tickValues={paymentResponse.data.map((item) => item.date)}
          style={{
            axis: { stroke: colors['lightTheme'].background },
            tickLabels: {
              ...globalStyles.ttHovesMedium12,
              fill: styles.labels.color,
            },
          }}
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
        <VictoryStack>
          <VictoryBar
            data={paymentResponse.data}
            x="date"
            y="cash"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].lightPurple },
            }}
          />
          <VictoryBar
            data={paymentResponse.data}
            x="date"
            y="cheque"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].orange },
            }}
          />
          <VictoryBar
            data={paymentResponse.data}
            x="date"
            y="upi"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].skyBlue },
            }}
            cornerRadius={{
              top: 6,
            }}
          />
        </VictoryStack>
      </VictoryChart>
      <ChartLegend data={chartLegendData} />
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
