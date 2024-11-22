import {
  ChannelDetails,
  ChannelTypeEnum,
  useGetLoggedInUserType,
  getTotalUnreadCountByType,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { upperCase } from 'lodash';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import PagerView from 'react-native-pager-view';
import { SVGS } from '../assets';
import { Divider, EmptyStateView, SectionList, Text } from '../common';
import { ACTUAL_WIDTH, Strings } from '../constants';
import { useApplyThreadsFilter } from '../hooks';
import { colors, globalStyles } from '../styles';
import { InviteUserType, ThreadsTab } from '../types';
import { ClosedThreadActionHeader } from './closed-thread-action-header';
import { MessageCounter } from './show-message-counter';
import { ThreadItem } from './thread-item';
import { ThreadsList } from './threads-list';
import { ThreadsListLoader } from './threads-list-loader';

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

  const {
    customerThreadUnreadCount,
    issueThreadUnreadCount,
    groupThreadUnreadCount,
  } = useAppSelector(getTotalUnreadCountByType);
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const {
    customerThreads,
    issueThreads,
    groupThreads,
    closedIssueThreadsCount,
    isLoading,
  } = useApplyThreadsFilter({
    selectedThread:
      selectedTab === ThreadsTab.CUSTOMER
        ? 'C'
        : selectedTab === ThreadsTab.ISSUE
        ? ChannelTypeEnum.ISSUETHREAD
        : ChannelTypeEnum.GROUPTHREAD,
  });

  const threads = useMemo(
    () => [...issueThreads, ...groupThreads],
    [groupThreads, issueThreads]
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
        unreadCount: customerThreadUnreadCount,
        data: customerThreads,
      },
      [ChannelTypeEnum.ISSUETHREAD]: {
        headerText: Strings.ISSUES,
        unreadCount: issueThreadUnreadCount,
        data: issueThreads,
      },
      [ChannelTypeEnum.GROUPTHREAD]: {
        headerText: Strings.GROUPS,
        unreadCount: groupThreadUnreadCount,
        data: groupThreads,
      },
      [ChannelTypeEnum.PRINCIPAL]: {
        headerText: Strings.CHANNELS,
        unreadCount: 0,
        data: [],
      },
    }),
    [
      customerThreadUnreadCount,
      customerThreads,
      groupThreadUnreadCount,
      groupThreads,
      issueThreadUnreadCount,
      issueThreads,
    ]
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

  if (isDistributor) {
    if (isLoading) return <ThreadsListLoader />;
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
  }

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
            threads={data}
            type={type as ChannelTypeEnum}
            closedIssueThreadsCount={closedIssueThreadsCount}
            onNavigateClosedThreads={onNavigateClosedThreads}
            isLoading={isLoading}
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
