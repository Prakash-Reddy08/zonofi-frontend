import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import {
  EntityType,
  Event,
  dispatch,
  updateHomePageLastRefreshedDateTime,
} from '@zonofi/seller-rtk-store';
import { useEventsPagination } from '../helpers';
import { FeedsListItem } from './feeds-list-item';
import moment from 'moment';
import { Strings } from '../constants';
import { FlashList } from '@shopify/flash-list/src';
import { BottomSheetModalWrapper, Text } from '../common';

interface FeedsModal {
  entityTypes: EntityType[];
  navigation: any;
}
const CLOSE_ICON_SIZE = 23;
export const FeedsModal = forwardRef(
  (props: FeedsModal, sref: Ref<BottomSheetModal>) => {
    const { entityTypes, navigation } = props;
    const { notifications, onFetchNewData, markAllAsRead } =
      useEventsPagination(entityTypes);
    const snapPoints = React.useMemo(() => ['75%', '96%'], []);
    const activeOffsetY = [-300, 300];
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

    const onClose = () => {
      sref.current?.dismiss();
    };
    return (
      <BottomSheetModalWrapper
        index={1}
        ref={sref}
        snapPoints={snapPoints}
        activeOffsetY={activeOffsetY}
        hasBlur={false}
        onDismiss={() =>
          dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()))
        }
      >
        <BottomSheetView style={[globalStyles.flex1]}>
          <View
            style={[
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.mB12,
              globalStyles.pH12,
              globalStyles.borderSolidBottomWidth1,
              {
                borderBottomWidth: 0.2,
                borderBottomColor: colors['lightTheme'].grey25Opacity,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold18,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.FEEDS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity onPress={markAllAsRead}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold14,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.MARK_READ}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[globalStyles.mL10]}
                onPress={() => {
                  dispatch(
                    updateHomePageLastRefreshedDateTime(moment().valueOf())
                  );
                  sref.current?.dismiss();
                }}
              >
                <Icon
                  name="close"
                  type="antdesign"
                  color={colors['lightTheme'].grey}
                  size={CLOSE_ICON_SIZE}
                  style={globalStyles.mB4}
                />
              </TouchableOpacity>
            </View>
          </View>

          <FlashList
            estimatedItemSize={400}
            data={sectionListData}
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
                />
              );
            }}
            ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
            keyExtractor={(_, index) => `${index}`}
            onEndReached={onFetchNewData}
            onEndReachedThreshold={0.6}
            extraData={notifications}
            stickyHeaderIndices={dateIndices}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
