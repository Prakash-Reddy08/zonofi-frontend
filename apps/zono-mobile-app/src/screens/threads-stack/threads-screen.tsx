import { View } from 'react-native';
import { ZonoDistributorBottomNavigationStackNavProps } from '../../navigation';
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
import React, { useEffect } from 'react';
import {
  addListInputItems,
  dispatch,
  getCustomerThreads,
  getIssueThreads,
  ListInputItemOptions,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { camelCase, isUndefined, uniq } from 'lodash';

export const ThreadsScreen: React.FC<
  ZonoDistributorBottomNavigationStackNavProps<'ThreadsScreen'>
> = ({ navigation, route }) => {
  const ref = React.useRef<ThreadScreenModalRef>(null);
  const { subHeaderText } = useGetHeaderText();
  const loggedInUser = useGetLoggedInUserType();
  const isDistributor = loggedInUser === InviteUserType.DISTRIBUTOR;
  const [selectedTab, setSelectedTab] = React.useState<ThreadsTab>(
    ThreadsTab.CUSTOMER
  );
  const customerThreads = Object.values(useAppSelector(getCustomerThreads));
  const issueThreads = Object.values(useAppSelector(getIssueThreads));

  const showFilter = React.useCallback(() => {
    ref.current?.onShowFilterModal();
  }, []);
  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };
  const onNavigateClosedThreads = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.CLOSED_THREAD_SCREEN,
    });
  };

  useEffect(() => {
    const avaiableActions = uniq(
      customerThreads.filter((x) => !isUndefined(x.action)).map((x) => x.action)
    );
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.threadActionsTags,
        inputItems: avaiableActions.map((x) => ({
          id: camelCase(x),
          value: x as string,
          selected: false,
          eitherOr: true,
        })),
      })
    );
    const avaiableTransactions = uniq(
      issueThreads
        .filter((x) => !isUndefined(x.transactionType))
        .map((x) => x.transactionType)
    );
    dispatch(
      addListInputItems({
        key: ListInputItemOptions.issueTransactionType,
        inputItems: avaiableTransactions.map((x) => ({
          id: camelCase(x),
          value: x as string,
          selected: false,
          eitherOr: true,
        })),
      })
    );
  }, []);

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
        />
        <ThreadsView
          onNavigateClosedThreads={onNavigateClosedThreads}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </View>
      <ThreadsModalGroup
        ref={ref}
        isSales={!isDistributor}
        navigation={navigation}
        selectedTab={selectedTab}
      />
    </>
  );
};
