import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, ListShimmerLoader, TouchableEvent } from '.';
import Icon from 'react-native-easy-icon';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { isEmpty } from 'lodash';
import { Text } from './text';
import { TrackEventType } from '@zonofi/seller-rtk-store';
import { BottomSheetSectionList } from '@gorhom/bottom-sheet';
import { ActivityIndicator } from 'react-native-paper';

export interface ThreadMemberItem {
  id: string;
  name: string;
  isFirst: boolean;
  isLast: boolean;
  disabled?: boolean;
  role?: string;
  listBackgroundColor?: string;
  customerId?: string;
}

interface ThreadMemberProps {
  selectedIds?: string[];
  onItemPress: (val: string, name: string) => void;
  list: { title: string; data: ThreadMemberItem[] }[];
  onListEnd?: () => void;
  searchLoader?: boolean;
  listBackgroundColor?: string;
  pagingLoading?: boolean;
}

interface RenderItemProps {
  item: ThreadMemberItem;
  selectedIds?: string[];
  onItemPress: (val: string, name: string) => void;
}

const RenderItem: React.FC<RenderItemProps> = ({
  item,
  selectedIds,
  onItemPress,
}) => {
  const { id, customerId, name, isFirst, isLast, disabled, role } = item;

  const selected =
    selectedIds?.includes(id) || selectedIds?.includes(customerId as string);

  return (
    <>
      <TouchableEvent
        disabled={disabled}
        onPress={() => onItemPress(customerId || id, name)}
        eventType={TrackEventType.SELECT_MEMBER_FROM_LIST}
      >
        <View
          style={[
            globalStyles.flexRow,
            globalStyles.alignItemsCenter,
            globalStyles.pV16,
            isFirst && globalStyles.borderRdTop16,
            isLast && globalStyles.bottomBorderR16,
            {
              backgroundColor: colors['lightTheme'].white,
              borderColor: colors['lightTheme'].cloudedPearl,
              borderLeftWidth: 1,
              borderRightWidth: 1,
              borderTopWidth: isFirst ? 1 : 0,
              borderBottomWidth: isLast ? 1 : 0,
            },
          ]}
        >
          <Avatar
            title={name}
            size={36}
            labelStyles={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].tertiaryTextBlack },
            ]}
          />
          <View
            style={[
              globalStyles.flex1,
              globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.pR18,
            ]}
          >
            <View>
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                    maxWidth: ACTUAL_WIDTH * 0.65,
                  },
                ]}
              >
                {name}
              </Text>
              {!isEmpty(role) && (
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textPrimaryGrey },
                  ]}
                >
                  {role}
                </Text>
              )}
            </View>
            <Icon
              type="ionicon"
              name={selected ? 'checkmark-circle' : 'ellipse-outline'}
              size={20}
              color={
                disabled
                  ? colors['lightTheme'].textSecondaryGRey
                  : selected
                    ? colors['lightTheme'].black
                    : colors['lightTheme'].textSecondaryGRey
              }
            />
          </View>
        </View>
      </TouchableEvent>
      {isLast && <View style={[globalStyles.pB20]} />}
    </>
  );
};

export const ThreadMemberList: React.FC<ThreadMemberProps> = React.memo(
  ({
    selectedIds,
    onItemPress,
    list,
    onListEnd,
    searchLoader,
    listBackgroundColor,
    pagingLoading = false,
  }) => {
    return (
      <Animated.View
        entering={SlideInDown.duration(300)}
        exiting={SlideOutDown.duration(300)}
        style={[
          globalStyles.flex1,
          globalStyles.pH12,
          globalStyles.pB10,
          {
            backgroundColor:
              listBackgroundColor || colors['lightTheme'].cloudedPearl,
          },
        ]}
      >
        {searchLoader ? (
          <ListShimmerLoader
            paddingTop={10}
            height={ACTUAL_HEIGHT * 0.09}
            width={ACTUAL_WIDTH * 0.9}
          />
        ) : (
          <>
            <BottomSheetSectionList
              sections={list}
              keyExtractor={(item, index) => index.toString()}
              onEndReached={onListEnd}
              onEndReachedThreshold={0.7}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
              renderSectionHeader={({ section: { title } }) => (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    globalStyles.mT16,
                    globalStyles.mB12,
                    globalStyles.letterSpaceOneAndtwoTenth,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {title}
                </Text>
              )}
              renderItem={({ item }) => (
                <React.Fragment key={item.id}>
                  <RenderItem
                    item={item}
                    selectedIds={selectedIds}
                    onItemPress={onItemPress}
                  />
                  {!item?.isLast && (
                    <View
                      style={[
                        globalStyles.flexRowAlCenterJcCenter,
                        globalStyles.alignSelfCenter,
                      ]}
                    >
                      <View
                        style={[
                          globalStyles.height1,
                          globalStyles.alignSelfFlexStart,
                          {
                            backgroundColor: colors['lightTheme'].grey75Opacity,
                          },
                        ]}
                      />
                    </View>
                  )}
                </React.Fragment>
              )}
              contentContainerStyle={[globalStyles.pB14]}
            />
            {pagingLoading && (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].black}
              />
            )}
          </>
        )}
      </Animated.View>
    );
  },
);
