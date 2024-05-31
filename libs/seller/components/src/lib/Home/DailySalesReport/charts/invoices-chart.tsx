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
  useDailyInvoicesReportMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { getChartDateLabel } from './helpers';
import moment from 'moment';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';

export const InvoicesChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);

  const [fetchDailyInvoices, fetchDailyInvoicesResponse] =
    useDailyInvoicesReportMutation();
  const { workspaceId: sellerWorkspaceId } = useAppSelector(getUserData);
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  // const maxInvoice = isEmpty(fetchDailyInvoicesResponse?.data?.data)
  //   ? 0
  //   : Math.max(
  //       ...(fetchDailyInvoicesResponse?.data?.data.map((item) =>
  //         Math.abs(item.invoicesRaised)
  //       ) || [])
  //     );

  const chartData = [];

  // const chartData = React.useMemo(
  //   () =>
  //     fetchDailyInvoicesResponse?.data?.data.map((item) => {
  //       const dateRange = item.invoice_date_range.split(' - ');
  //       return {
  //         ...item,
  //         invoice_date_range: getChartDateLabel(
  //           dateRange[0],
  //           dateRange[1],
  //           'DD-MM-YYYY',
  //           isAllDatesOfCurrentYear
  //         ),
  //       };
  //     }) || [],
  //   [fetchDailyInvoicesResponse?.data?.data, isAllDatesOfCurrentYear]
  // );

  const chartLegendData = [
    {
      boxFillColor: '#0067FF',
      label: 'Invoices Raised',
    },
  ];

  useEffect(() => {
    fetchDailyInvoices({
      startDate: startDate,
      endDate: endDate,
      sellerWorkspaceId: sellerWorkspaceId,
    });
  }, [startDate, endDate]);

  return (
    <HomeCard title="Invoices">
      {fetchDailyInvoicesResponse?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : fetchDailyInvoicesResponse?.isError ||
        fetchDailyInvoicesResponse?.data?.data?.length === 0 ? (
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
              {fetchDailyInvoicesResponse?.data?.invoiceCount}
            </span>
            <span
              style={{ ...theme.fontConfig.regular }}
              className="daily-sales-chart-preview-count"
            >
              Invoices
            </span>
            <span></span>
          </div>
          <VictoryChart
            domainPadding={{ x: [20, 0] }}
            // domain={{ y: [0, maxInvoice] }}
            style={{ background: { fill: 'white' } }} // Set background to transparent
          >
            <VictoryAxis
              tickValues={chartData.map((item) => item.invoice_date_range)}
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
              crossAxis
              tickFormat={(t) => `${t}`}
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
              x="invoice_date_range"
              y="invoicesCount"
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
        {fetchDailyInvoicesResponse?.isLoading ||
        fetchDailyInvoicesResponse?.isError ||
        fetchDailyInvoicesResponse?.data?.data?.length === 0 ? null : (
          <ChartLegend data={chartLegendData} />
        )}
      </div>
    </HomeCard>
  );
};
