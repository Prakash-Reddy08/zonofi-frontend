import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { sortThreads } from '@zonofi/chats-common';
import {
  ChannelByFolder,
  ChannelDetails,
  dispatch,
  getShowRoutesState,
  getWorkspace,
  MobileSiftScreen,
  updateShowRoutes,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetChannelByFolderQuery,
} from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { ThreadsTabNavigator } from './thread-tab-navigator';
import PagerView from 'react-native-pager-view';
import { colors, globalStyles } from '../../styles';
import { ThreadsList, ThreadsSection } from '../threads-list';
import { useApplyThreadsFilter } from '../../hooks';
import { ThreadsScreenTabs } from '../../types';

const MAX_THREAD_TAB_WIDTH = 180;

interface SellerThreadsViewProps {
  selectedTab: number;
  setSelectedTab: (val: number) => void;
  filterScreen?: MobileSiftScreen;
  onActiveCheckIn: () => void;
}

export const SellerThreadsView: React.FC<SellerThreadsViewProps> = ({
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
  const workspace = useAppSelector(getWorkspace);
  const workspaceId = workspace?.id;
  const isBuyerAndSeller = workspace?.isBuyer && workspace?.isSeller;
  const [fetchRoutes, routesResponse] = useLazyGetChannelByFolderQuery();
  const [routes, setRoutes] = useState<ChannelByFolder[]>([]);

  const getRoutes = useCallback(() => {
    fetchRoutes({ sellerWorkspaceId: workspaceId, folderType: 'routes' });
  }, []);

  useEffect(() => {
    if (loggedInUser === 'sales') getRoutes();
  }, []);

  useEffect(() => {
    if (routesResponse?.isSuccess && routesResponse?.data?.length) {
      setRoutes(routesResponse?.data);
    }
  }, [routesResponse]);

  const {
    customerThreads,
    issueThreads,
    groupThreads,
    isLoading,
    areFiltersApplied,
  } = useApplyThreadsFilter({
    screen: filterScreen || MobileSiftScreen.CUSTOMER_THREADS,
    type: currentTab,
  });

  useEffect(() => {
    const needToShowRoutes =
      loggedInUser === 'sales' &&
      (routesResponse?.isFetching ||
        routesResponse?.isLoading ||
        routes.length !== 0);
    dispatch(updateShowRoutes(needToShowRoutes));
  }, [loggedInUser, routes, routesResponse]);

  const threadsData: Partial<
    Record<
      ThreadsScreenTabs,
      ChannelDetails[] | ThreadsSection[] | ChannelByFolder[]
    >
  > = useMemo(() => {
    const data: Partial<
      Record<
        ThreadsScreenTabs,
        ChannelDetails[] | ThreadsSection[] | ChannelByFolder[]
      >
    > = {
      [ThreadsScreenTabs.Routes]: [],
      [ThreadsScreenTabs.Customers]: [],
      [ThreadsScreenTabs.Issues]: sortThreads(issueThreads),
      [ThreadsScreenTabs.Groups]: sortThreads(groupThreads),
    };

    if (loggedInUser === 'sales') data[ThreadsScreenTabs.Routes] = routes;

    if (!isBuyerAndSeller)
      data[ThreadsScreenTabs.Customers] = sortThreads(customerThreads);
    else {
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
      data[ThreadsScreenTabs.Customers] = parties;
    }

    if (!showRoutes) {
      delete data[ThreadsScreenTabs.Routes];
    }

    return data;
  }, [
    issueThreads,
    groupThreads,
    loggedInUser,
    routes,
    isBuyerAndSeller,
    customerThreads,
    showRoutes,
    workspaceId,
  ]);

  const onTabChange = (tabIndex: number, isUpdateTabIndex = false) => {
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

  if (
    loggedInUser === 'sales' &&
    (routesResponse.isUninitialized ||
      routesResponse.isFetching ||
      routesResponse.isLoading)
  ) {
    return (
      <View style={[globalStyles.alCentJcCenter, globalStyles.flex1]}>
        <ActivityIndicator
          color={colors['lightTheme'].brandiesBlue}
          size={'large'}
        />
      </View>
    );
  }

  return (
    <>
      <ThreadsTabNavigator
        ref={tabViewRef}
        selectedTab={selectedTab}
        onTabPress={(tab) => onTabChange(tab, true)}
        showRoutes={showRoutes}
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
            type={type as ThreadsScreenTabs}
            isLoading={isLoading}
            filtersApplied={areFiltersApplied}
            onActiveCheckIn={onActiveCheckIn}
            currentTab={currentTab}
          />
        ))}
      </PagerView>
    </>
  );
};
