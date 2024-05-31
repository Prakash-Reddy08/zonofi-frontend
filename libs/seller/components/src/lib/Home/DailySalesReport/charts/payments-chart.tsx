import React, { useContext, useEffect, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { VictoryAxis, VictoryBar, VictoryChart, VictoryLabel } from 'victory';
import {
  getWorkspaceId,
  useAppSelector,
  useDailyPaymentsReportMutation,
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

export const PaymentsChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);

  const [fetchDailyPayments, fetchDailyPaymentsResponse] =
    useDailyPaymentsReportMutation();
  const workspaceId = useAppSelector(getWorkspaceId);

  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  // const maxPayment = isEmpty(fetchDailyPaymentsResponse?.data)
  //   ? 0
  //   : Math.max(
  //       ...(fetchDailyPaymentsResponse?.data?.data?.map((item) =>
  //         Math.abs(item.paymentsMade)
  //       ) || [])
  //     );

  const chartData = [];
  // const chartData = React.useMemo(
  //   () =>
  //     fetchDailyPaymentsResponse?.data?.data?.map((item) => {
  //       const dateRange = item?.payment_date_range?.split(' - ');
  //       return {
  //         ...item,
  //         payments_date_range: getChartDateLabel(
  //           dateRange[0],
  //           dateRange[1],
  //           'DD-MM-YYYY',
  //           isAllDatesOfCurrentYear
  //         ),
  //       };
  //     }) || [],
  //   [fetchDailyPaymentsResponse?.data, isAllDatesOfCurrentYear]
  // );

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
    fetchDailyPayments({
      startDate: startDate,
      endDate: endDate,
      sellerWorkspaceId: workspaceId,
    });
  }, [startDate, endDate]);

  return (
    <HomeCard title="Payments">
      {fetchDailyPaymentsResponse?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : fetchDailyPaymentsResponse?.isError ||
        fetchDailyPaymentsResponse?.data?.data?.length === 0 ? (
        <span
          className="daily-sales-no-data"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <div className="daily-sales-chart">
          <div className="daily-sales-chart-preview">
            <span
              style={{ ...theme.fontConfig.semiBold }}
              className="daily-sales-chart-preview-count"
            >
              {fetchDailyPaymentsResponse?.data?.paymentCount}
            </span>
            <span
              style={{ ...theme.fontConfig.regular }}
              className="daily-sales-chart-preview-count"
            >
              Payments
            </span>
            <span></span>
          </div>
          <VictoryChart
            domainPadding={{ x: 10 }}
            // domain={{ y: [0, maxPayment] }}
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
              y="paymentsCount"
              barWidth={10}
              style={{
                data: { fill: '#0067FF' },
              }}
              cornerRadius={{
                top: 6,
              }}
            />
          </VictoryChart>
        </div>
      )}
      <div>
        {fetchDailyPaymentsResponse?.isLoading ||
        fetchDailyPaymentsResponse?.isError ||
        fetchDailyPaymentsResponse?.data?.data?.length === 0 ? null : (
          <ChartLegend data={chartLegendData} />
        )}
      </div>
    </HomeCard>
  );
};
