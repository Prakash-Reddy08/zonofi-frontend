import React, { useCallback, useEffect, useState } from 'react';
import {
  ConversationData,
  getMobileAppliedFilterByScreen,
  getWorkspaceId,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
  useLazyGetConversationsQuery,
  useLazyGetConversationStatusesQuery,
} from '@zonofi/seller-rtk-store';
import { ChipFilter, colors, globalStyles, Text } from '@zonofi/zono-app';
import { useFocusEffect } from '@react-navigation/native';
import { View } from 'react-native';
import moment from 'moment';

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

  return (
    <View style={[globalStyles.flex1]}>
      <ChipFilter
        screen={MobileSiftScreen.CONVERSATIONS}
        filterKey={ListFilterKeys.ConversationStatus}
        containerStyle={[{ backgroundColor: colors['lightTheme'].white }]}
      />
    </View>
  );
};
