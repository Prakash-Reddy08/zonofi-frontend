import { StyleSheet, Text, View } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import {
  EmptyStateView,
  InviteUserType,
  MessageCounter,
  SVGS,
  SectionList,
  Strings,
  ThreadScreenModalRef,
  ThreadsList,
  ThreadsModalGroup,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo } from 'react';
import {
  BooleanInputItemOptions,
  ChannelTypeEnum,
  ListInputItemOptions,
  clearAppliedFilter,
  dispatch,
  getAllThreads,
  getAppliedFilters,
  getSelectedFilterIds,
  getUnreadMesssageCount,
  getWorkspace,
  store,
  upsertChannel,
  useAppSelector,
  ChannelDetails,
  ChannelMetadata,
  useGetLoggedInUserType,
  addListInputItems,
} from '@zonofi/seller-rtk-store';
import PagerView from 'react-native-pager-view';
import { usePubNub } from 'pubnub-react';
import { useGetAllChannelsMetaData } from '@zonofi/pubnub-common';
import { ThreadItem } from 'libs/zono-app/src/threads-stack/thread-item';
import { camelCase, isEmpty, isUndefined, uniq, upperCase } from 'lodash';
import { Divider } from 'react-native-paper';

export const ThreadsScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const pubnub = usePubNub();
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const [selectedTab, setSelectedTab] = React.useState(0);
  //@ts-ignore
  const pagerViewRef = React.useRef<PagerView>();
  const showFeedsModal = React.useCallback(() => {
    ref.current?.onShowFeedsModal();
  }, []);
  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);
  const workspace = getWorkspace(store.getState());
  const appliedFilters = useAppSelector(getAppliedFilters);

  const loggedInUserType = useGetLoggedInUserType();

  const isSalesOrPricipal = loggedInUserType !== InviteUserType.DISTRIBUTOR;
  const principalWorkspaceIds =
    workspace.principal?.map((x) => x.principalWorkspaceId) || [];

  const firmNameWithLabel = React.useMemo(() => {
    let firmName = ` · ${getFormattedName(workspace?.spaceName || '')}`;
    if (loggedInUserType === 'sales') {
      firmName = 'Sales Rep' + firmName;
    } else if (loggedInUserType === 'principal') {
      firmName = 'Seller Admin' + firmName;
    }
    return firmName;
  }, [workspace?.spaceName]);

  const { channelMetadata } = useGetAllChannelsMetaData(
    pubnub,
    isSalesOrPricipal ? workspace.id : principalWorkspaceIds
  );

  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const allThreads = Object.values(useAppSelector(getAllThreads));

  const onSelectTab = (tabIndex: number) => {
    pagerViewRef.current?.setPage(tabIndex);
    setSelectedTab(tabIndex);
  };

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };

  useEffect(() => {
    if (isSalesOrPricipal) {
      dispatch(upsertChannel(channelMetadata));
    } else {
      const updatedChannelMetaData: Record<string, ChannelMetadata> = {};
      for (const channel in channelMetadata) {
        const currentChannel = channelMetadata[channel];
        if (currentChannel.type === ChannelTypeEnum.CUSTOMERTHREAD) {
          const principal = workspace?.principal?.find(
            (x) => x.principalWorkspaceId === currentChannel.sellerWorkspaceId
          );
          currentChannel.channelName =
            principal?.spaceName || currentChannel.channelName;
          currentChannel.profilePic = principal?.profilePic;
        }
        updatedChannelMetaData[channel] = currentChannel;
      }
      dispatch(upsertChannel(updatedChannelMetaData));
    }
    const avaiableActions = uniq(
      Object.values(channelMetadata)
        .filter((x) => !isUndefined(x.action))
        .map((x) => x.action)
    );
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.threadActionsTags,
        inputItems: avaiableActions.map((x) => ({
          id: camelCase(x),
          value: x,
          selected: false,
          eitherOr: true,
        })),
      })
    );
  }, [channelMetadata]);

  useEffect(() => {
    if (!isSalesOrPricipal) {
      const principals = workspace.principal;
      allThreads
        .filter((th) => th.type === ChannelTypeEnum.CUSTOMERTHREAD)
        .forEach((th) => {
          const principal = principals?.find(
            (x) => x.principalWorkspaceId === th.sellerWorkspaceId
          );
          dispatch(
            upsertChannel({
              [th.id]: {
                channelName: principal?.spaceName || th.channelName,
                profilePic: principal?.profilePic,
              },
            })
          );
        });
    }
  }, [workspace, allThreads.length]);

  const filterThreads = useCallback(
    (thread: ChannelDetails): boolean => {
      const unreadFilter =
        appliedFilters?.booleanInputItem?.[
          BooleanInputItemOptions.UnreadMessages
        ];
      const threadTagFilters = appliedFilters?.listInputItem?.[
        ListInputItemOptions.threadActionsTags
      ].find((f) => f?.selected)?.value;

      const principals =
        getSelectedFilterIds(appliedFilters, ListInputItemOptions.principal) ||
        [];

      const selectedCustomers = appliedFilters?.searchListInputItem?.[
        ListInputItemOptions.customers
      ]?.listInputItem?.filter((x) => x?.selected);

      const customers = selectedCustomers?.map((x) => x.id);
      const customersNames = selectedCustomers?.map((x) =>
        x?.value?.toLowerCase()
      );

      const unread = unreadFilter ? thread.unreadCount > 0 : true;
      const tag = threadTagFilters ? threadTagFilters === thread.action : true;
      const principal = isEmpty(principals)
        ? true
        : principals.includes(thread?.sellerWorkspaceId);
      const customer = isEmpty(customers)
        ? true
        : customers.includes(thread?.customerId) ||
          customersNames.includes(thread?.channelName?.toLowerCase()) ||
          thread.customers
            ?.map((x) => x.inviteId)
            ?.some((id) => customers.some((x) => x === id)) ||
          thread.description
            ?.split(',')
            .map((x) => x.trim().toLowerCase())
            .some((name) => customersNames?.some((x) => name === x));
      return tag && unread && principal && customer;
    },
    [appliedFilters]
  );

  const threadData = useMemo(
    () =>
      allThreads
        .map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
          hasLatestOrder: thread.hasLatestOrder,
          hasLatestPayment: thread.hasLatestPayment,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
          action: thread.action,
        }))
        .filter(filterThreads)
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [allThreads, unReadMessagesCount]
  );

  const customerThreads = useMemo(
    () =>
      threadData?.filter((th) => th.type === ChannelTypeEnum.CUSTOMERTHREAD),
    [threadData]
  );

  const otherThreads = useMemo(
    () =>
      threadData?.filter((th) =>
        (
          [ChannelTypeEnum.ISSUETHREAD, ChannelTypeEnum.GROUPTHREAD] as string[]
        ).includes(th.type)
      ),
    [threadData]
  );

  const distributorThreadListData = useMemo(
    () => [
      ...(customerThreads.length
        ? [
            {
              title: `${customerThreads.length} ${Strings.PRINCIPALS}`,
              data: customerThreads,
            },
          ]
        : []),
      ...(otherThreads.length
        ? [
            {
              title: `${otherThreads.length} ${Strings.THREADS}`,
              data: otherThreads,
            },
          ]
        : []),
    ],
    [customerThreads, otherThreads, appliedFilters]
  );

  const tabBarData = useMemo(
    () => [
      {
        headerText: Strings.CUSTOMERS,
        unreadCount: customerThreads?.filter((x) => x.unreadCount > 0).length,
      },
      {
        headerText: Strings.GROUPS,
        unreadCount: otherThreads?.map((x) => x.unreadCount > 0).length,
      },
      {
        headerText: Strings.CHANNELS,
        unreadCount: 0,
      },
    ],
    [customerThreads, otherThreads]
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        {
          marginBottom: route?.params?.bottomInsets,
        },
      ]}
    >
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={Strings.THREADS}
        subHeaderText={firmNameWithLabel}
        onNavigateToFeeds={() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.FEEDS_SCREEN,
          });
        }}
        onSearchClick={handleSearchModalPress}
        showSearch={true}
        showFilter={true}
        onFilterClick={showFilter}
      />

      {isSalesOrPricipal && (
        <>
          <TabView
            selectedTab={selectedTab}
            onSelectTab={onSelectTab}
            tabBarData={tabBarData}
          />
          <PagerView
            initialPage={0}
            ref={pagerViewRef}
            style={globalStyles.flex1}
            onPageSelected={(e) => {
              setSelectedTab(e.nativeEvent.position);
            }}
            useNext={false}
          >
            <ThreadsList key={'1'} threads={customerThreads} />
            <ThreadsList key={'2'} threads={otherThreads} />
            <View
              key="3"
              style={[globalStyles.flex1, globalStyles.flexColAlCenterJcCenter]}
            >
              <Text
                style={[
                  globalStyles.ttHovesMedium18,
                  { color: colors['lightTheme'].textPrimaryGrey },
                ]}
              >
                {Strings.EMPTY_CHANNELS_TEXT}
              </Text>
            </View>
          </PagerView>
        </>
      )}
      {!isSalesOrPricipal && (
        <>
          <SectionList
            estimatedItemSize={90}
            contentContainerStyle={{
              backgroundColor: colors['lightTheme'].white,
            }}
            sections={distributorThreadListData}
            renderListItem={(item) => {
              return <ThreadItem data={item} />;
            }}
            renderTitle={(title) => {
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
                  {upperCase(title)}
                </Text>
              );
            }}
            keyExtractor={(_, index) => `${index}`}
            ItemSeparatorComponent={() => (
              <Divider style={[globalStyles.divider]} />
            )}
            ListEmptyComponent={
              <EmptyStateView
                icon={<SVGS.Threads />}
                headerText="No Thread Found!"
              />
            }
          />
        </>
      )}
      <ThreadsModalGroup
        ref={ref}
        isSales={isSalesOrPricipal}
        navigation={navigation}
      />
    </View>
  );
};

interface TabViewProps {
  selectedTab: number;
  onSelectTab: (index: number) => void;
  tabBarData: { headerText: string; unreadCount: number }[];
}
const TabView: React.FC<TabViewProps> = ({
  selectedTab,
  onSelectTab,
  tabBarData,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.borderBWith1,
        {
          backgroundColor: colors['lightTheme'].white,
          borderBottomColor: colors['lightTheme'].background,
        },
      ]}
    >
      {tabBarData.map(({ headerText, unreadCount }, index) => (
        <View
          key={index}
          style={[
            globalStyles.flexRowAlCenterJcFlexStart,
            globalStyles.gap4,
            selectedTab === index ? styles.selectedTab : styles.tab,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.textAlignCenter,
              globalStyles.alignSelfCenter,
              {
                color:
                  selectedTab === index
                    ? colors['lightTheme'].black
                    : colors['lightTheme'].textPrimaryGrey,
              },
            ]}
            onPress={() => onSelectTab(index)}
          >
            {headerText}
          </Text>
          {unreadCount > 0 && <MessageCounter number={unreadCount} />}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  selectedTab: {
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingHorizontal: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  bubbleContainer: {
    backgroundColor: colors['lightTheme'].cherryRed,
  },
});
