import React, { useContext, useEffect, useState } from 'react';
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
  useDailyPaymentsReportMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { getChartDateLabel } from './helpers';
import { ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { ChartLegend } from './chart-legend';
import { SVGS } from '../../../Assets';

export const PaymentsChart: React.FC<{
  startDate: string;
  endDate: string;
}> = ({ startDate, endDate }) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();
  const navigate = useNavigate();
  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchDailyPayments, fetchDailyPaymentsResponse] =
    useDailyPaymentsReportMutation();

  const [isAllDatesOfCurrentYear, setIsAllDatesOfCurrentYear] = useState(true);

  const chartData = React.useMemo(
    () =>
      fetchDailyPaymentsResponse?.data?.data?.map((item) => {
        const dateRange = item?.payment_date_range?.split(' - ');
        return {
          ...item,
          payment_date_range: getChartDateLabel(
            dateRange[0],
            dateRange[1],
            'DD-MM-YYYY',
            isAllDatesOfCurrentYear
          ),
        };
      }) || [],
    [fetchDailyPaymentsResponse, isAllDatesOfCurrentYear]
  );

  const chartLegendData = [
    {
      boxFillColor: '#8C3CFF',
      label: 'Payments Made',
    },
  ];

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchDailyPayments({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchDailyPayments({
        startDate: startDate,
        endDate: endDate,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [startDate, endDate]);

  return (
    <HomeCard
      title="Payments"
      headerBtnText="View Full Report"
      onClickTitleBtn={() => {
        navigate('/admin/payment-reports');
      }}
    >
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
            <img src={SVGS.DailyPaymentIcon} />
            <span
              style={{ ...theme.fontConfig.bold, color: '#00B69B' }}
              className="daily-sales-chart-preview-count"
            >
              {fetchDailyPaymentsResponse?.data?.paymentCount}
            </span>
            <span
              style={{ ...theme.fontConfig.semiBold }}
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
              tickValues={chartData.map((item) => item?.payment_date_range)}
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
              x="payment_date_range"
              y="paymentCount"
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
              labels={({ datum }) => `Payments: ${datum?.paymentCount}`}
              barWidth={12}
              style={{
                data: { fill: '#8C3CFF', cursor: 'pointer' },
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
