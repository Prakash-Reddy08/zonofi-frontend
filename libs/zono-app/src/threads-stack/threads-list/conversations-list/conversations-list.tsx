import React, { useCallback, useEffect, useState } from 'react';
import { FlatList, View } from 'react-native';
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
import { camelCase, startCase } from 'lodash';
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
import { Text } from '../../../common';
import { ACTUAL_WIDTH } from '../../../constants';
import { ChipFilter } from '../../../smart-filter';

export const ConversationsList: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchConversationsApi, conversationsApiResponse] =
    useLazyGetConversationsQuery();
  const [fetchConversationStatuses] = useLazyGetConversationStatusesQuery();
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS),
  );

  const [nextToken, setNextToken] = useState<string | undefined>(undefined);
  const [conversationsData, setConversationsData] = useState<
    ConversationData[]
  >([]);

  useEffect(() => {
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
      setConversationsData(conversationsApiResponse.data.data);
    }
  }, [conversationsApiResponse]);

  const handleEndReached = () => {};

  const ConversationCard = ({ item }: { item: ConversationData }) => {
    const statusClass = StatusClassMap[findStatusCategory(item.status)];
    const { assignedTo = [], tags = [], customerType } = item.metadata;

    return (
      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRd6,
          globalStyles.mH12,
          globalStyles.mB12,
          globalStyles.gap12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
            <View
              style={[globalStyles.WH8, { backgroundColor: statusClass.color }]}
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
                  assignedTo.length - 1 > 0 ? ` +${assignedTo.length - 1}` : ''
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
                        CustomerClassMap[customerType as CustomerTypeKey].color,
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
    );
  };

  return (
    <View style={[globalStyles.flex1]}>
      <ChipFilter
        screen={MobileSiftScreen.CONVERSATIONS}
        filterKey={ListFilterKeys.ConversationStatus}
        containerStyle={[{ backgroundColor: colors['lightTheme'].white }]}
      />

      <FlatList
        data={conversationsData}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item?.conversationId}
        renderItem={({ item }: { item: ConversationData }) => (
          <ConversationCard item={item} />
        )}
        onEndReachedThreshold={0.5}
        onEndReached={handleEndReached}
        contentContainerStyle={[globalStyles.mT12, globalStyles.pB50]}
      />
    </View>
  );
};
