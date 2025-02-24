import React, { PureComponent } from 'react';
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from 'recharts';
import { SHARED_PNGS, globalStyles } from '@zonofi/shared';

const COLORS = ['#0067FF', '#32A7E8', '#8C3CFF', '#2ABB7F'];

interface CampaignFunnelProps {
  data: {
    name: string;
    value: number;
  }[];
}

export const CampaignFunnel: React.FC<CampaignFunnelProps> = ({ data }) => {
  const isDataEmpty = data?.every((x) => x?.value === 0);
  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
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
                fontFamily: 'Segoe-UI',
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

    return (
      <text
        x={x}
        y={y}
        fill={COLORS[index % COLORS.length]}
        textAnchor={x > cx ? 'start' : 'end'}
        fontSize={14}
        fontFamily={'Segoe-UI'}
      >
        {`${data[index].value}`}
      </text>
    );
  };

  return isDataEmpty ? (
    <div
      style={{
        height: 450,
        width: '100%',
        ...globalStyles.displayFlex,
        ...globalStyles.flexColAlCenterJcCenter,
      }}
    >
      <img src={SHARED_PNGS.NoDataGraph} style={{height: 350}} />
    </div>
  ) : (
    <ResponsiveContainer width="100%" height={450}>
      <PieChart>
        <Pie
          dataKey="value"
          isAnimationActive={false}
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={140}
          strokeWidth={0.5}
          label={renderCustomLabel}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend content={renderLegend} verticalAlign="bottom" align="center" />
      </PieChart>
    </ResponsiveContainer>
  );
};
