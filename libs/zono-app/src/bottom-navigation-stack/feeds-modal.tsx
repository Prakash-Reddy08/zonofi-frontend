import {
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import {
  EntityType,
  dispatch,
  updateHomePageLastRefreshedDateTime,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEventsPagination } from '../helpers';
import { FeedsListItem } from './feeds-list-item';
import moment from 'moment';
import { Strings } from '../constants';
import { FlashList } from '@shopify/flash-list/src';
import { FlatList } from 'react-native-gesture-handler';

interface FeedsModal {
  entityTypes: EntityType[];
}
const CLOSE_ICON_SIZE = 23;
export const FeedsModal = forwardRef(
  (props: FeedsModal, sref: Ref<BottomSheetModal>) => {
    const { entityTypes } = props;
    const {
      notifications,
      onFetchNewData,
      markAllAsRead,
      applyTReadNotification,
    } = useEventsPagination(entityTypes);
    const snapPoints = React.useMemo(() => ['75%', '96%'], []);
    const activeOffsetY = [-300, 300];
    return (
      //@ts-ignore
      <BottomSheetModal
        index={1}
        ref={sref}
        snapPoints={snapPoints}
        activeOffsetY={activeOffsetY}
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
            renderItem={({ item }) => (
              <FeedsListItem item={item} key={item.id} />
            )}
            ItemSeparatorComponent={() => <View style={[globalStyles.mT21]} />}
            onEndReached={() => {
              onFetchNewData();
            }}
            extraData={notifications}
            onEndReachedThreshold={0.6}
            onViewableItemsChanged={(info) => {
              applyTReadNotification(info.viewableItems);
              console.log(info.viewableItems, 'VIEWABLE');
              console.log(info.changed, 'CHANGEDDDD');
            }}
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
