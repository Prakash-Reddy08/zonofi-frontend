import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { DrawerActions } from '@react-navigation/native';
import {
  EntityType,
  dispatch,
  getChannelMemberInvite,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspace,
  store,
  updateUser,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  AllCustomersChartCard,
  AsyncStorageKeys,
  CustomersByOrderValueCard,
  DateRange,
  FeedsModal,
  MemberInviteModal,
  QuickLinksGroup,
  RevenueMetricsCard,
  SalesLeaderBoard,
  SalesMetricsCard,
  TeamInviteWelcomeModal,
  TopHeader,
  ZONOAPPROUTES,
  ZoAiInsightsCard,
  colors,
  getFormattedName,
  globalStyles,
  storeDataInAsyncStorage,
  useMemberInvite,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import moment from 'moment';
import React, { useEffect } from 'react';
import { RefreshControl, ScrollView, StatusBar, View } from 'react-native';
import {
  DatePickerModal,
  en,
  registerTranslation,
} from 'react-native-paper-dates';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';

export const SalesRepHomeScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'SalesRepHomeScreen'>
> = ({ navigation, route }) => {
  registerTranslation('en', en);
  const userData = getUserData(store.getState());
  const userName = getFormattedName(userData?.firstName || '');
  const workspace = getWorkspace(store.getState());
  const channelMemberInviteUrl = useAppSelector(getChannelMemberInvite);
  const loggedInUser = useGetLoggedInUserType();
  const [refreshing, setRefreshing] = React.useState(false);
  const headerText =
    loggedInUser === 'principal'
      ? getFormattedName(workspace?.spaceName || '')
      : userName;
  const subHeaderText = React.useMemo(() => {
    let firmName = getFormattedName(workspace?.spaceName || '');
    if (loggedInUser === 'sales') {
      return 'Sales Rep · ' + firmName;
    }
    return 'Seller Admin · ' + userName;
  }, [workspace?.spaceName]);

  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const teamInviteWecomeRef = React.useRef<BottomSheetModal>(null);
  const memberInviteWecomeRef = React.useRef<BottomSheetModal>(null);
  const sellerWorkspaceId =
    selectedPrincipal.principalWorkspaceId || workspaceId;
  const { acceptInviteResponse, getChannelNameResponse, handleInviteAccept } =
    useMemberInvite(
      memberInviteWecomeRef,
      !isEmpty(channelMemberInviteUrl?.channelId)
        ? channelMemberInviteUrl?.channelId
        : '',
      userData?.inviteId,
      workspaceId,
      sellerWorkspaceId,
      true,
      ''
    );
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onOpenDatePicker = React.useCallback(() => {
    setOpenDateRange(true);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const onOkayPress = () => {
    dispatch(
      updateUser({
        ...userData,
        newUser: false,
      })
    );
    teamInviteWecomeRef.current?.close();
  };

  useEffect(() => {
    if (userData?.newUser) {
      teamInviteWecomeRef.current?.present();
    }
  }, [userData]);

  useEffect(() => {
    // hide intro screen
    storeDataInAsyncStorage('true', AsyncStorageKeys.HIDEINTROSCREENS);
  }, []);

  const cards = [
    {
      key: '1',
      element: <RevenueMetricsCard isRefetch={refreshing} />,
      isVisible: ['principal'],
    },
    {
      key: '2',
      element: <ZoAiInsightsCard isRefetch={refreshing} />,
      isVisible: ['principal'],
    },
    {
      key: '3',
      element: (
        <QuickLinksGroup
          navigation={navigation}
          isDistributorFlow={false}
          containerStyle={globalStyles.mT0}
        />
      ),
      isVisible: ['principal'],
    },
    {
      key: '4',
      isVisible: ['principal'],
      element: (
        <AllCustomersChartCard dateRange={dateRange} isRefetch={refreshing} />
      ),
    },
    {
      key: '5',
      element: (
        <SalesMetricsCard dateRange={dateRange} isRefetch={refreshing} />
      ),
      isVisible: ['sales'],
    },
    {
      key: '6',
      element: (
        <SalesLeaderBoard dateRange={dateRange} isRefetch={refreshing} />
      ),
      isVisible: ['principal', 'sales'],
    },
    {
      key: '7',
      isVisible: ['sales'],
      element: (
        <AllCustomersChartCard dateRange={dateRange} isRefetch={refreshing} />
      ),
    },
    {
      name: '8',
      element: (
        <CustomersByOrderValueCard
          key="top"
          chartType={'top'}
          dateRange={dateRange}
          isRefetch={refreshing}
        />
      ),
      isVisible: ['sales', 'principal'],
    },
    {
      name: '9',
      element: (
        <CustomersByOrderValueCard
          key="bottom"
          chartType={'bottom'}
          dateRange={dateRange}
          isRefetch={refreshing}
        />
      ),
      isVisible: ['sales', 'principal'],
    },
  ];

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        {
          marginBottom: route?.params?.bottomInsets
            ? route?.params?.bottomInsets + 10
            : 80,
        },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].homeScreen.header} />
      <TopHeader
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        headerText={headerText}
        subHeaderText={subHeaderText}
        onNavigateToFeeds={() => {
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
            screen: ZONOAPPROUTES.FEEDS_SCREEN,
          });
        }}
        onCalendarClick={onOpenDatePicker}
        showCalender={true}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          globalStyles.flex1,
          globalStyles.pV16,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        ]}
        contentContainerStyle={[globalStyles.gap16]}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentInsetAdjustmentBehavior="always"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {cards
          .filter((card) => card.isVisible.includes(loggedInUser))
          .map((card) => card.element)}
      </ScrollView>
      <FeedsModal
        ref={bottomSheetModalRef}
        entityTypes={[EntityType.Order, EntityType.Claim]}
        navigation={navigation}
      />
      <TeamInviteWelcomeModal
        ref={teamInviteWecomeRef}
        userName={userName}
        workspaceName={getFormattedName(workspace?.spaceName || '')}
        onOkayPress={onOkayPress}
      />
      <MemberInviteModal
        ref={memberInviteWecomeRef}
        channelName={getChannelNameResponse?.data?.channelName}
        isLoading={acceptInviteResponse.isLoading}
        onClose={() => memberInviteWecomeRef.current?.close()}
        handleInviteAccept={handleInviteAccept}
      />

      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
    </View>
  );
};
