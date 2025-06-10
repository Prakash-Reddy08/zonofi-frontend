import React, { useContext, useEffect, useMemo, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { useNavigate } from 'react-router-dom';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryLabel,
  VictoryTooltip,
} from 'victory';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useDailyInvoicesReportMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getChartDateLabel } from './helpers';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';
import { SVGS } from '../../../Assets';

export const InvoicesChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();
  const navigate = useNavigate();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchDailyInvoices, fetchDailyInvoicesResponse] =
    useDailyInvoicesReportMutation();
  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const chartData = useMemo(
    () =>
      fetchDailyInvoicesResponse?.data?.data?.map((item) => {
        const dateRange = item?.invoice_date_range.split(' - ');
        return {
          ...item,
          invoice_date_range: getChartDateLabel(
            dateRange[0],
            dateRange[1],
            'DD-MM-YYYY',
            isAllDatesOfCurrentYear
          ),
        };
      }) || [],
    [fetchDailyInvoicesResponse, isAllDatesOfCurrentYear]
  );

  const chartLegendData = [
    {
      boxFillColor: '#00e096',
      label: 'Invoices Raised',
    },
  ];

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchDailyInvoices({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchDailyInvoices({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [startDate, endDate]);

  return (
    <HomeCard
      title="Invoices"
      headerBtnText="View Full Report"
      onClickTitleBtn={() => {
        navigate('/admin/invoice-reports');
      }}
    >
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
            <img src={SVGS.DailyInvoiceIcon} />
            <span
              style={{ ...theme.fontConfig.bold, color: '#FF0000' }}
              className="daily-sales-chart-preview-count"
            >
              {fetchDailyInvoicesResponse?.data?.invoiceCount}
            </span>
            <span
              style={{ ...theme.fontConfig.semiBold }}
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
              tickValues={chartData.map((item) => item?.invoice_date_range)}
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
              y="invoiceCount"
              labelComponent={
                <VictoryTooltip
                  cornerRadius={4}
                  pointerLength={0}
                  flyoutStyle={{
                    stroke: '#8590A2',
                    fill: '#fff',
                  }}
                  style={{ fontSize: 14 }}
                />
              }
              labels={({ datum }) => `Invoices: ${datum?.invoiceCount}`}
              barWidth={12}
              style={{
                data: { fill: '#00e096', cursor: 'pointer' },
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
