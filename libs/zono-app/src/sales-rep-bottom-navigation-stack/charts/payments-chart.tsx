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
import { Strings } from '../../constants';

interface Props {}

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
      cheque: 32,
      upi: 230222,
    },
    {
      date: '03-02',
      cash: 15,
      cheque: 32,
      upi: 230222,
    },
    {
      date: '03-03',
      cash: 15,
      cheque: 32,
      upi: 230222,
    },
    {
      date: '03-04',
      cash: 15,
      cheque: 32,
      upi: 230222,
    },
    {
      date: '03-05',
      cash: 15,
      cheque: 32,
      upi: 230222,
    },
    {
      date: '03-06',
      cash: 15,
      cheque: 32,
      upi: 230222,
    },
    {
      date: '03-07',
      cash: 15,
      cheque: 32,
      upi: 230222,
    },
  ],
};

export const PaymentBarChart: React.FC<Props> = () => {
  const maxPayment = Math.max(
    ...paymentResponse.data.map((item) =>
      Math.max(item.cash, item.cheque, item.upi)
    )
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
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.width100]}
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
      <VictoryChart
        domainPadding={{ x: 0 }}
        width={400}
        height={300}
        domain={{ y: [0, maxPayment] }}
        style={{ background: { fill: 'white' } }} // Set background to transparent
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
        <VictoryStack colorScale={'qualitative'}>
          <VictoryBar
            data={paymentResponse.data}
            x="x"
            y="cash"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].brandiesBlue },
            }}
            // cornerRadius={{
            //   top: 6,
            // }}
          />
          <VictoryBar
            data={paymentResponse.data}
            x="x"
            y="cheque"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].limeGreen },
            }}
            cornerRadius={{
              top: 6,
            }}

            // alignment="start"
          />
          <VictoryBar
            data={paymentResponse.data}
            x="x"
            y="upi"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].limeGreen },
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
