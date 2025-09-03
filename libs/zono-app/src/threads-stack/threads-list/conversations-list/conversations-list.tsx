import React, { useEffect } from 'react';
import {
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

export const ConversationsList: React.FC = () => {
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchConversations, conversationsResponse] =
    useLazyGetConversationsQuery();
  const [fetchConversationStatuses] = useLazyGetConversationStatusesQuery();

  useEffect(() => {
    fetchConversationStatuses({
      sellerWorkspaceId: workspaceId,
    });
  }, []);

  return (
    <View style={[globalStyles.flex1]}>
      <ChipFilter
        screen={MobileSiftScreen.CONVERSATIONS}
        filterKey={ListFilterKeys.ConversationStatus}
        containerStyle={[{ backgroundColor: colors['lightTheme'].white }]}
        loaderStyle={[
          globalStyles.flexRowAlFlexStart,
          globalStyles.p12,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      />
    </View>
  );
};
