/* eslint-disable prefer-const */
import React, { useCallback, useEffect, useState } from 'react';
import { CartStackNavProps } from '../../navigation';
import { View } from 'react-native';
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
  getActivePOOrderLines,
  getAppliedFilters,
  getPaginationKey,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedCustomerDetails,
  POLineData,
  Products,
  ProductVariants,
  StringInputItemOptions,
  useAppSelector,
  useGetProductsListMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useFocusEffect } from '@react-navigation/native';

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
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();

  const [activeResponse, setActiveResponse] = useState<Products>();
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isOpen, setIsOpen] = React.useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [toast, setToast] = useState(false);
  const [skuCode, setSkuCode] = useState('');
  const [compositionKey, setCompositionKey] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const sliderRef = React.useRef(null);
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

  const setResponse = (res) => {
    if (res?.data && res?.data?.products) {
      let temp: ProductVariants[] = [];
      res?.data?.products.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      const productVariantData = temp;
      const stateList = _.isArray(res?.data?.products)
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
      setProductsData(data);
      setActiveResponse(res?.data);
    }
  };

  useEffect(() => {
    setResponse(productsResponse);
  }, [productsResponse]);

  const getProducts = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    let composition = '';
    if (appliedFilters) {
      composition = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.composition]
        : '';
      setCompositionKey(composition);
      const skuCode = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        : '';
      setSkuCode(skuCode);
    }
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedStatus: any;
      let selectedCollections: any;
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedSchemes: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCollections = selectedFilters.find((x) => x[0] === 'Category');
      const findInventories = selectedFilters.find(
        (x) => x[0] === 'CFA Inventory'
      );
      const findStocks = selectedFilters.find((x) => x[0] === 'Stock Level');
      const findSchemes = selectedFilters.find((x) => x[0] === 'Scheme Type');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedCFAs = !_.isUndefined(findCFA) ? findCFA[1] : [];
      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedCollections = !_.isUndefined(findCollections)
        ? findCollections[1]
        : [];
      selectedInventories = !_.isUndefined(findInventories)
        ? findInventories[1]
        : [];
      selectedStocks = !_.isUndefined(findStocks) ? findStocks[1] : [];
      selectedSchemes = !_.isUndefined(findSchemes) ? findSchemes[1] : [];
      selectedFilters
        ?.filter(
          (x) =>
            x[0] !== 'Divisions' &&
            'Status ' &&
            'Category' &&
            'CFA Inventory' &&
            'Stock Level' &&
            'CFAs'
        )
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const collections = selectedCollections
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCollections = collections?.map((x) => x?.toString());

      const filterResult = {
        statusFilter: selectedStatus
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        inventoryFilter: selectedInventories
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        stockFilter: selectedStocks
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        divisionIds: selectedDivisions
          ?.filter((x) => x.selected)
          .map((x) => x.id),
        cfaIds: selectedCFAs?.filter((x) => x.selected).map((x) => x.id),
        schemeType: selectedSchemes
          ?.filter((x) => x.selected)
          .map((x) => {
            if (x.value === 'Free Product') {
              return 'buy_x_get_y_free';
            } else {
              return 'product_discount';
            }
          }),

        collectionIds: finalCollections,
      };
      getData(filterResult, composition);
    } else {
      getData(
        {
          inventoryFilter: '',
          stockFilter: '',
          divisionIds: [],
          cfaIds: [],
          statusFilter: '',
          collectionIds: [],
        },
        composition
      );
    }
  };

  const getData = (
    filter: {
      inventoryFilter: string;
      stockFilter: string;
      divisionIds: string[];
      cfaIds?: string[];
      statusFilter: string;
      collectionIds: string[];
    },
    composition: string
  ) => {
    const checkNewFilters =
      filter?.inventoryFilter === '' &&
      filter?.stockFilter === '' &&
      composition == '';
    if (checkNewFilters) {
      fetchProducts({
        workspaceId: '3843ba39-b30b-441f-a9b5-dae37e69a8f8',
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
          customerId: '974389d7-e744-4945-bd6b-e758ae4e2bf6',
        },
        body: {
          searchKey: searchKey,
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          skuCode: skuCode,
          sortDirection: sortDirection,
          sortBy: sortBy,
          ...filter,
        },
        dispatchFilter:
          _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
      });
    } else {
      setProductsData([]);
    }
  };

  useFocusEffect(
    useCallback(
      () => {
        getProducts();
      },
      [
        // selectedPrincipal,
        // pageNo,
        // appliedFilters,
        // pageSize,
        // skuCode,
        // sortBy,
        // sortDirection,
      ]
    )
  );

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
            <FlatList
              data={productsData}
              style={[globalStyles.mH12]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <ProductsInfoCard
                  onPress={() => {
                    navigation.navigate(ZONOAPPROUTES.PRODUCT_DETAILS_SCREEN);
                  }}
                  item={item.id}
                />
              )}
            />
          </View>

          <View style={{ width: ACTUAL_WIDTH }}>
            <FlatList
              data={[1, 2, 3]}
              style={[globalStyles.mH12]}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => <SchemesInfoCard item={item} />}
            />
          </View>
        </ScrollCarousel>
      ) : (
        <SearchView recentSearches={RECENT_SEARCHES} />
      )}
    </SafeAreaView>
  );
};
