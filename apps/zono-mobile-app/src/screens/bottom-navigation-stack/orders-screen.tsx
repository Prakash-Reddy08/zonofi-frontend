import React, { useCallback, useEffect, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  LatestOrderCard,
  ListInputItemOptions,
  OrdersScreenHeader,
  OrdersScreenSearchModal,
  OrdersView,
  RNSmartFilter,
  Route,
  SceneMap,
  ScrollCarousel,
  SearchView,
  SortDirection,
  Strings,
  TabView,
  TrackPOCard,
  TrackPOView,
  ZONOAPPROUTES,
  colors,
  getSelectedFilterIds,
  globalStyles,
  orderAmountFilter,
  orderDateFilter,
  orderSavingsFilter,
  skuCountFilter,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { FlatList } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  clearAppliedFilter,
  dispatch,
  RecentSearchTypes,
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  updateSearchKey,
  useAppSelector,
  useListOrdersMutation,
  useListPoOrdersMutation,
  OrderData,
  PoFile,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

const SLIDER_MARGIN = 50;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;

export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation, route }) => {
  const [sortField, setSortField] = useState<{
    field: string;
    direction: SortDirection;
  }>({
    field: 'orderDate',
    direction: SortDirection.DESCENDING,
  });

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
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  // useEffect(() => {
  //   dispatch(updateSearchKey(''));
  //   dispatch(clearAppliedFilter());
  //   setSortField({
  //     field: 'orderDate',
  //     direction: SortDirection.DESCENDING,
  //   });
  // }, []);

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

  const FirstRoute = () => <OrdersView sortField={sortField} />;

  const SecondRoute = () => <TrackPOView sortField={sortField} />;

  const renderScene = SceneMap({
    first: FirstRoute,
    second: SecondRoute,
  });

  const sceneList: Route[] = [
    { key: 'first', title: Strings.ORDERS },
    { key: 'second', title: Strings.TRACK_PO },
  ];

  return (
    <React.Fragment>
      <TabView
        SceneList={sceneList}
        renderScene={renderScene}
        tabBarConfig={{
          height: SLIDER_HEIGHT,
          safeMargins: SAFE_MARGINS,
          tabsTextColor: colors['lightTheme'].textTertiary,
          tabSliderTextColor: colors['lightTheme'].crayolaBlue,
          tabContainerStyle: [globalStyles.mV12],
          tabViewTextColor: colors['lightTheme'].grey,
          belowTabBarComponent: belowTabBarComponent,
          showBack: true,
        }}
      />
      <OrdersScreenSearchModal
        ref={ordersScreenSearchFilterBottomSheetModalRef}
        sortField={sortField}
      />
      <RNSmartFilter
        ref={bottomSheetModalRef}
        listInputItemOptions={[
          ListInputItemOptions.cfa,
          ListInputItemOptions.divisions,
          ListInputItemOptions.orderStatus,
        ]}
        toggleSort={setSortField}
        sortField={sortField}
        sortFilters={[
          orderDateFilter,
          skuCountFilter,
          orderAmountFilter,
          orderSavingsFilter,
        ]}
      />
    </React.Fragment>
    // <SafeAreaView
    //   style={[
    //     globalStyles.flex1,
    //     {
    //       backgroundColor: colors['lightTheme'].tertiary,
    //       marginBottom: route?.params?.bottomInsets
    //         ? route.params.bottomInsets
    //         : 0,
    //     },
    //   ]}
    // >
    //   <View
    //     style={[
    //       { backgroundColor: colors['lightTheme'].midnightBlue },
    //       globalStyles.bottomBorderR12,
    //       globalStyles.pT10,
    //     ]}
    //   >
    //     {!swap && (
    //       <AnimatedSearchBar
    //         onPress={() => {
    //           dispatch(updateSearchKey(''));
    //           setPageNo({
    //             orders: 1,
    //             trackPo: 1,
    //           });
    //           setSwap(true);
    //         }}
    //         placeholder={Strings.SEARCH_ORDER_NO}
    //         recentSearchType={
    //           selectedTab === 0
    //             ? RecentSearchTypes.ORDERS
    //             : RecentSearchTypes.TRACKPOS
    //         }
    //       />
    //     )}
    //     {swap && (
    //       <OrdersScreenHeader
    //         onNextClick={onNextClick}
    //         onPressSearchBar={setSwapFalse}
    //         onSliderPress={handlePresentModalPress}
    //         x={x}
    //       />
    //     )}
    //   </View>

    //   {swap ? (
    //     <ScrollCarousel
    //       ref={sliderRef}
    //       onScroll={(index) => {
    //         setSelectedTab(index);
    //         if (index === 0) {
    //           x.value = withSpring(0);
    //         } else {
    //           x.value = withSpring(BUTTON_WIDTH / 2);
    //         }
    //       }}
    //     >
    //       <View style={{ width: ACTUAL_WIDTH }}>
    //         {pageNo.orders === 1 && ordersResponse?.isLoading ? (
    //           <ActivityIndicator
    //             color={colors['lightTheme'].grey75Opacity}
    //             size={'large'}
    //             style={[globalStyles.height100]}
    //           />
    //         ) : (
    //           <FlatList
    //             data={ordersResponse?.data?.order ?? []}
    //             style={[globalStyles.mH12]}
    //             showsVerticalScrollIndicator={false}
    //             renderItem={({ item }) => (
    //               <LatestOrderCard
    //                 orderItem={item}
    //                 onPress={(id) => {
    //                   //@ts-ignore
    //                   navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
    //                     screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
    //                     params: { id: id },
    //                   });
    //                 }}
    //                 isLatest={false}
    //               />
    //             )}
    //             onEndReached={() => handleEndReached(selectedTab)}
    //             onEndReachedThreshold={0.0001}
    //           />
    //         )}
    //       </View>

    //       <View style={{ width: ACTUAL_WIDTH }}>
    //         {pageNo.trackPo === 1 && poResponse?.isLoading ? (
    //           <ActivityIndicator
    //             color={colors['lightTheme'].grey75Opacity}
    //             size={'large'}
    //             style={[globalStyles.height100]}
    //           />
    //         ) : (
    //           <FlatList
    //             data={poResponse?.data?.files}
    //             style={[globalStyles.mH12]}
    //             showsVerticalScrollIndicator={false}
    //             renderItem={({ item }) => (
    //               <TrackPOCard
    //                 onPress={(id) => {
    //                   //@ts-ignore
    //                   navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
    //                     screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
    //                     params: { id: id },
    //                   });
    //                 }}
    //                 item={item}
    //               />
    //             )}
    //             onEndReached={() => handleEndReached(selectedTab)}
    //             onEndReachedThreshold={0.0001}
    //           />
    //         )}
    //       </View>
    //     </ScrollCarousel>
    //   ) : (
    //     <SearchView<OrderData | PoFile>
    //       recentSearchType={RecentSearchTypes.ORDERS}
    //       searchedResponseItems={
    //         selectedTab === 0
    //           ? ordersResponse?.data?.order
    //           : poResponse?.data?.files
    //       }
    //       isLoading={
    //         selectedTab === 0
    //           ? ordersResponse?.isLoading
    //           : poResponse?.isLoading
    //       }
    //       searchListElement={
    //         selectedTab === 0
    //           ? (item: OrderData) => (
    //               <LatestOrderCard
    //                 orderItem={item}
    //                 onPress={(id) => {
    //                   //@ts-ignore
    //                   navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
    //                     screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
    //                     params: { id: id },
    //                   });
    //                 }}
    //                 isLatest={false}
    //               />
    //             )
    //           : (item: PoFile) => (
    //               <TrackPOCard
    //                 onPress={(id) => {
    //                   //@ts-ignore
    //                   navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
    //                     screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
    //                     params: { id: id },
    //                   });
    //                 }}
    //                 item={item}
    //               />
    //             )
    //       }
    //     />
    //   )}
    //   <RNSmartFilter
    //     ref={bottomSheetModalRef}
    //     listInputItemOptions={[
    //       ListInputItemOptions.cfa,
    //       ListInputItemOptions.divisions,
    //       ListInputItemOptions.orderStatus,
    //     ]}
    //     toggleSort={setSortField}
    //     sortField={sortField}
    //     sortFilters={[
    //       orderDateFilter,
    //       skuCountFilter,
    //       orderAmountFilter,
    //       orderSavingsFilter,
    //     ]}
    //   />
    // </SafeAreaView>
  );
};
