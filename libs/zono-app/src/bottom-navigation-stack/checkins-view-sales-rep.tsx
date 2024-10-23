import { FlashList } from '@shopify/flash-list/src';
import {
  VisitResponse,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useGetOrdersPlacedBySalesManForCustomerMutation,
  useLazyGetVisitsQuery,
} from '@zonofi/seller-rtk-store';
import _, { camelCase, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  Pressable,
  Animated as RNAnimated,
  RefreshControl,
  StyleSheet,
  View,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { Avatar, EmptyStateView, ListShimmerLoader, Text } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from './header-with-sub';
import { DateRange, InviteUserType } from '../types';
import { useCustomerCheckinList } from '../hooks';
import { getCalculatedAmount } from '@zonofi/common';

interface CheckInsViewProps {
  navigate: (id: string) => void;
  paddingTop?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
  dateRange?: DateRange;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);

export const CheckInsView: React.FC<CheckInsViewProps> = ({
  navigate,
  paddingTop = 0,
  headerTransparentOnScroll,
  dateRange,
}) => {
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;
  const { response } = useCustomerCheckinList({
    dateRange,
    isRefetch: refreshing,
    ...(isSales ? { teamMemberId } : {}),
  });

  const renderItem = React.useCallback(({ item }: { item: VisitResponse }) => {
    return <VisitListItem item={item} isSales={isSales} />;
  }, []);

  return response?.isLoading ||
    response?.isFetching ||
    response?.isUninitialized ? (
    <ListShimmerLoader paddingTop={paddingTop} />
  ) : headerTransparentOnScroll ? (
    <AnimatedFlashList
      data={response.data?.visits || []}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={100}
      contentContainerStyle={{
        paddingTop: paddingTop,
        paddingHorizontal: 12,
        paddingBottom: globalStyles.pB20.paddingBottom,
        backgroundColor: colors['lightTheme'].background,
      }}
      onScroll={RNAnimated.event(
        [
          {
            nativeEvent: {
              contentOffset: {
                y: headerTransparentOnScroll,
              },
            },
          },
        ],
        {
          useNativeDriver: true,
        }
      )}
      renderItem={renderItem}
      ListEmptyComponent={() =>
        !(response?.isUninitialized || response?.isLoading) &&
        _.isEmpty(response?.data?.visits) && (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_VISITS_FOUND}
          />
        )
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  ) : (
    <FlashList
      data={response.data?.visits || []}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={100}
      contentContainerStyle={{
        paddingTop: paddingTop,
        paddingHorizontal: 12,
        paddingBottom: globalStyles.pB20.paddingBottom,
        backgroundColor: colors['lightTheme'].background,
      }}
      renderItem={renderItem}
      ListEmptyComponent={() =>
        !(response?.isUninitialized || response?.isLoading) &&
        _.isEmpty(response?.data?.visits) && (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_VISITS_FOUND}
          />
        )
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

interface VisitListItemProps {
  item: VisitResponse;
  isSales: boolean;
}

const VisitListItem: React.FC<VisitListItemProps> = ({ item, isSales }) => {
  const ordersCount = item?.activities?.orders?.length || 0;
  const paymentCollected = item?.activities?.payments?.reduce(
    (acc, value) => acc + (value?.amountPaid || 0),
    0
  );
  return (
    <Pressable
      onPress={() => {}}
      style={[
        globalStyles.mV8,
        globalStyles.borderRd8,
        globalStyles.flexColumn,
        globalStyles.mV4,
        globalStyles.pH12,
        globalStyles.pV16,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      {!isSales && (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap8,
            globalStyles.mB12,
            globalStyles.flexWrap,
          ]}
        >
          <Avatar
            title={item?.teamMemberDetails?.employeeName || ''}
            size={24}
            labelStyles={[globalStyles.ttHovesDemiBold10]}
            styles={globalStyles.alignSelfFlexStart}
          />
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {item?.teamMemberDetails?.employeeName
              ? startCase(camelCase(item?.teamMemberDetails?.employeeName))
              : '-'}
          </Text>
        </View>
      )}
      <View style={[!isSales && styles.customerContainer]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Avatar
            title={item.customerDetails?.companyName || ''}
            size={36}
            labelStyles={[globalStyles.ttHovesMedium12]}
          />
          <View style={[globalStyles.flexColumnAlFlexStart, globalStyles.pL8]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.flex60Percent,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  maxWidth: ACTUAL_WIDTH * 0.7,
                },
              ]}
            >
              {item?.customerDetails?.companyName
                ? startCase(camelCase(item?.customerDetails?.companyName))
                : '-'}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                  maxWidth: ACTUAL_WIDTH * 0.7,
                },
              ]}
            >
              {item?.customerDetails?.physicalAddress
                ? startCase(
                    camelCase(
                      Object.values(
                        item?.customerDetails?.physicalAddress
                      ).join(' ')
                    )
                  )
                : '-'}
            </Text>
          </View>
        </View>
        <Divider style={[globalStyles.divider, globalStyles.mV10]} />
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <HeaderWithSub
            header="Checkin on"
            sub={
              item.visitedDateTime ? formatDateTime(item.visitedDateTime) : '-'
            }
            headerFontStyle={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
            subFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <HeaderWithSub
            header="Orders"
            sub={ordersCount}
            headerFontStyle={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
            subFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <HeaderWithSub
            header="Collection"
            sub={getCalculatedAmount(paymentCollected?.toString() || '0')}
            headerFontStyle={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
            subFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            alignContents="flex-end"
          />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  customerContainer: {
    backgroundColor: colors['lightTheme'].silverGray,
    padding: 12,
    borderRadius: 12,
  },
});

function formatDateTime(visitedDateTime) {
  if (!moment.utc(visitedDateTime).isValid()) {
    return 'Invalid date and time'; // Or handle differently
  }

  const utcDateTime = moment.utc(visitedDateTime);
  const localDateTime = utcDateTime.local(); // Convert to user's locale if needed

  return `${moment(visitedDateTime).format('MMMM D, h:mm a')}`;
}
