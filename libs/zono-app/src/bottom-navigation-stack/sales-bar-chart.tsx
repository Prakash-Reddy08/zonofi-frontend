import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { DownloadButton } from '../common';
import { BarChart } from 'react-native-chart-kit';
import { AbstractChartConfig } from 'react-native-chart-kit/dist/AbstractChart';

interface SalesBarChartProps {}

export const SalesBarChart: React.FC<SalesBarChartProps> = () => {
  const screenWidth = Dimensions.get('screen').width;
  const data = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        data: [23, 18, 22, 19],
      },
    ],
  };

  const chartConfig: AbstractChartConfig = {
    backgroundGradientFrom: colors['lightTheme'].white,
    backgroundGradientFromOpacity: 1,
    backgroundGradientTo: colors['lightTheme'].white,
    backgroundColor: 'transparent',
    backgroundGradientToOpacity: 1,
    fillShadowGradientFrom: colors['lightTheme'].steelBlue,
    fillShadowGradientFromOpacity: 1,
    fillShadowGradientTo: colors['lightTheme'].lightSkyBlueOpacity99,
    fillShadowGradientToOpacity: 1,
    color: (opacity) => colors['lightTheme'].white,
    labelColor: (opacity) => colors['lightTheme'].textPrimary,
    formatTopBarValue: (topBarValue) => `${topBarValue}%`,
    strokeWidth: 1, // optional, default 3
    barPercentage: 1.1,
    decimalPlaces: 0,
    useShadowColorFromDataset: false,
    propsForDots: {
      r: '',
    },
    propsForBackgroundLines: {
      stroke: colors['lightTheme'].grey25Opacity,
      strokeDasharray: '',
    },
    propsForLabels: { ...globalStyles.poppinRegular10 },
    barRadius: 2,
  };

  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.borderRd8,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.p16]}>
        <Text
          style={[
            globalStyles.poppinBold16,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.SALES_REPORTS}
        </Text>
        <DownloadButton onPressDownload={() => {}} />
      </View>
      <BarChart
        data={data}
        width={screenWidth - 64}
        height={330}
        yAxisLabel=""
        yAxisSuffix="%"
        yLabelsOffset={32}
        chartConfig={chartConfig}
        fromZero
        showBarTops={false}
        style={{
          ...globalStyles.borderRd8,
          ...globalStyles.mT16,
          ...globalStyles.alignSelfCenter,
        }}
        showValuesOnTopOfBars
      />
      <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.pB12]}>
        <Text
          style={[
            globalStyles.poppinSemiBold10,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.SCHEME_REPORTS}
        </Text>
      </View>
    </View>
  );
};
