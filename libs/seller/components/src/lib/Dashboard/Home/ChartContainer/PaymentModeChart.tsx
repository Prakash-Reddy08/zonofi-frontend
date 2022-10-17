import React from 'react';
import { DashboardColors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {
  PieChart,
  Pie,
  Sector,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts';

const COLORS = [
  '#6C46A8',
  '#007AB2',
  '#5BBE84',
  '#4968E8',
  '#b300b3',
  '#cc6600',
  '#6666ff',
  '#ffcc66',
  '#3399ff',
];

const RADIAN = Math.PI / 180;
const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
  index,
}) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 1.1;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  const value = percent * 100;
  return (
    <text
      x={x}
      y={y}
      fontFamily="Fira Sans"
      fontSize={RFPercentage(0.6)}
      fill="white"
      textAnchor={x > cx ? 'start' : 'end'}
      dominantBaseline="central"
    >
      {value > 2 && `${value.toFixed(1)}%`}
    </text>
  );
};

const renderLegendText = (value: string, entry: any) => {
  return (
    <span
      style={{
        color: '#ffffff',
        fontSize: RFPercentage(0.7),
        fontFamily: 'Fira Sans',
      }}
    >
      {value}
    </span>
  );
};
const PaymentModeChart = ({ data }) => {
  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            borderRadius: 3,
            borderWidth: 1,
            padding: 6,
            backgroundColor: '#697ed6',
            borderColor: '#ffffff',
          }}
        >
          <text
            style={{
              color: '#ffffff',
              fontFamily: 'Fira Sans',
              fontSize: RFPercentage(0.7),
            }}
          >
            {payload[0].name} : ₹{payload[0].value}
          </text>
        </div>
      );
    }

    return null;
  };
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart width={400} height={400}>
        <Tooltip content={customTooltip} />
        <Legend formatter={renderLegendText} />
        <Pie
          isAnimationActive={false}
          data={data}
          cx="50%"
          cy="52%"
          labelLine={false}
          label={renderCustomizedLabel}
          legendType="square"
          stroke="none"
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
};

const styles = EStyleSheet.create({
  container: {
    display: 'flex',
    backgroundColor: DashboardColors.zonoPrimaryDark,
    alignItems: 'center',
    width: '49%',
    height: '50%',
    borderRadius: 6,
  },
  title: {
    marginLeft: 10,
    marginTop: 12,
    color: 'white',
  },
});

export default PaymentModeChart;
