import React, { useCallback, useMemo } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import {
  AppliedFilters,
  InitialSortValues,
  ListInputItemOptions,
  OrdersScreenHeader,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SceneMap,
  SortDirection,
  SortFilters,
  Strings,
  TabView,
  TrackPOView,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  clearAppliedFilter,
  dispatch,
  updateSortField,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { useFocusEffect } from '@react-navigation/native';

const SLIDER_MARGIN = 50;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation, route }) => {
  const initialSortField = useMemo(
    () => ({
      field: 'orderDate',
      direction: SortDirection.DESCENDING,
    }),
    []
  );
  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const ordersScreenSearchFilterBottomSheetModalRef =
    React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  useFocusEffect(
    useCallback(() => {
      dispatch(updateSortField(initialSortField));
    }, [])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
        dispatch(updateSortField(initialSortField));
      };
    }, [])
  );

  const navigateToOrderDetails = (id: number) => {
    dispatch(clearAppliedFilter());
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const navigateToPODetails = (id: string) => {
    dispatch(clearAppliedFilter());
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
      screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
      params: { id: id },
    });
  };

  const belowTabBarComponent = () => {
    return (
      <OrdersScreenHeader
        onPressSearchBar={() => {
          ordersScreenSearchFilterBottomSheetModalRef?.current?.present();
        }}
        onSliderPress={handlePresentModalPress}
      />
    );
  };

  const FirstRoute = () => <OrdersView navigate={navigateToOrderDetails} />;

  const SecondRoute = () => <TrackPOView navigate={navigateToPODetails} />;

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
      />
      <OrdersScreenSearchModal
        ref={ordersScreenSearchFilterBottomSheetModalRef}
        navigateToOrderDetails={navigateToOrderDetails}
        navigateToPoDetails={navigateToPODetails}
      />
      <RNSmartFilter
        ref={bottomSheetModalRef}
        listInputItemOptions={[
          ListInputItemOptions.cfa,
          ListInputItemOptions.divisions,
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
    </React.Fragment>
  );
};
