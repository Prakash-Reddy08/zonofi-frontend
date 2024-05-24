import React, { useContext, useEffect, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
} from 'victory';
import {
  getUserData,
  useAppSelector,
  useGetSalesPaymentsReportMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { getChartDateLabel } from './helpers';
import moment from 'moment';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';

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

export const PaymentsChart: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const [fetchPaymentsOrderReport, salesPaymentsReportRes] =
    useGetSalesPaymentsReportMutation();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);

  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const maxPayment = isEmpty(salesPaymentsReportRes?.data)
    ? 0
    : Math.max(
        ...(salesPaymentsReportRes?.data?.data?.map((item) =>
          Math.abs(item.paymentsMade)
        ) || [])
      );

  const chartData = React.useMemo(
    () =>
      salesPaymentsReportRes?.data?.data?.map((item) => {
        const dateRange = item?.payments_date_range?.split(' - ');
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
    [salesPaymentsReportRes?.data, isAllDatesOfCurrentYear]
  );

  const yformatTick = (value) => {
    return formatLargeNumber(value);
  };

  const chartLegendData = [
    {
      boxFillColor: '#8C3CFF',
      label: 'Payments Made',
    },
  ];

  useEffect(() => {
    fetchPaymentsOrderReport({
      startDate: moment(new Date().setDate(new Date().getDate() - 10))
        .format()
        .toString(),
      endDate: moment(new Date()).format().toString(),
      teamMemberId,
      sellerWorkspaceId,
      allowCache: true,
    });
  }, []);

  return (
    <HomeCard title="Payments">
      {salesPaymentsReportRes?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : salesPaymentsReportRes?.isError ||
        salesPaymentsReportRes?.data?.data?.length === 0 ? (
        <span
          className="daily-sales-no-data"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <VictoryChart
          domainPadding={{ x: 10 }}
          domain={{ y: [0, maxPayment] }}
          style={{ background: { fill: 'white' } }} // Set background to transparent
          // animate={{ duration: 500 }}
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.payments_date_range)}
            style={{
              axis: { stroke: '#F4F5F7' },
              tickLabels: {
                fill: '#8590A2',
                fontSize: 12,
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
                stroke: '#F4F5F7',
                strokeWidth: 1,
              },
              axis: { stroke: 'transparent' },
              ticks: { stroke: 'transparent' },
              tickLabels: {
                fill: '#8590A2',
                fontSize: 12,
              },
            }}
          />
          <VictoryBar
            data={chartData}
            x="payments_date_range"
            y="paymentsMade"
            barWidth={10}
            style={{
              data: { fill: '#0067FF' },
            }}
            cornerRadius={{
              top: 6,
            }}
          />
        </VictoryChart>
      )}
      {!salesPaymentsReportRes?.isLoading && maxPayment > 0 && (
        <ChartLegend data={chartLegendData} />
      )}
    </HomeCard>
  );
};
