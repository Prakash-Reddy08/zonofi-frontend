import { ChannelCustomType, sortThreads } from '@zonofi/chats-common';
import {
  dispatch,
  getWorkspace,
  MobileSiftScreen,
  updateFilterLoader,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { useMemo } from 'react';
import { ScrollView } from 'react-native';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { ThreadsTabNavigator } from './thread-tab-navigator';
import PagerView from 'react-native-pager-view';
import { globalStyles } from '../../styles';
import { ThreadsList } from '../threads-list';
import { useApplyThreadsFilter } from '../../hooks';

const MAX_THREAD_TAB_WIDTH = 180;

interface SellerThreadsViewProps {
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  filterScreen: MobileSiftScreen;
}

export const THREADS_TABS_ARRAY: ChannelCustomType[] = [
  ChannelCustomType.CustomerThread,
  ChannelCustomType.IssueThread,
  ChannelCustomType.GroupThread,
];

export const SellerThreadsView: React.FC<SellerThreadsViewProps> = ({
  selectedTab,
  setSelectedTab,
  filterScreen,
}) => {
  const pagerViewRef = React.useRef<PagerView>(null);
  const tabViewRef = React.useRef<ScrollView>(null);
  const currentTab = useMemo(
    () => THREADS_TABS_ARRAY[selectedTab],
    [selectedTab]
  );

  const workspace = useAppSelector(getWorkspace);
  const workspaceId = workspace?.id;
  const isBuyerAndSeller = workspace?.isBuyer && workspace?.isSeller;

  const {
    customerThreads,
    issueThreads,
    groupThreads,
    isLoading,
    areFiltersApplied,
  } = useApplyThreadsFilter({
    screen: filterScreen,
    type: currentTab,
  });

  const threadsData = useMemo(() => {
    if (!isBuyerAndSeller)
      return {
        customerthread: sortThreads(customerThreads),
        issuethread: sortThreads(issueThreads),
        groupthread: sortThreads(groupThreads),
      };

    const principals = customerThreads.filter(
      ({ sellerWorkspaceId }) => sellerWorkspaceId !== workspaceId
    );

    const customers = customerThreads.filter(
      ({ sellerWorkspaceId }) => sellerWorkspaceId === workspaceId
    );
    const parties = [
      {
        title: `${principals.length} ${Strings.PRINCIPALS}`,
        data: sortThreads(principals),
      },
      {
        title: `${customers.length} ${Strings.CUSTOMERS}`,
        data: sortThreads(customers),
      },
    ];
    return {
      customerthread: parties,
      issuethread: issueThreads,
      groupthread: groupThreads,
    };
  }, [
    customerThreads,
    groupThreads,
    issueThreads,
    workspaceId,
    isBuyerAndSeller,
  ]);

  const onTabChange = (tabIndex: number, isUpdateTabIndex = false) => {
    // case of swipe tab
    if (isUpdateTabIndex) pagerViewRef.current?.setPage(tabIndex);
    dispatch(updateFilterLoader(true));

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

  return (
    <>
      <ThreadsTabNavigator
        ref={tabViewRef}
        selectedTab={selectedTab}
        onTabPress={(tab) => onTabChange(tab, true)}
      />
      <PagerView
        initialPage={0}
        ref={pagerViewRef}
        style={globalStyles.flex1}
        onPageSelected={(e) => {
          onTabChange(e.nativeEvent.position);
        }}
        useNext={false}
      >
        {Object.entries(threadsData).map(([type, data], index) => (
          <ThreadsList
            key={index}
            data={data}
            type={type as ChannelCustomType}
            isLoading={isLoading}
            filtersApplied={areFiltersApplied}
          />
        ))}
      </PagerView>
    </>
  );
};
