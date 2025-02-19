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
import { InvoiceChartData } from '../../types';
import { Box } from './commons';
import { EmptyChartView } from './commons/empty-chart-view';
import { LoadingChartView } from './commons/loading-chart-view';
import { Text } from '../../common';
import { Strings } from '../../locales';

interface Props {
  data: InvoiceChartData;
}

export const InvoicesBarChart: React.FC<Props> = ({ data }) => {
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] =
    React.useState(true);

  const maxInvoice = isEmpty(data?.data)
    ? 0
    : Math.max(
        ...(data?.data.map((item) => Math.abs(item.invoicesRaised)) || [])
      );

  const chartData = React.useMemo(
    () =>
      data?.data?.map((item) => {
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
        globalStyles.flex1,
        globalStyles.mT18,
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
            {data?.invoicesRaised || '0'}
          </Text>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            <Box fillColor={colors['lightTheme'].brandiesBlue} size={10} />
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
      </View>
      {data?.isLoading ? (
        <LoadingChartView />
      ) : maxInvoice <= 0 || chartData?.length === 0 ? (
        <EmptyChartView />
      ) : (
        <VictoryChart
          domainPadding={{ x: [20, 0] }}
          width={ACTUAL_WIDTH * 0.9}
          height={ACTUAL_HEIGHT * 0.4}
          domain={{ y: [0, maxInvoice] }}
          style={{ background: { fill: 'white' } }} // Set background to transparent
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.invoice_date_range)}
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
                fill: colors['lightTheme'].textPrimaryGrey,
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
    </View>
  );
};
