import React, { useContext, useEffect, useMemo, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
  VictoryLegend,
  VictoryTooltip,
} from 'victory';
import {
  getUserData,
  useAppSelector,
  useDailyOrdersReportMutation,
  useReceivedOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { getChartDateLabel } from './helpers';
import { isEmpty } from 'lodash';
import { ChartSkeleton, Strings, ThemeContext, colors } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';

export const ReceivedOrdersChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);

  const [fetchReceivedOrders, fetchReceivedOrdersResponse] =
    useReceivedOrdersReportMutation();
  const { inviteId: teamMemberId, workspaceId: sellerWorkspaceId } =
    useAppSelector(getUserData);

  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const chartLegendData = [
    {
      boxFillColor: '#0095ff',
      label: 'CFA Orders',
    },
    {
      boxFillColor: '#00e096',
      label: 'Customer Orders',
    },
    {
      boxFillColor: '#cc24b3',
      label: 'Salesmen Orders',
    },
  ];

  const chartData = useMemo(
    () =>
      fetchReceivedOrdersResponse?.data?.map((item) => {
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
    [fetchReceivedOrdersResponse, isAllDatesOfCurrentYear]
  );

  useEffect(() => {
    fetchReceivedOrders({
      startDate: startDate,
      endDate: endDate,
      sellerWorkspaceId: sellerWorkspaceId,
      viewField: 'value',
    });
  }, [startDate, endDate]);

  return (
    <HomeCard title="Received Orders">
      {fetchReceivedOrdersResponse?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : fetchReceivedOrdersResponse?.isError ||
        fetchReceivedOrdersResponse?.data?.length === 0 ? (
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
            tickFormat={(t: number) =>
              `${getCalculatedAmount((t / 100).toString())}`
            }
            style={{
              grid: {
                stroke: '#F4F5F7',
                strokeWidth: 2,
              },
              axis: { stroke: 'transparent' },
              ticks: { stroke: 'transparent' },
              tickLabels: {
                fill: '#8590A2',
                fontSize: 12,
              },
            }}
          />
          <VictoryGroup offset={15}>
            <VictoryBar
              data={chartData}
              x="order_date_range"
              y="cfaOrderValue"
              labelComponent={
                <VictoryTooltip
                  cornerRadius={4}
                  pointerLength={0}
                  flyoutStyle={{
                    stroke: '#8590A2',
                    fill: '#fff',
                  }}
                  style={{ fontSize: 12 }}
                />
              }
              labels={({ datum }) =>
                `CFA: ${getFormattedAmount(Number(datum?.cfaOrderValue) / 100)}`
              }
              barWidth={12}
              style={{
                data: { fill: '#0095ff', cursor: 'pointer' },
              }}
              cornerRadius={{
                top: 2,
              }}
            />
            <VictoryBar
              data={chartData}
              x="order_date_range"
              y="customerOrderValue"
              labelComponent={
                <VictoryTooltip
                  cornerRadius={4}
                  pointerLength={0}
                  flyoutStyle={{
                    stroke: '#8590A2',
                    fill: '#fff',
                  }}
                  style={{ fontSize: 12 }}
                />
              }
              labels={({ datum }) =>
                `Customer: ${getFormattedAmount(
                  Number(datum?.customerOrderValue) / 100
                )}`
              }
              barWidth={12}
              style={{
                data: { fill: '#00e096', cursor: 'pointer' },
              }}
              cornerRadius={{
                top: 2,
              }}
            />
            <VictoryBar
              data={chartData}
              x="order_date_range"
              y="salesmenOrdersValue"
              labelComponent={
                <VictoryTooltip
                  cornerRadius={4}
                  pointerLength={0}
                  flyoutStyle={{
                    stroke: '#8590A2',
                    fill: '#fff',
                  }}
                  style={{ fontSize: 12 }}
                />
              }
              labels={({ datum }) =>
                `Salesmen: ${getFormattedAmount(
                  Number(datum?.salesmenOrdersValue) / 100
                )}`
              }
              barWidth={12}
              style={{
                data: { fill: '#cc24b3', cursor: 'pointer' },
              }}
              cornerRadius={{
                top: 2,
              }}
            />
          </VictoryGroup>
        </VictoryChart>
      )}
      <div>
        {fetchReceivedOrdersResponse?.isLoading ||
        fetchReceivedOrdersResponse?.isError ? null : (
          <ChartLegend data={chartLegendData} />
        )}
      </div>
    </HomeCard>
  );
};
