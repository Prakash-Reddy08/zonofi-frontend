import React, { useCallback, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  AppName,
  AppliedFilters,
  InitialSortValues,
  OrdersScreenHeader,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SceneMap,
  SortFilters,
  Strings,
  TabView,
  TrackPOView,
  ZONOAPPROUTES,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  clearAppliedFilter,
  dispatch,
  updateSearchKey,
  useAppSelector,
  getTabsCurrentIndex,
  getSelectedPrincipalAccount,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';
import { DatePickerModal } from 'react-native-paper-dates';
import moment from 'moment';
import Config from 'react-native-ultimate-config';
import { View, Animated as RNAnimated } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const SLIDER_MARGIN = 50;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation, route }) => {
  const isNavigationFromThread = route?.params?.isThread;
  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const [openDateRange, setOpenDateRange] = useState(false);
  const [datesChanged, setDatesChanged] = useState(false);

  const selectedPrincipalAccount = useAppSelector(getSelectedPrincipalAccount);

  const { top } = useSafeAreaInsets();
  // const frame = useSafeAreaFrame();
  // const headerHeight = getDefaultHeaderHeight(frame, false, top);
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const headerTransparentOnScroll = new RNAnimated.Value(0);

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDatesChanged(true);
      setDateRange({
        startDate: startDate,
        endDate: endDate,
      });
    },
    [setOpenDateRange, setDateRange]
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const navigateToOrderDetails = (
    orderId: number,
    poFileId?: string,
    importSource?: string,
    customerId?: string
  ) => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: {
        orderId,
        poFileId,
        importSource,
        customerId,
      },
    });
  };

  const navigateToPODetails = (id: string) => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const handlePresentSearchModalPress = () => {
    ordersScreenSearchFilterBottomSheetModalRef.current?.present();
  };

  const belowTabBarComponent = () => {
    return (
      <OrdersScreenHeader
        onPressSearchBar={() => {
          ordersScreenSearchFilterBottomSheetModalRef?.current?.present();
        }}
        onCalendarPress={() => setOpenDateRange(true)}
        onSliderPress={handlePresentModalPress}
      />
    );
  };

  const currentTabConfig = useAppSelector(getTabsCurrentIndex);
  const currentTabIndex = currentTabConfig[ZONOAPPROUTES.ORDERS_SCREEN];

  const FirstRoute = () => (
    <OrdersView navigate={navigateToOrderDetails} dateRange={dateRange} />
  );

  const SecondRoute = () => (
    <TrackPOView navigate={navigateToPODetails} dateRange={dateRange} />
  );

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.TRACK_PO },
  ];

  const appliedFilterComponent = () => {
    return (
      <AppliedFilters
        openFilters={() => {
          handlePresentModalPress();
        }}
        initialSortValue={InitialSortValues.initialOrderSort}
      />
    );
  };

  return (
    <React.Fragment>
      {Config.APP === AppName.PHARMCONNECT ? (
        <TabView
          currScreenName={ZONOAPPROUTES.ORDERS_SCREEN}
          SceneList={sceneList}
          renderScene={renderScene}
          tabBarConfig={{
            height: SLIDER_HEIGHT,
            safeMargins: SAFE_MARGINS,
            tabsTextColor: colors['lightTheme'].textTertiary,
            tabSliderTextColor: colors['lightTheme'].crayolaBlue,
            tabContainerStyle: [globalStyles.mV12],
            tabViewTextColor: colors['lightTheme'].textTertiary,
            tabViewBackgroundColor: colors['lightTheme'].white60Opacity,
            belowTabBarComponent: belowTabBarComponent,
            appliedFilterComponent: appliedFilterComponent,
            showBack: true,
          }}
          bottomInsets={route?.params?.bottomInsets}
          headerProps={{
            subHeaderText: selectedPrincipalAccount.spaceName,
          }}
        />
      ) : (
        <View
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].background },
          ]}
        >
          <TopHeader
            headerText={Strings.ORDERS}
            subHeaderText={`${isNavigationFromThread ? 'Thread · ' : ''}${
              selectedPrincipalAccount.spaceName
            }`}
            onGoBack={() => {
              navigation?.canGoBack && navigation?.goBack();
            }}
            onSearchClick={handlePresentSearchModalPress}
            onFilterClick={handlePresentModalPress}
            onCalendarClick={() => {
              setOpenDateRange(true);
            }}
            showSearch={true}
            showFilter={true}
            showCalender={true}
          />
          <AppliedFilters
            openFilters={() => {
              handlePresentModalPress();
            }}
            initialSortValue={InitialSortValues.initialOrderSort}
          />
          <OrdersView
            navigate={navigateToOrderDetails}
            dateRange={dateRange}
            datesChanged={datesChanged}
            setDatesChanged={setDatesChanged}
            headerTransparentOnScroll={headerTransparentOnScroll}
          />
        </View>
      )}
      <OrdersScreenSearchModal
        ref={ordersScreenSearchFilterBottomSheetModalRef}
        navigateToOrderDetails={navigateToOrderDetails}
        navigateToPoDetails={navigateToPODetails}
        placeholderText={
          currentTabIndex === 0
            ? Strings.SEARCH_BY_ORDER_PO_CO_NUMBER
            : Strings.SEARCH_BY_PO_NUMBER
        }
      />
      <RNSmartFilter
        ref={bottomSheetModalRef}
        listInputItemOptions={[
          ListInputItemOptions.cfa,
          ListInputItemOptions.headDivision,
          ListInputItemOptions.orderStatus,
        ]}
        sortFilters={[
          SortFilters.orderDateFilter,
          SortFilters.skuCountFilter,
          SortFilters.orderAmountFilter,
          SortFilters.orderSavingsFilter,
        ]}
        initialSortField={InitialSortValues.initialOrderSort}
      />
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={
          dateRange.endDate
            ? moment(dateRange.endDate).toDate()
            : moment(dateRange.startDate).toDate()
        }
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
    </React.Fragment>
  );
};
