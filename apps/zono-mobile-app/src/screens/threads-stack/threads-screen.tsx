import { View } from 'react-native';
import { BottomNavigationStackNavProps } from '@zonofi/zono-app';
import {
  InviteUserType,
  Strings,
  ThreadScreenModalRef,
  ThreadsModalGroup,
  ThreadsTab,
  ThreadsView,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { DrawerActions } from '@react-navigation/native';
import React from 'react';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { PerformanceMeasureView } from '@shopify/react-native-performance';

export const ThreadsScreen: React.FC<
  BottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const { subHeaderText } = useGetHeaderText();
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const [selectedTab, setSelectedTab] = React.useState<ThreadsTab>(
    ThreadsTab.CUSTOMER
  );

  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);
  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };
  const onNavigateClosedThreads = React.useCallback(() => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CLOSED_THREAD_SCREEN,
    });
  }, []);

  return (
    <>
      <PerformanceMeasureView interactive={true} screenName="ThreadsScreen">
        <View
          style={[
            globalStyles.flex1,
            {
              backgroundColor: colors['lightTheme'].homeScreen.backgroundColor,
            },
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
          />
          <ThreadsView
            onNavigateClosedThreads={onNavigateClosedThreads}
            selectedTab={selectedTab}
            setSelectedTab={setSelectedTab}
          />
        </View>
      </PerformanceMeasureView>
      <ThreadsModalGroup
        ref={ref}
        isSales={!isDistributor}
        navigation={navigation}
        selectedTab={selectedTab}
      />
    </>
  );
};
