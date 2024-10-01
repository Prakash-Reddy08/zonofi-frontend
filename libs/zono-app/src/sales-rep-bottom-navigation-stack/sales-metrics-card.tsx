import {
  getUserData,
  useAppSelector,
  useGetLoggedInUserType,
  useGetOrdersPlacedBySalesManMutation,
  useLazyGetAmountCollectedBySalesManQuery,
  useLazyGetVisitsQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { SVGS } from '../assets';
import { Strings, ZONOAPPROUTES } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { padStart } from 'lodash';
import { DateRange, InviteUserType } from '../types';
import { Text } from '../common';
import { Divider } from 'react-native-paper';

interface Props {
  dateRange: DateRange;
  isRefetch: boolean;
}

export const SalesMetricsCard: React.FC<Props> = ({ dateRange, isRefetch }) => {
  const navigation = useNavigation();
  const { inviteId: customerId, workspaceId } = useAppSelector(getUserData);
  const [fetchAmountCollected, amountCollectedRes] =
    useLazyGetAmountCollectedBySalesManQuery();
  const [fetchOrdersPlaced, ordersPlacedRes] =
    useGetOrdersPlacedBySalesManMutation();
  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();
  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;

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
      teamMemberId: customerId,
      sellerWorkspaceId: workspaceId,
      isSeller: !isSales,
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

  const onPressItem = (index: number) => {
    if (index === 0 || index === 1) {
      const id = index === 0 ? 1 : 0;
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK_SALES_REP, {
        screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
        params: { id, dateRange },
      });
    }
  };

  return (
    <View
      style={[
        globalStyles.pV16,
        globalStyles.gap24,
        globalStyles.borderRd16,
        globalStyles.pB20,
        globalStyles.mH16,
        globalStyles.borderWidth1,
        {
          backgroundColor: colors['lightTheme'].white,
          borderColor: colors['lightTheme'].background,
        },
      ]}
    >
      <SalesChartHeader
        headerText={Strings.YOUR_METRICS}
        containerStyles={[
          globalStyles.pH6,
          globalStyles.pT3,
          globalStyles.pH16,
        ]}
        dateRange={dateRange}
      />
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH16]}
      >
        {salesMatrics.map((data, index) => (
          <Pressable
            key={index}
            style={globalStyles.gap4}
            disabled={false}
            onPress={() => onPressItem(index)}
          >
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
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textPrimaryGrey },
                ]}
              >
                {data.label}
              </Text>
            </View>
          </Pressable>
        ))}
      </View>
      <ClockInCard />
    </View>
  );
};

const ClockInCard = () => {
  const onCardPress = () => {
    console.log('onCardPress');
  };
  const onClockInNOut = () => {
    console.log('onClockIn');
  };
  return (
    <View>
      <Divider style={[globalStyles.divider, globalStyles.mB12]} />
      <Pressable
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.pH16]}
        onPress={onCardPress}
      >
        <View style={[globalStyles.flexRowAlCenter, globalStyles.gap12]}>
          <SVGS.ClockIn />
          <View style={[globalStyles.flexRow]}>
            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                18 Sep
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: colors['lightTheme'].textPrimaryGrey,
                    },
                  ]}
                >
                  {' '}
                  Wednesday
                </Text>
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  {
                    color: colors['lightTheme'].tertiaryTextBlack,
                  },
                ]}
              >
                0.05h / 8h
              </Text>
            </View>
            <SVGS.ArrowRightXS style={[globalStyles.mT2]} />
          </View>
        </View>
        <TouchableOpacity
          onPress={onClockInNOut}
          style={[
            globalStyles.alCentJcCenter,
            globalStyles.borderRd24,
            globalStyles.pV12,
            globalStyles.pH18,
            {
              backgroundColor: colors['lightTheme'].black,
            },
          ]}
        >
          <Text
            style={[
              globalStyles.textAlignCenter,
              globalStyles.ttHovesDemiBold14,
              {
                color: colors['lightTheme'].white,
              },
            ]}
          >
            Clock In
          </Text>
        </TouchableOpacity>
      </Pressable>
    </View>
  );
};
