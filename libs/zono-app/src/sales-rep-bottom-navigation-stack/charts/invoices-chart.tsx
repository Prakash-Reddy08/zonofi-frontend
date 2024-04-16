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
import { getFormattedDate } from '../../helpers';

interface Props {}

const invoicesResponse = {
  summary: {
    totalInvoicesRaised: 1300,
  },
  data: [
    {
      date: '2024-03-01',
      invoices: 10,
    },
    {
      date: '2024-03-02',
      invoices: 10,
    },
    {
      date: '2024-03-03',
      invoices: 10,
    },
    {
      date: '2024-03-04',
      invoices: 10,
    },
    {
      date: '2024-03-05',
      invoices: 10,
    },
    {
      date: '2024-03-06',
      invoices: 20,
    },
    {
      date: '2024-03-07',
      invoices: 60,
    },
  ],
};

export const InvoicesBarChart: React.FC<Props> = () => {
  const maxInvoice = Math.max(
    ...invoicesResponse.data.map((item) => item.invoices)
  );

  const chartData = invoicesResponse?.data?.map((item) => ({
    ...item,
    date: moment(item.date).format('DD-MM').toString(),
  }));

  const chartLegendData = [
    {
      boxFillColor: colors['lightTheme'].brandiesBlue,
      label: Strings.INVOICES_RAISED,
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
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold24,
              globalStyles.lineHeight24,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {invoicesResponse.summary.totalInvoicesRaised}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.lineHeight18,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {Strings.INVOICES_RAISED}
          </Text>
        </View>
      </View>
      <VictoryChart
        domainPadding={{ x: [10, 0] }}
        width={ACTUAL_WIDTH * 0.9}
        height={ACTUAL_HEIGHT * 0.35}
        domain={{ y: [0, maxInvoice] }}
        style={{ background: { fill: 'white' } }} // Set background to transparent
      >
        <VictoryAxis
          tickValues={chartData.map((item) => item.date)}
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
        <VictoryBar
          data={chartData}
          x="date"
          y="invoices"
          barWidth={15}
          style={{
            data: { fill: colors['lightTheme'].brandiesBlue },
          }}
          cornerRadius={{
            top: 6,
          }}
        />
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
