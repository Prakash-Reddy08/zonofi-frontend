import React, { useContext, useEffect } from 'react';
import { PNGS } from '../../Assets';
import { Skeleton } from '@mui/material';
import {
  BusinessMetricsEnum,
  BusinessSummaryReportResponse,
} from '@zonofi/seller-rtk-store';
import { useBusinessMetricCard } from './hooks/useBusinessMetricCard';
import {
  ChartSkeleton,
  SHARED_SVGS,
  SelectedReportDate,
  SummaryCurrencyValue,
  ThemeContext,
  TogglePopUp,
  globalStyles,
} from '@zonofi/shared';
import {
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import './BusinessMetricCard.scss';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
interface BusinessMetricsCardProps {
  metricsData: {
    title: string;
    data: BusinessSummaryReportResponse;
    isLoading: boolean;
    isError: boolean;
    type: BusinessMetricsEnum;
  };
  selectedDate: SelectedReportDate;
  compare: boolean;
  showHr?: boolean;
}

export const BusinessMetricsCard: React.FC<BusinessMetricsCardProps> = ({
  metricsData,
  selectedDate,
  compare,
  showHr = true,
}) => {
  const { theme } = useContext(ThemeContext);
  const data = useBusinessMetricCard({
    metricsData: metricsData?.data,
    type: metricsData?.type,
    selectedDate,
  });
  const isAbs = metricsData?.data?.percentageIncrease
    ? metricsData?.data?.percentageIncrease < 0
    : false;
  const isZero = !(
    metricsData?.data?.percentageIncrease &&
    metricsData?.data?.percentageIncrease !== 0
  );
  const tickStyles = {
    fill: '#6A6A6A',
    fontFamily: 'Segoe-UI',
    fontWeight: '400',
    fontSize: 14,
    dy: 8,
  };

  const CustomTick = (props) => {
    const { x, y, payload } = props;
    const text = payload.value;
    return (
      <text
        x={x}
        y={y + 10}
        fontWeight={'400'}
        fontFamily="Segoe-UI"
        fontSize={12}
        fill="#6A6A6A"
        dy={8}
      >
        {text.split(' ')?.length > 1 ? (
          <>
            <tspan x={x} dy="0">
              {text.split(' ')[0]}
            </tspan>
            <tspan x={x} dy="12">
              {text.split(' ')[1]}
            </tspan>
          </>
        ) : (
          text
        )}
      </text>
    );
  };
  const divsionBy = metricsData?.data?.currTotal / 100;

  const CustomTooltip: React.FC<{ active?: boolean; payload?: any[] }> = ({
    active,
    payload,
  }) => {
    React.useEffect(() => {
      console.log('payload: ', payload);
    }, [payload]);
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip" style={customTooltipStyles}>
          <span className="primary-font-regular">
            {payload[0].payload.name}
          </span>
          <span
            className="primary-font-regular"
            style={{ color: payload[0].fill }}
          >{`Before: ${payload[0].value}%`}</span>
          <span
            className="primary-font-regular"
            style={{ color: payload[1].fill }}
          >{`After: ${payload[1].value}%`}</span>
        </div>
      );
    }
    return null;
  };

  const customTooltipStyles: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    backgroundColor: '#ffffff',
    padding: '10px',
    borderRadius: '5px',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div
      className={`bussiness-metric-card-root ${
        !showHr ? 'border-width-zero' : '/'
      }`}
    >
      <div
        className="bussiness-metric-card-header  seller-font-size-regular"
        style={theme.fontConfig.regular}
      >
        {metricsData?.title}
      </div>
      <div className="bussiness-metric-card-content">
        {metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE ||
        metricsData?.type === BusinessMetricsEnum.TOTAL_OUTSTANDING ? (
          <div
            style={{
              ...globalStyles.flexRowAlCenter,
              ...globalStyles.displayFlex,
            }}
          >
            <div
              style={{ ...theme.fontConfig.semiBold }}
              className="seller-font-size-heading"
            >
              {metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE
                ? getCalculatedAmount(
                    metricsData?.data?.currTotal
                      ? (metricsData?.data?.currTotal / 100).toString()
                      : '0'
                  )
                : getCalculatedAmount(
                    metricsData?.data?.currTotal
                      ? metricsData?.data?.currTotal.toString()
                      : '0'
                  )}
            </div>
            <TogglePopUp
              heading={metricsData?.title}
              value={
                metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE
                  ? getFormattedAmount(metricsData?.data?.currTotal / 100) ??
                    '0'
                  : getFormattedAmount(metricsData?.data?.currTotal) ?? '0'
              }
            />
          </div>
        ) : (
          // <SummaryCurrencyValue
          //   value={metricsData?.data?.currTotal}
          //   popupLabel={metricsData?.title}
          // />
          <div
            style={{
              ...theme.fontConfig.semiBold,
            }}
            className="seller-font-size-heading"
          >
            {metricsData?.data?.currTotal}
          </div>
        )}

        <div style={{ ...globalStyles.displayFlex, ...globalStyles.mL6 }}>
          {!isZero && (
            <img
              alt="trending-up"
              src={
                isAbs
                  ? SHARED_SVGS.TrendingDownIcon
                  : SHARED_SVGS.TrendingUpIcon
              }
              style={{ marginRight: '4px' }}
            />
          )}

          <span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                color: isAbs ? '#DD360C' : '#3FC227',
              }}
              className="seller-font-size-small"
            >
              {' '}
              {Math.abs(
                Math.round(
                  (metricsData?.data?.percentageIncrease
                    ? metricsData?.data?.percentageIncrease
                    : 0 + Number.EPSILON) * 100
                ) / 100
              )}
              {'% '}
            </span>
          </span>
        </div>
      </div>
      {metricsData?.isLoading ? (
        <div className="business-metric-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : (
        <BarChart
          width={315}
          height={176}
          data={data ?? []}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
          barSize={4}
        >
          <CartesianGrid
            stroke="#C9CCD680"
            horizontal={true}
            vertical={false}
          />
          <XAxis
            dataKey="name"
            stroke="#C9CCD680"
            tick={<CustomTick />}
            interval={0}
          />

          <Tooltip
            content={<CustomTooltip />}
            cursor={{ fill: 'transparent' }}
          />
          {compare && (
            <Bar
              yAxisId="left"
              dataKey="prevValue"
              fill="#92BEFF"
              fontFamily="Segoe-UI"
            />
          )}
          <Bar
            yAxisId="right"
            dataKey="currValue"
            fill="#0067FF"
            fontFamily="Segoe-UI"
          />
          <ReferenceLine
            yAxisId="right"
            y={
              metricsData?.data?.avgTotal
                ? metricsData?.data?.avgTotal?.toFixed(2)
                : 0
            }
            stroke="#249F6C"
            strokeDasharray="3 3"
            label={{
              value: `AVG ${
                metricsData?.data?.avgTotal
                  ? metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE ||
                    metricsData?.type === BusinessMetricsEnum.TOTAL_OUTSTANDING
                    ? getCalculatedAmount(
                        metricsData?.data?.avgTotal?.toString()
                      )
                    : metricsData?.data?.avgTotal?.toFixed(2)
                  : 0
              }`,
              position: 'left',
              fill: '#249F6C',
              fontFamily: 'Segoe-UI',
              angle: -90,
              fontWeight: 600,
              fontSize: 8,
            }}
          />
        </BarChart>
      )}
    </div>
  );
};
