import React, { useEffect, useState } from 'react';
import { BottomNavigationStackNavProps } from '../../navigation';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  LatestOrderCard,
  OrdersScreenHeader,
  RNSmartFilter,
  ScrollCarousel,
  SearchView,
  Strings,
  TrackPOCard,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { FlatList } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  getPrincipalWorkspaceDetails,
  getSearchKey,
  useAppSelector,
  useListOrdersMutation,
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
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [sortBy, setSortBy] = useState('orderDate');
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortDirection, setSortDirection] = useState('DESC');
  const searchTerm = useAppSelector(getSearchKey);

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
    fetchOrders({
      params: {
        customerWorkspaceId: selectedPrincipal.customerId,
        workspaceId: selectedPrincipal.sellerId,
      },
      body: {
        workspaceId: selectedPrincipal.sellerId,
        customerId: selectedPrincipal.inviteId,
        pageNo: pageNo,
        pageSize: pageSize,
        sortBy: sortBy,
        sortDirection: sortDirection,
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
          divisionIds: [],
          cfaIds: [],
          status: [],
        },
        searchKeyword: searchTerm,
      },
    });
  }, []);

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
            if (index === 0) {
              x.value = withSpring(0);
            } else {
              x.value = withSpring(BUTTON_WIDTH / 2);
            }
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            {ordersResponse?.isLoading ? (
              <ActivityIndicator
                color={colors['lightTheme'].grey75Opacity}
                size={'large'}
                style={{ ...globalStyles.height100 }}
              />
            ) : (
              <FlatList
                data={ordersResponse?.data?.order ?? []}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <LatestOrderCard
                    orderItem={item}
                    onPress={() => {
                      //@ts-ignore
                      navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                        screen: ZONOAPPROUTES.ORDER_DETAILS_SCREEN,
                      });
                    }}
                    isLatest={false}
                  />
                )}
              />
            )}
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            <FlatList
              data={[1, 2, 3]}
              style={[globalStyles.mH12]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TrackPOCard
                  onPress={() => {
                    //@ts-ignore
                    navigation.navigate(ZONOAPPROUTES.ORDER_STACK, {
                      screen: ZONOAPPROUTES.TRACKPO_DETAILS_SCREEN,
                    });
                  }}
                />
              )}
            />
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView recentSearches={RECENT_SEARCHES} searchedResponseItems={[]} />
      )}
      <RNSmartFilter ref={bottomSheetModalRef} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: 'grey',
  },
  contentContainer: {
    flex: 1,
    alignItems: 'center',
  },
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
});
