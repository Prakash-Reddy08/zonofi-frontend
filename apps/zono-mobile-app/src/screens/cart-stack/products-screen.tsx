import React, { useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { ActivityIndicator, View } from 'react-native';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  ProductsInfoCard,
  ProductsScreenHeader,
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
  POLineData,
  ProductVariants,
  Products,
  dispatch,
  getActivePOOrderLines,
  getSearchKey,
  updateSearchKey,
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
  let x = useSharedValue(0);
  const [swap, setSwap] = React.useState(true);
  const [selectedTab, setSelectedTab] = React.useState(0);
  const [fetchProducts, fetchProductsResponse] = useGetProductsListMutation();
  const [fetchSearchProducts, fetchSearchProductsResponse] =
    useGetProductsListMutation();
  const [fetchSchemes, fetchSchemesResponse] = useGetAllSchemesMutation();
  const [fetchSearchSchemes, fetchSearchSchemesResponse] =
    useGetAllSchemesMutation();
  const orderLines = useAppSelector(getActivePOOrderLines);

  const searchedKey = useAppSelector(getSearchKey);

  const sliderRef = React.useRef(null);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [fetchData, setFetchData] = useState(true);

  const [schemesData, setSchemesData] = useState<Scheme[]>([]);
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [sortDirection, setSortDirection] = useState('ASC');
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

  const makeAPICall = () => {
    if (selectedTab === 0) {
      fetchProducts({
        workspaceId:
          selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
          customerId:
            selectedPrincipal.inviteId ||
            '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
        },
        body: {
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          skuCode: skuCode,
          sortDirection: sortDirection,
          sortBy: sortBy,
        },
      });
    } else {
      const startDate = moment().subtract(30, 'days').toDate();
      const endDate = moment().toDate();

      // Todo - API-Cleanup
      if (fetchData) {
        fetchSchemes({
          principalWorkspaceId:
            selectedPrincipal.sellerId ||
            '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
          params: {
            pageNo: pageNo,
            pageSize: pageSize,
            skuCode: skuCode,
            sortDirection: sortBy ? sortDirection : '',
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
    }
  };

  const handleEndReached = () => {
    if (
      !_.isEmpty(fetchSchemesResponse?.data) ||
      !_.isEmpty(fetchProductsResponse?.data)
    ) {
      setPageNo(pageNo + 1);
      setFetchData(true);
      makeAPICall();
    } else {
      setFetchData(false);
    }
  };

  const extractProductVariants = (APIResponse) => {
    if (!APIResponse?.data?.isLoading) {
      console.log('extracting');
      let temp: ProductVariants[] = [];
      APIResponse?.data?.products?.map((item: any) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      console.log('APIResponse?.data?.products: ', APIResponse?.data?.products);

      const stateList = _.isArray(APIResponse?.data?.products)
        ? productVariantData
        : [];

      const data = stateList?.map((object) => {
        const productInCart =
          orderLines.find(
            (x: POLineData) =>
              x?.productVariantId === (object?.id || object?.productVariantId)
          )?.quantity || 0;
        return { ...object, id: object.id, productInCart };
      });
      return data;
    }
    return [];
  };

  // ToDo API-Cleanup
  useEffect(() => {
    makeAPICall();
  }, [selectedTab, swap]);

  useEffect(() => {
    if (!fetchProductsResponse?.isLoading && fetchProductsResponse?.data) {
      let data = extractProductVariants(fetchProductsResponse);
      setProductsData((prevData) => [...prevData, ...data]);
    }
  }, [fetchProductsResponse]);

  useEffect(() => {
    if (!fetchSchemesResponse?.isLoading && fetchSchemesResponse?.data) {
      setSchemesData((prevData) => [
        ...prevData,
        ...fetchSchemesResponse?.data?.promotions,
      ]);
    }
  }, [fetchSchemesResponse]);

  useEffect(() => {
    if (selectedTab === 0 && searchedKey !== '') {
      fetchSearchProducts({
        workspaceId:
          selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
        params: {
          pageNo: 1,
          pageSize: 20,
          customerId:
            selectedPrincipal.inviteId ||
            '63c8a2b7-3f35-4192-98b3-c1dbe5cf72a8',
        },
        body: {
          searchKey: searchedKey,
          includeFacets: true,
          includeDivisions: true,
          includeCollections: true,
        },
      });
    } else if (selectedTab === 1 && searchedKey !== '') {
      fetchSearchSchemes({
        principalWorkspaceId:
          selectedPrincipal.sellerId || '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
        params: {
          pageNo: 1,
          pageSize: 20,
          searchKey: searchedKey,
        },
      });
    }
  }, [searchedKey]);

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
              x.value = selectedTab;
              dispatch(updateSearchKey(''));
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
            {productsData?.length === 0 && fetchProductsResponse?.isLoading ? (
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
                    onPress={() => {
                      navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN);
                    }}
                    item={item}
                  />
                )}
                onEndReached={handleEndReached}
                onEndReachedThreshold={0.0001}
                ListFooterComponent={
                  fetchProductsResponse?.isLoading ? (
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

          <View style={{ width: ACTUAL_WIDTH }}>
            {schemesData?.length === 0 && fetchSchemesResponse?.isLoading ? (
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
                onEndReachedThreshold={0.0001}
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
        <SearchView
          recentSearches={RECENT_SEARCHES}
          searchedResponseItems={
            selectedTab === 0
              ? extractProductVariants(fetchSearchProductsResponse)
              : fetchSearchSchemesResponse?.data?.promotions
          }
          isLoading={
            selectedTab === 0
              ? fetchSearchProductsResponse?.isLoading
              : fetchSearchSchemesResponse?.isLoading
          }
          searchListElement={
            selectedTab === 0
              ? ({ item }) => (
                  <ProductsInfoCard
                    onPress={() => {
                      navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN);
                    }}
                    item={item}
                  />
                )
              : ({ item }) => <SchemesInfoCard schemeItem={item} />
          }
        />
      )}
    </SafeAreaView>
  );
};
