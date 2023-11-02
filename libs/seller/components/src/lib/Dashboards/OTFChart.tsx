import React, { useContext, useMemo, useState, useEffect } from 'react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';
import { ThemeContext } from '@zonofi/shared';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';


const data = [
  { name: 'Cart', pv: 1500 },
  { name: 'Submitted', pv: 1000 },
  { name: 'Invoiced', pv: 500 },
  { name: 'Shipped', pv: 250 },
];

export const OTIFChart = () => {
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

  console.log('dateSelectionRange', dateSelectionRange)

  return (
    <WrapperChartComponent
      headerText="OTIF - Absolute Order"
      component={<SimpleBarChart data={data} xKey="name" yKey="pv" />}
      selectedDateId={selectedDateId}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId);
      }}
    />
  );
};

const colors = ['#00AAE7', '#ADD219', '#5156D2', '#75E0A3'];

let ctx;

const measureText12SegoeUI = (text) => {
  if (!ctx) {
    ctx = document.createElement('canvas').getContext('2d');
    ctx.font = "12px 'Segoe-UI";
  }

  return ctx.measureText(text).width;
};

const BAR_AXIS_SPACE = 10;

const SimpleBarChart = ({ data, yKey, xKey }) => {
  const { theme } = useContext(ThemeContext);

  const maxTextWidth = useMemo(
    () =>
      data.reduce((acc, cur) => {
        const value = cur[yKey];
        const width = measureText12SegoeUI(value.toLocaleString());
        if (width > acc) {
          return width;
        }
        return acc;
      }, 0),
    [data, yKey]
  );

  return (
    <ResponsiveContainer width={'100%'} height={300} debounce={50}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ left: 10, right: maxTextWidth + BAR_AXIS_SPACE }}
      >
        <CartesianGrid horizontal={false} />
        <XAxis
          hide
          axisLine={false}
          tickLine={false}
          type="number"
          style={{ ...theme.fontConfig.regular, fontSize: 12 }}
        />
        <YAxis
          yAxisId={0}
          dataKey={xKey}
          type="category"
          axisLine={false}
          tickLine={false}
          style={{ ...theme.fontConfig.regular, fontSize: 12 }}
        />
        <YAxis
          orientation="right"
          yAxisId={1}
          dataKey={yKey}
          type="category"
          axisLine={false}
          tickLine={false}
          tickFormatter={(value) => value.toLocaleString()}
          mirror
          tick={{
            transform: `translate(${maxTextWidth + BAR_AXIS_SPACE}, 0)`,
          }}
          style={{ ...theme.fontConfig.regular, fontSize: 12 }}
        />
        <Bar barSize={30} dataKey={yKey} minPointSize={2}>
          {data.map((d, idx) => {
            return (
              <Cell key={d[xKey]} style={{ padding: 50 }} fill={colors[idx]} />
            );
          })}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};
