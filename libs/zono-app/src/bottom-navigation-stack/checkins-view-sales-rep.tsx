import { FlashList } from '@shopify/flash-list/src';
import {
  VisitResponse,
  getTabsCurrentIndex,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetVisitsQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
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
import { EmptyStateView, ListShimmerLoader } from '../common';
import { Strings, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from './header-with-sub';

interface CheckInsViewProps {
  navigate: (id: string) => void;
  paddingTop?: number;
  headerTransparentOnScroll?: RNAnimated.Value;
  // dateRange?: any;
}

const AnimatedFlashList = RNAnimated.createAnimatedComponent(FlashList);

export const CheckInsView: React.FC<CheckInsViewProps> = ({
  navigate,
  paddingTop = 0,
  headerTransparentOnScroll,
  // dateRange,
}) => {
  const [refreshing, setRefreshing] = React.useState(false);
  const { id, inviteId } = useAppSelector(getUserData);
  const workspaceId = useAppSelector(getWorkspaceId);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const [fetchVisits, visitsResponse] = useLazyGetVisitsQuery();

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  React.useEffect(() => {
    if (inviteId) {
      fetchVisits({
        startDate: moment()
          .subtract(30, 'days')
          .format('YYYY-MM-DDTHH:mm:ssZ')
          .toString(),
        endDate: moment().format('YYYY-MM-DDTHH:mm:ssZ').toString(),
        userId: inviteId,
      });
    }
  }, [inviteId]);

  const renderItem = React.useCallback(({ item }: { item: VisitResponse }) => {
    return <VisitListItem item={item} />;
  }, []);

  return visitsResponse?.isLoading ? (
    <ListShimmerLoader paddingTop={paddingTop} />
  ) : headerTransparentOnScroll ? (
    <AnimatedFlashList
      data={visitsResponse?.data ? visitsResponse.data : []}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={100}
      contentContainerStyle={{
        paddingTop: paddingTop,
        paddingHorizontal: 12,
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
    />
  ) : (
    <FlashList
      data={visitsResponse?.data ? visitsResponse.data : []}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={100}
      contentContainerStyle={{
        paddingTop: paddingTop,
        paddingHorizontal: 12,
        backgroundColor: colors['lightTheme'].background,
      }}
      renderItem={({ item }) => <VisitListItem item={item} />}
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
    />
  );
};

interface VisitListItemProps {
  item: VisitResponse;
}

const VisitListItem: React.FC<VisitListItemProps> = ({ item }) => {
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
        <View
          style={[
            globalStyles.borderR42,
            globalStyles.p10,
            {
              backgroundColor:
                colors['lightTheme'].brandiesBlue10PercentOpacity,
            },
          ]}
        >
          <SVGS.ShopLocation />
        </View>
        <View style={[globalStyles.flexColumnAlFlexStart, globalStyles.pL8]}>
          <Text
            style={[
              globalStyles.poppinMedium16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {item?.workspaceInfo?.spaceName
              ? item?.workspaceInfo?.spaceName
              : '-'}
          </Text>
          <Text
            style={[
              globalStyles.poppinMedium12,

              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            {item?.workspaceInfo?.address ? item?.workspaceInfo?.address : '-'}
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
          headerFontStyle={[globalStyles.HelveticaNeueMedium12]}
          subFontStyle={[globalStyles.HelveticaNeueMedium12]}
        />
        <HeaderWithSub
          header="Collection"
          sub={'-'}
          headerFontStyle={[globalStyles.HelveticaNeueMedium12]}
          subFontStyle={[globalStyles.HelveticaNeueMedium12]}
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

  return `${localDateTime.format('MMMM Do YYYY')} at ${localDateTime.format(
    'h:mm A'
  )}`;
}
