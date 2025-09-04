import React, { useState } from 'react';
import { Avatar, SearchView, Text } from '../common';
import {
  ChannelDetails,
  RecentSearchTypes,
  dispatch,
  getSearchKey,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useCreateThreadMutation,
  useGetLoggedInUserType,
  useLazyGetCustomerScheduleQuery,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import { ThreadDetailItemProps } from './thread-detail-item';
import { upperCase } from 'lodash';
import { colors, globalStyles } from '../styles';
import {
  ThreadDetailSection,
  ThreadSectionProps,
} from './thread-detail-section';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../locales';

export const ThreadSearchView: React.FC = () => {
  const navigation = useNavigation();
  const [loadingUserId, setLoadingUserId] = useState<string | null>(null);
  const [loader, setLoader] = useState(false);
  const loggedInUser = useGetLoggedInUserType();
  const isSales = loggedInUser === 'sales';
  const [fetchSearchThreads, searchThreadsRes] = useLazySearchThreadsQuery();
  const [fetchCustomers, customersResponse] = useLazyGetCustomerScheduleQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const [createThread, threadResponse] = useCreateThreadMutation();

  const { getChannelDetails, getChannelDetailsByCustomer } =
    useGetChannelDetails({
      onSuccess: (data) => {
        handleChannelResponse(data);
      },
      onError: () => {
        setLoader(false);
        setLoadingUserId('');
      },
    });

  const onCreateThread = (inviteId: string) => {
    setLoader(true);
    setLoadingUserId(inviteId);
    createThread({ sellerWorkspaceId: workspaceId, inviteIds: [inviteId] });
  };

  React.useEffect(() => {
    if (searchKey?.length) {
      if (isSales && teamMemberId) {
        fetchCustomers({
          sellerWorkspaceId: workspaceId,
          teamMemberId,
          searchKey,
          pageNo: 1,
          pageSize: 40,
        });
      } else {
        fetchSearchThreads({
          searchKey,
          sellerWorkspaceId: workspaceId,
        });
      }
    }
  }, [searchKey]);

  const customerThreadsCount =
    searchThreadsRes.data?.customerThreads?.length ||
    customersResponse?.data?.data?.length ||
    0;
  const threadsCount =
    searchThreadsRes.data?.groupsAndIssueThreads?.length || 0;
  const membersCount = searchThreadsRes.data?.teamMembers?.length || 0;
  const sellerWorkspaceId =
    selectedPrincipal?.principalWorkspaceId || workspaceId;

  // router function to navigate to the conversation screen
  const routeToConversationScreen = (id: string) => {
    setLoader(true);
    setLoadingUserId(id);
    if (isSales) getChannelDetailsByCustomer(id, 'C');
    else getChannelDetails(id);
  };

  const handleChannelResponse = (data?: ChannelDetails) => {
    if (data?.customerId) {
      dispatch(
        updateSelectedPrincipal({
          ...selectedPrincipal,
          inviteId: data?.customerId,
          principalWorkspaceId: sellerWorkspaceId,
          spaceName: data?.channelName,
        }),
      );
    }
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CONVERSATION_SCREEN);
    setLoader(false);
    setLoadingUserId('');
  };

  const customerSearch: ThreadDetailItemProps[] = React.useMemo(
    () =>
      isSales
        ? customersResponse?.data?.data?.map((item) => ({
            leftIcon: (
              <Avatar
                size={42}
                styles={{
                  marginHorizontal: 0,
                  backgroundColor: colors['lightTheme'].cerulean,
                }}
                title={item.companyName}
              />
            ),
            descText: item?.name || '-',
            subDescText: item?.phone
              ? `+91 ${item?.phone?.slice(3)} | ${item?.name}`
              : '-',
            onPress: () => routeToConversationScreen(item.id),
            isloading: loader && loadingUserId === item.id,
          })) || []
        : searchThreadsRes.data?.customerThreads?.map((thread) => ({
            leftIcon: (
              <Avatar
                size={42}
                styles={{
                  marginHorizontal: 0,
                  backgroundColor: colors['lightTheme'].cerulean,
                }}
                title={thread?.name || thread?.customer?.companyName}
              />
            ),
            descText: thread?.name || thread?.customer?.companyName || '-',
            subDescText: thread?.customer?.phone
              ? `+91 ${thread?.customer?.phone?.slice(3)} | ${
                  thread?.customer?.name
                }`
              : '-',
            onPress: () => routeToConversationScreen(thread.id),
            isloading: loader && loadingUserId === thread.id,
          })) || [],
    [searchThreadsRes.data, loader, loadingUserId, customersResponse],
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
      // @ts-ignore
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
            key={index}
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
