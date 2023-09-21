import React, { useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { ActivityIndicator, Text, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  EmptyStateView,
  ProductsInfoCard,
  ProductsScreenHeader,
  RNSmartFilter,
  SVGS,
  SchemesInfoCard,
  ScrollCarousel,
  SearchView,
  SortDirection,
  SortField,
  Strings,
  SuggestedProductsView,
  ZONOAPPROUTES,
  colors,
  discountSchemesFilter,
  freeQtySchemesFilter,
  getSliderSelectedWidth,
  globalStyles,
  ptsProductsFilter,
  ptsSchemesFilter,
} from '@zonofi/zono-app';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSharedValue, withSpring } from 'react-native-reanimated';
import { FlatList } from 'react-native';
import {
  ProductVariants,
  dispatch,
  getSearchKey,
  updateSearchKey,
  ListInputItemOptions,
  StringInputItemOptions,
  useGetProductsList,
  useGetProductsListMutation,
  useGetSchemesList,
  clearAppliedFilter,
  getAppliedFilters,
  RecentSearchTypes,
} from '@zonofi/seller-rtk-store';
import {
  Scheme,
  useAppSelector,
  useGetAllSchemesMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

enum ListTypeEnum {
  PRODUCTS = 'PRODUCTS',
  SCHEMES = 'SCHEMES',
}

const SAFE_MARGINS = 120;
const WIDTH = ACTUAL_WIDTH - SAFE_MARGINS;

export const ProductsScreen: React.FC<CartStackNavProps<'ProductsScreen'>> = ({
  navigation,
}) => {
  const x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const [selectedTab, setSelectedTab] = React.useState(0);

  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const searchKey = useAppSelector(getSearchKey);

  const [sortField, setSortField] = useState<{
    field: string;
    direction: SortDirection;
  }>({
    field: '',
    direction: SortDirection.ASCENDING,
  });

  const appliedFilters = useAppSelector(getAppliedFilters);
  const sliderRef = React.useRef(null);
  const [schemesList, setSchemesList] = useState<Scheme[]>([]);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [pageNo, setPageNo] = useState({
    products: 1,
    schemes: 1,
  });

  const measurements = getSliderSelectedWidth(SAFE_MARGINS, 3);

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

  const toggleSort = (sortField: SortField) => {
    setSortField(sortField);
  };

  const { productsData } = useGetProductsList({
    fetchProducts,
    fetchProductsResponse,
    pageNo: pageNo.products,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
  });

  const { schemesData } = useGetSchemesList({
    fetchSchemes,
    fetchSchemesResponse,
    pageNo: pageNo.schemes,
    sortBy: sortField.field,
    sortDirection: sortField.direction,
  });
  // ref
  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = React.useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);

  const handleEndReached = (listType: string) => {
    if (listType === ListTypeEnum.PRODUCTS) {
      if (
        !_.isEmpty(fetchProductsResponse?.data) &&
        searchKey === '' &&
        Object.keys(appliedFilters)?.length === 0
      ) {
        setPageNo((prevState) => {
          return { ...prevState, products: pageNo.products + 1 };
        });
      }
    } else if (listType === ListTypeEnum.SCHEMES) {
      if (
        !_.isEmpty(fetchSchemesResponse?.data) &&
        searchKey === '' &&
        Object.keys(appliedFilters)?.length === 0
      ) {
        setPageNo((prevState) => {
          return { ...prevState, schemes: pageNo.schemes + 1 };
        });
      }
    }
  };

  // ToDo API-Cleanup
  useEffect(() => {
    dispatch(updateSearchKey(''));
    dispatch(clearAppliedFilter());
    setSortField({
      field: '',
      direction: SortDirection.ASCENDING,
    });
  }, [selectedTab, swap]);

  const onChangeTab = (index: number) => {
    setSelectedTab(index);
  };

  useEffect(() => {
    if (!fetchProductsResponse?.isLoading && fetchProductsResponse?.data) {
      if (
        searchKey !== '' ||
        pageNo.products === 1 ||
        Object.keys(appliedFilters)?.length !== 0
      ) {
        setProductsList(productsData);
      } else {
        setProductsList((prevData) => [...prevData, ...productsData]);
      }
    }
  }, [productsData]);

  useEffect(() => {
    if (!fetchSchemesResponse?.isLoading && fetchSchemesResponse?.data) {
      if (
        searchKey !== '' ||
        pageNo.schemes === 1 ||
        Object.keys(appliedFilters)?.length !== 0
      ) {
        setSchemesList(schemesData);
      } else {
        setSchemesList((prevData) => [...prevData, ...schemesData]);
      }
    }
  }, [schemesData]);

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
              dispatch(updateSearchKey(''));
              setPageNo({
                products: 1,
                schemes: 1,
              });
              setSwap(true);
            }}
            recentSearchType={
              selectedTab === 0
                ? RecentSearchTypes.PRODUCTS
                : RecentSearchTypes.SCHEMES
            }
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
            selectedTab={selectedTab}
          />
        )}
      </View>
      {swap ? (
        <ScrollCarousel
          ref={sliderRef}
          onScroll={(index) => {
            const selectedWidth = measurements.selectedWidth * index;
            x.value = withSpring(selectedWidth);
            onChangeTab(index);
          }}
        >
          <View key={1} style={{ width: ACTUAL_WIDTH }}>
            {productsList?.length === 0 && !fetchProductsResponse?.isLoading ? (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={"Sorry! We coundn't find any product"}
              />
            ) : (
              <FlatList
                data={productsList}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <ProductsInfoCard
                    onPress={(id) => {
                      navigation.navigate(
                        ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN,
                        { id: id }
                      );
                    }}
                    item={item}
                  />
                )}
                onEndReached={() => handleEndReached(ListTypeEnum.PRODUCTS)}
                onEndReachedThreshold={0.0001}
              />
            )}
            {fetchProductsResponse?.isLoading ? (
              <ActivityIndicator
                color={colors?.lightTheme?.grey75Opacity}
                size={'large'}
                style={[
                  globalStyles.flexColumnAlCenter,
                  globalStyles.posAbsolute,
                  globalStyles.posTop0,
                  globalStyles.posBottom0,
                  globalStyles.posLeft0,
                  globalStyles.posRight0,
                  globalStyles.transparentBG,
                  {
                    zIndex: 9999,
                  },
                ]}
              />
            ) : null}
          </View>

          <View key={2} style={{ width: ACTUAL_WIDTH }}>
            {schemesList?.length === 0 && !fetchSchemesResponse?.isLoading ? (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                headerText={"Sorry! We coundn't find any schemes"}
              />
            ) : (
              <FlatList
                data={schemesList}
                style={[globalStyles.mH12]}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                  <SchemesInfoCard
                    onPress={(id) => {
                      navigation.navigate(ZONOAPPROUTES.SCHEME_DETAILS_SCREEN, {
                        id: id,
                      });
                    }}
                    schemeItem={item}
                  />
                )}
                onEndReached={() => handleEndReached(ListTypeEnum.SCHEMES)}
                onEndReachedThreshold={0.0001}
              />
            )}
            {fetchSchemesResponse?.isLoading ? (
              <ActivityIndicator
                color={colors?.lightTheme?.grey75Opacity}
                size={'large'}
                style={[
                  globalStyles.flexColumnAlCenter,
                  globalStyles.posAbsolute,
                  globalStyles.posTop0,
                  globalStyles.posBottom0,
                  globalStyles.posLeft0,
                  globalStyles.posRight0,
                  globalStyles.transparentBG,
                  {
                    zIndex: 9999,
                  },
                ]}
              />
            ) : null}
          </View>
          <View style={{ width: ACTUAL_WIDTH }}>
            <SuggestedProductsView
              navigateToOrder={() =>
                // @ts-ignore
                navigation.navigate(ZONOAPPROUTES.BOTTOM_NAVIGATION_STACK, {
                  screen: ZONOAPPROUTES.CART_SCREEN,
                })
              }
            />
          </View>
        </ScrollCarousel>
      ) : selectedTab === 0 ? (
        <SearchView<ProductVariants>
          recentSearchType={RecentSearchTypes.PRODUCTS}
          searchedResponseItems={productsList}
          isLoading={fetchProductsResponse?.isLoading}
          searchListElement={(item) => (
            <ProductsInfoCard
              onPress={(id) => {
                navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN, {
                  id: id,
                });
              }}
              item={item}
            />
          )}
        />
      ) : (
        <SearchView<Scheme>
          recentSearchType={RecentSearchTypes.SCHEMES}
          searchedResponseItems={schemesList}
          isLoading={fetchSchemesResponse?.isLoading}
          searchListElement={(item) => (
            <SchemesInfoCard
              onPress={(id) => {
                navigation.navigate(ZONOAPPROUTES.SCHEME_DETAILS_SCREEN);
              }}
              schemeItem={item}
            />
          )}
        />
      )}
      <RNSmartFilter
        ref={bottomSheetModalRef}
        stringInputItemOptions={[StringInputItemOptions.skuCode]}
        listInputItemOptions={
          selectedTab === 0
            ? [
                ListInputItemOptions.status,
                ListInputItemOptions.divisions,
                ListInputItemOptions.collections,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.stockLevel,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ]
            : [
                ListInputItemOptions.divisions,
                ListInputItemOptions.cfaInventory,
                ListInputItemOptions.schemeType,
              ]
        }
        sortFilters={
          selectedTab === 0
            ? [ptsProductsFilter]
            : [ptsSchemesFilter, discountSchemesFilter, freeQtySchemesFilter]
        }
        toggleSort={toggleSort}
      />
    </SafeAreaView>
  );
};
