import React, { useMemo } from 'react';
import { ScrollView, View, StyleSheet } from 'react-native';
import { Divider, EmptyStateView, SectionList, Text } from '../common';
import {
  ChannelDetails,
  ChannelTypeEnum,
  getCustomerThreads,
  getGroupThreads,
  getIssueThreads,
  IssueStatus,
  useAppSelector,
  useGetLoggedInUserType,
  getUnreadMesssageCount,
  getAppliedFilters,
  BooleanInputItemOptions,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { InviteUserType, ThreadsTab } from '../types';
import { colors, globalStyles } from '../styles';
import { ThreadItem } from './thread-item';
import { upperCase } from 'lodash';
import { SVGS } from '../assets';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { ClosedThreadActionHeader } from './closed-thread-action-header';
import PagerView from 'react-native-pager-view';
import { MessageCounter } from './show-message-counter';
import { ThreadsList } from './threads-list';
import { useApplyThreadsFilter } from '../hooks';

const MAX_THREAD_TAB_WIDTH = 150;

interface ThreadsViewProps {
  onNavigateClosedThreads: () => void;
  selectedTab: number;
  setSelectedTab: (val: number) => void;
}

interface ThreadsTabData {
  headerText: string;
  unreadCount: number;
  data: ChannelDetails[];
}

export const ThreadsView: React.FC<ThreadsViewProps> = ({
  onNavigateClosedThreads,
  selectedTab,
  setSelectedTab,
}) => {
  const pagerViewRef = React.useRef<PagerView>(null);
  const tabViewRef = React.useRef<ScrollView>(null);

  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);
  const { data, isLoading } = useApplyThreadsFilter({
    selectedThread:
      selectedTab === ThreadsTab.CUSTOMER
        ? 'C'
        : selectedTab === ThreadsTab.ISSUE
        ? ChannelTypeEnum.ISSUETHREAD
        : ChannelTypeEnum.GROUPTHREAD,
  });
  const customerThreads = Object.values(useAppSelector(getCustomerThreads))
    ?.map((thread) => ({
      ...thread,
      unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
    }))
    .filter((item) =>
      selectedTab === ThreadsTab.CUSTOMER && data.length
        ? data.find((filterData) => filterData.id === item.id)
        : true
    );

  const allIssueThreads = Object.values(useAppSelector(getIssueThreads))
    ?.map((thread) => ({
      ...thread,
      unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
    }))
    .filter((item) =>
      selectedTab === ThreadsTab.ISSUE && data.length
        ? data.find((filterData) => filterData.id === item.id)
        : true
    );
  const issueThreads = allIssueThreads.filter(
    (thread) =>
      thread.issueStatus !== IssueStatus.CLOSED || thread.unreadCount > 0
  );
  const groupThreads = Object.values(useAppSelector(getGroupThreads))
    ?.map((thread) => ({
      ...thread,
      unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
    }))
    .filter((item) =>
      selectedTab === ThreadsTab.GROUP && data.length
        ? data.find((filterData) => filterData.id === item.id)
        : true
    );

  const appliedFilters = useAppSelector(getAppliedFilters);

  const threads = useMemo(
    () => [...issueThreads, ...groupThreads],
    [groupThreads, issueThreads]
  );
  const closedIssueThreadsCount = useMemo(
    () =>
      allIssueThreads?.filter((th) => th?.issueStatus === IssueStatus.CLOSED)
        ?.length || 0,
    [allIssueThreads]
  );

  const distThreadsList = useMemo(() => {
    const customerData = customerThreads.length
      ? [
          {
            title: `${customerThreads.length} ${Strings.PRINCIPALS}`,
            data: customerThreads.sort(
              (a, b) =>
                Number(b.latestMessageTimeToken || '0') -
                Number(a.latestMessageTimeToken || '0')
            ),
          },
        ]
      : [];

    const threadData = threads.length
      ? [
          {
            title: `${threads.length} ${Strings.THREADS}`,
            data: threads.sort(
              (a, b) =>
                Number(b.latestMessageTimeToken || '0') -
                Number(a.latestMessageTimeToken || '0')
            ),
          },
        ]
      : [];

    return [...customerData, ...threadData];
  }, [customerThreads, threads]);

  const threadsData: Partial<Record<ChannelTypeEnum, ThreadsTabData>> = useMemo(
    () => ({
      [ChannelTypeEnum.CUSTOMERTHREAD]: {
        headerText: Strings.CUSTOMERS,
        unreadCount: customerThreads?.filter((x) => x.unreadCount > 0).length,
        data: customerThreads,
      },
      [ChannelTypeEnum.ISSUETHREAD]: {
        headerText: Strings.ISSUES,
        unreadCount: issueThreads?.filter((x) => x.unreadCount > 0).length,
        data: issueThreads,
      },
      [ChannelTypeEnum.GROUPTHREAD]: {
        headerText: Strings.GROUPS,
        unreadCount: groupThreads?.filter((x) => x.unreadCount > 0).length,
        data: groupThreads,
      },
      [ChannelTypeEnum.PRINCIPAL]: {
        headerText: Strings.CHANNELS,
        unreadCount: 0,
        data: [],
      },
    }),
    [customerThreads, groupThreads, issueThreads]
  );

  const tabBarData = useMemo(
    () =>
      Object.values(threadsData).map(({ headerText, unreadCount }) => ({
        headerText,
        unreadCount,
      })),
    [threadsData]
  );

  const onSelectTab = (tabIndex: number, isUpdateTabIndex = false) => {
    // case of swipe tab
    if (isUpdateTabIndex) pagerViewRef.current?.setPage(tabIndex);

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

  const filterThreads = (threads: ChannelDetails[]) => {
    const unreadFilter =
      appliedFilters?.booleanInputItem?.[
        BooleanInputItemOptions.UnreadMessages
      ];
    const threadTagFilters = appliedFilters?.listInputItem?.[
      ListInputItemOptions.threadActionsTags
    ].find((f) => f?.selected)?.value;
    const issueTransactionFilters = appliedFilters?.listInputItem?.[
      ListInputItemOptions.issueTransactionType
    ].find((f) => f?.selected)?.value;

    return threads.filter((thread) => {
      const unread = unreadFilter ? (thread.unreadCount as number) > 0 : true;
      const tag = threadTagFilters ? threadTagFilters === thread.action : true;
      const issueType = issueTransactionFilters
        ? issueTransactionFilters === thread.transactionType
        : true;
      return (
        unread &&
        (selectedTab === 0 ? tag : selectedTab === 1 ? issueType : true)
      );
    });
  };

  if (isDistributor)
    return (
      <SectionList<ChannelDetails>
        estimatedItemSize={90}
        contentContainerStyle={{
          backgroundColor: colors['lightTheme'].white,
        }}
        sections={distThreadsList}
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
            headerText={Strings.NO_THREADS_FOUND}
          />
        }
        ListHeaderComponent={
          <ClosedThreadActionHeader
            count={closedIssueThreadsCount}
            onPress={onNavigateClosedThreads}
          />
        }
      />
    );

  return (
    <>
      <View>
        <ScrollView
          ref={tabViewRef}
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
                onPress={() => onSelectTab(index, true)}
              >
                {headerText}
              </Text>
              {unreadCount > 0 && <MessageCounter number={unreadCount} />}
            </View>
          ))}
        </ScrollView>
      </View>
      <PagerView
        initialPage={0}
        ref={pagerViewRef}
        style={globalStyles.flex1}
        onPageSelected={(e) => {
          onSelectTab(e.nativeEvent.position);
        }}
        useNext={false}
      >
        {Object.entries(threadsData).map(([type, { data }], index) => (
          <ThreadsList
            key={index}
            threads={filterThreads(data)}
            type={type as ChannelTypeEnum}
            closedIssueThreadsCount={closedIssueThreadsCount}
            onNavigateClosedThreads={onNavigateClosedThreads}
          />
        ))}
      </PagerView>
    </>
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
