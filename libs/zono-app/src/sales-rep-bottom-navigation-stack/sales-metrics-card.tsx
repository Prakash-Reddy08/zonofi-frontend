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
import { DateRange } from '../types';

interface Props {
  dateRange: DateRange;
  isRefetch: boolean;
}

export const SalesMetricsCard: React.FC<Props> = ({ dateRange, isRefetch }) => {
  const { inviteId: customerId, workspaceId } = useAppSelector(getUserData);

  const [fetchAmountCollected, amountCollectedRes] =
    useLazyGetAmountCollectedBySalesManQuery();
  const [fetchOrdersPlaced, ordersPlacedRes] =
    useGetOrdersPlacedBySalesManMutation();
  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();
  const addZeroIfNeeded = (number) => {
    if (number >= 1 && number <= 9) {
      return '0' + number;
    } else {
      return number;
    }
  };

  const getData = () => {
    fetchAmountCollected({
      customerId: customerId,
      startDate: moment(dateRange.startDate).format().toString(),
      endDate: moment(dateRange.endDate).format().toString(),
    });

    fetchOrdersPlaced({
      teamMemberIds: [customerId],
      sellerWorkspaceId: workspaceId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
    });

    fetchVisits({
      startDate: moment(dateRange?.startDate?.toString()).format().toString(),
      endDate: moment(dateRange?.endDate?.toString()).format().toString(),
      userId: customerId,
    });
  };
  
  useFocusEffect(
    React.useCallback(() => {
      getData();
    }, [dateRange])
  );

  React.useEffect(() => {
    if (isRefetch) {
      getData();
    }
  }, [isRefetch]);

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
        globalStyles.borderWidth1,
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].background,
        },
      ]}
    >
      <SalesChartHeader
        headerText={Strings.YOUR_METRICS}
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
