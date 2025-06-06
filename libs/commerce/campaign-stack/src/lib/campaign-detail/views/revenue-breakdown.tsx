import React, { useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  Sector,
  ResponsiveContainer,
} from 'recharts';
import '../campaign-detail.scss';
import {
  ChartSkeleton,
  EmptyViewNew,
  SHARED_PNGS,
  globalStyles,
} from '@zonofi/shared';
import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import { GetString } from '@zonofi/zo-components';

interface RevenueBreakdownProps {
  data: {
    name: string;
    value: number;
  }[];
  isDataLoading: boolean;
  totalOrderValue: number;
}

const COLORS = ['#4682B4', '#1E90FF', '#5F9EA0'];

export const RevenueBreakdown: React.FC<RevenueBreakdownProps> = ({
  data,
  isDataLoading,
  totalOrderValue,
}) => {
  const [activeIndex, setActiveIndex] = useState(-1);
  const totalValue = totalOrderValue;
  const renderCustomLabel = ({ cx, cy }: any) => (
    <>
      <text
        x={cx}
        y={cy - 10}
        textAnchor="middle"
        fontSize={12}
        fill="#8C8C8C"
        fontFamily="Segoe-UI-VF"
      >
        Total Revenue
      </text>
      <text
        x={cx}
        y={cy + 15}
        textAnchor="middle"
        fontSize={16}
        fill="#333"
        fontFamily="Segoe-UI-SemiBold"
      >
        {getCalculatedAmount(totalValue?.toString())}
      </text>
    </>
  );

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: '20px',
          marginTop: 10,
        }}
      >
        {payload.map((entry: any, index: number) => (
          <div
            key={`item-${index}`}
            style={{ display: 'flex', alignItems: 'center' }}
          >
            <span
              style={{
                display: 'inline-block',
                width: 16,
                height: 16,
                borderRadius: '50%',
                backgroundColor: entry.color,
                marginRight: 6,
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{ fontSize: 14, color: '#333', fontFamily: 'Segoe-UI' }}
              >
                {entry.value}
              </span>
              <span
                style={{ fontSize: 14, color: '#333', fontFamily: 'Segoe-UI' }}
              >
                {getFormattedAmount(data[index].value)}
              </span>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderActiveShape = (props: any) => {
    const RADIAN = Math.PI / 180;
    const {
      cx,
      cy,
      midAngle,
      innerRadius,
      outerRadius,
      startAngle,
      endAngle,
      fill,
      payload,
      value,
    } = props;

    const sin = Math.sin(-RADIAN * midAngle);
    const cos = Math.cos(-RADIAN * midAngle);
    const sx = cx + (outerRadius + 10) * cos;
    const sy = cy + (outerRadius + 10) * sin;
    const mx = cx + (outerRadius + 30) * cos;
    const my = cy + (outerRadius + 30) * sin;
    const ex = mx + (cos >= 0 ? 1 : -1) * 22;
    const ey = my;
    const textAnchor = cos >= 0 ? 'start' : 'end';
    return (
      <g>
        <Sector
          cx={cx}
          cy={cy}
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          startAngle={startAngle}
          endAngle={endAngle}
          fill={fill}
          stroke={fill}
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 2}
          outerRadius={outerRadius + 10}
          fill={fill}
          stroke={fill}
        />
        <path
          d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
          stroke={fill}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={3} fill={fill} stroke="none" />
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          textAnchor={textAnchor}
          fill="#333"
          fontFamily="Segoe-UI-SemiBold"
        >
          {getCalculatedAmount(value)}
        </text>
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          dy={18}
          textAnchor={textAnchor}
          fill="#333"
          fontFamily="Segoe-UI-VF"
        >
          {payload.name}
        </text>
      </g>
    );
  };

  const isDataEmpty = data?.every((x) => x?.value === 0);

  return isDataLoading ? (
    <div className="campaign-list-skeleton-loader">
      <ChartSkeleton />
    </div>
  ) : isDataEmpty ? (
    <div>
      <EmptyViewNew
        imageUrl={SHARED_PNGS.NoRevenueBreakdown}
        heading="No Revenue Breakdown Available"
        text="View how total revenue is split across Campaign Orders, Self-Service Orders, and Field Force Orders. Understand which channel drives the most business"
        textContainerStyles={{
          width: '400px',
        }}
      />
    </div>
  ) : (
    <div style={{ width: '100%', height: 280, marginTop: 10 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={100}
            paddingAngle={1}
            dataKey="value"
            label={renderCustomLabel}
            labelLine={false}
            activeShape={renderActiveShape}
            activeIndex={activeIndex}
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(-1)}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>
          <Legend
            content={renderLegend}
            layout="vertical"
            align="right"
            verticalAlign="middle"
            wrapperStyle={{ right: 20 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
