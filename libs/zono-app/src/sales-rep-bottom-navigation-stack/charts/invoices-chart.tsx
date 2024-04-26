import { StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import React from 'react';
import moment from 'moment';
import {
  VictoryBar,
  VictoryChart,
  VictoryAxis,
  VictoryGroup,
  VictoryLabel,
  VictoryTheme,
} from 'victory-native';
import { colors, globalStyles } from '../../styles';
import { ChartLegend } from './commons';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import {
  checkIfDateIsOfCurrentYear,
  getChartDateLabel,
  getFormattedDate,
} from '../../helpers';
import { SalesInvoicesReportRes } from '@zonofi/seller-rtk-store';
import { LoadingChartView } from './commons/loading-chart-view';
import { EmptyChartView } from './commons/empty-chart-view';
import { isEmpty } from 'lodash';

interface Props {
  isLoading: boolean;
  data: SalesInvoicesReportRes;
}

const invoicesResponse = {
  invoicesRaised: 31,
  data: [
    {
      invoice_date_range: '13-04-2024 - 26-04-2024',
      invoicesRaised: 10,
    },
    {
      invoice_date_range: '14-04-2024 - 14-04-2024',
      invoicesRaised: 2,
    },
    {
      invoice_date_range: '15-04-2024 - 15-04-2024',
      invoicesRaised: 3,
    },
    {
      invoice_date_range: '16-04-2024 - 16-04-2024',
      invoicesRaised: 3,
    },
    {
      invoice_date_range: '17-04-2024 - 17-04-2024',
      invoicesRaised: 40,
    },
    {
      invoice_date_range: '18-04-2024 - 18-04-2024',
      invoicesRaised: 0,
    },
    {
      invoice_date_range: '19-04-2024 - 19-04-2024',
      invoicesRaised: 0,
    },
  ],
};

export const InvoicesBarChart: React.FC<Props> = ({ isLoading, data }) => {
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] =
    React.useState(true);

  const maxInvoice = isEmpty(data?.data)
    ? 0
    : Math.max(
        ...(data?.data.map((item) => Math.abs(item.invoicesRaised)) || [])
      );

  const chartData = React.useMemo(
    () =>
      data?.data.map((item) => {
        const dateRange = item.invoice_date_range.split(' - ');
        return {
          ...item,
          invoicesRaised: Math.abs(item.invoicesRaised),
          invoice_date_range: getChartDateLabel(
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
      boxFillColor: colors['lightTheme'].brandiesBlue,
      label: Strings.INVOICES_RAISED,
    },
  ];

  React.useEffect(() => {
    if (!isEmpty(data?.data)) {
      setIsAllDatesOfCurrentYear(
        data.data.every((item) => {
          const dateRange = item.invoice_date_range.split(' - ');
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
            {data?.invoicesRaised}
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
      {isLoading ? (
        <LoadingChartView />
      ) : maxInvoice <= 0 || chartData?.length === 0 ? (
        <EmptyChartView />
      ) : (
        <VictoryChart
          domainPadding={{ x: [20, 0] }}
          width={ACTUAL_WIDTH * 0.9}
          height={ACTUAL_HEIGHT * 0.35}
          domain={{ y: [0, maxInvoice] }}
          style={{ background: { fill: 'white' } }} // Set background to transparent
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.invoice_date_range)}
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
            crossAxis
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
            x="invoice_date_range"
            y="invoicesRaised"
            barWidth={15}
            style={{
              data: { fill: colors['lightTheme'].brandiesBlue },
            }}
            cornerRadius={{
              top: 6,
            }}
          />
        </VictoryChart>
      )}
      {!isLoading && maxInvoice > 0 && <ChartLegend data={chartLegendData} />}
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
