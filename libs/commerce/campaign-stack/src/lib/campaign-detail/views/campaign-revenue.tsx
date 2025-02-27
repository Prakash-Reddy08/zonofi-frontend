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

interface CampaignRevenueProps {
  data: {
    name: string;
    revenue: number;
  }[];
}

export const CampaignRevenue: React.FC<CampaignRevenueProps> = ({ data }) => {
  return (
    <ResponsiveContainer
      width="100%"
      height="90%"
      maxHeight={280}
      style={{ marginTop: 10 }}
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
          tick={{ fill: '#000', fontSize: 14, fontFamily: 'Segoe-UI' }}
          tickMargin={10}
          tickLine={false}
          dataKey="name"
          scale="point"
          padding={{ left: 10, right: 10 }}
          label={{
            style: {
              fill: '#000',
              fontSize: 16,
              fontFamily: 'Segoe-UI-SemiBold',
              fontStyle: 'italic',
            },
            value: 'Date',
            position: 'insideBottom',
            offset: -20,
          }}
        />

        <YAxis
          tick={{ fill: '#000', fontSize: 14, fontFamily: 'Segoe-UI' }}
          tickLine={false}
          tickMargin={10}
          label={{
            style: {
              fill: '#000',
              fontSize: 16,
              fontFamily: 'Segoe-UI-SemiBold',
              fontStyle: 'italic',
            },
            value: 'Revenue (₹)',
            angle: -90,
            position: 'insideLeft',
            offset: -10,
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
