import React, { useState } from 'react';
import { Avatar, SearchView, Text } from '../common';
import {
  ChannelDetails,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useCreateThreadMutation,
  useGetLoggedInUserType,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { Strings, ZONOAPPROUTES } from '../constants';
import { ThreadDetailItemProps } from './thread-detail-item';
import { upperCase } from 'lodash';
import { colors, globalStyles } from '../styles';
import {
  ThreadDetailSection,
  ThreadSectionProps,
} from './thread-detail-section';
import { InviteUserType } from '../types';
import { useGetChannelDetails } from '@zonofi/chats-common';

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
  const [loadingUserId, setLoadingUserId] = useState<string | null>(null);
  const [loader, setLoader] = useState(false);
  const [fetchSearchThreads, searchThreadsRes] = useLazySearchThreadsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const [createThread, threadResponse] = useCreateThreadMutation();
  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: (data) => {
      handleChannelResponse(data);
    },
    onError: () => {
      setLoader(false);
      setLoadingUserId('');
    },
  });
  const loggedInUserType = useGetLoggedInUserType();
  const isPrincipalOrIsCfa =
    loggedInUserType === InviteUserType.PRINCIPAL ||
    loggedInUserType === InviteUserType.CFA_LOWER;

  const onCreateThread = (inviteId: string) => {
    setLoader(true);
    setLoadingUserId(inviteId);
    createThread({ sellerWorkspaceId: workspaceId, inviteIds: [inviteId] });
  };

  React.useEffect(() => {
    if (searchKey?.length) {
      fetchSearchThreads({
        searchKey,
        sellerWorkspaceId: workspaceId,
      });
    }
  }, [searchKey]);

  const customerThreadsCount =
    searchThreadsRes.data?.customerThreads?.length || 0;
  const threadsCount =
    searchThreadsRes.data?.groupsAndIssueThreads?.length || 0;
  const membersCount = searchThreadsRes.data?.teamMembers?.length || 0;
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  // router function to navigate to the conversation screen
  const routeToConversationScreen = (id: string) => {
    setLoader(true);
    setLoadingUserId(id);
    getChannelDetails(id);
  };

  const handleChannelResponse = (data?: ChannelDetails) => {
    if (data?.customerId) {
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: data?.customerId,
          principalWorkspaceId: sellerWorkspaceId,
          spaceName: data?.channelName,
        })
      );
    }
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
    });
    setLoader(false);
    setLoadingUserId('');
  };

  const addCustomer = {
    leftIcon: (
      <Avatar
        size={24}
        styles={[
          globalStyles.mL10,
          {
            backgroundColor: colors['lightTheme'].brandiesBlue,
          },
        ]}
        icon={'plus'}
        iconColor={colors['lightTheme'].white}
      />
    ),
    textColor: colors['lightTheme'].brandiesBlue,
    descText: Strings.CUSTOMER_ADD,
    showRightIcon: false,
    onPress: onPressAddCustomer,
  };

  const customerSearch: ThreadDetailItemProps[] = React.useMemo(
    () => [
      ...(searchThreadsRes.data?.customerThreads?.map((thread) => ({
        leftIcon: (
          <Avatar
            size={42}
            styles={{
              marginHorizontal: 0,
              backgroundColor: colors['lightTheme'].cerulean,
            }}
            title={thread?.channelName || thread?.companyName}
          />
        ),
        descText: thread?.channelName || thread?.companyName || '-',
        subDescText: thread?.phone ? `+91 ${thread?.phone?.slice(3)}` : '-',
        onPress: () => {
          thread.channelId
            ? routeToConversationScreen(thread.channelId)
            : onCreateThread(thread.inviteId);
        },
        isloading:
          loader &&
          loadingUserId ===
            (thread?.channelId ? thread.channelId : thread.inviteId),
      })) || []),
      ...(isPrincipalOrIsCfa ? [addCustomer] : []),
    ],
    [searchThreadsRes.data, loader]
  );

  const threadSearch: ThreadDetailItemProps[] =
    searchThreadsRes.data?.groupsAndIssueThreads?.map((thread) => ({
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cerulean,
          }}
          title={thread?.channelName}
        />
      ),
      descText: thread?.channelName || '-',
      onPress: () => thread.id && routeToConversationScreen(thread.id),
      isloading: loader && loadingUserId === thread?.id,
    })) || [];

  const memberSearch: ThreadDetailItemProps[] =
    searchThreadsRes.data?.teamMembers?.map((thread) => ({
      leftIcon: (
        <Avatar
          size={42}
          styles={{
            marginHorizontal: 0,
            backgroundColor: colors['lightTheme'].cerulean,
          }}
          title={thread?.userFirstName}
        />
      ),
      descText: thread?.userFirstName || '-',
      onPress: () => onCreateThread(String(thread?.inviteId)),
      isloading: loader && loadingUserId === thread?.inviteId,
    })) || [];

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
      setLoader(false);
      navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    }
  }, [threadResponse, loader]);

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
        <ThreadDetailSection
          items={item.items}
          title={upperCase(item.title)}
          showAll={'always'}
        />
      )}
    />
  );
};
