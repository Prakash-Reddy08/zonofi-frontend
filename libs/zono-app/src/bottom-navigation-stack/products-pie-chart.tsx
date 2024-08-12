import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { VictoryLabel, VictoryPie } from 'victory-native';
import { titleTruncate } from '@zonofi/common';
import { Text } from '../common';

interface ProductsPieChartProps {}

export const ProductsPieChart: React.FC<ProductsPieChartProps> = () => {
  const data = [
    { x: 'Azithromycin', y: 30, colorScale: colors['lightTheme'].vividLime },
    { x: 'Cefotaxime', y: 22, colorScale: colors['lightTheme'].vividCerulean },
    { x: 'Paracetamol', y: 18, colorScale: colors['lightTheme'].mulberry },
    { x: 'Diethylcarbamazine', y: 16, colorScale: '#5156D2' },
    { x: 'Cetirizine', y: 14, colorScale: '#75E0A3' },
  ];

  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].white },
        globalStyles.borderRd8,
        globalStyles.mV12,
        globalStyles.p16,
      ]}
    >
      <Text
        style={[
          globalStyles.poppinBold16,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {Strings.TOP_PRODUCTS}
      </Text>
      <View style={[globalStyles.flexColAlCenterJcCenter]}>
        <VictoryPie
          colorScale={data.map(({ colorScale }) => colorScale)}
          data={data}
          labels={({ datum }) => [titleTruncate(datum.x, 15), `${datum.y}%`]}
          labelComponent={
            <VictoryLabel
              style={[
                {
                  fill: colors['lightTheme'].textPrimary,
                  ...globalStyles.poppinRegular10,
                },
                {
                  fill: ({ datum }) =>
                    datum.colorScale || colors['lightTheme'].textPrimary,
                  ...globalStyles.poppinBold10,
                },
              ]}
            />
          }
          innerRadius={40}
          height={250}
        />
      </View>
    </View>
  );
};
