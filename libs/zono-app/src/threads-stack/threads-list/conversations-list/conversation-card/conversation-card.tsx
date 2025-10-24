import React, { useMemo, useState } from 'react';
import { TouchableOpacity, View, ViewStyle } from 'react-native';
import {
  ConversationData,
  CustomerTypeKey,
  dispatch,
  TagsIcon,
  TagsKey,
  updateAlreadyAssignedMembers,
} from '@zonofi/seller-rtk-store';
import {
  CustomerClassMap,
  findStatusCategory,
  findTagType,
  StatusClassMap,
  TagClassMap,
} from '../conversation-utils';
import { colors, globalStyles } from '../../../../styles';
import { Text } from '../../../../common';
import { SVGS } from '../../../../assets';
import { camelCase, startCase } from 'lodash';
import { formatRelativeTime, titleTruncate } from '@zonofi/common';
import { ACTUAL_WIDTH } from '../../../../constants';
import { Strings } from '../../../../locales';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Reanimated, {
  SharedValue,
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';

interface ConversationCardProps {
  item: ConversationData;
  onItemPress: (item: ConversationData) => void;
  onMorePress?: (conversationId: string, name: string, status: string) => void;
  onAssignMemberPress?: (conversationId: string, name: string) => void;
  containerStyle?: ViewStyle;
  showRightArrow?: boolean;
  isEnabledSwipe?: boolean;
}

export const ConversationCard: React.FC<ConversationCardProps> = ({
  item,
  onItemPress,
  onMorePress,
  onAssignMemberPress,
  containerStyle,
  showRightArrow = false,
  isEnabledSwipe = true,
}) => {
  const statusClass = StatusClassMap[findStatusCategory(item?.status)];
  const {
    assignedTo = [],
    tags = [],
    customerType = '',
  } = item?.metadata || {};

  const [showAllTags, setShowAllTags] = useState(false);
  const visibleTags = showAllTags ? tags : tags.slice(0, 2);
  const islockedWidgetChat = useMemo(
    () => item?.isWidgetChat && item?.chatId === item?.customerId,
    [item?.isWidgetChat, item?.chatId, item?.customerId]
  );

  // ✅ Right Swipe Actions
  const renderRightActions = (
    prog: SharedValue<number>,
    drag: SharedValue<number>
  ) => {
    const swipeActions = [
      {
        key: 'more',
        label: Strings.MORE,
        icon: <SVGS.ThreeDotFrame />,
        bgColor: colors['lightTheme'].dimGray,
        borderStyles: {},
        onPress: onMorePress,
      },
      {
        key: 'assign',
        label: Strings.ASSIGN_TEAM_MEMBER_LOWER,
        icon: <SVGS.UserPurpleFrame />,
        bgColor: colors['lightTheme'].lightPurple,
        borderStyles: {
          borderTopRightRadius: 6,
          borderBottomRightRadius: 6,
        },
        onPress: onAssignMemberPress,
      },
    ];

    const styleAnimation = useAnimatedStyle(() => {
      return {
        transform: [{ translateX: drag.value + 185 }],
        opacity: withTiming(drag.value === 0 ? 0 : 1, { duration: 200 }),
      };
    });

    return (
      <Reanimated.View
        style={[
          globalStyles.flexRow,
          globalStyles.mB12,
          { width: ACTUAL_WIDTH / 2 },
          styleAnimation,
        ]}
      >
        {swipeActions.map(
          ({ key, label, icon, bgColor, borderStyles, onPress }) => (
            <TouchableOpacity
              activeOpacity={0.7}
              key={key}
              style={[
                globalStyles.flex1,
                globalStyles.alignItemsCenter,
                globalStyles.pT16,
                { backgroundColor: bgColor },
                borderStyles,
              ]}
              onPress={() => {
                if (key === 'assign') {
                  dispatch(updateAlreadyAssignedMembers(assignedTo));
                }
                onPress?.(
                  item?.conversationId,
                  item?.customerName ?? '',
                  item?.status
                );
                drag.value = withTiming(0, { duration: 200 });
              }}
            >
              {icon}
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  globalStyles.mT6,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].white },
                ]}
              >
                {label}
              </Text>
            </TouchableOpacity>
          )
        )}
      </Reanimated.View>
    );
  };

  return (
    <ReanimatedSwipeable
      renderRightActions={renderRightActions}
      overshootLeft={false}
      overshootRight={false}
      rightThreshold={0}
      leftThreshold={40}
      friction={2}
      enabled={!islockedWidgetChat && isEnabledSwipe}
    >
      <TouchableOpacity
        activeOpacity={0.7}
        style={[
          globalStyles.p16,
          globalStyles.borderRd6,
          globalStyles.mB12,
          globalStyles.gap12,
          globalStyles.mH12,
          { backgroundColor: colors['lightTheme'].white },
          containerStyle,
        ]}
        onPress={() => {
          if (!islockedWidgetChat) onItemPress?.(item);
        }}
        disabled={islockedWidgetChat}
      >
        {/* Status and time info */}
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
            <View
              style={[
                globalStyles.WH8,
                { backgroundColor: statusClass?.color },
              ]}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: statusClass?.color },
              ]}
            >
              {startCase(item.status)}
            </Text>
            {assignedTo?.length > 0 && (
              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.mL6,
                  globalStyles.gap4,
                ]}
              >
                <SVGS.UserGreen />
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    { color: colors['lightTheme'].tropicteal },
                  ]}
                >{`${titleTruncate(assignedTo?.[0]?.teamMemberName, 20)}${
                  assignedTo.length - 1 > 0 ? ` +${assignedTo.length - 1}` : ''
                }`}</Text>
              </View>
            )}

            {islockedWidgetChat && <SVGS.LockIcon width={12} height={12} />}
          </View>

          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
            <SVGS.ClockBlack
              width={11}
              height={11}
              style={[globalStyles.mT2]}
            />
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {formatRelativeTime(new Date(item?.lastMessageAt))}
            </Text>
          </View>
        </View>

        {/* Customer info */}
        <View
          style={[globalStyles.gap4, globalStyles.flexRowAlCenterJcSpaceBetn]}
        >
          <View>
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                { color: colors['lightTheme'].jetBlack },
              ]}
            >
              {item?.customerName}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                {
                  color: colors['lightTheme'].davysGrey,
                  maxWidth: ACTUAL_WIDTH * 0.75,
                },
              ]}
              numberOfLines={1}
            >
              {item?.summary ?? item?.lastMessage}
            </Text>
          </View>
          {showRightArrow && (
            <SVGS.ArrowForwardBlack style={{ marginRight: -5 }} />
          )}
        </View>

        {/* Tags + CustomerType */}
        {(tags.length > 0 || customerType) && (
          <View
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.mT4,
              globalStyles.gap6,
              globalStyles.flexShrink1,
              globalStyles.flexWrap,
            ]}
          >
            {customerType && (
              <View
                style={[
                  globalStyles.p4,
                  globalStyles.borderRd4,
                  {
                    backgroundColor:
                      CustomerClassMap[customerType as CustomerTypeKey]
                        .backgroundColor,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold12,
                    {
                      color:
                        CustomerClassMap[customerType as CustomerTypeKey].color,
                    },
                  ]}
                >
                  {startCase(camelCase(customerType))}
                </Text>
              </View>
            )}

            {tags.length > 0 && (
              <>
                {visibleTags.map((tag, index) => {
                  const tagKey = TagClassMap[findTagType(tag)];
                  return (
                    <View
                      key={index}
                      style={[
                        globalStyles.pH6,
                        globalStyles.pV4,
                        globalStyles.borderRd4,
                        { backgroundColor: tagKey.backgroundColor },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesDemiBold12,
                          { color: tagKey.color },
                        ]}
                      >
                        {TagsIcon[tagKey?.key as TagsKey]}{' '}
                        {startCase(camelCase(tag))}
                      </Text>
                    </View>
                  );
                })}

                {tags.length > 2 && !showAllTags && (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={[
                      globalStyles.pH6,
                      globalStyles.pV2,
                      globalStyles.borderRd4,
                      { backgroundColor: colors['lightTheme'].black },
                    ]}
                    onPress={() => setShowAllTags(true)}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesDemiBold12,
                        { color: colors['lightTheme'].white },
                      ]}
                    >
                      +{tags.length - 2}
                    </Text>
                  </TouchableOpacity>
                )}
              </>
            )}
          </View>
        )}
      </TouchableOpacity>
    </ReanimatedSwipeable>
  );
};
