import React from 'react';
import {
  PieChart,
  Pie,
  ResponsiveContainer,
  Cell,
  Legend,
  Tooltip,
  Sector,
} from 'recharts';
import { ChartSkeleton, SHARED_PNGS } from '@zonofi/shared';
import '../campaign-detail.scss';
import { GetString } from '@zonofi/zo-components';

const COLORS = ['#3B82F6', '#60A5FA', '#983BF6', '#01C664', '#FE6A35'];

interface CampaignFunnelProps {
  data: {
    name: string;
    value: number;
    id: string;
  }[];
  isDataLoading: boolean;
  navigateToCampaignCustomers: (status: string) => void;
}

export const CampaignFunnel: React.FC<CampaignFunnelProps> = ({
  data,
  isDataLoading,
  navigateToCampaignCustomers,
}) => {
  const isDataEmpty = data?.every((x) => x?.value === 0);
  const filteredData = data
    ?.map((x, index) => ({ ...x, index }))
    ?.filter((x) => x?.value !== 0);
  const filteredColors = filteredData
    ?.map((x) => x?.index)
    ?.map((y) => COLORS[y]);
  const renderLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    value,
  }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = innerRadius + (outerRadius - innerRadius) / 2; // center of arc
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="#fff"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize={14}
        fontFamily="Segoe-UI-VF"
      >
        {value}
      </text>
    );
  };

  const renderLegend = (props: any) => {
    const { payload } = props;
    console.log('payload', payload);
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap',
          marginTop: '20px',
        }}
      >
        {payload.map((entry: any, index: number) => (
          <div
            key={`legend-${index}`}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <div
              style={{
                width: '12px',
                height: '12px',
                backgroundColor: entry.color,
                borderRadius: '50%',
              }}
            />
            <span
              style={{
                fontSize: '14px',
                color: '#333',
                fontFamily: 'Segoe-UI-VF',
              }}
            >
              {`${entry.value} (${entry?.payload?.value})`}
            </span>
          </div>
        ))}
      </div>
    );
  };

  const CustomTooltip = ({ active, payload, coordinate }: any) => {
    if (active && payload && payload.length) {
      const { name, value, midAngle } = payload[0].payload;
      const { x: cx, y: cy } = coordinate;
      const outerRadius = 120; // same as Pie.outerRadius
      const offset = 12; // how far out from arc the tooltip sits

      const RADIAN = Math.PI / 180;
      const tooltipRadius = outerRadius + offset;

      const x = cx + tooltipRadius * Math.cos(-midAngle * RADIAN);
      const y = cy + tooltipRadius * Math.sin(-midAngle * RADIAN);

      return (
        <div
          style={{
            // position: 'relative',
            // top: y,
            // left: x,
            transform: 'translate(-60, -60px)',
            background: '#fff',
            padding: '8px 12px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            fontFamily: 'Segoe-UI-VF',
            boxShadow: '0 0 8px rgba(0, 0, 0, 0.1)',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          <strong>{name}</strong>: {value}
        </div>
      );
    }
    return null;
  };

  const handleCellClick = (entry: {
    name: string;
    value: number;
    id: string;
  }) => {
    navigateToCampaignCustomers(entry?.id);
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
        interactions begin.
      </span>
    </div>
  ) : (
    <div style={{ position: 'relative', width: '100%', height: 450 }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<CustomTooltip />} />
          <Pie
            data={filteredData}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={120}
            innerRadius={70}
            labelLine={false}
            label={renderLabel}
            cornerRadius={6}
            onClick={(entry) => handleCellClick(entry)}
            isAnimationActive={true}
          >
            {filteredData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={filteredColors[index % filteredColors.length]}
                style={{
                  cursor: 'pointer',
                  transition: 'transform 0.3s ease-in-out',
                  transformOrigin: 'center',
                }}
                onMouseEnter={(e: any) => {
                  e.target.style.transform = 'scale(1.05)';
                }}
                onMouseLeave={(e: any) => {
                  e.target.style.transform = 'scale(1)';
                }}
              />
            ))}
          </Pie>
          <Legend
            content={renderLegend}
            verticalAlign="bottom"
            align="center"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
