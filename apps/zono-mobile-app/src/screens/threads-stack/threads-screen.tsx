import { View } from 'react-native';
import {
  BottomNavigationStackNavProps,
  THREADS_TABS_ARRAY,
  useGetIsUserPermitted,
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
import { DrawerActions } from '@react-navigation/native';
import React, { useMemo } from 'react';
import {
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
  const isUserAllowedToAddCustomer = useGetIsUserPermitted(['customer_write']);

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

  const handleOpenAddCustomerModal = () => {
    ref.current?.onOpenAddCustomerModal();
  };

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
          onPlusIconPress={
            isUserAllowedToAddCustomer && handleOpenAddCustomerModal
          }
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
