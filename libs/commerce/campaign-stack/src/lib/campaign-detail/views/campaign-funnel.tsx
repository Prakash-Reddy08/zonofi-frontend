import React, { PureComponent, useState } from 'react';
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
  Sector,
} from 'recharts';
import {
  ChartSkeleton,
  EmptyViewNew,
  SHARED_PNGS,
  globalStyles,
} from '@zonofi/shared';
import '../campaign-detail.scss';
import { GetString } from '@zonofi/zo-components';

const COLORS = ['#3B82F6', '#F6B53B', '#983BF6', '#01C664', '#FE6A35'];

interface CampaignFunnelProps {
  data: {
    name: string;
    value: number;
  }[];
  isDataLoading: boolean;
  navigateToCampaignCustomers: (status: string) => void;
}

export const CampaignFunnel: React.FC<CampaignFunnelProps> = ({
  data,
  isDataLoading,
  navigateToCampaignCustomers,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const isDataEmpty = data?.every((x) => x?.value === 0);
  const filteredData = data
    ?.map((x, index) => ({ ...x, index }))
    ?.filter((x) => x?.value !== 0);
  const filteredColors = filteredData
    ?.map((x) => x?.index)
    ?.map((y) => COLORS[y]);

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap',
        }}
      >
        {payload.map((entry: any, index: number) => (
          <div
            key={`item-${index}`}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <div
              style={{
                width: '12px',
                height: '12px',
                backgroundColor: entry.color,
                borderRadius: '50%', // Makes it circular
              }}
            />
            <span
              style={{
                fontSize: '14px',
                color: '#333',
                fontFamily: 'Segoe-UI-VF',
              }}
            >
              {entry.value}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const renderCustomLabel = ({
    cx,
    cy,
    midAngle,
    outerRadius,
    index,
  }: {
    cx: number;
    cy: number;
    midAngle: number;
    outerRadius: number;
    index: number;
  }) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 28; // Increase distance of labels
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return activeIndex == index ? null : (
      <text
        x={x}
        y={y}
        fill={filteredColors[index % filteredColors.length]}
        textAnchor={x > cx ? 'start' : 'end'}
        fontSize={14}
        fontFamily={'Segoe-UI-VF'}
      >
        {`${filteredData[index].value}`}
      </text>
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
      percent,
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
        />
        <Sector
          cx={cx}
          cy={cy}
          startAngle={startAngle}
          endAngle={endAngle}
          innerRadius={outerRadius + 2}
          outerRadius={outerRadius + 10}
          fill={fill}
        />
        <path
          d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`}
          stroke={fill}
          fill="none"
        />
        <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" />
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          textAnchor={textAnchor}
          fill="#333"
          fontFamily={'Segoe-UI-Bold'}
        >{`${value}`}</text>
        <text
          x={ex + (cos >= 0 ? 1 : -1) * 12}
          y={ey}
          dy={18}
          textAnchor={textAnchor}
          fill="#333"
          fontFamily={'Segoe-UI-VF'}
        >
          {payload.name}
        </text>
      </g>
    );
  };
  const handleCellClick = (entry: { name: string; value: number }) => {
    navigateToCampaignCustomers(entry?.name);
  };

  return isDataLoading ? (
    <div className="campaign-funnel-skeleton-loader">
      <ChartSkeleton />
    </div>
  ) : isDataEmpty ? (
    <div className="campaign-funnel-empty">
      <img src={SHARED_PNGS.NoRevenueBreakdown} alt="" />
      <span className="campaign-funnel-empty-heading primary-font-semibold">
        No Results
      </span>
      <span className="campaign-funnel-empty-text primary-font-regular">
        This funnel will show how many customers viewed, engaged with, and
        ordered from the campaign. Funnel insights appear once customer
        interactions begin
      </span>
    </div>
  ) : (
    <ResponsiveContainer width="100%" height={450}>
      <PieChart>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={filteredData}
          cx="50%"
          cy="50%"
          outerRadius={140}
          strokeWidth={0.5}
          label={renderCustomLabel}
          activeIndex={activeIndex ?? 89}
          activeShape={renderActiveShape}
          onMouseEnter={(_, index) => setActiveIndex(index)}
          onMouseLeave={() => setActiveIndex(433)}
          style={{ cursor: 'pointer' }}
          pointerEvents="all"
          onClick={(_, index) => handleCellClick(filteredData[index])}
        >
          {filteredData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={filteredColors[index % filteredColors.length]}
              style={{ cursor: 'pointer' }}
            />
          ))}
        </Pie>
        <Legend content={renderLegend} verticalAlign="bottom" align="center" />
      </PieChart>
    </ResponsiveContainer>
  );
};
