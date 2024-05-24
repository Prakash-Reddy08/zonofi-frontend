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
import { Strings, ZONOAPPROUTES } from '../constants';
import { ThreadDetailItem, ThreadDetailItemProps } from './thread-detail-item';
import { upperCase } from 'lodash';
import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';
import {
  ThreadDetailSection,
  ThreadSectionProps,
} from './thread-detail-section';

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

  const AddMember = {
    leftIcon: (
      <Avatar
        size={42}
        styles={{
          marginHorizontal: 0,
          backgroundColor: colors['lightTheme'].brandiesBlue,
        }}
        icon={'plus'}
        iconColor={colors['lightTheme'].white}
      />
    ),
    textColor: colors['lightTheme'].brandiesBlue,
    descText: Strings.ADD_MEMBERS,
    showRightIcon: false,
    onPress: () => console.log('Pressed'),
  };

  const CustomerSearch: ThreadDetailItemProps[] =
    searchThreadsRes.data?.customerThread?.map((thread) => ({
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cerulean,
          }}
          title={thread?.channelName || 'NA'}
        />
      ),
      descText: thread?.channelName || 'N/A',
      onPress: () => {},
    }));

  const ThreadSeach: ThreadDetailItemProps[] =
    searchThreadsRes.data?.threads?.map((thread) => ({
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cerulean,
          }}
          title={thread?.channelName || 'NA'}
        />
      ),
      descText: thread?.channelName || 'N/A',
      onPress: () => {},
    }));

  const MemberSearch: ThreadDetailItemProps[] =
    searchThreadsRes.data?.members?.map((thread) => ({
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cerulean,
          }}
          title={thread?.firstName || 'NA'}
        />
      ),
      descText: thread?.firstName || 'N/A',
      onPress: () => {},
    }));

  CustomerSearch?.push(AddMember);

  const arr: ThreadSectionProps[] =
    [
      {
        title: `${customerThreadsCount} ${Strings.CUSTOMERS}`,
        Items: CustomerSearch,
      },
      {
        title: `${threadsCount} ${Strings.THREADS}`,
        Items: ThreadSeach,
      },
      {
        title: `${membersCount} ${Strings.MEMBERS}`,
        Items: MemberSearch,
      },
    ].filter((item) => item?.Items?.length > 0) || [];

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
    <SearchView<ThreadSectionProps>
      isLoading={searchThreadsRes.isLoading || searchThreadsRes.isFetching}
      searchedResponseItems={arr}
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
        <ThreadDetailSection Items={item.Items} title={item.title} />
      )}
    />
  );
};
