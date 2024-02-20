import React, { useContext, useEffect, useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { curveCardinal } from 'd3-shape';
import { ThemeContext } from '@zonofi/shared';
import { WrapperChartComponent } from './WrapperComponent';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';

const data = [
  {
    name: '',
    uv: 0,
    pv: 0,
    amt: 0,
    lv: 0,
  },

  {
    name: '7th Oct',
    uv: 110,
    pv: 240,
    amt: 240,
    lv: 100,
  },

  {
    name: '14th Oct',
    uv: 300,
    pv: 139,
    amt: 221,
    lv: 200,
  },

  {
    name: '21th Oct',
    uv: 180,
    pv: 980,
    amt: 229,
    lv: 300,
  },

  {
    name: '28th Oct',
    uv: 301,
    pv: 390,
    amt: 200,
    lv: 400,
  },
];

const cardinal = curveCardinal.tension(0);

export const SalesReportChart = ({minWidth}) => {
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
      headerText="Sales Report"
      showSort={false}
      containerStyles={{minWidth, flexBasis: '36%', }}
      component={
        <ResponsiveContainer width={'100%'} height={300} debounce={50}>
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 30,
              left: 0,
              bottom: 0,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              style={{ ...theme.fontConfig.regular, fontSize: 12 }}
              dataKey="name"
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              style={{ ...theme.fontConfig.regular, fontSize: 12 }}
              dataKey="lv"
              axisLine={false}
              tickLine={false}
            />
            <Tooltip />
            <Area
              dot={{ stroke: '#4481B4', strokeWidth: 2 }}
              type={cardinal}
              dataKey="uv"
              stroke="#93CEFF"
              fill="#4481B4"
              fillOpacity={0.2}
              isAnimationActive={true}
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      }
      selectedDateId={selectedDateId}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId)
      }}
    />
  );
};
