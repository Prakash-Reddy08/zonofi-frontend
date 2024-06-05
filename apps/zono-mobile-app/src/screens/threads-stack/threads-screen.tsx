import { StyleSheet, Text, View } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import {
  EmptyStateView,
  InviteUserType,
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
  InputItem,
  ListInputItemOptions,
  addListInputItems,
  clearAppliedFilter,
  dispatch,
  getAllAssignedCustomers,
  getAllThreads,
  getAppliedFilters,
  getSelectedFilterIds,
  getUnreadMesssageCount,
  getUserData,
  getWorkspace,
  store,
  upsertChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import PagerView from 'react-native-pager-view';
import { usePubNub } from 'pubnub-react';
import { useGetAllChannelsMetaData } from '@zonofi/pubnub-common';
import { ThreadItem } from 'libs/zono-app/src/threads-stack/thread-item';
import { isEmpty, upperCase } from 'lodash';
import { Divider } from 'react-native-paper';

export const ThreadsScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const pubnub = usePubNub();
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const pagerViewRef = React.useRef<PagerView>();
  const showFeedsModal = React.useCallback(() => {
    ref.current?.onShowFeedsModal();
  }, []);
  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);
  const userData = getUserData(store.getState());
  const workspace = getWorkspace(store.getState());
  const appliedFilters = useAppSelector(getAppliedFilters);

  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;
  const principalWorkspaceIds =
    workspace.principal?.map((x) => x.principalWorkspaceId) || [];
  const firmNameWithLabel = React.useMemo(() => {
    const firmName = getFormattedName(workspace?.spaceName || '');
    return isSalesRoleEnabled ? `Sales Rep · ${firmName}` : firmName;
  }, [isSalesRoleEnabled, workspace]);
  const teamCustomers = useAppSelector(getAllAssignedCustomers);

  const onSelectTab = (tabIndex: number) => {
    pagerViewRef.current?.setPage(tabIndex);
    setSelectedTab(tabIndex);
  };

  const handleSearchModalPress = () => {
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };

  const { channelMetadata } = useGetAllChannelsMetaData(
    pubnub,
    isSalesRoleEnabled ? workspace.id : principalWorkspaceIds
  );

  const unreadFilter = useMemo(
    () =>
      appliedFilters?.booleanInputItem?.[
        BooleanInputItemOptions.UnreadMessages
      ],
    [appliedFilters]
  );

  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);

  useEffect(() => {
    const customers: InputItem[] = teamCustomers.map(({ id, name }) => ({
      id,
      value: name,
      selected: false,
    }));
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.customers,
        inputItems: customers,
      })
    );
  }, [teamCustomers]);

  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);

  const transactionTagFilter = useMemo(
    () =>
      appliedFilters?.listInputItem?.[
        ListInputItemOptions.threadTransactionTags
      ].find((f) => f.selected),
    [appliedFilters]
  );

  const principals = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.principal
  );

  const customers = getSelectedFilterIds(
    appliedFilters,
    ListInputItemOptions.customers
  );

  const allThreads = Object.values(useAppSelector(getAllThreads));

  const threadData = useMemo(
    () =>
      allThreads
        .map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
          hasLatestOrder: thread.hasLatestOrder,
          hasLatestPayment: thread.hasLatestPayment,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
        }))
        .filter((thread) => {
          const unread = unreadFilter ? thread.unreadCount > 0 : true;
          const tag =
            transactionTagFilter?.id === 'all'
              ? true
              : transactionTagFilter?.id === 'order'
              ? thread.hasLatestOrder
              : transactionTagFilter?.id === 'payment'
              ? thread.hasLatestPayment
              : transactionTagFilter?.id === 'priceEnquiry'
              ? thread.hasPriceListEnquiry
              : true;
          const principal = isEmpty(principals)
            ? true
            : principals.includes(thread?.sellerWorkspaceId);
          const customer = isEmpty(customers)
            ? true
            : thread.customers
                ?.map((x) => x.inviteId)
                ?.map((id) => customers?.includes(id));
          return unread && tag && principal && customer;
        })
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [allThreads, unReadMessagesCount, transactionTagFilter, unreadFilter]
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

  const stickyHeaderIndices = [0, customerThreads.length + 1];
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
        headerText: Strings.CHANNELS,
        unreadCount: 0,
      },
      {
        headerText: Strings.CUSTOMERS,
        unreadCount: customerThreads?.filter((x) => x.unreadCount > 0).length,
      },
      {
        headerText: Strings.THREADS,
        unreadCount: otherThreads?.map((x) => x.unreadCount > 0).length,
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
          showFeedsModal();
        }}
        onSearchClick={handleSearchModalPress}
        showSearch={true}
        showFilter={true}
        onFilterClick={showFilter}
      />

      {isSalesRoleEnabled && (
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
            <View
              key="1"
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
            <ThreadsList key={'2'} threads={customerThreads} />
            <ThreadsList key={'3'} threads={otherThreads} />
          </PagerView>
        </>
      )}
      {!isSalesRoleEnabled && (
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
            // stickyHeaderIndices={stickyHeaderIndices}
          />
        </>
      )}
      <ThreadsModalGroup ref={ref} isSales={isSalesRoleEnabled} />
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
    <View style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mH16]}>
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
          {unreadCount > 0 && (
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                globalStyles.borderRd100,
                globalStyles.pV2,
                globalStyles.pH4,
                {
                  color: colors['lightTheme'].white,
                  backgroundColor: colors['lightTheme'].cherryRed,
                },
              ]}
            >
              {unreadCount}
            </Text>
          )}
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
