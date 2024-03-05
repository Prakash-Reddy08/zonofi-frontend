import React from 'react';
import { View, Text, ViewStyle, StyleProp } from 'react-native';
import { colors, globalStyles } from '../styles';
import { VictoryPie } from 'victory-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';

interface Props {
  data: { x: number; y: number; label: string; fill: string }[];
  label: string;
  height?: number;
  width?: number;
  innerRadius?: number;
  startAngle?: number;
  endAngle?: number;
  padding?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  labelContainerStyle?: StyleProp<ViewStyle>;
}

export const HalfDoughnutChart: React.FC<Props> = ({
  data,
  height = ACTUAL_HEIGHT * 0.15,
  width = ACTUAL_WIDTH * 0.4,
  label,
  padding = {
    top: 0,
    bottom: -40,
    left: 0,
    right: 0,
  },
  innerRadius = 50,
  startAngle = -90,
  endAngle = 90,
  labelContainerStyle = [
    globalStyles.alignItemsCenter,
    globalStyles.posAbsolute,
    globalStyles.posBottom40,
  ],
}) => {
  return (
    <View
      style={{
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <VictoryPie
        data={data}
        innerRadius={innerRadius}
        colorScale={data.map((data) => data.fill)}
        startAngle={startAngle}
        endAngle={endAngle}
        height={height}
        width={width}
        style={{ labels: { display: 'none' } }}
        cornerRadius={10}
        padding={padding}
      />
      <View style={labelContainerStyle}>
        <Text
          style={[
            globalStyles.poppinBold20,
            { color: colors['lightTheme'].black },
          ]}
        >
          {data[0].label}
        </Text>
        <Text
          style={[
            globalStyles.poppinRegular10,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {label}
        </Text>
      </View>
    </View>
  );
};
