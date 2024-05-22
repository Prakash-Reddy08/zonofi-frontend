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
  useGetSalesOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getChartDateLabel } from './helpers';
import { isEmpty } from 'lodash';
import { ChartSkeleton, Strings, ThemeContext, colors } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';

export const OrdersChart: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const [fetchSalesOrderReport, salesOrdersReportRes] =
    useGetSalesOrdersReportMutation();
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
      salesOrdersReportRes?.data?.map((item) => {
        const dateRange = item.order_date_range.split(' - ');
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
    [salesOrdersReportRes, isAllDatesOfCurrentYear]
  );

  const maxOrders = isEmpty(chartData)
    ? 0
    : Math.max(
        ...chartData.map((item) =>
          Math.max(item.totalOrdersBySalesman, item.totalOrderByCustomer)
        )
      );

  useEffect(() => {
    fetchSalesOrderReport({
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
    <HomeCard title="Orders">
      {salesOrdersReportRes?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : salesOrdersReportRes?.isError ||
        salesOrdersReportRes?.data?.length === 0 ? (
        <span
          className="daily-sales-no-data"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <VictoryChart
          domainPadding={{ x: [10, 0] }}
          domain={{ y: [0, maxOrders] }}
          style={{ background: { fill: 'white' } }}
        >
          <VictoryAxis
            tickValues={chartData.map((item) => item.order_date_range)}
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
          <VictoryGroup offset={8}>
            <VictoryBar
              data={chartData}
              x="order_date_range"
              y="totalOrdersBySalesman"
              barWidth={10}
              style={{
                data: { fill: '#0067FF' },
              }}
              cornerRadius={{
                top: 6,
              }}
            />
            <VictoryBar
              data={chartData}
              x="order_date_range"
              y="totalOrderByCustomer"
              barWidth={10}
              style={{
                data: { fill: '#2ABB7F' },
              }}
              cornerRadius={{
                top: 6,
              }}
              alignment="start"
            />
          </VictoryGroup>
        </VictoryChart>
      )}
      <div>
        {!salesOrdersReportRes?.isLoading && maxOrders > 0 && (
          <ChartLegend data={chartLegendData} />
        )}
      </div>
    </HomeCard>
  );
};
