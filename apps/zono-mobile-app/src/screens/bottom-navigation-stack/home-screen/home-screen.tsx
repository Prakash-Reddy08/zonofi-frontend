import React, {
  Suspense,
  useEffect,
  useRef,
  useState,
  useCallback,
} from 'react';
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
import { isAndroid } from '@zonofi/common';
import Icon from 'react-native-easy-icon';

const SellerHome = React.lazy(() => import('./seller-home'));
const SalesHome = React.lazy(() => import('./sales-home'));

const INITIAL_DATERANGE: DateRangeInDate = {
  startDate: moment().subtract(7, 'days').startOf('day').toDate(),
  endDate: moment().endOf('day').toDate(),
};

export const HomeScreen: React.FC<
  BottomNavigationStackNavProps<'HomeScreen'>
> = ({ navigation, route }) => {
  registerTranslation('en', en);

  const { bottomInsets = 0 } = route?.params || {};
  const ref = useRef<HomeModalGroupRef>(null);

  const loggedInUserType = useGetLoggedInUserType();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const orderStatus = useAppSelector(getNotifyOrderStatus);
  const workspaces = useAppSelector(getWorkspaces);
  const activeVisitId = useAppSelector(getActiveVisitId);
  const isBuyer = loggedInUserType === InviteUserType.DISTRIBUTOR;

  const [fetchCFAsLocation, fetchCFAsLocationResponse] =
    useLazyGetAllLocationsQuery();
  const [divisionsAPI, divisionsAPIResponse] = useLazyGetDivisionsQuery();
  const [fetchConfigDetails] = useLazyGetConfigDetailsQuery();

  const { headerText, subHeaderText } = useGetHeaderText();
  const [refreshing, setRefreshing] = useState(false);
  const [showAllWorkspaces, setShowAllWorkspaces] = useState(false);
  const [dateRange, setDateRange] =
    useState<DateRangeInDate>(INITIAL_DATERANGE);

  // Initial CFA & Division Fetch
  useEffect(() => {
    if (workspaceId) {
      fetchCFAsLocation({ workspaceId, isNoCache: true });
      divisionsAPI({ workspaceId, isNoCache: true });
    }
  }, []);

  // Handle CFA and Division Defaults
  useEffect(() => {
    if (
      fetchCFAsLocationResponse.isSuccess &&
      !fetchCFAsLocationResponse.isFetching &&
      fetchCFAsLocationResponse.data?.cfas
    ) {
      const hasDefaultCfas = fetchCFAsLocationResponse.data.cfas.some(
        (item) => item.isDefault
      );
      dispatch(updateHasDefaultCfas(hasDefaultCfas));
    }

    if (
      divisionsAPIResponse.isSuccess &&
      !divisionsAPIResponse.isFetching &&
      divisionsAPIResponse.data?.divisions
    ) {
      const hasDefaultDivision = divisionsAPIResponse.data.divisions.some(
        (item) => item.isDefault
      );
      dispatch(updateHasDefaultdivision(hasDefaultDivision));
    }
  }, [fetchCFAsLocationResponse, divisionsAPIResponse]);

  useBackPressExitApp();

  const onOpenMenuDrawer = () => {
    navigation.dispatch(DrawerActions.toggleDrawer());
  };

  const onNavigateToFeeds = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.FEEDS_SCREEN,
    });
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const onOpenDatePicker = useCallback(() => {
    ref.current?.showDatePickerModal(true);
  }, []);

  const openClockInModal = (txt?: string) => {
    ref.current?.showClockinModal(txt);
  };

  const showActiveCheckinModal = () => {
    ref.current?.showActiveCheckinModal();
  };

  // Navigate to Daybook on notification
  useEffect(() => {
    if (orderStatus) {
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
        screen: ZONOAPPROUTES.DAYBOOK_SCREEN,
      });
    }
  }, [orderStatus]);

  // Fetch Config Details
  useEffect(() => {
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

  // Show invite modal to new user
  useEffect(() => {
    if (userData?.newUser) {
      ref.current?.showTeamInviteModal();
    }
  }, [userData?.newUser, loggedInUserType]);

  useEffect(() => {
    dispatch(updateShowRoutes(loggedInUserType === InviteUserType.SALES_LOWER));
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
        extraHeaderTextStyle={globalStyles.flexRowAlCenter}
        extraHeaderTextAction={
          workspaces.length > 1 && (
            <Icon
              type="feather"
              name={showAllWorkspaces ? 'chevron-up' : 'chevron-down'}
              size={20}
              style={globalStyles.mL4}
              color={colors['lightTheme'].black}
            />
          )
        }
        isHeaderDisable={workspaces.length > 1 ? false : true}
        onHeaderTextPress={onHeaderTextPress}
      />

      {loggedInUserType === InviteUserType.SALES_LOWER && !!activeVisitId && (
        <CheckoutToast />
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={[
          globalStyles.flex1,
          isAndroid() && globalStyles.pV16,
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
            startDate: moment(dateRange.startDate).toISOString(),
            endDate: moment(dateRange.endDate).toISOString(),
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
