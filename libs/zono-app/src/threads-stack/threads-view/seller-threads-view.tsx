import React, { useCallback, useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import {
  MobileSiftScreen,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../constants';
import { ThreadsTabNavigator } from './thread-tab-navigator';
import PagerView from 'react-native-pager-view';
import { colors, globalStyles } from '../../styles';
import { ThreadsList } from '../threads-list';
import { ThreadsScreenTabs } from '../../types';
import { RoutesList } from '../threads-list/route-list/routes-list';
import { CustomersList } from '../threads-list/customers-list/customers-list';

const MAX_THREAD_TAB_WIDTH = 180;

interface SellerThreadsViewProps {
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  filterScreen?: MobileSiftScreen;
  onActiveCheckIn: () => void;
}

const SellerThreadsContainer: React.FC<SellerThreadsViewProps> = ({
  selectedTab,
  setSelectedTab,
  filterScreen,
  onActiveCheckIn,
}) => {
  const pagerViewRef = React.useRef<PagerView>(null);
  const tabViewRef = React.useRef<ScrollView>(null);
  const loggedInUser = useGetLoggedInUserType();

  const threadTypes = useMemo(() => {
    const tabs = Object.values(ThreadsScreenTabs);
    if (loggedInUser !== 'sales') return tabs.slice(1);
    return tabs;
  }, [loggedInUser]);

  const currentTab = useMemo(
    () => threadTypes[selectedTab],
    [selectedTab, threadTypes]
  );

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
    (tab: number) => onTabChange(tab, true),
    [onTabChange]
  );

  const Tabs: Record<ThreadsScreenTabs, JSX.Element> = {
    [ThreadsScreenTabs.Routes]: <RoutesList />,
    [ThreadsScreenTabs.Customers]: (
      <CustomersList onActiveCheckIn={onActiveCheckIn} />
    ),
    [ThreadsScreenTabs.Issues]: <View />,
    [ThreadsScreenTabs.Groups]: <View />,
  };

  return (
    <>
      <ThreadsTabNavigator
        ref={tabViewRef}
        selectedTab={selectedTab}
        onTabPress={handleTabPress}
      />
      <PagerView
        initialPage={0}
        ref={pagerViewRef}
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].white },
        ]}
        onPageSelected={(e) => {
          handleTabPress(e.nativeEvent.position);
        }}
        useNext={false}
      >
        {threadTypes.map((type) => Tabs[type])}
      </PagerView>
    </>
  );
};

export const SellerThreadsView = React.memo(SellerThreadsContainer);
