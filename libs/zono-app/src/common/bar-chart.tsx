import { View } from 'react-native';
import {
  VictoryAxis,
  VictoryBar,
  VictoryChart,
  VictoryTheme,
} from 'victory-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { colors } from '../styles';

interface BarChartProps {
  width?: number;
  height?: number;
  chartData: Array<{ x: number; y: number }>;
  tickValues?: Array<number>;
  padding?: { top: number; bottom: number; left: number; right: number };
  domainPadding?: number;
}

export const BarChart: React.FC<BarChartProps> = ({
  tickValues = [0, 2, 4, 6, 8, 10],
  chartData,
  width = ACTUAL_WIDTH * 0.9,
  height = ACTUAL_HEIGHT * 0.25,
  padding = { top: 0, bottom: 10, left: 40, right: 0 },
  domainPadding = 20,
}) => {
  return (
    <View
      style={{
        backgroundColor: colors['lightTheme'].white,
      }}
    >
      <VictoryChart
        width={width}
        height={height}
        domainPadding={domainPadding}
        padding={padding}
        theme={VictoryTheme.material}
      >
        <VictoryAxis
          style={{
            grid: { stroke: colors['lightTheme'].transparent },
            axis: { stroke: colors['lightTheme'].transparent },
            ticks: { stroke: colors['lightTheme'].transparent },
            tickLabels: { fill: colors['lightTheme'].transparent },
          }}
        />
        <VictoryAxis
          dependentAxis
          style={{
            grid: {
              stroke: colors['lightTheme'].grey25Opacity,
              strokeWidth: 0.5,
              strokeDasharray: '',
            },
            axis: { stroke: colors['lightTheme'].transparent },
            ticks: { stroke: colors['lightTheme'].transparent },
          }}
          tickValues={tickValues}
          tickFormat={(x) => (x === 0 ? x : `${x}L`)}
        />
        <VictoryBar
          style={{
            data: {
              fill: colors['lightTheme'].vividCerulean,
            },
          }}
          data={chartData}
          x="x"
          y="y"
        />
      </VictoryChart>
    </View>
  );
};
