import React from 'react';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
//Todo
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

const PaymentsChart = ({ data }) => {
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
  const renderCustomizedLabel = (props) => {
    const { x, y, width, height, value } = props;
    return (
      <text
        x={x}
        y={y}
        fontSize={RFPercentage(0.6)}
        fontFamily="Fira Sans"
        fill="#ffffff"
        dy={-4}
      >
        {value}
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
            {label}
          </text>
          <br />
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
      <BarChart
        width={500}
        height={300}
        data={data}
        margin={{
          top: RFPercentage(2),
          right: RFPercentage(3.6),
          left: RFPercentage(2.4),
          bottom: RFPercentage(1.8),
        }}
      >
        <Tooltip content={customTooltip} cursor={false} />
        <CartesianGrid strokeDasharray="0.05" vertical={false} />
        <XAxis
          dataKey="duration"
          fontSize={RFPercentage(0.6)}
          scale="point"
          padding={{ left: 25 }}
          axisLine={false}
          tickLine={false}
          fontFamily="Fira Sans"
          stroke="#ffffff"
          interval={0}
          tick={{ width: 120 }}
        />
        <YAxis
          fontSize={RFPercentage(0.6)}
          axisLine={false}
          tickLine={false}
          fontFamily="Fira Sans"
          stroke="#ffffff"
          interval={0}
        />
        <Legend formatter={renderLegendText} wrapperStyle={{ bottom: 10 }} />
        <Bar dataKey="Payments" fill="#4968E8" barSize={30} legendType="square">
          <LabelList dataKey="labelData" content={renderCustomizedLabel} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PaymentsChart;
