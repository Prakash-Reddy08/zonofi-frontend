import React, { useContext, useEffect, useMemo, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
  VictoryLegend,
} from 'victory';
import {
  getUserData,
  useAppSelector,
  useDailyOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getChartDateLabel } from './helpers';
import { isEmpty } from 'lodash';
import { ChartSkeleton, Strings, ThemeContext, colors } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

export const OrdersChart: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const [fetchDailyOrders, fetchDailyOrdersResponse] =
    useDailyOrdersReportMutation();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);

  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const chartLegendData = [
    {
      boxFillColor: '#0067FF',
      label: 'Your Orders',
    },
    {
      boxFillColor: '#2ABB7F',
      label: 'Customer Orders',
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
    fetchDailyOrders({
      startDate: moment(new Date().setDate(new Date().getDate() - 6))
        .format('yyyy-MM-DD')
        .toString(),
      endDate: moment(new Date()).format('yyyy-MM-DD').toString(),
      sellerWorkspaceId: sellerWorkspaceId,
    });
  }, []);

  return (
    <HomeCard title="Orders">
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
            tickFormat={(t) => `${getCalculatedAmount(t)}`}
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
            y="orderTotalValue"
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
      <div>
        {!fetchDailyOrdersResponse?.isLoading && (
          <ChartLegend data={chartLegendData} />
        )}
      </div>
    </HomeCard>
  );
};
