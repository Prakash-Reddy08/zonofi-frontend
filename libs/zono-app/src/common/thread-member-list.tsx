import React, { useEffect } from 'react';
import { View, TouchableOpacity, ActivityIndicator } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Avatar, SectionList } from '.';
import Icon from 'react-native-easy-icon';
import Animated, { SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { ACTUAL_WIDTH } from '../constants';
import { isEmpty } from 'lodash';
import { Text } from './text';

export interface ThreadMemberItem {
  id: string;
  name: string;
  isFirst: boolean;
  isLast: boolean;
  disabled?: boolean;
  role?: string;
  listBackgroundColor?: string;
}

interface ThreadMemberProps {
  selectedIds?: string[];
  onItemPress: (val: string, name: string) => void;
  showSpace?: number;
  list: { title: string; data: ThreadMemberItem[] }[];
  onListEnd?: () => void;
  searchLoader?: boolean;
  listBackgroundColor?: string;
}

interface RenderItemProps {
  item: ThreadMemberItem;
}

export const ThreadMemberList: React.FC<ThreadMemberProps> = React.memo(
  ({
    showSpace,
    selectedIds,
    onItemPress,
    list,
    onListEnd,
    searchLoader,
    listBackgroundColor,
  }) => {
    const [loading, setLoading] = React.useState(true);

    useEffect(() => {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    }, []);

    const RenderItem: React.FC<RenderItemProps> = ({ item }) => {
      const { id, name, isFirst, isLast, disabled, role } = item;
      const selected = selectedIds.includes(id);
      return (
        <>
          <TouchableOpacity
            disabled={disabled}
            activeOpacity={0.8}
            onPress={() => onItemPress(id, name)}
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
                      { color: colors['lightTheme'].primaryTextBlack },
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
                      ? colors['lightTheme'].brandiesBlue
                      : colors['lightTheme'].textSecondaryGRey
                  }
                />
              </View>
            </View>
          </TouchableOpacity>
          {isLast && <View style={[globalStyles.pB20]} />}
        </>
      );
    };

    return (
      <Animated.View
        entering={SlideInDown.duration(300)}
        exiting={SlideOutDown.duration(300)}
        style={[
          globalStyles.flex1,
          globalStyles.pH16,
          {
            backgroundColor:
              listBackgroundColor || colors['lightTheme'].cloudedPearl,
          },
        ]}
      >
        {searchLoader || loading ? (
          <ActivityIndicator
            size={'large'}
            color={colors['lightTheme'].secondaryTextBlack}
            style={[globalStyles.mT20]}
          />
        ) : (
          <SectionList
            sections={list}
            keyExtractor={(item, index) => index.toString()}
            onEndReached={onListEnd}
            estimatedItemSize={70}
            onEndReachedThreshold={0.7}
            keyboardShouldPersistTaps={'always'}
            renderTitle={(title) => {
              return (
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    globalStyles.mT20,
                    globalStyles.mB12,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {title}
                </Text>
              );
            }}
            renderListItem={(item, index) => {
              return (
                <>
                  <RenderItem item={item} />
                  {!item?.isLast && (
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        justifyContent: 'center',
                        alignSelf: 'center',
                      }}
                    >
                      <View
                        style={[
                          globalStyles.height1,
                          globalStyles.alignSelfFlexStart,
                          {
                            width: ACTUAL_WIDTH / 3.8,
                            backgroundColor: colors['lightTheme'].white,
                          },
                        ]}
                      />
                      <View
                        style={[
                          globalStyles.height1,
                          globalStyles.alignSelfFlexStart,
                          {
                            width: ACTUAL_WIDTH / 1.2,
                            backgroundColor: colors['lightTheme'].grey50Opacity,
                          },
                        ]}
                      />
                    </View>
                  )}
                </>
              );
            }}
            showsVerticalScrollIndicator={false}
          />
        )}
      </Animated.View>
    );
  }
);
