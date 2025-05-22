import React, { Suspense, useEffect } from 'react';
import { View, ScrollView, RefreshControl } from 'react-native';
import {
  getUserData,
  ConfigModule,
  getWorkspaceId,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetConfigDetailsQuery,
  getNotifyOrderStatus,
  getActiveVisitId,
  useLazyGetDivisionsQuery,
  useLazyGetAllLocationsQuery,
  dispatch,
  updateHasDefaultCfas,
  updateHasDefaultdivision,
  updateShowRoutes,
  getWorkspaces,
} from '@zonofi/seller-rtk-store';
import {
  colors,
  TopHeader,
  globalStyles,
  ZONOAPPROUTES,
  HomeModalGroup,
  DateRangeInDate,
  useGetHeaderText,
  HomeModalGroupRef,
  DateRangeInString,
  useBackPressExitApp,
  CheckoutToast,
  HomeScreenLoader,
  InviteUserType,
  BottomNavigationStackNavProps,
  ScreenWrapper,
} from '@zonofi/zono-app';
import moment from 'moment';
import { DistributorHome } from './distributor-home';
import { DrawerActions } from '@react-navigation/native';
import { registerTranslation, en } from 'react-native-paper-dates';
import Icon from 'react-native-easy-icon';

const SellerHome = React.lazy(() => import('./seller-home'));
const SalesHome = React.lazy(() => import('./sales-home'));

const INITIAL_DATERANGE: DateRangeInDate = {
  startDate: moment().subtract(7, 'days').toDate(),
  endDate: moment().endOf('day').toDate(),
};

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation, route }) => {
  registerTranslation('en', en);
  const { bottomInsets = 0 } = route?.params || {};
  const ref = React.useRef<HomeModalGroupRef>(null);
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const orderStatus = useAppSelector(getNotifyOrderStatus);

  const workspaces = useAppSelector(getWorkspaces);
  const [fetchCFAsLoaction, fetchCFAsLoactionResponse] =
    useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();

  useEffect(() => {
    if (workspaceId) {
      fetchCFAsLoaction({
        workspaceId: workspaceId as string,
        isNoCache: true,
      });
      divisionsAPI({ workspaceId: workspaceId as string, isNoCache: true });
    }
  }, []);

  // Handle CFA and Division Data
  useEffect(() => {
    if (
      fetchCFAsLoactionResponse.isSuccess &&
      !fetchCFAsLoactionResponse.isFetching &&
      fetchCFAsLoactionResponse.data?.cfas
    ) {
      const hasDefaultCfas =
        fetchCFAsLoactionResponse.data?.cfas.some(
          (item) => item.isDefault === true
        ) ?? false;
      dispatch(updateHasDefaultCfas(hasDefaultCfas));
    }

    if (
      divisionsAPIResponse.isSuccess &&
      !divisionsAPIResponse.isFetching &&
      divisionsAPIResponse.data?.divisions
    ) {
      const hasDefaultDivision =
        divisionsAPIResponse.data?.divisions.some(
          (item) => item.isDefault === true
        ) ?? false;
      dispatch(updateHasDefaultdivision(hasDefaultDivision));
    }
  }, [fetchCFAsLoactionResponse, divisionsAPIResponse]);

  useBackPressExitApp();

  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();
  const isBuyer = loggedInUserType === InviteUserType.DISTRIBUTOR;
  const activeVisitId = useAppSelector(getActiveVisitId);
  const { headerText, subHeaderText } = useGetHeaderText();
  const [refreshing, setRefreshing] = React.useState(false);
  const [showAllWorkspaces, setShowAllWorkspaces] = React.useState(false);
  const [dateRange, setDateRange] =
    React.useState<DateRangeInDate>(INITIAL_DATERANGE);
  const onOpenMenuDrawer = () => {
    navigation?.dispatch(DrawerActions?.toggleDrawer());
  };

  const onNavigateToFeeds = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.FEEDS_SCREEN,
    });
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const onOpenDatePicker = React.useCallback(() => {
    ref.current?.showDatePickerModal(true);
  }, []);

  const openClockInModal = (txt?: string) => ref.current?.showClockinModal(txt);
  const showActiveCheckinModal = () => ref.current?.showActiveCheckinModal();

  React.useEffect(() => {
    if (orderStatus) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
      });
    }
  }, [orderStatus]);

  React.useEffect(() => {
    fetchConfigDetails({
      workspaceId,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, [fetchConfigDetails, workspaceId]);

  const onBeSellerPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.BUYER_TO_SELLER_STACK, {
      screen: ZONOAPPROUTES.BEGIN_CAMPAIGN_SCREEN,
    });
  };

  React.useEffect(() => {
    if (userData?.newUser) {
      ref.current?.showTeamInviteModal();
    }
  }, [userData?.newUser, loggedInUserType]);

  React.useEffect(() => {
    dispatch(updateShowRoutes(loggedInUserType === 'sales'));
  }, []);

  const onHeaderTextPress = () => {
    setShowAllWorkspaces((prev) => !prev);
    ref.current?.showWorkspaceModal();
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={headerText}
        subHeaderText={subHeaderText}
        onOpenMenuDrawer={onOpenMenuDrawer}
        onNavigateToFeeds={onNavigateToFeeds}
        onCalendarClick={!isBuyer && onOpenDatePicker}
        // extraAction={
        //   isBuyer && isAdmin && <DistributorAction onPress={onBeSellerPress} />
        // }
        extraHeaderTextStyle={[globalStyles.flexRowAlCenter]}
        extraHeaderTextAction={
          workspaces.length > 0 && (
            <Icon
              type={'feather'}
              name={showAllWorkspaces ? 'chevron-up' : 'chevron-down'}
              size={20}
              style={[globalStyles.mL4]}
            />
          )
        }
        isHeaderDisable={false}
        onHeaderTextPress={onHeaderTextPress}
      />
      {loggedInUserType === InviteUserType.SALES_LOWER && !!activeVisitId && (
        <CheckoutToast />
      )}
      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          globalStyles.flex1,
          globalStyles.pV16,
          globalStyles.gap16,
          { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
        ]}
        contentContainerStyle={[globalStyles.gap16]}
        contentInsetAdjustmentBehavior="always"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <HomeScreenContents
          dateRange={{
            startDate: moment(dateRange.startDate).toString(),
            endDate: moment(dateRange.endDate).toString(),
          }}
          isRefetch={refreshing}
          openClockInModal={openClockInModal}
          showActiveCheckinModal={showActiveCheckinModal}
        />
        <View
          style={{ marginBottom: bottomInsets === 0 ? 80 : bottomInsets }}
        />
        <HomeModalGroup
          ref={ref}
          dateRange={dateRange}
          setDateRange={setDateRange}
          onWorkspaceModalClose={() => {
            setShowAllWorkspaces((prev) => !prev);
            ref.current?.closeWorkspaceModal();
          }}
        />
      </ScrollView>
    </ScreenWrapper>
  );
};

interface HomeScreenContentsProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
  openClockInModal: () => void;
  showActiveCheckinModal: () => void;
}

const HomeScreenContents: React.FC<HomeScreenContentsProps> = (props) => {
  const loggedInUserType = useGetLoggedInUserType();

  if (loggedInUserType === InviteUserType.DISTRIBUTOR) {
    return <DistributorHome />;
  }

  if (loggedInUserType === InviteUserType.SALES_LOWER) {
    return (
      <Suspense fallback={<HomeScreenLoader />}>
        <SalesHome {...props} />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<HomeScreenLoader />}>
      <SellerHome {...props} />
    </Suspense>
  );
};
