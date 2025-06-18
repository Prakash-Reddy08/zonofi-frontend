import React from 'react';
import { View } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  EmptyStateView,
  FeedsListItem,
  SVGS,
  ScreenWrapper,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
  useEventsPagination,
} from '@zonofi/zono-app';
import { QuickLinksStackNavProps } from '@zonofi/zono-app';
import {
  EntityType,
  dispatch,
  Event,
  updateFeedsScreenLastVisitedTime,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { FlashList } from '@shopify/flash-list/src';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export const FeedsScreen: React.FC<QuickLinksStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const entityTypes = React.useMemo(
    () => [EntityType.Order, EntityType.Claim],
    []
  );
  const {
    notifications,
    onFetchNewData,
    markAllAsRead,
    markEventAsRead,
    loading,
  } = useEventsPagination(entityTypes);
  const sectionListData: (string | Event)[] = React.useMemo(() => {
    const feedObj: Record<string, Event[]> = {};
    notifications.forEach((item) => {
      if (feedObj[moment(item.date).format('DD MMMM YYYY')]) {
        feedObj[moment(item.date).format('DD MMMM YYYY')].push(item);
      } else {
        feedObj[moment(item.date).format('DD MMMM YYYY')] = [item];
      }
    });
    const results = Object.entries(feedObj).reduce((acc, [key, val]) => {
      acc.push(key);
      acc.push(...val);
      return acc;
    }, []);

    return results;
  }, [notifications]);

  const dateIndices = sectionListData
    .map((item, index) => (typeof item === 'string' ? index : -1))
    .filter((item) => item !== -1);

  const onClose = () => {};

  const onMarkAsReadClick = () => {
    markAllAsRead();
  };

  //@ts-ignore
  const hasReadItems = sectionListData.some((item) => item?.isRead === false);

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.NOTIFICATIONS}
        onMarkAsReadClick={hasReadItems && onMarkAsReadClick}
        onCrossPress={() => {
          dispatch(updateFeedsScreenLastVisitedTime(moment().valueOf()));
          navigation.canGoBack() && navigation.goBack();
        }}
      />

      {loading ? (
        Array(8)
          .fill(0)
          .map((_, index) => (
            <ShimmerView
              key={index}
              height={ACTUAL_HEIGHT * 0.1}
              width={ACTUAL_WIDTH * 0.92}
              visible={false}
              shimmerStyle={[
                globalStyles.borderRd8,
                globalStyles.mT14,
                globalStyles.mH16,
              ]}
            />
          ))
      ) : (
        <FlashList
          estimatedItemSize={400}
          data={sectionListData}
          contentContainerStyle={{
            paddingTop: 10,
            paddingBottom: 80,
          }}
          renderItem={({ item }) => {
            if (typeof item === 'string') {
              return (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold10,
                    globalStyles.pH16,
                    globalStyles.letterSpaceOneAndtwoTenth,
                    {
                      color: colors['lightTheme'].secondaryBlack,
                    },
                  ]}
                >
                  {moment(item, 'D MMMM YYYY').isSame(moment(), 'day')
                    ? `TODAY - ${moment(item, 'D MMMM YYYY')
                        .format('Do MMM')
                        .toUpperCase()}`
                    : moment(item, 'D MMMM YYYY')
                        .format('Do MMM')
                        .toUpperCase()}
                </Text>
              );
            }

            return (
              <FeedsListItem
                item={item}
                key={item.id}
                navigation={navigation}
                onClose={onClose}
                markEventAsRead={markEventAsRead}
              />
            );
          }}
          ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
          keyExtractor={(_, index) => `${index}`}
          onEndReached={onFetchNewData}
          onEndReachedThreshold={0.6}
          extraData={notifications}
          stickyHeaderIndices={dateIndices}
          ListEmptyComponent={() =>
            !loading && (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={'Sorry, no notification found'}
              />
            )
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenWrapper>
  );
};
