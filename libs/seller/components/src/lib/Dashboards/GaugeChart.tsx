import { View, Text } from 'react-native';
import { WrapperChartComponent } from './WrapperComponent';
import React, { useContext, useEffect, useState } from 'react';
import { ThemeContext, colors } from '@zonofi/shared';
import { PieChart } from './PieChart';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';
export const GaugeChart = () => {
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
      selectedDateId={selectedDateId}
      showSort={false}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId);
      }}
    />
  );
};
