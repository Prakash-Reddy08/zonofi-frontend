import React from 'react';
import { Avatar, SearchView } from '../common';
import {
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateCurrentChannel,
  updateUnreadMessageCount,
  useAppSelector,
  useCreateThreadMutation,
  useGetLoggedInUserType,
  useLazyGetChannelDetailsQuery,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { Strings, ZONOAPPROUTES } from '../constants';
import { ThreadDetailItemProps } from './thread-detail-item';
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
  onPressAddCustomer: () => void;
}
export const ThreadSearchView: React.FC<ThreadSearchViewProps> = ({
  navigation,
  closeSearch,
  onPressAddCustomer,
}) => {
  const [fetchSearchThreads, searchThreadsRes] = useLazySearchThreadsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const [getChannelDetails] = useLazyGetChannelDetailsQuery();
  const [createThread, threadResponse] = useCreateThreadMutation();
  const userType = useGetLoggedInUserType();
  const onCreateThread = (inviteId: string) => {
    createThread({ sellerWorkspaceId: workspaceId, inviteIds: [inviteId] });
  };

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

  // router function to navigate to the conversation screen
  const routeToConversationScreen = (id: string) => {
    dispatch(updateCurrentChannel(id));
    dispatch(updateUnreadMessageCount({ [id]: { count: 0 } }));
    getChannelDetails({
      channelId: id,
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
    });

    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
  };

  const addCustomer = {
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
    descText: Strings.ADD_CUSTOMER,
    showRightIcon: false,
    onPress: onPressAddCustomer,
  };

  const customerSearch: ThreadDetailItemProps[] = React.useMemo(
    () => [
      ...(searchThreadsRes.data?.customerThread?.map((thread) => ({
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
        onPress: () =>
          thread.channelId
            ? routeToConversationScreen(thread.channelId)
            : onCreateThread(thread.inviteId),
      })) || []),

      ...(userType !== 'distributor' ? [addCustomer] : []),
    ],
    [searchThreadsRes.data]
  );

  const threadSearch: ThreadDetailItemProps[] =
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
      onPress: () => thread.id && routeToConversationScreen(thread.id),
    }));

  const memberSearch: ThreadDetailItemProps[] =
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
      onPress: () => onCreateThread(thread?.teamMemberId),
    }));

  const searchListData: ThreadSectionProps[] =
    [
      {
        title: `${customerThreadsCount} ${Strings.CUSTOMERS}`,
        items: customerSearch,
      },
      {
        title: `${threadsCount} ${Strings.THREADS}`,
        items: threadSearch,
      },
      {
        title: `${membersCount} ${Strings.MEMBERS}`,
        items: memberSearch,
      },
    ].filter((item) => item?.items?.length > 0) || [];

  React.useEffect(() => {
    if (threadResponse?.isSuccess) {
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    }
  }, [threadResponse]);

  return (
    <SearchView<ThreadSectionProps>
      isLoading={searchThreadsRes.isLoading || searchThreadsRes.isFetching}
      searchedResponseItems={searchListData}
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
        <ThreadDetailSection items={item.items} title={item.title} />
      )}
    />
  );
};
