// import './styles.css';
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';

const data = [
  {
    name: 'Week 1',
    uv: 4000,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Week 2',
    uv: 3000,
    pv: 1398,
    amt: 2210,
  },
  {
    name: 'Week 3',
    uv: 2000,
    pv: 9800,
    amt: 2290,
  },
  {
    name: 'Week 4',
    uv: 2780,
    pv: 3908,
    amt: 2000,
  }
];

export const ReceiveOrderChart = () => {
  return (
    <WrapperChartComponent
      headerText="Received Order"
      component={
        <ResponsiveContainer width={'100%'} height={300} debounce={50}>
        <BarChart
          width={500}
          height={300}
          data={data}
          margin={{
            top: 5,
            // right: 30,
            // left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar barSize={30} dataKey="pv" fill="#00AAE7" />
          {/* <Bar dataKey="uv" fill="#82ca9d" /> */}
        </BarChart>
        </ResponsiveContainer>
      }
    />
  );
};
