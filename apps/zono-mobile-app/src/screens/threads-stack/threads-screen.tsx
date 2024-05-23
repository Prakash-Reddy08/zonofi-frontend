import { StyleSheet, Text, View } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
import {
  FeedsModal,
  InviteUserType,
  SectionList,
  Strings,
  ThreadsList,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import React, { useEffect, useMemo } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ChannelTypeEnum,
  EntityType,
  ThreadListItem,
  dispatch,
  getAllThreads,
  getSelectedPrincipalAccount,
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
import { upperCase } from 'lodash';
import { Divider } from 'react-native-paper';

export const ThreadsScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const pubnub = usePubNub();

  const [selectedTab, setSelectedTab] = React.useState(0);
  const pagerViewRef = React.useRef<PagerView>();
  const bottomSheetFeedModalRef = React.useRef<BottomSheetModal>(null);
  const handleFeedModalPress = React.useCallback(() => {
    bottomSheetFeedModalRef.current?.present();
  }, []);
  const handleSearchModalPress = React.useCallback(() => {
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  }, []);
  const userData = getUserData(store.getState());
  const workspace = getWorkspace(store.getState());
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  )?.principalWorkspaceId;

  const isSalesRoleEnabled = userData.inviteUserType === InviteUserType.SALES;
  const firmNameWithLabel = React.useMemo(() => {
    const firmName = getFormattedName(workspace?.spaceName || '');
    return isSalesRoleEnabled ? `Sales Rep · ${firmName}` : firmName;
  }, [isSalesRoleEnabled, workspace]);

  const onSelectTab = (tabIndex: number) => {
    pagerViewRef.current?.setPage(tabIndex);
    setSelectedTab(tabIndex);
  };

  const { channelMetadata } = useGetAllChannelsMetaData(
    pubnub,
    isSalesRoleEnabled ? workspace.id : ''
  );

  const unReadMessagesCount = useAppSelector(getUnreadMesssageCount);

  useEffect(() => {
    dispatch(upsertChannel(channelMetadata));
  }, [channelMetadata]);

  const allThreads = Object.values(useAppSelector(getAllThreads));

  const threadData = useMemo(
    () =>
      allThreads
        // ?.filter((thread) => (switchState ? thread.isActive !== false : thread))
        .map((thread) => ({
          ...thread,
          unreadCount: unReadMessagesCount?.[thread.id]?.count || 0,
          hasLatestOrder: thread.hasLatestOrder,
          hasLatestPayment: thread.hasLatestPayment,
          hasPriceListEnquiry: thread.hasPriceListEnquiry,
        }))
        .sort(
          (a, b) =>
            Number(b.latestMessageTimeToken || '0') -
            Number(a.latestMessageTimeToken || '0')
        ),
    [allThreads, unReadMessagesCount]
  );

  const customerThreads = useMemo(
    () => threadData.filter((th) => th.type === ChannelTypeEnum.CUSTOMERTHREAD),
    [threadData]
  );

  const issueThreads = useMemo(
    () => threadData.filter((th) => th.type === ChannelTypeEnum.ISSUETHREAD),
    [threadData]
  );

  const stickyHeaderIndices = [0, customerThreads.length + 1];
  const distributorThreadListData = [
    {
      title: `${customerThreads.length} ${Strings.PRINCIPALS}`,
      data: customerThreads,
    },
    {
      title: `${issueThreads.length} ${Strings.THREADS}`,
      data: issueThreads,
    },
  ];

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
          handleFeedModalPress();
        }}
        onSearchClick={handleSearchModalPress}
        showSearch={true}
        containerStyles={[globalStyles.pV12]}
      />

      {isSalesRoleEnabled && (
        <>
          <TabView selectedTab={selectedTab} onSelectTab={onSelectTab} />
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
            <ThreadsList key={'3'} threads={issueThreads} />
          </PagerView>
        </>
      )}
      {!isSalesRoleEnabled && (
        <>
          <SectionList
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
            stickyHeaderIndices={stickyHeaderIndices}
            stickyHeaderHiddenOnScroll={true}
          />
        </>
      )}
      <FeedsModal
        ref={bottomSheetFeedModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
      />
    </View>
  );
};

interface TabViewProps {
  selectedTab: number;
  onSelectTab: (index: number) => void;
}
const TabView: React.FC<TabViewProps> = ({ selectedTab, onSelectTab }) => {
  const tabBarData = [
    {
      headerText: Strings.CHANNELS,
    },
    {
      headerText: Strings.CUSTOMERS,
    },
    {
      headerText: Strings.THREADS,
    },
  ];
  return (
    <View style={[globalStyles.flexRowAlCenterJcFlexStart, globalStyles.mH16]}>
      {tabBarData.map((item, index) => (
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
            {item.headerText}
          </Text>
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
