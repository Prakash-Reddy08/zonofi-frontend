import React, { useContext, useEffect } from 'react';
import { Skeleton } from '@mui/material';
import {
  BusinessMetricsEnum,
  BusinessSummaryReportResponse,
} from '@zonofi/seller-rtk-store';
import { useBusinessMetricCard } from './hooks/useBusinessMetricCard';
import {
  ChartSkeleton,
  SHARED_SVGS,
  SelectedDateRange,
  SummaryCurrencyValue,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import {
  BarChart,
  Bar,
  XAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
  YAxis,
  Cell,
} from 'recharts';
import './BusinessMetricCard.scss';
import { capitalize, isNull, isUndefined } from 'lodash';
import { currencyFormat } from '@zonofi/common';
import { ZoSelect } from '@zonofi/zo-components';

export function formatIndianCurrencyShort(num: number): string {
  const absoluteNum = Math.abs(num);

  let formatted = '';
  let suffix = '';

  if (absoluteNum >= 1_00_00_000) {
    // Crores
    formatted = (num / 1_00_00_000).toFixed(2);
    suffix = 'Cr';
  } else if (absoluteNum >= 1_00_000) {
    // Lakhs
    formatted = (num / 1_00_000).toFixed(2);
    suffix = 'L';
  } else if (absoluteNum >= 1_000) {
    // Thousands
    formatted = (num / 1_000).toFixed(2);
    suffix = 'K';
  } else {
    // Less than 1000
    formatted = num.toFixed(2);
  }

  return `${formatted}${suffix}`;
}

const getAmountFormatted = (amt?: number | null) => {
  if (!isUndefined(amt) && !isNull(amt) && isFinite(amt)) {
    return formatIndianCurrencyShort(amt);
  }
  return '₹0';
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
interface BusinessMetricsCardProps {
  metricsData: {
    title: string;
    data: BusinessSummaryReportResponse;
    isLoading: boolean;
    isError: boolean;
    type: BusinessMetricsEnum;
  };
  selectedDate: SelectedDateRange;
  compare: boolean;
  showHr?: boolean;
  onChangeDropdownValue?: (type: any) => void;
  dropdownOptions?: { label: string; value: string }[];
  selectedDropdownValue?: string;
}

export const BusinessMetricsCard: React.FC<BusinessMetricsCardProps> = ({
  metricsData,
  selectedDate,
  compare,
  showHr = true,
  onChangeDropdownValue,
  dropdownOptions,
  selectedDropdownValue,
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
    fontFamily: 'Segoe-UI-VF',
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
        fontFamily="Segoe-UI-VF"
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

  const getBarColor = (value: number, isComparison: boolean = false) => {
    if (value < 0) {
      return isComparison ? '#FF6B6B' : '#E53E3E';
    }
    return isComparison ? '#92BEFF' : '#0067FF';
  };

  const CustomTooltip: React.FC<{ active?: boolean; payload?: any[] }> = ({
    active,
    payload,
  }) => {
    const isCurrency =
      metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE ||
      metricsData?.type === BusinessMetricsEnum.TOTAL_OUTSTANDING ||
      metricsData?.type === BusinessMetricsEnum.TOTAL_INVOICE_AMOUNT ||
      metricsData?.type === BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED;

    useEffect(() => {
      console.log(payload);
    }, [payload]);
    const dataPoint = payload?.[0]?.payload;
    const currentValue = dataPoint?.currValue;
    const previousValue = dataPoint?.prevValue;
    const currentColor = getBarColor(currentValue);
    const previousColor = getBarColor(previousValue, true);
    if (active && payload && payload?.length) {
      return compare ? (
        <div className="custom-tooltip" style={customTooltipStyles}>
          <span className="primary-font-regular comms-font-size-regular">
            {payload?.[0].payload?.tooltipValue}
          </span>
          <span
            className="primary-font-regular font comms-font-size-regular"
            style={{ color: currentColor }}
          >{`${payload?.[0].payload.tooltipValueFor}: ${
            isCurrency
              ? getAmountFormatted(payload?.[1]?.value)
              : payload?.[1]?.value
          }`}</span>
          <span
            className="primary-font-regular comms-font-size-regular"
            style={{ color: previousColor }}
          >{`Before: ${
            isCurrency
              ? getAmountFormatted(payload?.[0]?.value)
              : payload?.[0]?.value
          }`}</span>
        </div>
      ) : (
        <div className="custom-tooltip" style={customTooltipStyles}>
          <span className="primary-font-regular comms-font-size-regular">
            {payload?.[0].payload?.tooltipValue}
          </span>
          <span
            className="primary-font-regular font comms-font-size-regular"
            style={{ color: currentColor }}
          >{`${payload?.[0].payload.tooltipValueFor}: ${
            isCurrency
              ? getAmountFormatted(payload?.[0]?.value)
              : payload?.[0]?.value
          }`}</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className={`bussiness-metric-card-root ${!showHr ? 'border-width-zero' : '/'}`}
    >
      <div className="bussiness-metric-card-info">
        <div
          className="bussiness-metric-card-header  seller-font-size-medium"
          style={theme.fontConfig.semiBold}
        >
          <div className="bussiness-metric-card-header-text">
            {metricsData?.title}
          </div>
          {[
            BusinessMetricsEnum.TOTAL_REVENUE,
            BusinessMetricsEnum.TOTAL_INVOICE_AMOUNT,
          ].includes(metricsData.type) && (
            <ZoSelect
              options={dropdownOptions}
              value={selectedDropdownValue}
              onSelectValue={(val) => {
                onChangeDropdownValue(val as any);
              }}
              placeholder={'Select'}
              renderValue={(val) => {
                return (
                  <div className="primary-font-regular">{capitalize(val)}</div>
                );
              }}
              customZoContainerStyle={{
                width: 'max-content',
              }}
              selectInputStyle={{
                color: '#6a6a6a !important',
                textDecoration: 'underline',
                fontWeight: '600 !important',
                paddingLeft: '4px',
                paddingTop: '1px !important',
                paddingBottom: '0px !important',
              }}
              customInputStyle={
                {
                  '& .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    border: 'none',
                  },
                } as any
              }
            />
          )}
        </div>
        {metricsData?.isLoading ? (
          <Skeleton animation="wave" variant="text" width={100} height={25} />
        ) : (
          <div className="bussiness-metric-card-content">
            {metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE ||
            metricsData?.type === BusinessMetricsEnum.TOTAL_INVOICE_AMOUNT ||
            metricsData?.type === BusinessMetricsEnum.TOTAL_OUTSTANDING ||
            metricsData?.type ===
              BusinessMetricsEnum.TOTAL_PAYMENTS_RECEIVED ? (
              <SummaryCurrencyValue
                value={
                  [BusinessMetricsEnum.TOTAL_REVENUE].includes(
                    metricsData?.type
                  )
                    ? metricsData?.data?.currTotal
                      ? metricsData?.data?.currTotal / 100
                      : 0
                    : metricsData?.data?.currTotal
                      ? metricsData?.data?.currTotal
                      : 0
                }
                popupLabel={metricsData?.title}
              />
            ) : (
              <div
                style={{
                  ...theme.fontConfig.semiBold,
                }}
                className="seller-font-size-heading-large"
              >
                {metricsData?.data?.currTotal || 0}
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

              {compare && (
                <span className="tooltip-container">
                  <span>
                    <span
                      style={{
                        ...theme.fontConfig.semiBold,
                        color: isAbs ? '#DD360C' : '#2ABB7F',
                      }}
                      className="seller-font-size-small"
                    >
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
                  <span className="business-metric-card-tooltip">
                    <div className="business-metric-card-tooltip-title primary-font-semibold comms-font-size-regular">
                      Previous {metricsData?.title}
                    </div>
                    <div className="business-metric-card-tooltip-value primary-font-regular comms-font-size-regular">
                      {metricsData?.type === BusinessMetricsEnum.TOTAL_REVENUE
                        ? (getAmountFormatted(
                            metricsData?.data?.prevTotal / 100
                          ) ?? '0')
                        : metricsData?.type ===
                            BusinessMetricsEnum.NO_OF_INVOICES_SENT
                          ? metricsData?.data?.prevTotal
                          : (getAmountFormatted(metricsData?.data?.prevTotal) ??
                            '0')}
                    </div>
                  </span>
                </span>
              )}
            </div>
          </div>
        )}
      </div>

      {metricsData?.isLoading ? (
        <div className="business-metric-skeleton-loader">
          <ChartSkeleton />
        </div>
      ) : metricsData?.data?.currTotal === 0 ? (
        <div className="bussiness-metric-card-chart-container">
          <span className="primary-font-regular">No Data Found</span>
        </div>
      ) : (
        <div className="bussiness-metric-card-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data ?? []} barSize={6} height={220}>
              <CartesianGrid
                stroke="#C9CCD680"
                horizontal={true}
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="#C9CCD680"
                tick={{
                  fill: '#6A6A6A',
                  fontFamily: 'Segoe-UI-VF',
                  fontWeight: '400',
                  fontSize: 14,
                  dy: 8,
                }}
              />
              <YAxis yAxisId="left" hide />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: 'transparent' }}
              />
              {compare && (
                <Bar
                  yAxisId="left"
                  dataKey="prevValue"
                  fontFamily="Segoe-UI-VF"
                  cursor="pointer"
                >
                  {data?.map((entry, index) => (
                    <Cell
                      key={`prev-cell-${index}`}
                      fill={getBarColor(entry.prevValue, true)}
                    />
                  ))}
                </Bar>
              )}
              <Bar
                yAxisId="left"
                dataKey="currValue"
                fontFamily="Segoe-UI-VF"
                cursor="pointer"
              >
                {data?.map((entry, index) => (
                  <Cell
                    key={`curr-cell-${index}`}
                    fill={getBarColor(entry.currValue)}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};
