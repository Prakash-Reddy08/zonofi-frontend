import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import moment from 'moment';
import { VictoryBar, VictoryChart, VictoryAxis, VictoryGroup } from 'victory-native';
import { colors, globalStyles } from '../../styles';
import { ChartLegend } from './commons';
import { Strings } from '../../constants';

interface Props {}

const headingData = [
  { label: 'Total Your Orders', value: 60 },
  { label: 'Total Customer Orders', value: 246 },
];

const mockData = [
  {
    x: 'Sun',
    yourOrders: 15,
    customerOrders: 32,
  },
  {
    x: 'Mon',
    yourOrders: 22,
    customerOrders: 24,
  },
  {
    x: 'Tues',
    yourOrders: 20,
    customerOrders: 15,
  },
  {
    x: 'Wed',
    yourOrders: 5,
    customerOrders: 35,
  },
  {
    x: 'Thur',
    yourOrders: 0,
    customerOrders: 0,
  },
  {
    x: 'Frid',
    yourOrders: 0,
    customerOrders: 0,
  },
  {
    x: 'Sat',
    yourOrders: 0,
    customerOrders: 0,
  },
];

export const OrdersBarChart: React.FC<Props> = () => {
  const maxOrders = Math.max(
    ...mockData.map((item) => Math.max(item.yourOrders, item.customerOrders))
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
        domainPadding={{ x: 10 }}
        width={400}
        height={300}
        domain={{ y: [0, maxOrders] }}
        style={{ background: { fill: 'white' } }} // Set background to transparent
      >
        <VictoryAxis
          tickValues={mockData.map((item) => item.x)}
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
        <VictoryGroup offset={8}>
          <VictoryBar
            data={mockData}
            x="x"
            y="yourOrders"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].brandiesBlue },
            }}
            cornerRadius={{
              top: 6,
            }}
          />
          <VictoryBar
            data={mockData}
            x="x"
            y="customerOrders"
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
