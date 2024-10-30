import React, { useContext } from 'react';
import { PNGS } from '../../Assets';
import { Skeleton } from '@mui/material';
import { BusinessSummaryReportResponse } from '@zonofi/seller-rtk-store';
import { useBusinessMetricCard } from './hooks/useBusinessMetricCard';
import {
  SHARED_SVGS,
  SelectedReportDate,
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
} from 'recharts';
import './BusinessMetricCard.scss';
interface BusinessMetricsCardProps {
  metricsData: {
    title: string;
    data: BusinessSummaryReportResponse;
    isLoading: boolean;
    isError: boolean;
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
    selectedDate,
  });
  const dummyData = [
    {
      name: 'Mon',
      prevValue: 3000,
      currValue: 2400,
    },
    {
      name: 'Tue',
      prevValue: 2000,
      currValue: 1698,
    },
    {
      name: 'Wed',
      prevValue: 2000,
      currValue: 9800,
    },
    {
      name: 'Thu',
      prevValue: 2780,
      currValue: 3908,
    },
    {
      name: 'Fri',
      prevValue: 1890,
      currValue: 4800,
    },
    {
      name: 'Sat',
      prevValue: 2390,
      currValue: 3800,
    },
    {
      name: 'Sun',
      prevValue: 3490,
      currValue: 4300,
    },
  ];
  const isAbs = metricsData?.data?.percentageChange
    ? metricsData?.data?.percentageChange < 0
    : false;
  const tickStyles = {
    fill: '#6A6A6A',
    fontFamily: 'Segoe-UI',
    fontWeight: '400',
    fontSize: 14,
  };
  return (
    <div
      className={`bussiness-metric-card-root ${
        !showHr ? 'border-width-zero' : ''
      }`}
    >
      <div
        className="bussiness-metric-card-header"
        style={theme.fontConfig.regular}
      >
        {metricsData?.title}
      </div>
      <div className="bussiness-metric-card-content">
        <SummaryCurrencyValue
          value={metricsData?.data?.currtotal ?? 320000000}
          popupLabel={metricsData?.title}
        />
        <div style={{ ...globalStyles.displayFlex, ...globalStyles.mL6 }}>
          <img
            alt="trending-up"
            src={isAbs ? SHARED_SVGS.TrendingDown : SHARED_SVGS.TrendingUp}
            style={{ marginRight: '4px' }}
          />

          <span>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.font12,
                color: isAbs ? '#DD360C' : '#3FC227',
              }}
            >
              {' '}
              {Math.abs(
                Math.round(
                  (metricsData?.data?.percentageChange
                    ? metricsData?.data?.percentageChange
                    : 0 + Number.EPSILON) * 100
                ) / 100
              )}
              {'% '}
            </span>
          </span>
        </div>
      </div>

      <BarChart
        width={315}
        height={176}
        data={dummyData}
        margin={{
          top: 20,
          right: 30,
          left: 20,
          bottom: 5,
        }}
        barSize={4}
      >
        <CartesianGrid stroke="#C9CCD680" horizontal={true} vertical={false} />
        <XAxis dataKey="name" stroke="#C9CCD680" tick={tickStyles} />
        <Tooltip />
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
          y={3000}
          stroke="#249F6C"
          strokeDasharray="3 3"
          label={{
            value: `AVG 300M`,
            position: 'left',
            fill: '#249F6C',
            fontFamily: 'Segoe-UI',
            angle: -90,
            fontWeight: 600,
            fontSize: 8,
          }}
        />
      </BarChart>
    </div>
  );
};
