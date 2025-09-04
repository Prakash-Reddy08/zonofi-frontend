import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View, TouchableOpacity } from 'react-native';
import {
  ConversationData,
  CustomerTypeKey,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  TagsIcon,
  TagsKey,
  useAppSelector,
  useLazyGetConversationsQuery,
  useLazyGetConversationStatusesQuery,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import moment from 'moment';
import { camelCase, isEmpty, isNull, isUndefined, startCase } from 'lodash';
import { formatRelativeTime, titleTruncate } from '@zonofi/common';
import {
  CustomerClassMap,
  findStatusCategory,
  findTagType,
  StatusClassMap,
  TagClassMap,
} from './conversation-utils';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { EmptyStateView, ListShimmerLoader, Text } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { ChipFilter } from '../../../smart-filter';
import Swipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import { usePagination } from '../../../helpers';
import { ActivityIndicator } from 'react-native-paper';

export const ConversationsList: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const [fetchConversationStatuses] = useLazyGetConversationStatusesQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS),
  );
  const { config, paginate, resetPageNo } = usePagination();

  const [nextToken, setNextToken] = useState<string | undefined>(undefined);
  const [conversationsData, setConversationsData] = useState<
    ConversationData[]
  >([]);

  useEffect(() => {
    resetPageNo();
    setNextToken(undefined);
  }, [appliedFilters]);

  useEffect(() => {
    resetPageNo();
    setNextToken(undefined);

    fetchConversationStatuses({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  useFocusEffect(
    useCallback(() => {
      const appliedStatus =
        appliedFilters?.listFilter?.[ListFilterKeys.ConversationStatus]?.[0]
          ?.id;

      fetchConversationsApi({
        sellerWorkspaceId: workspaceId,
        limit: 20,
        lastMessageAt: nextToken,
        startDate: moment(appliedFilters?.dateRange?.startDate, 'DD-MM-YYYY')
          .startOf('day')
          .toISOString(),
        endDate: moment(appliedFilters?.dateRange?.endDate, 'DD-MM-YYYY')
          .add(1, 'days')
          .startOf('day')
          .toISOString(),
        ...(appliedStatus === 'AssignedToMe'
          ? { assignedToMe: true }
          : appliedStatus
            ? { category: appliedStatus }
            : {}),
      });
    }, [appliedFilters, nextToken]),
  );

  useEffect(() => {
    if (conversationsApiResponse.isSuccess && conversationsApiResponse.data) {
      const newData = conversationsApiResponse.data.data ?? [];

      setConversationsData((prevData) => {
        if (isUndefined(nextToken)) {
          return newData;
        }

        const existingIds = new Set(prevData.map((c) => c.conversationId));
        const merged = [
          ...prevData,
          ...newData.filter((c) => !existingIds.has(c.conversationId)),
        ];

        return merged;
      });
    }
  }, [conversationsApiResponse, nextToken]);

  useEffect(() => {
    paginate(
      conversationsApiResponse,
      conversationsApiResponse?.data?.data,
      () => {},
    );
  }, [conversationsApiResponse]);

  const handleEndReached = () => {
    if (isNull(conversationsApiResponse?.data?.pagination?.nextCursor)) {
      setNextToken('stop');
    } else if (
      conversationsApiResponse?.data?.pagination?.nextCursor?.lastMessageAt
    ) {
      setNextToken(
        conversationsApiResponse?.data?.pagination?.nextCursor?.lastMessageAt,
      );
    }
  };

  // 👉 Right Swipe Actions
  const renderRightActions = () => {
    const swipeActions = [
      {
        key: 'more',
        label: 'More',
        icon: <SVGS.ThreeDotFrame />,
        bgColor: colors['lightTheme'].dimGray,
        borderStyles: {},
        onPress: () => console.log('More pressed'),
      },
      {
        key: 'assign',
        label: 'Assign Team Member',
        icon: <SVGS.UserFrame />,
        bgColor: colors['lightTheme'].lightPurple,
        borderStyles: {
          borderTopRightRadius: 6,
          borderBottomRightRadius: 6,
        },
        onPress: () => console.log('Assign pressed'),
      },
    ];

    return (
      <View
        style={[
          globalStyles.flexRow,
          globalStyles.mB12,
          { width: ACTUAL_WIDTH / 2 },
        ]}
      >
        {swipeActions.map(
          ({ key, label, icon, bgColor, borderStyles, onPress }) => {
            return (
              <TouchableOpacity
                key={key}
                activeOpacity={0.7}
                style={[
                  globalStyles.flex1,
                  globalStyles.alignItemsCenter,
                  globalStyles.pT15,
                  { backgroundColor: bgColor },
                  borderStyles,
                ]}
                onPress={onPress}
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
            );
          },
        )}
      </View>
    );
  };

  const ConversationCard = ({ item }: { item: ConversationData }) => {
    const statusClass = StatusClassMap[findStatusCategory(item.status)];
    const { assignedTo = [], tags = [], customerType } = item.metadata;

    return (
      <Swipeable
        renderRightActions={renderRightActions}
        overshootLeft={false}
        overshootRight={false}
        rightThreshold={0}
        leftThreshold={40}
        friction={2}
      >
        <View
          style={[
            globalStyles.p16,
            globalStyles.borderRd6,
            globalStyles.mB12,
            globalStyles.gap12,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          {/* Status */}
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
              <View
                style={[
                  globalStyles.WH8,
                  { backgroundColor: statusClass.color },
                ]}
              />
              <Text
                style={[
                  globalStyles.ttHovesDemiBold12,
                  { color: statusClass.color },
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
                    assignedTo.length - 1 > 0
                      ? ` +${assignedTo.length - 1}`
                      : ''
                  }`}</Text>
                </View>
              )}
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
                {formatRelativeTime(new Date(item.lastMessageAt))}
              </Text>
            </View>
          </View>

          {/* Customer info */}
          <View style={[globalStyles.gap4]}>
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

          {/* Tags + CustomerType */}
          {(tags.length > 0 || customerType) && (
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.mT4,
                globalStyles.gap6,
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
                          CustomerClassMap[customerType as CustomerTypeKey]
                            .color,
                      },
                    ]}
                  >
                    {startCase(camelCase(customerType))}
                  </Text>
                </View>
              )}

              {tags.map((tag, index) => {
                const tagKey = TagClassMap[findTagType(tag)];
                return (
                  <View
                    key={index}
                    style={[
                      globalStyles.pH6,
                      globalStyles.pV2,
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
            </View>
          )}
        </View>
      </Swipeable>
    );
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ChipFilter
        screen={MobileSiftScreen.CONVERSATIONS}
        filterKey={ListFilterKeys.ConversationStatus}
        containerStyle={[{ backgroundColor: colors['lightTheme'].white }]}
      />

      {isUndefined(nextToken) && config.loading ? (
        <ListShimmerLoader
          height={ACTUAL_HEIGHT * 0.15}
          width={ACTUAL_WIDTH * 0.94}
        />
      ) : isEmpty(conversationsData) ? (
        <EmptyStateView
          headerText={'No conversations found'}
          icon={<SVGS.NoProduct />}
        />
      ) : (
        <FlatList
          data={conversationsData}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item) => item?.conversationId}
          renderItem={({ item }: { item: ConversationData }) => (
            <ConversationCard item={item} />
          )}
          onEndReachedThreshold={0.1}
          onEndReached={handleEndReached}
          contentContainerStyle={[
            globalStyles.pT12,
            globalStyles.pB100,
            globalStyles.pH12,
          ]}
          ListFooterComponent={
            conversationsApiResponse.isFetching ? (
              <ActivityIndicator
                color={colors['lightTheme'].jetBlack}
                size={'small'}
              />
            ) : null
          }
        />
      )}
    </View>
  );
};
