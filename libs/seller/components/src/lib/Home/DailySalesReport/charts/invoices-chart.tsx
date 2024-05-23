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
  useGetSalesInvoicesReportMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { getChartDateLabel } from './helpers';
import moment from 'moment';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';

export const InvoicesChart: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const [fetchSalesInvoicesReport, salesInvoicesReportRes] =
    useGetSalesInvoicesReportMutation();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const maxInvoice = isEmpty(salesInvoicesReportRes?.data?.data)
    ? 0
    : Math.max(
        ...(salesInvoicesReportRes?.data?.data.map((item) =>
          Math.abs(item.invoicesRaised)
        ) || [])
      );

  const chartData = React.useMemo(
    () =>
      salesInvoicesReportRes?.data?.data.map((item) => {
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
    [salesInvoicesReportRes?.data?.data, isAllDatesOfCurrentYear]
  );

  const chartLegendData = [
    {
      boxFillColor: '#0067FF',
      label: 'Invoices Raised',
    },
  ];

  useEffect(() => {
    fetchSalesInvoicesReport({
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
    <HomeCard title="Invoices">
      {salesInvoicesReportRes?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : salesInvoicesReportRes?.isError ||
        salesInvoicesReportRes?.data?.data?.length === 0 ? (
        <span
          className="daily-sales-no-data"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <VictoryChart
          domainPadding={{ x: [20, 0] }}
          domain={{ y: [0, maxInvoice] }}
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
            y="invoicesRaised"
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
      {!salesInvoicesReportRes?.isLoading && maxInvoice > 0 && (
        <ChartLegend data={chartLegendData} />
      )}
    </HomeCard>
  );
};
