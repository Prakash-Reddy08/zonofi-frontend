import React, { useContext, useEffect, useMemo, useState } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import { useNavigate } from 'react-router-dom';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryGroup,
  VictoryLabel,
  VictoryTooltip,
} from 'victory';
import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useReceivedOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import { getChartDateLabel } from './helpers';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';

export const ReceivedOrdersChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();
  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);
  const navigate=useNavigate()
  const [fetchReceivedOrders, fetchReceivedOrdersResponse] =
    useReceivedOrdersReportMutation();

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
      fetchReceivedOrdersResponse?.data?.data?.map((item) => {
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
    if (loggedInUserType === 'cfa') {
      fetchReceivedOrders({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
        viewField: 'count',
        cfaId: cfaId,
      });
    } else {
      fetchReceivedOrders({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
        viewField: 'count',
      });
    }
  }, [startDate, endDate]);

  return (
    <HomeCard
      title="Received Orders"
      headerBtnText="View Full Report"
      onClickTitleBtn={() => {
        navigate('/admin/order-reports');
      }}
    >
      {fetchReceivedOrdersResponse?.isLoading ? (
        <div className="daily-sales-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : fetchReceivedOrdersResponse?.isError ||
        fetchReceivedOrdersResponse?.data?.data?.length === 0 ? (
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
              // `${getCalculatedAmount((t / 100).toString())}`
              t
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
              y="cfaOrderCount"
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
                // `CFA: ${getFormattedAmount(Number(datum?.cfaOrderValue) / 100)}`
                `CFA: ${datum?.cfaOrderCount}`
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
              y="customerOrderCount"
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
                // `Customer: ${getFormattedAmount(
                //   Number(datum?.customerOrderValue) / 100
                // )}`
                `Customer: ${datum?.customerOrderCount}`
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
              y="salesmenOrdersCount"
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
                // `Salesmen: ${getFormattedAmount(
                //   Number(datum?.salesmenOrdersCount) / 100
                // )}`
                `Salesmen: ${datum?.salesmenOrdersCount}`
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
          <ChartLegend
            data={
              loggedInUserType === 'cfa'
                ? chartLegendData?.slice(1)
                : chartLegendData
            }
          />
        )}
      </div>
    </HomeCard>
  );
};
