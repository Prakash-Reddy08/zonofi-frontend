import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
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
import { BottomSheetModalWrapper } from '../common';

interface FeedsModal {
  entityTypes: EntityType[];
}
const CLOSE_ICON_SIZE = 23;
export const FeedsModal = forwardRef(
  (props: FeedsModal, sref: Ref<BottomSheetModal>) => {
    const { entityTypes } = props;
    const { notifications, onFetchNewData, markAllAsRead } =
      useEventsPagination(entityTypes);
    const snapPoints = React.useMemo(() => ['75%', '96%'], []);
    const activeOffsetY = [-300, 300];
    const sectionListData: (string | Event)[] = React.useMemo(() => {
      const feedObj: Record<string, Event[]> = {};
      notifications.forEach((item) => {
        if (feedObj[item?.date]) {
          feedObj[moment(item.date).format('DD-MM-YYYY')].push(item);
        } else {
          feedObj[moment(item.date).format('DD-MM-YYYY')] = [item];
        }
      });
      const results = Object.entries(feedObj).reduce((acc, [key, val]) => {
        acc.push(key);
        acc.push(...val);
        return acc;
      }, []);

      return results;
    }, [notifications]);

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
            ]}
          >
            <Text
              style={[
                globalStyles.poppinSemiBold18,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.FEEDS}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity onPress={markAllAsRead}>
                <Text
                  style={[
                    globalStyles.poppinSemiBold14,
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
            data={notifications}
            renderItem={({ item }) => {
              if (typeof item === 'string') {
                const isCurrentYear =
                  moment().format('YYYY') === moment(item).format('YYYY');
                const DATE_FORMAT = isCurrentYear ? 'DD MMMM' : 'DD MMMM, YYYY';
                let dateText = moment(item).format(DATE_FORMAT);
                const isYesterday =
                  moment()
                    .subtract(1, 'days')
                    .startOf('day')
                    .format('DD-MM-YYYY') === moment(item).format('DD-MM-YYYY');
                const isToday =
                  moment().format('DD-MM-YYYY') ===
                  moment(item).format('DD-MM-YYYY');

                if (isYesterday) {
                  dateText = 'Yesterday';
                }

                if (isToday) {
                  dateText = 'Today';
                }
                return (
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      globalStyles.mH16,
                      { color: colors['lightTheme'].grey },
                    ]}
                  >
                    {dateText}
                  </Text>
                );
              }

              return <FeedsListItem item={item} key={item.id} />;
            }}
            ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
            keyExtractor={(_, index) => `${index}`}
            onEndReached={onFetchNewData}
            onEndReachedThreshold={0.6}
            extraData={notifications}
          />
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
