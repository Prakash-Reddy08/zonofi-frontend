import React, { useCallback, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import {
  clearMobileAppliedFiltersByScreen,
  dispatch,
  MobileSiftScreen,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../constants';
import { ThreadsTabNavigator } from './thread-tab-navigator';
import PagerView from 'react-native-pager-view';
import { globalStyles } from '../../styles';
import {
  ConversationsList,
  CustomersList,
  RoutesList,
  ThreadsList,
} from '../threads-list';
import {
  FilterSelectionItemOptions,
  InviteUserType,
  ThreadsScreenTabs,
} from '../../types';
import { ChannelCustomType } from '@zonofi/chats-common';

const MAX_THREAD_TAB_WIDTH = 180;

interface SellerThreadsViewProps {
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  onActiveCheckIn: () => void;
  onMorePress: (val: { id: string; name: string; status: string }) => void;
  onAssignMemberPress: (val: { id: string; name: string }) => void;
  onFilterPress: () => void;
  openAppliedFilters: (filter: FilterSelectionItemOptions) => void;
  filterScreen?: MobileSiftScreen;
}

const SellerThreadsContainer: React.FC<SellerThreadsViewProps> = ({
  selectedTab,
  setSelectedTab,
  onActiveCheckIn,
  onMorePress,
  onAssignMemberPress,
  onFilterPress,
  openAppliedFilters,
  filterScreen,
}) => {
  const pagerViewRef = React.useRef<PagerView>(null);
  const tabViewRef = React.useRef<ScrollView>(null);
  const loggedInUser = useGetLoggedInUserType();

  const threadTypes = useMemo(() => {
    const tabs = Object.values(ThreadsScreenTabs);
    if (loggedInUser === InviteUserType.SALES_LOWER)
      return tabs.filter((tab) => tab !== ThreadsScreenTabs.Conversations);
    else return tabs.filter((tab) => tab !== ThreadsScreenTabs.Routes);
  }, [loggedInUser]);

  const onTabChange = useCallback(
    (tabIndex: number, isUpdateTabIndex = false) => {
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
    },
    [setSelectedTab]
  );

  const handleTabPress = useCallback(
    (tab: number) => {
      if (filterScreen) {
        dispatch(
          clearMobileAppliedFiltersByScreen({
            screen: filterScreen,
          })
        );
      }
      onTabChange(tab, true);
    },
    [onTabChange, filterScreen]
  );

  const Tabs: Record<ThreadsScreenTabs, JSX.Element> = {
    [ThreadsScreenTabs.Conversations]: (
      <ConversationsList
        onMorePress={(val) => onMorePress(val)}
        onAssignMemberPress={(val) => onAssignMemberPress(val)}
      />
    ),
    [ThreadsScreenTabs.Routes]: <RoutesList />,
    [ThreadsScreenTabs.Customers]: (
      <CustomersList onActiveCheckIn={onActiveCheckIn} />
    ),
    // [ThreadsScreenTabs.Groups]: (
    //   <ThreadsList
    //     type={ChannelCustomType.GroupThread}
    //     screen={undefined as unknown as MobileSiftScreen}
    //   />
    // ),
    [ThreadsScreenTabs.Issues]: (
      <ThreadsList
        type={ChannelCustomType.IssueThread}
        screen={MobileSiftScreen.ISSUE_THREADS}
      />
    ),
  };

  return (
    <>
      <ThreadsTabNavigator
        ref={tabViewRef}
        selectedTab={selectedTab}
        onTabPress={handleTabPress}
        onFilterPress={onFilterPress}
        openAppliedFilters={openAppliedFilters}
      />
      <PagerView
        initialPage={0}
        ref={pagerViewRef}
        style={[globalStyles.flex1]}
        onPageSelected={(e) => {
          handleTabPress(e.nativeEvent.position);
        }}
        useNext={false}
      >
        {threadTypes.map((type, index) => (
          <React.Fragment key={type}>
            {selectedTab === index ? Tabs[type] : <View />}
          </React.Fragment>
        ))}
      </PagerView>
    </>
  );
};

export const SellerThreadsView = React.memo(SellerThreadsContainer);
