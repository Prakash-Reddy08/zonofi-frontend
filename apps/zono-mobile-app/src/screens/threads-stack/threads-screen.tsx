import { View } from 'react-native';
import {
  BottomNavigationStackNavProps,
  THREADS_TABS_ARRAY,
} from '@zonofi/zono-app';
import {
  InviteUserType,
  Strings,
  ThreadScreenModalRef,
  ThreadsModalGroup,
  ThreadsView,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';
import React, { useMemo } from 'react';
import {
  clearAppliedFilter,
  dispatch,
  MobileSiftScreen,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

export const ThreadsScreen: React.FC<
  BottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const { subHeaderText } = useGetHeaderText();
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const [selectedTab, setSelectedTab] = React.useState(0);

  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);

  const filterScreen = useMemo(
    () =>
      THREADS_TABS_ARRAY[selectedTab] === 'customerthread'
        ? MobileSiftScreen.CUSTOMER_THREADS
        : MobileSiftScreen.ISSUE_THREADS,

    [selectedTab]
  );

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  return (
    <>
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
          onFilterClick={!isDistributor && showFilter}
          filterScreen={filterScreen}
        />
        <ThreadsView
          filterScreen={filterScreen}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </View>
      <ThreadsModalGroup
        ref={ref}
        selectedTab={THREADS_TABS_ARRAY[selectedTab]}
        filterScreen={filterScreen}
      />
    </>
  );
};
