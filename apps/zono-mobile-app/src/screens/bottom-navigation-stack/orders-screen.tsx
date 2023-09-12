import React, { useEffect, useState } from 'react';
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
  getAppliedFilters,
  getSearchKey,
  getSelectedPrincipalAccount,
  useAppSelector,
  useListOrdersMutation,
  useListPoOrdersMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';

const SLIDER_MARGIN = 60;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
const BUTTON_WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
const RECENT_SEARCHES = [
  'Johnson baby shampoo 100ml',
  'Syringes',
  'Sun Screen Lotion SPF 50',
  'Ensure Diabetes Care Flavour Vanilla',
];

export const OrdersScreen: React.FC<
  BottomNavigationStackNavProps<'OrdersScreen'>
> = ({ navigation }) => {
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
  const [pageNo, setPageNo] = useState(1);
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

  // ToDo API-Cleanup
  useEffect(() => {
    if (selectedTab === 0) {
      fetchOrders({
        params: {
          customerWorkspaceId: selectedPrincipal.workspaceId,
          workspaceId: selectedPrincipal.principalWorkspaceId,
        },
        body: {
          workspaceId: selectedPrincipal.principalWorkspaceId,
          customerId: selectedPrincipal.inviteId,
          pageNo: pageNo,
          pageSize: pageSize,
          sortBy: sortField.field,
          sortDirection: sortField.direction,
          includeSummary: true,
          includeInvoice: true,
          includeProductInfo: true,
          includeCFA: true,
          includeDivision: true,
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
          pageNo: pageNo,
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
  ]);

  useEffect(() => {
    console.log(poResponse, 'PORES');
    console.log(selectedPrincipal, 'SELECTED');
  }, [poResponse]);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].tertiary,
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
            onPress={setSwapTrue}
            placeholder={Strings.SEARCH_ORDER_NO}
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
            {pageNo === 1 && ordersResponse?.isLoading ? (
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
              />
            )}
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            {pageNo === 1 && poResponse?.isLoading ? (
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
              />
            )}
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView
          recentSearches={RECENT_SEARCHES}
          searchedResponseItems={[]}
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
