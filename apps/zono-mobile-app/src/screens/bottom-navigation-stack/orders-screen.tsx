import React, { useCallback, useEffect, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  LatestOrderCard,
  ListInputItemOptions,
  OrdersScreenHeader,
  RNSmartFilter,
  ScrollCarousel,
  SearchView,
  SortDirection,
  Strings,
  TrackPOCard,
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

const SLIDER_MARGIN = 60;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const BUTTON_WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation, route }) => {
  const [fetchOrders, ordersResponse] = useListOrdersMutation();
  const [fetchPo, poResponse] = useListPoOrdersMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [sortField, setSortField] = useState<{
    field: string;
    direction: SortDirection;
  }>({
    field: 'orderDate',
    direction: SortDirection.DESCENDING,
  });
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  const [pageNo, setPageNo] = useState({
    orders: 1,
    trackPo: 1,
  });
  const pageSize = 20;
  const searchTerm = useAppSelector(getSearchKey);
  const [selectedTab, setSelectedTab] = useState(0);

  const x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const sliderRef = React.useRef(null);
  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });
    setSelectedTab(index);
  };
  const setSwapFalse = () => {
    setSwap(false);
  };
  const setSwapTrue = () => {
    setSwap(true);
  };

  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  useFocusEffect(
    useCallback(() => {
      if (selectedTab === 0) {
        fetchOrders({
          params: {
            customerWorkspaceId: selectedPrincipal.workspaceId,
            workspaceId: selectedPrincipal.principalWorkspaceId,
          },
          body: {
            workspaceId: selectedPrincipal.principalWorkspaceId,
            customerId: selectedPrincipal.inviteId,
            pageNo: pageNo.orders,
            skip: pageNo.orders,
            pageSize: pageSize,
            sortBy: sortField.field,
            sortDirection: sortField.direction,
            includeSummary: true,
            includeInvoice: true,
            includeProductInfo: true,
            includeCFA: true,
            includeDivision: true,
            includeStatus: true,
            startDate: moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            endDate: moment(dateSelectionRange?.endDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            filterModel: {
              divisionIds: getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.divisions
              ),
              cfaIds: getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.cfa
              ),
              status: getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.orderStatus
              ),
            },
            searchKeyword: searchTerm,
          },
          dispatchFilters:
            Object.keys(appliedFilters)?.length === 0 ? true : false,
        });
      } else {
        fetchPo({
          workspaceId: selectedPrincipal?.principalWorkspaceId,
          body: {
            customerId: selectedPrincipal?.inviteId,
            pageNo: pageNo.trackPo,
            pageSize: pageSize,
            sortDirection: sortField.direction,
            sortBy: sortField.field,
            includeSummary: true,
            searchKey: searchTerm,
            startDate: moment(dateSelectionRange?.startDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            endDate: moment(dateSelectionRange?.endDate?.toString()).format(
              'YYYY-MM-DD'
            ),
            orderStates: getSelectedFilterIds(
              appliedFilters,
              ListInputItemOptions.orderStatus
            ),
            filterParams: [
              ...getSelectedFilterIds(appliedFilters, ListInputItemOptions.cfa),
              ...getSelectedFilterIds(
                appliedFilters,
                ListInputItemOptions.divisions
              ),
            ],
          },
          dispatchFilters:
            Object.keys(appliedFilters)?.length === 0 ? true : false,
        });
      }
    }, [
      selectedTab,
      appliedFilters,
      selectedPrincipal,
      pageNo,
      searchTerm,
      sortField,
      dateSelectionRange,
    ])
  );

  useFocusEffect(
    useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
        dispatch(updateSearchKey(''));
      };
    }, [])
  );

  const handleEndReached = (selectedTab: number) => {
    if (selectedTab === 0) {
      if (
        !_.isEmpty(ordersResponse?.data) &&
        searchTerm === '' &&
        Object.keys(appliedFilters)?.length === 0
      ) {
        setPageNo((prevState) => {
          return { ...prevState, orders: pageNo.orders + 1 };
        });
      }
    } else if (selectedTab === 1) {
      if (
        !_.isEmpty(poResponse?.data) &&
        searchTerm === '' &&
        Object.keys(appliedFilters)?.length === 0
      ) {
        setPageNo((prevState) => {
          return { ...prevState, trackPo: pageNo.trackPo + 1 };
        });
      }
    }
  };

  useEffect(() => {
    dispatch(updateSearchKey(''));
    dispatch(clearAppliedFilter());
    setSortField({
      field: 'orderDate',
      direction: SortDirection.DESCENDING,
    });
  }, [selectedTab, swap]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
          marginBottom: route?.params?.bottomInsets
            ? route.params.bottomInsets
            : 0,
        },
      ]}
    >
      <View
        style={[
          { backgroundColor: colors['lightTheme'].midnightBlue },
          globalStyles.bottomBorderR12,
          globalStyles.pT10,
        ]}
      >
        {!swap && (
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              setPageNo({
                orders: 1,
                trackPo: 1,
              });
              setSwap(true);
            }}
            placeholder={Strings.SEARCH_ORDER_NO}
            recentSearchType={
              selectedTab === 0
                ? RecentSearchTypes.ORDERS
                : RecentSearchTypes.TRACKPOS
            }
          />
        )}
        {swap && (
          <OrdersScreenHeader
            onNextClick={onNextClick}
            onPressSearchBar={setSwapFalse}
            onSliderPress={handlePresentModalPress}
            x={x}
          />
        )}
      </View>

      {swap ? (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            setSelectedTab(index);
            if (index === 0) {
              x.value = withSpring(0);
            } else {
              x.value = withSpring(BUTTON_WIDTH / 2);
            }
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            {pageNo.orders === 1 && ordersResponse?.isLoading ? (
              <ActivityIndicator
                color={colors['lightTheme'].grey75Opacity}
                size={'large'}
                style={[globalStyles.height100]}
              />
            ) : (
              <FlatList
                data={ordersResponse?.data?.order ?? []}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <LatestOrderCard
                    orderItem={item}
                    onPress={(id) => {
                      //@ts-ignore
                      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
                        params: { id: id },
                      });
                    }}
                    isLatest={false}
                  />
                )}
                onEndReached={() => handleEndReached(selectedTab)}
                onEndReachedThreshold={0.0001}
              />
            )}
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            {pageNo.trackPo === 1 && poResponse?.isLoading ? (
              <ActivityIndicator
                color={colors['lightTheme'].grey75Opacity}
                size={'large'}
                style={[globalStyles.height100]}
              />
            ) : (
              <FlatList
                data={poResponse?.data?.files}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <TrackPOCard
                    onPress={(id) => {
                      //@ts-ignore
                      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                        screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
                        params: { id: id },
                      });
                    }}
                    item={item}
                  />
                )}
                onEndReached={() => handleEndReached(selectedTab)}
                onEndReachedThreshold={0.0001}
              />
            )}
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView<OrderData | PoFile>
          recentSearchType={RecentSearchTypes.ORDERS}
          searchedResponseItems={
            selectedTab === 0
              ? ordersResponse?.data?.order
              : poResponse?.data?.files
          }
          isLoading={
            selectedTab === 0
              ? ordersResponse?.isLoading
              : poResponse?.isLoading
          }
          searchListElement={
            selectedTab === 0
              ? (item: OrderData) => (
                  <LatestOrderCard
                    orderItem={item}
                    onPress={(id) => {
                      //@ts-ignore
                      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
                        params: { id: id },
                      });
                    }}
                    isLatest={false}
                  />
                )
              : (item: PoFile) => (
                  <TrackPOCard
                    onPress={(id) => {
                      //@ts-ignore
                      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                        screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
                        params: { id: id },
                      });
                    }}
                    item={item}
                  />
                )
          }
        />
      )}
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
    </SafeAreaView>
  );
};
