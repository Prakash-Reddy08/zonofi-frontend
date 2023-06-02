import { currencyFormat } from '@zonofi/seller-helpers';
import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {
  BarChart,
  Bar,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

const CollectionBarChart = ({ data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const renderCustomizedLabel = (props) => {
    const { x, y, width, height, value } = props;
    return (
      <text
        x={x + width}
        y={y + height}
        fontSize={RFPercentage(0.6)}
        fontFamily={theme.fontConfig.regular.fontFamily}
        fill={theme.text.primary}
        textAnchor="outside"
        dx={4}
      >
        {currencyFormat.format(value)}
      </text>
    );
  };

  const customTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div
          style={{
            borderRadius: 3,
            borderWidth: 1,
            padding: 6,
            backgroundColor: '#697ed6',
            borderColor: theme.text.primary,
          }}
        >
          <text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: RFPercentage(0.7),
            }}
          >
            {label}
          </text>
          <br />
          <text
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: RFPercentage(0.7),
            }}
          >
            {payload[0].name} : {currencyFormat.format(payload[0].value)}
          </text>
        </div>
      );
    }
    return null;
  };

  const renderLegendText = (value: string, entry: any) => {
    return (
      <span
        style={{
          color: theme.text.primary,
          fontSize: RFPercentage(0.7),
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
      >
        {value}
      </span>
    );
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        layout="vertical"
        data={data}
        margin={{
          top: RFPercentage(1.8),
          right: RFPercentage(4.2),
          left: RFPercentage(0.6),
          bottom: RFPercentage(0.3),
        }}
      >
        <Tooltip content={customTooltip} cursor={false} />
        <CartesianGrid strokeDasharray="0.05" horizontal={false} />
        <XAxis
          dataKey="amount"
          fontSize={RFPercentage(0.6)}
          type="number"
          axisLine={false}
          tickLine={false}
          fontFamily={theme.fontConfig.regular.fontFamily}
          stroke={theme.text.primary}
          interval={0}
          tick={{ width: 75 }}
        />
        <YAxis
          dataKey="teamMemberName"
          type="category"
          fontSize={RFPercentage(0.6)}
          reversed={true}
          scale="point"
          padding={{ bottom: 20 }}
          axisLine={false}
          tickLine={false}
          fontFamily={theme.fontConfig.regular.fontFamily}
          stroke={theme.text.primary}
          interval={0}
          tick={{ width: 100 }}
          tickFormatter={(value: string) => {
            if (value.length > 8) {
              return `${value.slice(0, 7)}...`;
            } else {
              return value;
            }
          }}
        />
        <Legend
          formatter={renderLegendText}
          wrapperStyle={{ bottom: 10 }}
          iconSize={8}
          align="center"
        />
        <Bar
          dataKey="amount"
          fill="#64E6BA"
          legendType="circle"
          barSize={10}
          radius={[0, 5, 5, 0]}
          isAnimationActive={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill="#64E6BA" />
          ))}
          <LabelList dataKey="amount" content={renderCustomizedLabel} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default CollectionBarChart;
