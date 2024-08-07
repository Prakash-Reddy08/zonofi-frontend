import {
  FeedsListItem,
  Strings,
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
  updateHomePageLastRefreshedDateTime,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import moment from 'moment';
import { ActivityIndicator, View } from 'react-native';
import { Text } from 'react-native';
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
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
  };

  return (
    <View style={[globalStyles.flex1]}>
      <TopHeader
        headerText={Strings.FEEDS}
        onMarkAsReadClick={onMarkAsReadClick}
        onGoBack={() => {
          dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
          navigation.canGoBack() && navigation.goBack();
        }}
      />
      <FlashList
        estimatedItemSize={400}
        data={sectionListData}
        contentContainerStyle={{
          paddingTop: 10,
        }}
        renderItem={({ item }) => {
          if (typeof item === 'string') {
            return (
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  globalStyles.mH16,
                  globalStyles.alignSelfFlexStart,
                  globalStyles.pH10,
                  globalStyles.borderRd12,
                  {
                    color: colors['lightTheme'].grey,
                    backgroundColor: colors['lightTheme'].white,
                  },
                ]}
              >
                {item}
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
      />
    </View>
  );
};
