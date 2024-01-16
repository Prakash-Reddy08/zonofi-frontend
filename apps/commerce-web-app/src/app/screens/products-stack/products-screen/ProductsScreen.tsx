import {
  Button,
  colors,
  highlight,
  LinearGradientCard,
  LoadingSpinner,
  ThemeContext,
  KeyboardItemMetaData,
  TableSkeleton,
  ComingSoon,
  getConfigValue,
  Environment,
  CustomSvg,
  AllInclusiveDrawer,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import _, { isNumber } from 'lodash';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getAppliedFilters,
  ProductVariants,
  useAppSelector,
  useGetProductsListMutation,
  ListInputItemOptions,
  StringInputItemOptions,
  getPaginationKey,
  updatePaginationKey,
  useUpdateActiveOrderItemMutation,
  getActivePOOrderLines,
  POLineData,
  getSelectedCustomerDetails,
  Products,
  updateSearchActive,
  clearAppliedFilter,
  getConfigByDrawerKey,
  ProductFormDetails,
} from '@zonofi/seller-rtk-store';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import {
  ProductsList,
  ProductDetailsDrawer,
  ProductSearchCard,
  RecommendedProducts,
  AddProductFormDrawer,
} from '@zonofi/commerce-masters-stack';
import Icon from 'react-native-easy-icon';
import {
  UseTableConfigSelector,
  useDrawer,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { useLocation } from 'react-router-dom';
import { PaymentsHelpSection } from 'libs/seller/components/src/lib/DayBook/PaymentHelpSection/PaymentsHelpSection';

export const ProductsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const pagination = useAppSelector(getPaginationKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const location = useLocation();
  const salesView = selectedPrincipal?.type === 'S';
  const cfaView = selectedPrincipal.isCfa;
  const userType = useGetLoggedInUserType();
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [activeResponse, setActiveResponse] = useState<Products>();
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isOpenDeatilsDrawer, setIsOpenDeatilsDrawer] = useState(false);
  const [isOpenDrawer, setIsOpenDrawer] = useState<{
    open: boolean;
    type: 'edit' | 'details' | 'new';
  }>({
    open: false,
    type: 'new',
  });
  const [selectedEditProduct, setSelectedEditProduct] = useState<number>(-1);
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
  const [selectedTab, setSelectedTab] = useState(
    location.state?.selectedTab ?? 0
  );
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  const tabs =
    userType !== 'distributor' || isZonoDigital
      ? ['All']
      : ['All', 'Recommended'];
  const productsConfig = UseTableConfigSelector('Products');

  const columnConfig = useMemo(() => {
    if (!isZonoDigital && userType === 'principal') {
      const { action, ...rest } = productsConfig;
      return rest;
    } else {
      return productsConfig;
    }
  }, [isZonoDigital]);

  //Recommended Products Variables
  const [endRecordRecProducts, setEndRecordRecProducts] = useState(0);
  const [startRecordRecProducts, setStartRecordRecProducts] = useState(0);
  const [totalRecordsRecProducts, setTotalRecordsRecProducts] = useState(0);
  const [recPageNo, setRecPageNo] = useState(1);
  const [recPageSize, setRecPageSize] = useState(10);

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    if (selectedTab === 0) {
      setPageSize(pageSize);
      setPageNo(1);
    } else {
      setRecPageSize(pageSize);
      setRecPageNo(1);
    }
  };

  const postAddToCartItems = () => {
    postCart({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: selectedRows.map((row) => ({
          productVariantId: row?.id,
          quantity: row?.minOrderQty,
        })),
      },
    });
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
      composition === '';
    if (checkNewFilters) {
      salesView
        ? fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: {
              pageNo: pageNo,
              pageSize: pageSize,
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
          })
        : fetchProducts({
            workspaceId: selectedPrincipal?.sellerId,
            params: {
              pageNo: pageNo,
              pageSize: pageSize,
              customerId: selectedPrincipal?.inviteId,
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

  const getProducts = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    let composition = '';
    if (appliedFilters) {
      composition = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.composition] ||
          ''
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
      let selectedStatus: any = [];
      let selectedCollections: any = [];
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedSchemes: any[] = [];
      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCollections = selectedFilters.find(
        (x) => x[0] === 'Collections'
      );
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

  useEffect(() => {
    if (selectedTab === 0 && _.isEmpty(searchKey)) {
      getProducts();
    }
  }, [
    selectedPrincipal.sellerId,
    pageNo,
    Object.keys(appliedFilters)?.length && appliedFilters,
    pageSize,
    skuCode,
    sortBy,
    sortDirection,
    selectedTab,
    searchKey,
  ]);

  useEffect(() => {
    setSelectedIds([]);
    setSelectedRows([]);
  }, [pageNo]);

  const getProductSearch = (eventType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        customerId: selectedPrincipal?.inviteId,
        pageSize: pageSize,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCFAs: true,
      },
    };
    if (eventType === 'searchTerm') {
      productSearch(params);
    } else {
      fetchProducts(params);
    }
  };

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  const handleKeyEnter = () => {
    setShowSearchCard(false);
    dispatch(updateSearchActive(false));
    getProductSearch('keyEnter');
  };

  useEffect(() => {
    if (selectedTab === 0 && searchKey) {
      setShowSearchCard(true);
      salesView
        ? searchKey
          ? getProductSearch('searchTerm')
          : productSearch({
              workspaceId: selectedPrincipal?.sellerId,
              params: { pageSize: pageSize },
              body: {
                searchKey: searchKey,
                includeFacets: true,
                includeDivisions: true,
                includeCollections: true,
                includeCfas: true,
              },
            })
        : productSearch({
            workspaceId: selectedPrincipal?.sellerId,
            params: {
              customerId: selectedPrincipal?.inviteId,
              pageSize: pageSize,
            },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCollections: true,
              includeCfas: true,
            },
          });
    }
  }, [searchKey]);

  useEffect(() => {
    setPageNo(1);
  }, [appliedFilters, pageSize]);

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

    const tempSelectedIds = selectedIds.filter((productVariantId) => {
      const productInCart = orderLines.find(
        (x: POLineData) =>
          x?.productVariantId === productVariantId ||
          x?.product?.productVariantId === productVariantId
      )?.quantity;

      return !productInCart;
    });

    const tempSelectedRows = selectedRows.filter((row) =>
      tempSelectedIds.includes(row.id)
    );

    setSelectedIds(tempSelectedIds);
    setSelectedRows(tempSelectedRows);
  }, [productsResponse, orderLines]);

  useEffect(() => {
    selectedIds.length > 0 ? setToast(true) : setToast(false);
  }, [selectedIds]);

  useEffect(() => {
    if (productsResponse?.data?.total !== 0) {
      setFilterEmpty(false);
    } else {
      setFilterEmpty(true);
    }
  }, [productsResponse, appliedFilters]);

  useEffect(() => {
    if (!cartResponse?.isLoading) {
      setToast(false);
      setSelectedIds([]);
      setSelectedRows([]);
    }
  }, [cartResponse]);

  useEffect(() => {
    if (selectedTab === 1) {
      dispatch(clearAppliedFilter());
    }
  }, [selectedTab]);

  useEffect(() => {
    if (isNumber(location.state?.selectedTab)) {
      setSelectedTab(location.state?.selectedTab);
    }
  }, [location.state]);

  const isProdEnv = getConfigValue('APP_ENV') === 'PROD';

  const renderSearchCard = (
    item: any,
    searchKey: string,
    keyboardItemMetaData?: KeyboardItemMetaData
  ) => {
    return (
      <ProductSearchCard
        name={highlight(item?.productVariants[0]?.name, searchKey)}
        sku={highlight(item?.productVariants[0]?.sku, searchKey)}
        item={item?.productVariants[0]}
        pts={(item?.productVariants[0]?.price / 100 ?? 0)?.toFixed(2)}
        moq={item?.productVariants[0]?.minOrderQty}
        currentStock={item?.productVariants[0]?.stock}
        collections={[
          ...(item?.productVariants[0]?.promotions ?? []),
          ...(item?.productVariants[0]?.collections ?? []),
        ]}
        setSelectedId={setSelectedId}
        selectedId={item?.productVariants[0]?.id}
        setIsOpen={setIsOpenDeatilsDrawer}
        data={item?.productVariants[0]}
        enableDivider={true}
        keyboardItemMetaData={keyboardItemMetaData}
      />
    );
  };

  const onClickEdit = (selectedProductId: number) => {
    setSelectedEditProduct(selectedProductId);
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
  };

  const onOpenDrawer = (id: number) => {
    setIsOpenDeatilsDrawer(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setIsOpenDeatilsDrawer(false);
    setSelectedId(0);
  };

  const onCloseAddProductDrawer = (refreshList: boolean) => {
    setSelectedEditProduct(-1);
    setIsOpenDrawer({
      open: false,
      type: 'new',
    });
    if (refreshList) {
      getProducts();
    }
  };

  const [productDetails, setProductDetails] = useState<ProductFormDetails>({
    id: 0,
    productId: 0,
    productVariantId: 0,
    title: '',
    sku: '',
    description: '',
    upc: '',
    hsn: '',
    division: '',
    collection: '',
    pts: '',
    ptr: '',
    mrp: '',
    tax: '',
    uom: '',
    packSize: '',
    boxQty: '',
    currentStock: '',
    cfaInventory: '',
    sales: '',
    inventoryDays: '',
    sortOrder: '',
    minOrderQty: '',
    maxOrderQty: '',
    qtyMultiplier: '',
    expiry: '',
    conditions: '',
    zins: false,
    shelfLife: '',
    grossWeight: '',
    netWeight: '',
    volume: '',
  });

  const onChange = (
    e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>,
    name: string
  ) => {
    // setFormEdited(true);
    setProductDetails((prevState) => {
      return {
        ...prevState,
        [name]: e.target.value,
      };
    });
  };

  console.log('productDetails: ', productDetails);

  const drawerConfig = useAppSelector(getConfigByDrawerKey('ProductDrawer'));

  const drawer = useDrawer({
    drawerConfig,
    onChange,
    formDetails: productDetails,
  });

  const headerRight: HeaderFeatures[] =
    selectedTab === 1
      ? ['search']
      : cfaView
      ? ['search', 'filter', 'pagination']
      : ['search', 'filter', 'other', 'break', 'pagination'];

  return (
    <>
      <LinearGradientCard
        colors={Object.values(theme.table.linearGradient)}
        cardStyle={{
          flex: 1,
          borderRadius: 4,
          overflow: 'hidden',
          margin: 8,
          height: '100%',
        }}
      >
        <View style={{ paddingVertical: 8, paddingHorizontal: 12 }}>
          <CustomHeader
            left={['heading', userType === 'distributor' ? 'tabs' : null]}
            right={headerRight}
            heading={{ text: 'Products' }}
            pagination={{
              startRecord:
                selectedTab === 0
                  ? activeResponse?.startRecord ?? 0
                  : startRecordRecProducts,
              endRecord:
                selectedTab === 0
                  ? activeResponse?.endRecord ?? 0
                  : endRecordRecProducts,
              totalRecords:
                selectedTab === 0
                  ? activeResponse?.total ?? 0
                  : totalRecordsRecProducts,
              setPageNo: selectedTab === 0 ? setPageNo : setRecPageNo,
              pageNo: selectedTab === 0 ? pageNo : recPageNo,
              lastPage:
                selectedTab === 0
                  ? Math.ceil(activeResponse?.total / pageSize)
                  : Math.ceil(totalRecordsRecProducts / recPageSize),
              setPageSize: onSelectPage,
              pageSize: selectedTab === 0 ? pageSize : recPageSize,
            }}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
            }}
            filter={{
              stringInputItemOptions: [
                StringInputItemOptions.skuCode,
                // StringInputItemOptions.composition,
              ],
              listInputItemOptions: [
                ListInputItemOptions.activeStatus,
                ListInputItemOptions.divisions,
                // ListInputItemOptions.collections,
                // ListInputItemOptions.cfaInventory,
                // ListInputItemOptions.stockLevel,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ],
              sales: salesView || cfaView,
            }}
            search={{
              searchData:
                selectedTab === 0 ? productSearchResponse?.data?.products : [],
              handleKeyEnter: selectedTab === 0 ? handleKeyEnter : () => {},
              renderSearchCard: renderSearchCard,
              showSearchCard: selectedTab === 0 ? showSearchCard : false,
              isLoading: productSearchResponse?.isLoading,
              placeholderText: 'Search by Product Name, SKU Code',
              searchKeyboardHandler: true,
            }}
            iconViewColor={theme.table.linearGradient.primary}
            extraJSXElements={
              isZonoDigital && userType === 'principal'
                ? [
                    <Pressable
                      onPress={() =>
                        setIsOpenDrawer({
                          open: true,
                          type: 'new',
                        })
                      }
                      style={{
                        flexDirection: 'row',
                        paddingHorizontal: 15,
                        paddingVertical: 10,
                      }}
                    >
                      <CustomSvg
                        svg={SVGS.AddCircle}
                        colors={{
                          fill: colors.steelBlue.color,
                        }}
                      />
                      <Text
                        style={{
                          color: colors.steelBlue.color,
                          fontSize: 16,
                          marginLeft: 5,
                          ...theme.fontConfig.bold,
                        }}
                      >
                        Add Product
                      </Text>
                    </Pressable>,
                  ]
                : []
            }
          />
          <AppliedSmartFilterView />
        </View>
        <LinearGradientCard
          cardStyle={{
            borderRadius: 4,
            zIndex: -1,
            flex: 1,
          }}
        >
          {selectedTab === 0 ? (
            productsResponse?.isUninitialized || productsResponse?.isLoading ? (
              <View style={{ height: '83vh' }}>
                <TableSkeleton
                  // columnCount={Object?.keys(columnConfig)?.length}
                  columnCount={5}
                />
              </View>
            ) : productsData?.length > 0 &&
              productsResponse?.data?.total > 0 ? (
              <ProductsList
                data={productsData ?? []}
                onOpenDrawer={onOpenDrawer}
                selectedIds={selectedIds}
                setSelectedIds={setSelectedIds}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
                setSortBy={setSortBy}
                sortDirection={sortDirection}
                setSortDirection={setSortDirection}
                columnConfig={columnConfig}
                onClickEdit={onClickEdit}
              />
            ) : filterEmpty ? (
              <EmptyView
                minHeight={'85.5vh'}
                image={SVGS.NoProducts}
                header={'No products available.'}
                subHeader={
                  'Kindly contact your Principal or support team to enable product catalogue.'
                }
              />
            ) : (
              <EmptyView
                minHeight="85.5vh"
                image={SVGS.NoProducts}
                header={'No filtered products available.'}
                subHeader={
                  'Kindly contact your Principal or support team to enable product catalogue.'
                }
              />
            )
          ) : isProdEnv ? (
            <ComingSoon featureName="Recommended order" />
          ) : (
            <RecommendedProducts
              pageNo={recPageNo}
              pageSize={recPageSize}
              setEndRecord={setEndRecordRecProducts}
              setStartRecord={setStartRecordRecProducts}
              setTotalRecord={setTotalRecordsRecProducts}
              onOpenDrawer={onOpenDrawer}
            />
          )}
        </LinearGradientCard>
        {selectedTab === 0 && toast && (
          <CustomFooter
            left={
              <Text
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >{`${selectedIds.length} Products Selected`}</Text>
            }
            right={
              <Button
                variant={'gradient'}
                text={'Add to Cart'}
                onPress={postAddToCartItems}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  styles.buttonText,
                  { fontFamily: theme.fontConfig.semiBold.fontFamily },
                ]}
                style={styles.button}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={cartResponse?.isLoading}
              />
            }
          />
        )}
      </LinearGradientCard>
      <ProductDetailsDrawer
        open={isOpenDeatilsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
        showAddToCart={selectedTab !== 1}
      />
      {/* <AddProductFormDrawer
        open={isOpenAddProduct}
        closeDrawer={onCloseAddProductDrawer}
        productId={selectedEditProduct}
      /> */}
      <AllInclusiveDrawer
        open={isOpenDrawer?.open}
        closeDrawer={onCloseAddProductDrawer}
        type={isOpenDrawer?.type}
        isLoading={false}
        isError={false}
        btnIsLoading={false}
        btnText={'Save'}
        isBtnDisabled={false}
        onSubmit={() => {}}
        tabs={drawer.tabs}
      />
    </>
  );
};

const styles = StyleSheet.create({
  buttonText: {
    color: colors.white.color,
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    paddingVertical: 10,
    borderRadius: 10,
    paddingHorizontal: 15,
  },
  headerContainer: {
    marginVertical: 10,
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    fontSize: 22,
  },
});
