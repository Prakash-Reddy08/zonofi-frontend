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

const colors = ['#D55193', '#6C46A8', '#4968E8', '#5BBE84'];
const InvoiceAgingChart = ({ data }) => {
  const renderCustomizedLabel = (props) => {
    const { x, y, width, height, value } = props;
    return (
      <text
        x={x + width}
        y={y + height / 2}
        fontSize={RFPercentage(0.6)}
        fontFamily="Fira Sans"
        fill="#ffffff"
        textAnchor="outside"
        dx={4}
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
          dataKey="Invoices"
          fontSize={RFPercentage(0.6)}
          type="number"
          axisLine={false}
          tickLine={false}
          fontFamily="Fira Sans"
          stroke="#ffffff"
          interval={0}
          tick={{ width: 75 }}
        />
        <YAxis
          dataKey="duration"
          type="category"
          fontSize={RFPercentage(0.6)}
          reversed={true}
          scale="point"
          padding={{ bottom: 20 }}
          axisLine={false}
          tickLine={false}
          fontFamily="Fira Sans"
          stroke="#ffffff"
          interval={0}
          tick={{ width: 100 }}
        />
        <Bar dataKey="Invoices">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index]} />
          ))}
          <LabelList dataKey="labelData" content={renderCustomizedLabel} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default InvoiceAgingChart;
