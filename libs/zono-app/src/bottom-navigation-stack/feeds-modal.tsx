import {
  BottomSheetFlatList,
  BottomSheetModal,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { EntityType } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useEventsPagination } from '../helpers';
import { FeedsListItem } from './feeds-list-item';

interface FeedsModal {
  entityTypes: EntityType[];
}
export const FeedsModal = forwardRef(
  (props: FeedsModal, sref: Ref<BottomSheetModal>) => {
    const { entityTypes } = props;
    const { notifications, onFetchNewData } = useEventsPagination(entityTypes);
    const snapPoints = React.useMemo(() => ['75%', '96%'], []);
    const activeOffsetY = [-250, 250];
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
              Feeds
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <TouchableOpacity>
                <Text
                  style={[
                    globalStyles.poppinSemiBold14,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  Mark as Read
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[globalStyles.mL10]}
                onPress={() => {
                  sref.current?.dismiss();
                }}
              >
                <Icon
                  name="close"
                  type="antdesign"
                  color={colors['lightTheme'].grey}
                  size={23}
                />
              </TouchableOpacity>
            </View>
          </View>

          <BottomSheetFlatList
            data={notifications}
            renderItem={({ item }) => (
              <FeedsListItem
                item={item}
                key={item.id}
                entityTypes={entityTypes}
              />
            )}
            ItemSeparatorComponent={() => <View style={{ marginTop: 21 }} />}
            onEndReached={onFetchNewData}
            extraData={notifications}
          />
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
