import { ChartSkeleton, SHARED_PNGS, globalStyles } from '@zonofi/shared';
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import '../campaign-detail.scss';
import { getCalculatedAmount } from '@zonofi/common';
import { GetString } from '@zonofi/zo-components';

interface CampaignRevenueProps {
  data: {
    name: string;
    revenue: number;
  }[];
  isDataLoading: boolean;
}

export const CampaignRevenue: React.FC<CampaignRevenueProps> = ({
  data,
  isDataLoading,
}) => {
  const isDataEmpty = data?.every((x) => x?.revenue === 0);

  const renderYAxisTick = (value: number) => {
    return getCalculatedAmount(value?.toString());
  };

  return isDataLoading ? (
    <div className="campaign-list-skeleton-loader">
      <ChartSkeleton />
    </div>
  ) : isDataEmpty ? (
    <div
      style={{
        height: '100%',
        width: '100%',
        ...globalStyles.displayFlex,
        ...globalStyles.flexColAlCenterJcCenter,
      }}
    >
      <img
        src={SHARED_PNGS.NoDataGraph}
        style={{ height: 88, ...globalStyles.mB10 }}
      />
      <GetString text="No data to show" style={{ ...globalStyles.mL16 }} />
    </div>
  ) : (
    <ResponsiveContainer
      width="100%"
      height="90%"
      maxHeight={280}
      style={{ marginTop: 10, marginLeft: 8 }}
    >
      <BarChart
        width={500}
        height={300}
        data={data}
        margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
        barSize={20}
      >
        <defs>
          <linearGradient id="colorPv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="13%" stopColor="#1259C1" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#729EE0" stopOpacity={0.8} />
          </linearGradient>
        </defs>

        <XAxis
          tick={{ fill: '#000', fontSize: 12, fontFamily: 'Segoe-UI-VF' }}
          tickMargin={10}
          tickLine={false}
          dataKey="name"
          interval={0}
          scale="point"
          padding={{ left: 10, right: 10 }}
          label={{
            style: {
              fill: '#000',
              fontSize: 14,
              fontFamily: 'Segoe-UI-VF',
              fontStyle: 'italic',
            },
            value: 'Date',
            position: 'insideBottom',
            offset: -20,
          }}
        />

        <YAxis
          tick={{ fill: '#000', fontSize: 12, fontFamily: 'Segoe-UI-VF' }}
          tickFormatter={renderYAxisTick}
          tickLine={false}
          tickMargin={10}
          label={{
            style: {
              fill: '#000',
              fontSize: 14,
              fontFamily: 'Segoe-UI-VF',
              fontStyle: 'italic',
            },
            value: 'Revenue (₹)',
            angle: -90,
            position: 'insideLeft',
            offset: -15,
          }}
        />

        <Tooltip />
        <CartesianGrid strokeDasharray="3 3" />
        <Bar
          dataKey="revenue"
          fill="url(#colorPv)"
          background={{ fill: '#eee' }}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
