import {
  getUserData,
  useAppSelector,
  useGetOrdersPlacedBySalesManMutation,
  useLazyGetAmountCollectedBySalesManQuery,
  useLazyGetVisitsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { Text, View } from 'react-native';
import { SVGS } from '../assets';
import { Strings } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { useFocusEffect } from '@react-navigation/native';
import { padStart } from 'lodash';

interface Props {}

export const MetricsCard: React.FC<Props> = () => {
  const { inviteId: customerId, workspaceId } = useAppSelector(getUserData);

  const [fetchAmountCollected, amountCollectedRes] =
    useLazyGetAmountCollectedBySalesManQuery();
  const [fetchOrdersPlaced, ordersPlacedRes] =
    useGetOrdersPlacedBySalesManMutation();
  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();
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

  const onOpenDatePicker = React.useCallback(() => {
    setOpenDateRange(true);
  }, [setOpenDateRange]);

  const addZeroIfNeeded = (number) => {
    if (number >= 1 && number <= 9) {
      return '0' + number;
    } else {
      return number;
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchAmountCollected({
        customerId: customerId,
        startDate: moment(dateRange.startDate).format().toString(),
        endDate: moment(dateRange.endDate).format().toString(),
      });

      fetchOrdersPlaced({
        teamMemberId: customerId,
        sellerWorkspaceId: workspaceId,
        startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      });

      fetchVisits({
        startDate: moment(dateRange?.startDate?.toString()).format().toString(),
        endDate: moment(dateRange?.endDate?.toString()).format().toString(),
        userId: customerId,
      });
    }, [dateRange])
  );

  const salesMatrics = [
    {
      label: Strings.TOTAL_CHECKINS,
      value: visitsResponse.data?.length ?? 0,
      textColor: colors['lightTheme'].orange,
      icon: <SVGS.LightGreySend />,
    },
    {
      label: Strings.ORDERS_PLACED,
      value: addZeroIfNeeded(ordersPlacedRes.data?.[0]?.ordersPlaced) ?? 0,
      textColor: colors['lightTheme'].textFour,
      icon: <SVGS.OrdersPlaced />,
    },
    {
      label: Strings.AMOUNT_COLLECTED,
      value: getCalculatedAmount(
        String(amountCollectedRes.data?.AmountCollected ?? 0)
      ),
      textColor: colors['lightTheme'].limeGreen,
      icon: <SVGS.AmountCollected />,
    },
  ];

  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.gap24,
        globalStyles.borderRd16,
        globalStyles.pB20,
        {
          backgroundColor: colors['lightTheme'].white,
          borderWidth: 1,
          borderColor: colors['lightTheme'].background,
        },
      ]}
    >
      <SalesChartHeader
        headerText={Strings.YOUR_METRICS}
        datePicker={{
          startDate: dateRange.startDate,
          endDate: dateRange.endDate,
          onOpenDatePicker,
          openDateRange,
          onConfirm,
          onDismiss,
        }}
        containerStyles={[globalStyles.pH6, globalStyles.pT3]}
      />
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH6]}>
        {salesMatrics.map((data, index) => (
          <View key={index} style={globalStyles.gap4}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold24,
                { color: data.textColor },
              ]}
            >
              {padStart(data.value, 2, '0')}
            </Text>
            <View
              style={[
                globalStyles.flexRow,
                globalStyles.gap6,
                globalStyles.flexRowAlCenterJcCenter,
              ]}
            >
              {data.icon}
              <Text
                numberOfLines={2}
                style={[globalStyles.ttHovesMedium14, { color: '#8590A2' }]}
              >
                {data.label}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};
