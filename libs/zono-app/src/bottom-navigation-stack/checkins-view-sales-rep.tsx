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
import { Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from './header-with-sub';
import { DateRange, InviteUserType } from '../types';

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
  const [refreshing, setRefreshing] = React.useState(false);
  const [checkinsData, setCheckinsData] = React.useState<VisitResponse[]>([]);
  const { inviteId } = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();
  const [fetchOrdersPlacedBySalesMan, ordersPlacedBySalesManRes] =
    useGetOrdersPlacedBySalesManForCustomerMutation();
  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;

  React.useEffect(() => {
    if (inviteId) {
      fetchVisits({
        startDate: moment(dateRange?.startDate?.toString()).format().toString(),
        endDate: moment(dateRange?.endDate?.toString()).format().toString(),
        teamMemberId: inviteId,
        sellerWorkspaceId: workspaceId,
        isSeller: !isSales,
      });

      fetchOrdersPlacedBySalesMan({
        ...(isSales ? { teamMemberId: inviteId } : {}),
        sellerWorkspaceId: workspaceId,
        startDate: moment(dateRange?.startDate).format('YYYY-MM-DD'),
        endDate: moment(dateRange?.endDate).format('YYYY-MM-DD'),
      });
    }
  }, [inviteId, dateRange, isSales]);

  React.useEffect(() => {
    if (visitsResponse.isSuccess) {
      const data = [...(visitsResponse.data || [])];
      setCheckinsData(
        data.sort(
          (a, b) =>
            new Date(b?.updatedDate)?.getTime() -
            new Date(a?.updatedDate).getTime()
        )
      );
    }
  }, [visitsResponse]);

  const renderItem = React.useCallback(
    ({ item }: { item: VisitResponse }) => {
      const ordersCount =
        ordersPlacedBySalesManRes?.data?.find(
          (data) => data?.customerId === item?.customerId
        )?.ordersPlaced || '-';
      return (
        <VisitListItem
          item={item}
          ordersCount={ordersCount}
          isSales={isSales}
        />
      );
    },
    [ordersPlacedBySalesManRes]
  );

  return visitsResponse?.isLoading ? (
    <ListShimmerLoader paddingTop={paddingTop} />
  ) : headerTransparentOnScroll ? (
    <AnimatedFlashList
      data={checkinsData}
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
        !(visitsResponse?.isUninitialized || visitsResponse?.isLoading) &&
        _.isEmpty(visitsResponse?.data) && (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_VISITS_FOUND}
          />
        )
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      extraData={ordersPlacedBySalesManRes}
    />
  ) : (
    <FlashList
      data={checkinsData}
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
        !(visitsResponse?.isUninitialized || visitsResponse?.isLoading) &&
        _.isEmpty(visitsResponse?.data) && (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_VISITS_FOUND}
          />
        )
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
      extraData={ordersPlacedBySalesManRes}
    />
  );
};

interface VisitListItemProps {
  item: VisitResponse;
  ordersCount: string;
  isSales: boolean;
}

const VisitListItem: React.FC<VisitListItemProps> = ({
  item,
  ordersCount,
  isSales,
}) => {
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
          ]}
        >
          <Avatar
            title={item?.employeeName || ''}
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
            {item?.employeeName
              ? startCase(camelCase(item?.employeeName))
              : '-'}
          </Text>
        </View>
      )}
      <View style={[!isSales && styles.customerContainer]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Avatar
            title={item.workspaceInfo?.spaceName || ''}
            size={36}
            labelStyles={[globalStyles.ttHovesMedium12]}
          />
          <View style={[globalStyles.flexColumnAlFlexStart, globalStyles.pL8]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                { color: colors['lightTheme'].primaryTextBlack },
              ]}
            >
              {item?.workspaceInfo?.spaceName
                ? startCase(camelCase(item?.workspaceInfo?.spaceName))
                : '-'}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,

                { color: colors['lightTheme'].textSecondary },
              ]}
            >
              {item?.workspaceInfo?.address
                ? startCase(
                    camelCase(
                      `${item?.workspaceInfo?.address?.city || ''}, ${
                        item?.workspaceInfo?.address?.postcode || ''
                      }, ${item?.workspaceInfo?.address?.state || ''}, ${
                        item?.workspaceInfo?.address?.country || ''
                      }`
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
            sub={'-'}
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
