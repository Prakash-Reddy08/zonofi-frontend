import { ScrollView, StyleSheet, View } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import {
  ACTUAL_WIDTH,
  ClosedThreadActionHeader,
  EmptyStateView,
  InviteUserType,
  MessageCounter,
  SVGS,
  SectionList,
  Strings,
  Text,
  ThreadScreenModalRef,
  ThreadsList,
  ThreadsModalGroup,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';
import React, { Ref, useCallback, useEffect, useMemo } from 'react';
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
  useGetLoggedInUserType,
  addListInputItems,
  updateFiltersActive,
  IssueStatus,
} from '@zonofi/seller-rtk-store';
import PagerView from 'react-native-pager-view';
import { ThreadItem } from 'libs/zono-app/src/threads-stack/thread-item';
import { camelCase, isEmpty, isUndefined, uniq, upperCase } from 'lodash';
import { Divider } from 'react-native-paper';

const MAX_THREAD_TAB_WIDTH = 150;

export const ThreadsScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const [selectedTab, setSelectedTab] = React.useState(0);
  //@ts-ignore
  const pagerViewRef = React.useRef<PagerView>(null);
  const tabViewRef = React.useRef<ScrollView>(null);
  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);
  const workspace = getWorkspace(store.getState());
  const appliedFilters = useAppSelector(getAppliedFilters);

  const loggedInUserType = useGetLoggedInUserType();
  const isNotDistributor = loggedInUserType !== InviteUserType.DISTRIBUTOR;

  const { subHeaderText } = useGetHeaderText();

  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const allThreads = Object.values(useAppSelector(getAllThreads));

  const onSelectTab = (tabIndex: number) => {
    pagerViewRef.current?.setPage(tabIndex);
    setSelectedTab(tabIndex);
    const screenWidth = ACTUAL_WIDTH;

    // Get tab width dynamically (you may adjust this value depending on the tab width)
    const tabWidth = MAX_THREAD_TAB_WIDTH;
    // Calculate if the current tab is overflowing on the right or left side
    const currentOffsetX = tabIndex * tabWidth;

    // If current tab is on the right side, scroll accordingly
    if (currentOffsetX + tabWidth > screenWidth) {
      tabViewRef.current?.scrollTo({
        x: currentOffsetX - screenWidth / 2,
        animated: true,
      });
    }

    // If the current tab is on the left side, scroll accordingly
    if (currentOffsetX < screenWidth) {
      tabViewRef.current?.scrollTo({
        x: currentOffsetX - screenWidth / 2,
        animated: true,
      });
    }
  };

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };

  const onNavigateClosedThreads = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CLOSED_THREAD_SCREEN,
    });
  };

  useEffect(() => {
    const avaiableActions = uniq(
      allThreads.filter((x) => !isUndefined(x.action)).map((x) => x.action)
    );
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.threadActionsTags,
        inputItems: avaiableActions.map((x) => ({
          id: camelCase(x),
          value: x as string,
          selected: false,
          eitherOr: true,
        })),
      })
    );
  }, []);

  useEffect(() => {
    if (!isNotDistributor) {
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

      const unread = unreadFilter ? (thread.unreadCount as number) > 0 : true;
      const tag = threadTagFilters ? threadTagFilters === thread.action : true;
      const principal = isEmpty(principals)
        ? true
        : principals.includes(thread?.sellerWorkspaceId || '');
      const customer = isEmpty(customers)
        ? true
        : customers?.includes(thread?.customerId || '') ||
          customersNames?.includes(thread?.channelName?.toLowerCase()) ||
          thread.customers
            ?.map((x) => x.inviteId)
            ?.some((id) => customers?.some((x) => x === id)) ||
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
          [
            ...(isNotDistributor
              ? [ChannelTypeEnum.GROUPTHREAD]
              : [ChannelTypeEnum.ISSUETHREAD, ChannelTypeEnum.GROUPTHREAD]),
          ] as string[]
        ).includes(th.type)
      ),
    [threadData]
  );

  const issueThreads = useMemo(
    () =>
      threadData?.filter(
        (th) =>
          ([ChannelTypeEnum.ISSUETHREAD] as string[]).includes(th.type) &&
          (th?.issueStatus !== IssueStatus.CLOSED || th?.unreadCount > 0)
      ),
    [threadData]
  );

  const closedIssueThreadsCount = useMemo(
    () =>
      threadData?.filter(
        (th) =>
          ([ChannelTypeEnum.ISSUETHREAD] as string[]).includes(th.type) &&
          th?.issueStatus === IssueStatus.CLOSED
      )?.length || 0,
    [issueThreads]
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
        headerText: Strings.ISSUES,
        unreadCount: issueThreads?.filter((x) => x.unreadCount > 0).length,
      },
      {
        headerText: Strings.GROUPS,
        unreadCount: otherThreads?.filter((x) => x.unreadCount > 0).length,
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
        dispatch(updateFiltersActive(false));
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
        subHeaderText={subHeaderText}
        onNavigateToFeeds={() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.FEEDS_SCREEN,
          });
        }}
        onSearchClick={handleSearchModalPress}
        onFilterClick={showFilter}
      />

      {isNotDistributor && (
        <>
          <View>
            <TabView
              ref={tabViewRef}
              selectedTab={selectedTab}
              onSelectTab={onSelectTab}
              tabBarData={tabBarData}
            />
          </View>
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
            <>
              {selectedTab === 2 && closedIssueThreadsCount > 0 && (
                <ClosedThreadActionHeader
                  count={closedIssueThreadsCount}
                  onPress={onNavigateClosedThreads}
                />
              )}
              <ThreadsList key={'2'} threads={issueThreads} />
            </>
            <ThreadsList key={'3'} threads={otherThreads} />
            <View
              key="4"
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
      {!isNotDistributor && (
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
        isSales={isNotDistributor}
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
const TabView = React.forwardRef(
  (
    { selectedTab, onSelectTab, tabBarData }: TabViewProps,
    ref: Ref<ScrollView>
  ) => {
    return (
      <ScrollView
        ref={ref}
        style={[
          globalStyles.borderBWith1,
          { borderBottomColor: colors['lightTheme'].background },
        ]}
        contentContainerStyle={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pH12,
          {
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
        horizontal
        showsHorizontalScrollIndicator={false}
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
      </ScrollView>
    );
  }
);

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
