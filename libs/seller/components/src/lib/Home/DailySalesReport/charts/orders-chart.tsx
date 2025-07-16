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
  useDailyOrdersReportMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getChartDateLabel } from './helpers';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';
import { SVGS } from '../../../Assets';

export const OrdersChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();
  const navigate = useNavigate();
  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchDailyOrders, fetchDailyOrdersResponse] =
    useDailyOrdersReportMutation();

  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const chartLegendData = [
    {
      boxFillColor: '#0067FF',
      label: 'Orders',
    },
  ];

  const chartData = useMemo(
    () =>
      fetchDailyOrdersResponse?.data?.data?.map((item) => {
        const dateRange = item?.order_date_range.split(' - ');
        return {
          ...item,
          order_date_range: getChartDateLabel(
            dateRange[0],
            dateRange[1],
            'DD-MM-YYYY',
            isAllDatesOfCurrentYear
          ),
        };
      }) || [],
    [fetchDailyOrdersResponse, isAllDatesOfCurrentYear]
  );

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchDailyOrders({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchDailyOrders({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [startDate, endDate]);

  return (
    <HomeCard
      title="Orders"
      headerBtnText="View Full Report"
      onClickTitleBtn={() => {
        navigate('/admin/order-reports');
      }}
    >
      {fetchDailyOrdersResponse?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : fetchDailyOrdersResponse?.isError ||
        fetchDailyOrdersResponse?.data?.data?.length === 0 ? (
        <span
          className="daily-sales-no-data"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <div className="daily-sales-chart">
          <div className="daily-sales-chart-preview">
            <img src={SVGS.DailyCartIcon} />
            <span
              style={{ ...theme.fontConfig.bold, color: '#3D42DF' }}
              className="daily-sales-chart-preview-count"
            >
              {fetchDailyOrdersResponse?.data?.orderCount}
            </span>
            <span
              style={{ ...theme.fontConfig.semiBold }}
              className="daily-sales-chart-preview-count"
            >
              Orders
            </span>
            <span></span>
          </div>
          <VictoryChart
            domainPadding={{ x: [10, 0] }}
            style={{ background: { fill: 'white' } }}
          >
            <VictoryAxis
              tickValues={chartData.map((item) => item?.order_date_range)}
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
              tickFormat={(t) => t}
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
              x="order_date_range"
              y="ordersCount"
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
              labels={({ datum }) => `Orders: ${datum?.ordersCount}`}
              barWidth={12}
              style={{
                data: { fill: '#0067FF', cursor: 'pointer' },
              }}
              cornerRadius={{
                top: 6,
              }}
            />
          </VictoryChart>
        </div>
      )}
      <div>
        {fetchDailyOrdersResponse?.isLoading ||
        fetchDailyOrdersResponse?.isError ||
        fetchDailyOrdersResponse?.data?.data?.length === 0 ? null : (
          <ChartLegend data={chartLegendData} />
        )}
      </div>
    </HomeCard>
  );
};
