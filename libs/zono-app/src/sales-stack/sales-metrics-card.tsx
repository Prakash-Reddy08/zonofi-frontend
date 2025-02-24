import {
  getCurrentTrip,
  getFieldAutomationConfig,
  getUserData,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetVisitsQuery,
  useLazyTripStockListQuery,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { Pressable, View } from 'react-native';
import { SVGS } from '../assets';
import { ZONOAPPROUTES } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { padStart } from 'lodash';
import { DateRangeInString, InviteUserType } from '../types';
import { Text } from '../common';
import { SalesClockInCard } from './sales-clockin-card';
import { padStartZero } from '../helpers';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { TripStockCard } from './trip-stock-card';
import { Strings } from '../locales';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

const LOADER_SIZE = 60;
interface Props {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  showClockinModal: () => void;
}

export const SalesMetricsCard: React.FC<Props> = ({
  dateRange,
  isRefetch,
  showClockinModal,
}) => {
  const navigation = useNavigation();
  const { inviteId: customerId = '', workspaceId = '' } =
    useAppSelector(getUserData);
  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();
  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;
  const tripId = useAppSelector(getCurrentTrip)?.tripId || '';
  const { enableTripStockEntry } =
    useAppSelector(getFieldAutomationConfig) || {};
  const [tripStockList] = useLazyTripStockListQuery();

  React.useEffect(() => {
    if (tripId) tripStockList({ tripId, sellerWorkspaceId: workspaceId });
  }, [tripId, tripStockList, workspaceId]);

  const isLoading = React.useMemo(
    () =>
      visitsResponse.isUninitialized ||
      visitsResponse.isFetching ||
      visitsResponse.isLoading,
    [visitsResponse]
  );

  const getData = () => {
    fetchVisits({
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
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
      value: padStartZero(visitsResponse.data?.visits.length || 0),
      textColor: colors['lightTheme'].orange,
      icon: <SVGS.LightGreySend />,
    },
    {
      label: Strings.ORDERS_PLACED,
      value: padStartZero(
        visitsResponse.data?.visits.reduce(
          (totaOrdersCnt, visit) =>
            totaOrdersCnt + (visit.activities?.orders?.length || 0),
          0
        ) || 0
      ),
      textColor: colors['lightTheme'].textFour,
      icon: <SVGS.OrdersPlaced />,
    },
    {
      label: Strings.AMOUNT_COLLECTED,
      value: getCalculatedAmount(
        visitsResponse?.data?.visits
          ?.reduce((totalCollectAmt, visit) => {
            let currTotalAmt = 0;
            if (visit?.activities?.payments?.length) {
              currTotalAmt =
                visit?.activities?.payments?.reduce(
                  (totalCurPaymntAmt, curPaymnt) =>
                    totalCurPaymntAmt + (curPaymnt?.amountPaid || 0),
                  0
                ) || 0;
            }
            return currTotalAmt + totalCollectAmt;
          }, 0)
          ?.toString() || '0'
      ),
      textColor: colors['lightTheme'].limeGreen,
      icon: <SVGS.AmountCollected />,
    },
  ];

  const onPressItem = (index: number) => {
    if (index === 0 || index === 1) {
      const id = index === 0 ? 1 : 0;
      // @ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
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
            style={[globalStyles.gap4]}
            disabled={false}
            onPress={() => onPressItem(index)}
          >
            {isLoading ? (
              <ShimmerView
                height={LOADER_SIZE / 2}
                width={LOADER_SIZE}
                visible={false}
                shimmerStyle={[globalStyles.mL12, globalStyles.borderRd12]}
              />
            ) : (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold24,
                  globalStyles.textAlignLeft,
                  { color: data.textColor },
                ]}
              >
                {padStart(data.value, 2, '0')}
              </Text>
            )}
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
      <SalesClockInCard showClockinModal={showClockinModal} />
      {enableTripStockEntry && (
        <TripStockCard showClockinModal={showClockinModal} />
      )}
    </View>
  );
};
