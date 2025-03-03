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
      <img src={SHARED_PNGS.NoDataGraph} style={{ height: 230 }} />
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
        <Legend  verticalAlign="bottom" align="center" fontSize={14}      fontFamily="Segoe-UI" />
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
            dataKey="totalRevenue"
            position="top"
            fill="#000"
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
