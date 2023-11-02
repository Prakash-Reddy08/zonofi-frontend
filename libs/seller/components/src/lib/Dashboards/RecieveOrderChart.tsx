import React, { useContext, useEffect, useState } from 'react';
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
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';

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
  const [selectedDateId, setSelectedDateId] = useState<string>(
    ReportsDateSelectionOptionsArray[2].label
  );
  const [dateSelectionRange, setDateSelectionRange] = useState<SelectDateRange>();

  useEffect(() => {
    const dateRange = ReportsDateSelectionOptionsArray?.find(
      (x) => x.label === selectedDateId
    ).dateTime;
    setDateSelectionRange(dateRange);
  }, [selectedDateId]);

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
      selectedDateId={selectedDateId}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId)
      }}

    />
  );
};
