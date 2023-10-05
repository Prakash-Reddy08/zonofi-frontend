import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import {
  Cell,
  Label,
  Pie,
  PieChart as PieChartView,
  Tooltip,
} from 'recharts';

interface Props {
  data: {
    value: number;
    color: string;
  }[];
  value: number;
  width?: number;
  height?: number;
  textStyles?: any;
}

export const PieChart: React.FC<Props> = ({
  data,
  value,
  width = 250,
  height = 300,
  textStyles = {},
}) => {
  const { theme } = useContext(ThemeContext);
  return (
    <PieChartView width={width} height={height}>
      <Pie
        data={data}
        dataKey="value"
        startAngle={180}
        endAngle={0}
        innerRadius="60%"
        outerRadius="100%"
        animationDuration={2000}
        isAnimationActive={true}
        animationEasing="ease-out"
      >
        {data.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} />
        ))}
        <Tooltip />
        <Label
          value={`${value}%`}
          position="centerBottom"
          style={{
            fontSize: '24px',
            ...theme.fontConfig.bold,
            ...textStyles,
          }}
        />
      </Pie>
    </PieChartView>
  );
};
