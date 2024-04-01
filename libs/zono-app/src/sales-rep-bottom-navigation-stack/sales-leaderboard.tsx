import React from 'react';
import { Text, View } from 'react-native';
import { SalesChartHeader } from './sales-chart-header';
import moment from 'moment';
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { getFormattedAmount } from '../helpers';
import { Avatar } from '../common';

interface Props {}
export const Component: React.FC<Props> = () => {
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('day').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const salesboardData = [
    {
      name: 'Vijay Sharan',
      value: getFormattedAmount(656000),
    },
    {
      name: 'Abhay Khanna',
      value: getFormattedAmount(594000),
    },
    {
      name: 'Bablu Mehta',
      value: getFormattedAmount(576000),
    },
  ];

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.gap24,
        { backgroundColor: colors['lightTheme'].frenchPassBlue },
      ]}
    >
      <SalesChartHeader
        headerText={Strings.SALES_LEADERBOARD}
        datePicker={{
          openDateRange,
          startDate: dateRange.startDate,
          endDate: dateRange.endDate,
          onConfirm,
          onDismiss,
        }}
      />
      <View style={[globalStyles.flexColAlCenterJcSpaceBetn]}>
        {salesboardData.map((data, index) => (
          <View key={index}>
            <Avatar title={data.name} />
            <View>
              <Text>{data.name}</Text>
              <Text>{data.value}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};
