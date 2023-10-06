import React, { useContext } from 'react';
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
import { ThemeContext } from '@zonofi/shared';

const data = [
  {
    name: 'Week 1',
    orders: 2400,
  },
  {
    name: 'Week 2',
    orders: 1398,
  },
  {
    name: 'Week 3',
    orders: 9800,
  },
  {
    name: 'Week 4',
    orders: 3908,
  },
];

export const ReceiveOrderChart = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <WrapperChartComponent
      headerText="Received Order"
      component={
        <ResponsiveContainer width={'100%'} height={300} debounce={50}>
          <BarChart
            data={data}
            margin={{
              top: 5,
              bottom: 5,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="name"
              tickLine={false}
              axisLine={false}
              style={{ ...theme.fontConfig.regular, fontSize: 12 }}
            />
            <YAxis  axisLine={false} tickLine={false} style={{ ...theme.fontConfig.regular, fontSize: 12 }} />
            <Tooltip />
            <Legend />
            <Bar barSize={30} dataKey="orders"  name="Orders" fill="#00AAE7" />
          </BarChart>
        </ResponsiveContainer>
      }
    />
  );
};
