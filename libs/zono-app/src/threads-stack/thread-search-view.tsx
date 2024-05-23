import React from 'react';
import { Avatar, SearchView } from '../common';
import {
  CustomerThreadItem,
  RecentSearchTypes,
  ThreadItem,
  ThreadMemberItem,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import { ThreadDetailItem } from './thread-detail-item';
import { upperCase } from 'lodash';
import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';

interface ThreadSearchViewProps {
  navigation: any;
  closeSearch: () => void;
}
export const ThreadSearchView: React.FC<ThreadSearchViewProps> = ({
  navigation,
  closeSearch,
}) => {
  const [fetchSearchThreads, searchThreadsRes] = useLazySearchThreadsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  React.useEffect(() => {
    if (searchKey.length) {
      fetchSearchThreads({
        searchKey,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [searchKey]);

  const customerThreadsCount =
    searchThreadsRes.data?.customerThread.length || 0;
  const threadsCount = searchThreadsRes.data?.threads.length || 0;
  const membersCount = searchThreadsRes.data?.members.length || 0;
  const threadSearchList = [
    `${customerThreadsCount} Customer Threads`,
    ...(searchThreadsRes.data?.customerThread || []),
    `${threadsCount || 0} Threads`,
    ...(searchThreadsRes.data?.threads || []),
    `${membersCount} member Threads`,
    ...(searchThreadsRes.data?.members || []),
  ];

  const onPress = (data) => {
    const threadId = data.id;
    dispatch(updateCurrentChannel(threadId));
    dispatch(updateUnreadMessageCount({ [threadId]: { count: 0 } }));
    getChannelDetails({
      channelId: threadId,
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    });
  };

  return (
    <SearchView<string | ThreadItem | ThreadMemberItem | CustomerThreadItem>
      isLoading={searchThreadsRes.isLoading || searchThreadsRes.isFetching}
      searchedResponseItems={threadSearchList}
      recentSearchType={RecentSearchTypes.THREADS}
      recordsFound={customerThreadsCount + threadsCount + membersCount}
      searchListHeader={(item, index) => {
        return (
          <Text
            style={[
              globalStyles.pV8,
              globalStyles.pH20,
              globalStyles.ttHovesDemiBold10,
              globalStyles.lineHeight18,
              globalStyles.letterSpaceOneAndtwoTenth,
              {
                color: colors['lightTheme'].primaryTextBlack,
                backgroundColor: colors['lightTheme'].background,
              },
            ]}
          >
            {upperCase(item)}
          </Text>
        );
      }}
      isSearchListHeaderPresent={true}
      isDividerVisible={true}
      searchListElement={(item) => (
        <ThreadDetailItem
          leftIcon={
            <Avatar title={item?.channelName || item?.firstName || 'NA'} />
          }
          descText={item?.channelName || item?.firstName || 'N/A'}
          showRightIcon={true}
          onPress={() => {}}
          containerStyle={[
            globalStyles.p12,
            {
              backgroundColor: colors['lightTheme'].background,
            },
          ]}
        />
      )}
    />
  );
};
