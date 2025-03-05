import React from 'react';
import {
  BarChart,
  XAxis,
  YAxis,
  Bar,
  Cell,
  LabelList,
  ReferenceLine,
} from 'recharts';

interface HorizantalBarGraphProps {
  data: {
    id: string;
    name: string;
    value: number;
    valueIncrease: number;
  }[];
}

export const HorizantalBarGraph: React.FC<HorizantalBarGraphProps> = ({
  data = [],
}) => {
  const chartHeight = data.length * 25;
  const chartWidth = 400;

  // Calculate dynamic X-axis range
  const minValue = Math.min(...data.map((d) => d.valueIncrease), 0);
  const maxValue = Math.max(...data.map((d) => d.valueIncrease), 0);

  // Add padding for better visualization
  const padding = (maxValue - minValue) * 0.1 || 10;
  const dynamicMin = minValue - padding;
  const dynamicMax = maxValue + padding;

  return (
    <BarChart
      layout="vertical"
      width={chartWidth}
      height={chartHeight}
      data={data}
      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
    >
      <XAxis type="number" domain={[dynamicMin, dynamicMax]} hide />
      <YAxis type="category" dataKey="name" hide />
      <ReferenceLine x={0} stroke="#000" />
      <Bar dataKey="valueIncrease" barSize={8} radius={[0, 4, 4, 0]}>
        {data.map((entry, index) => (
          <Cell
            key={`cell-${index}`}
            fill={entry.valueIncrease >= 0 ? '#2ABB7F' : '#DD360C'}
          />
        ))}
        <LabelList
          dataKey="name"
          position="right"
          fill="#000"
          fontSize={13}
          className="primary-font-regular"
          content={(props) => {
            const { y, index } = props;
            const entry = data[index];

            let labelX =
              ((entry.valueIncrease - dynamicMin) / (dynamicMax - dynamicMin)) *
              chartWidth;

            if (entry.valueIncrease < 0) {
              labelX -= 125;
            }

            return (
              <text
                x={labelX}
                y={Number(y) + 10}
                fill="#000"
                fontSize={13}
                className="primary-font-regular"
              >
                {`${entry.name} (${entry.valueIncrease}%)`}
              </text>
            );
          }}
        />
      </Bar>
    </BarChart>
  );
};
