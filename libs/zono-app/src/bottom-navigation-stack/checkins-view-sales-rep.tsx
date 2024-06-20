import { FlashList } from '@shopify/flash-list/src';
import {
  VisitResponse,
  getAllAssignedCustomers,
  getTabsCurrentIndex,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetOrdersPlacedBySalesManMutation,
  useLazyGetVisitsQuery,
} from '@zonofi/seller-rtk-store';
import _, { camelCase, startCase, uniqBy } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  Pressable,
  Animated as RNAnimated,
  RefreshControl,
  Text,
  View,
} from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { Avatar, EmptyStateView, ListShimmerLoader } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from './header-with-sub';

interface CheckInsViewProps {
  navigate: (id: string) => void;
  paddingTop?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
  dateRange?: any;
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
  const { id, inviteId } = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();
  const [fetchOrdersPlaced, ordersPlacedRes] =
    useGetOrdersPlacedBySalesManMutation();
  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  React.useEffect(() => {
    if (inviteId) {
      fetchVisits({
        startDate: moment(dateRange?.startDate?.toString()).format().toString(),
        endDate: moment(dateRange?.endDate?.toString()).format().toString(),
        userId: inviteId,
      });
    }
  }, [inviteId, dateRange]);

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
      const customerIds = uniqBy(
        visitsResponse.data || [],
        (item: VisitResponse) => item.customerId
      ).map((item) => item.customerId);

      fetchOrdersPlaced({
        teamMemberIds: customerIds,
        sellerWorkspaceId: workspaceId,
        startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      });
    }
  }, [visitsResponse]);
  const renderItem = React.useCallback(({ item }: { item: VisitResponse }) => {
    const ordersPlacedCount =
      ordersPlacedRes?.data?.find((_) => _.teamMemberId === item.customerId)
        ?.ordersPlaced || '-';
    return <VisitListItem item={item} ordersPlacedCount={ordersPlacedCount} />;
  }, []);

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
      extraData={ordersPlacedRes.data}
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
      extraData={ordersPlacedRes.data}
    />
  );
};

interface VisitListItemProps {
  item: VisitResponse;
  ordersPlacedCount: string;
}

const VisitListItem: React.FC<VisitListItemProps> = ({
  item,
  ordersPlacedCount,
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

        globalStyles.shadowGrey90Effect,
        globalStyles.borderSolid,
        { borderColor: colors['lightTheme'].gainsboro },
      ]}
    >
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
                    `${item?.workspaceInfo?.address.city}, ${item?.workspaceInfo?.address?.postcode}, ${item?.workspaceInfo?.address?.state}, ${item?.workspaceInfo?.address?.country}`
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
          sub={ordersPlacedCount}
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
    </Pressable>
  );
};

function formatDateTime(visitedDateTime) {
  if (!moment.utc(visitedDateTime).isValid()) {
    return 'Invalid date and time'; // Or handle differently
  }

  const utcDateTime = moment.utc(visitedDateTime);
  const localDateTime = utcDateTime.local(); // Convert to user's locale if needed

  return `${moment(visitedDateTime).format('MMMM D, h:mm a')}`;
}
