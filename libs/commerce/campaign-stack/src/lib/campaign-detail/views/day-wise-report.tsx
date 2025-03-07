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
  ComposedChart,
  Legend,
  Line,
  LabelList,
} from 'recharts';
import '../campaign-detail.scss';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import { GetString } from '@zonofi/zo-components';

interface DayWiseReportProps {
  data: {
    date: string;
    fieldTeam: number;
    selfService: number;
    campaign: number;
    totalRevenue: number;
  }[];
  isDataLoading: boolean;
}

export const DayWiseReport: React.FC<DayWiseReportProps> = ({
  data,
  isDataLoading,
}) => {
  const isDataEmpty =
    data?.length === 0 || data?.every((x) => x?.totalRevenue === 0);

  const renderYAxisTick = (value: number) => {
    return getCalculatedAmount(value?.toString());
  };

  const CustomLegend = (props: any) => {
    const { payload } = props;
    return (
      <div
        style={{
          fontFamily: 'Segoe-UI',
          fontSize: '14px',
          display: 'flex',
          gap: '15px',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {payload.map((entry: any, index: number) => (
          <div
            key={`item-${index}`}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            {entry.type === 'line' ? (
              <svg width="20" height="10">
                <line
                  x1="0"
                  y1="5"
                  x2="16"
                  y2="5"
                  stroke={entry.color}
                  strokeWidth="2"
                />
                <circle
                  cx="8.5"
                  cy="5"
                  r="4"
                  fill="white"
                  stroke="black"
                  strokeWidth={2}
                ></circle>
              </svg>
            ) : (
              <div
                style={{
                  width: '12px',
                  height: '12px',
                  backgroundColor: entry.color,
                }}
              />
            )}
            <span>{entry.value}</span>
          </div>
        ))}
      </div>
    );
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
        style={{ height: 100, ...globalStyles.mB10 }}
      />
      <GetString text="No data to show" />
    </div>
  ) : (
    <ResponsiveContainer width="100%" height="90%" maxHeight={280}>
      <ComposedChart
        data={data}
        barSize={20}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis
          tickLine={false}
          tick={{ fill: '#000', fontSize: 12, fontFamily: 'Segoe-UI' }}
          dataKey="date"
          interval={0}
          tickFormatter={(val: string) => `${moment(val).format('D MMM')}`}
        />
        <YAxis
          tickLine={false}
          tick={{ fill: '#000', fontSize: 12, fontFamily: 'Segoe-UI' }}
          tickFormatter={renderYAxisTick}
        />
        <Tooltip
          formatter={(value: number) => getFormattedAmount(Number(value))}
        />
        <Legend
          content={<CustomLegend />}
          verticalAlign="bottom"
          align="center"
          fontSize={14}
          fontFamily="Segoe-UI"
        />
        <Bar dataKey="fieldTeam" stackId="a" fill="#1E90FF" name="Field Team" />
        <Bar
          dataKey="selfService"
          stackId="a"
          fill="#4682B4"
          name="Self Service"
        />
        <Bar dataKey="campaign" stackId="a" fill="#5F9EA0" name="Campaign" />
        <Line
          type="monotone"
          dataKey="totalRevenue"
          stroke="#000"
          strokeWidth={2}
          name="Total Revenue"
          dot={{ r: 4 }}
        >
          <LabelList
            offset={18}
            dataKey="totalRevenue"
            position="top"
            fontSize={12}
            fontFamily="Segoe-UI"
            formatter={(value: number) =>
              getCalculatedAmount(value?.toString())
            }
          />
        </Line>
      </ComposedChart>
    </ResponsiveContainer>
  );
};
