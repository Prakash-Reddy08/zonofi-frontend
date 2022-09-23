import React from 'react';
import { DashboardColors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
} from 'recharts';

const InvoicesChart = ({ data }) => {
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
      <AreaChart
        width={500}
        height={400}
        data={data}
        margin={{
          top: RFPercentage(2),
          right: RFPercentage(3.6),
          left: RFPercentage(2.4),
          bottom: RFPercentage(1.8),
        }}
      >
        <defs>
          <linearGradient id="invoicesColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4968E8" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#4968E8" stopOpacity={0} />
          </linearGradient>
        </defs>
        <Tooltip content={customTooltip} cursor={false} />
        <CartesianGrid strokeDasharray="0.05" vertical={false} />
        <XAxis
          dataKey="duration"
          fontSize={RFPercentage(0.6)}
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
        <Area
          dataKey="Invoices"
          stroke="#4968E8"
          fillOpacity={1}
          fill="url(#invoicesColor)"
          legendType="square"
          // label={{
          //   position: 'top',
          //   fontSize: RFPercentage(0.6),
          //   fontFamily: 'Fira Sans',
          //   fill: '#ffffff',
          // }}
        >
          <LabelList dataKey="labelData" content={renderCustomizedLabel} />
        </Area>
      </AreaChart>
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

export default InvoicesChart;
