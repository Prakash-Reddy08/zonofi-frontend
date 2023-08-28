import React, { useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  ProductsInfoCard,
  ProductsScreenHeader,
  RNSmartFilter,
  SchemesInfoCard,
  ScrollCarousel,
  SearchView,
  Strings,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { FlatList } from 'react-native';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  useGetProductsList,
  useGetProductsListMutation,
} from '@zonofi/seller-rtk-store';
import {
  Scheme,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetAllSchemesMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const SAFE_MARGINS = 120;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;
const RECENT_SEARCHES = [
  'Johnson baby shampoo 100ml',
  'Syringes',
  'Sun Screen Lotion SPF 50',
  'Ensure Diabetes Care Flavour Vanilla',
];

export const ProductsScreen: React.FC<CartStackNavProps<'ProductsScreen'>> = ({
  navigation,
}) => {
  const x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [fetchProducts, productsResponse] = useGetProductsListMutation();

  const { productsData, toggleSort, sortDirection } = useGetProductsList({
    fetchProducts,
    productsResponse,
  });

  const sliderRef = React.useRef(null);
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [fetchData, setFetchData] = useState(true);

  const [schemesData, setSchemesData] = useState<Scheme[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [pageDetails, setPageSize] = useState(20);
  const [sortBy, setSortBy] = useState('');
  const [skuCode, setSkuCode] = useState('');

  const onNextClick = (index: number) => {
    sliderRef?.current?.scrollTo({
      x: ACTUAL_WIDTH * index,
      y: 0,
      animated: true,
    });

    setSelectedTab(index);
  };

  const goBack = () => {
    navigation.canGoBack() && navigation.goBack();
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

  const makeAPICall = () => {
    const startDate = moment().subtract(30, 'days').toDate();
    const endDate = moment().toDate();

    if (fetchData) {
      fetchSchemes({
        principalWorkspaceId: selectedPrincipal.sellerId,
        params: {
          pageNo: pageNo,
          pageSize: pageDetails,
          skuCode: skuCode,
          sortDirection: sortBy ? 'ASC' : '',
          sortBy: sortBy,
          startDate: moment(startDate?.toString()).format('YYYY-MM-DD'),
          endDate: moment(endDate?.toString()).format('YYYY-MM-DD'),
          dispatchFilters: Object.keys([])?.length === 0 ? true : false,
          body: {
            cfaFilter: [],
            divisionFilter: [],
          },
        },
      });
      setFetchData(false);
    }
  };

  const handleEndReached = () => {
    if (!_.isEmpty(fetchSchemesResponse?.data)) {
      setPageNo(pageNo + 1);
      setFetchData(true);
      makeAPICall();
    } else {
      setFetchData(false);
    }
  };

  // ToDo API-Cleanup
  useEffect(() => {
    makeAPICall();
  }, []);

  useEffect(() => {
    if (!fetchSchemesResponse?.isLoading && fetchSchemesResponse?.data) {
      setSchemesData((prevData) => [
        ...prevData,
        ...(fetchSchemesResponse?.data?.promotions || []),
      ]);
    }
  }, [fetchSchemesResponse]);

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
            onPress={() => {
              setSwap(true);
            }}
            placeholder={Strings.SEARCH_BY_SKU_OR_PRODUCT}
          />
        )}
        {swap && (
          <ProductsScreenHeader
            goBack={goBack}
            onNextClick={onNextClick}
            onPressSearchBar={setSwapFalse}
            x={x}
            onPressFilter={handlePresentModalPress}
          />
        )}
      </View>
      {swap ? (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            if (index === 0) {
              x.value = withSpring(0);
              setSelectedTab(index);
            }

            if (index === 1) {
              x.value = withSpring(WIDTH / 2);
              setSelectedTab(index);
            }
          }}
        >
          <View style={{ width: ACTUAL_WIDTH }}>
            {productsResponse?.isLoading ? (
              <ActivityIndicator
                color={colors?.lightTheme?.grey75Opacity}
                size={'large'}
                style={[globalStyles.flexColumnAlCenter, globalStyles.mT24]}
              />
            ) : (
              <FlatList
                data={productsData}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <ProductsInfoCard
                    onPress={(id) => {
                      // @ts-ignore
                      navigation.navigate(
                        ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
                        { id: id }
                      );
                    }}
                    item={item}
                  />
                )}
              />
            )}
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            {schemesData?.length === 0 ? null : schemesData?.length === 0 &&
              fetchSchemesResponse?.isLoading ? (
              <ActivityIndicator
                color={colors?.lightTheme?.grey75Opacity}
                size={'large'}
                style={{ ...globalStyles?.height100 }}
              />
            ) : (
              <FlatList
                data={schemesData}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => <SchemesInfoCard schemeItem={item} />}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.001}
                ListFooterComponent={
                  fetchSchemesResponse?.isLoading ? (
                    <ActivityIndicator
                      color={colors?.lightTheme?.grey75Opacity}
                      size={'large'}
                      style={{ ...globalStyles?.height32 }}
                    />
                  ) : null
                }
              />
            )}
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView recentSearches={RECENT_SEARCHES} />
      )}
      <RNSmartFilter
        ref={bottomSheetModalRef}
        stringInputItemOptions={[StringInputItemOptions.skuCode]}
        listInputItemOptions={[
          ListInputItemOptions.status,
          ListInputItemOptions.divisions,
          ListInputItemOptions.collections,
          ListInputItemOptions.cfaInventory,
          ListInputItemOptions.stockLevel,
          ListInputItemOptions.cfa,
          ListInputItemOptions.schemeType,
        ]}
        sortDirection={sortDirection}
        toggleSort={toggleSort}
      />
    </SafeAreaView>
  );
};
