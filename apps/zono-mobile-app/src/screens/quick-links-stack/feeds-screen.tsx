import {
  FeedsListItem,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
  useEventsPagination,
} from '@zonofi/zono-app';
import { QuickLinksStackNavProps } from '../../navigation';
import {
  EntityType,
  dispatch,
  Event,
  updateFeedsScreenLastVisitedTime,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import moment from 'moment';
import { ActivityIndicator, View } from 'react-native';
import { FlashList } from '@shopify/flash-list/src';

export const FeedsScreen: React.FC<QuickLinksStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  const entityTypes = React.useMemo(
    () => [EntityType.Order, EntityType.Claim],
    []
  );
  const { notifications, onFetchNewData, markAllAsRead, markEventAsRead } =
    useEventsPagination(entityTypes);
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
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.NOTIFICATIONS}
        onMarkAsReadClick={hasReadItems && onMarkAsReadClick}
        onCrossPress={() => {
          dispatch(updateFeedsScreenLastVisitedTime(moment().valueOf()));
          navigation.canGoBack() && navigation.goBack();
        }}
      />
      <FlashList
        estimatedItemSize={400}
        data={sectionListData}
        contentContainerStyle={{
          paddingTop: 10,
          paddingBottom: 20,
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
                  : moment(item, 'D MMMM YYYY').format('Do MMM').toUpperCase()}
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
        ListEmptyComponent={<ActivityIndicator size={'large'} />}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
