import { View, Text } from 'react-native';
import { WrapperChartComponent } from './WrapperComponent';
import React, { useContext } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import { PieChart } from './PieChart';
export const GaugeChart = () => {
  const { theme } = useContext(ThemeContext);
  const fulfillmentData = [
    { value: 75, color: '#ADD219' },
    { value: 25, color: '#F3F4F6' },
  ];
  const bouncedData = [
    { value: 24, color: '#F39C26' },
    { value: 76, color: '#F3F4F6' },
  ];

  const childComponent = () => {
    return (
      // @ts-ignore
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 20 }}>
        <View>
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 18,
              color: colors.gray.color,
              textAlign: 'center',
            }}
          >
            {' '}
            Fulfilment Rate
          </Text>
          <PieChart data={fulfillmentData} value={75} />
        </View>
        <View>
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 18,
              color: colors.gray.color,
              textAlign: 'center',
            }}
          >
            {' '}
            Bounced Rate
          </Text>
          <PieChart data={bouncedData} value={24} />
        </View>
      </View>
    );
  };
  return (
    <WrapperChartComponent
      headerText="Order Fulfillment Rate"
      component={childComponent()}
    />
  );
};
