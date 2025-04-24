import React, { useCallback, useMemo } from 'react';
import { ScrollView } from 'react-native';
import {
  getShowRoutesState,
  MobileSiftScreen,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH } from '../../constants';
import { ThreadsTabNavigator } from './thread-tab-navigator';
import PagerView from 'react-native-pager-view';
import { globalStyles } from '../../styles';
import { ThreadsList } from '../threads-list';
import { ThreadsScreenTabs } from '../../types';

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

  const currentTab = useMemo(
    () =>
      Object.values(ThreadsScreenTabs).slice(loggedInUser !== 'sales' ? 1 : 0)[
        selectedTab
      ],
    [loggedInUser, selectedTab]
  );

  const showRoutes = useAppSelector(getShowRoutesState);

  const threadTypes = useMemo(() => {
    const tabs = Object.values(ThreadsScreenTabs);
    if (loggedInUser !== 'sales' || !showRoutes) return tabs.slice(1);
    return tabs;
  }, [loggedInUser, showRoutes]);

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
        style={globalStyles.flex1}
        onPageSelected={(e) => {
          handleTabPress(e.nativeEvent.position);
        }}
        useNext={false}
      >
        {threadTypes.map((type, index) => (
          <ThreadsList
            key={index}
            type={type}
            onActiveCheckIn={onActiveCheckIn}
            currentTab={currentTab}
            screen={filterScreen as MobileSiftScreen}
          />
        ))}
      </PagerView>
    </>
  );
};

export const SellerThreadsView = React.memo(SellerThreadsContainer);
