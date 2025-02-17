import {
  colors,
  highlight,
  KeyboardItemMetaData,
  Environment,
  CustomSvg,
  CustomPopUp,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import _, { isNumber } from 'lodash';
import {
  ColumnConfig,
  ListInputItemOptions,
  StringInputItemOptions,
  getSelectedFilterIds,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getAppliedFilters,
  ProductVariants,
  useAppSelector,
  useGetProductsListMutation,
  getPaginationKey,
  updatePaginationKey,
  useUpdateActiveOrderItemMutation,
  getActivePOOrderLines,
  POLineData,
  getSelectedCustomerDetails,
  Products,
  updateSearchActive,
  clearAppliedFilter,
  getNavigateFunctions,
  usePostProductDetailsMutation,
  getWorkspaceId,
  useGetLoggedInUserType,
  updateSearchKeyList,
  updateSearchKey,
  updateSearchActiveScreen,
  isOpenDrawerProps,
  useInitiateProductListDownloadMutation,
  showToast,
  ErrorVariants,
  getToken,
  GeneratedProductListEventResponse,
  useLazyDownloadGeneratedProductListQuery,
  getConfigByTableKey,
  ConfigModule,
  useLazyGetConfigDetailsQuery,
  CatalogueView,
  getUserId,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import { View, Text, Pressable } from 'react-native';
import {
  HeaderFeatures,
  ToastType,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import { ProductSearchCard } from '@zonofi/commerce-products-stack';
import Icon from 'react-native-easy-icon';
import {
  UseTableConfigSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
import { useLocation } from 'react-router-dom';
import { Hoverable } from 'react-native-web-hover';
import { getConfigValue } from '@zonofi/common';
import { fetchEventSource } from '@microsoft/fetch-event-source';
import EStyleSheet from 'react-native-extended-stylesheet';

interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

export const useProductScreen = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [getConfigAPI, getConfigAPIResponse] = useLazyGetConfigDetailsQuery();
  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [editOpenedFromList, setEditOpenedFromList] = React.useState(false);
  const [downloadCatalogListAPI, downloadCatalogListAPIResponse] =
    useInitiateProductListDownloadMutation();

  const [productDetailsAPI, productDetailsAPIResponse] =
    useGetProductsListMutation();
  const [disableEnableProduct, disableEnableProductResponse] =
    usePostProductDetailsMutation();

  const [downloadProductsListFile, downloadProductsListFileResponse] =
    useLazyDownloadGeneratedProductListQuery();

  const pagination = useAppSelector(getPaginationKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const location = useLocation();
  const salesView = selectedPrincipal?.type === 'S';
  const userType = useGetLoggedInUserType();
  const cfaView = selectedPrincipal.isCfa || userType === 'sales';

  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  const [popup, setPopup] = useState(false);
  const accessToken = useAppSelector(getToken);
  const userId = useAppSelector(getUserId);

  const [activeResponse, setActiveResponse] = useState<Products>();
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [showSearchCard, setShowSearchCard] = useState(true);
  const [isOpenDownloads, setIsOpenDownloads] = useState(false);
  const [isOpenDeatilsDrawer, setIsOpenDeatilsDrawer] = useState(false);
  const [isOpenDrawer, setIsOpenDrawer] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });
  const [selectedId, setSelectedId] = useState(0);
  const [selectedIds, setSelectedIds] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [toast, setToast] = useState(false);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });
  const [filtersSkuCode, setFilterSkuCode] = useState('');
  const [compositionKey, setCompositionKey] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [categoryEdit, setCategoryEdit] = useState(false);
  const [enableProducts, setEnableProducts] = useState(false);
  const [disableProducts, setDisableProducts] = useState(false);
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();
  const orderLines = useAppSelector(getActivePOOrderLines);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [selectedTab, setSelectedTab] = useState(
    location.state?.selectedTab ?? 0
  );
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;
  const [categoryActionType, setCategoryActionType] = useState<string>('');
  const loggedInUserType = useGetLoggedInUserType();
  const tabs = [
    { tabName: 'Products', tabIcon: '' },
    { tabName: 'Categories', tabIcon: '' },
  ];
  const productsConfig = UseTableConfigSelector('Products');
  const cfaProductsConfig = useAppSelector(getConfigByTableKey('cfaProducts'));
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  // const filterInputs = useAppSelector(getFilters);

  const isUserPermittedToCreateProducts = useGetIsUserPermitted([
    'product_write',
  ]);

  const principalProductsWithEdit = useAppSelector(
    getConfigByTableKey('principalProducts')
  );

  let tempColumnConfig = useMemo(() => {
    if (
      userType === 'principal' &&
      (categoryEdit || enableProducts || disableProducts)
    ) {
      const modifiedConfig: Record<any, ColumnConfig> = {
        ...productsConfig,
        skuCode: {
          ...productsConfig.skuCode,
          isCheckboxField: true,
          field: 'checkboxNavigate',
        },
        productWithImage: {
          ...productsConfig.productWithImage,
          isCheckboxField: true,
        },
      };
      return modifiedConfig;
    } else if (
      loggedInUserType !== 'distributor' &&
      isUserPermittedToCreateProducts
    ) {
      return principalProductsWithEdit;
    } else if (loggedInUserType === 'sales') {
      return cfaProductsConfig;
    } else {
      return productsConfig;
    }
  }, [categoryEdit, enableProducts, disableProducts]);

  const showImage = useMemo(() => {
    if (getConfigAPIResponse?.isSuccess && getConfigAPIResponse?.data) {
      if (
        getConfigAPIResponse?.data?.config?.catalogueView &&
        getConfigAPIResponse?.data?.config?.catalogueView !==
          CatalogueView.ListView
      ) {
        return true;
      }
    }
    return false;
  }, [getConfigAPIResponse]);

  const columnConfig: Record<any, ColumnConfig> = useMemo(() => {
    if (showImage) {
      const { skuCode, productTitle, categories, ...rest } = tempColumnConfig;
      return rest;
    } else {
      const { productWithImage, ...rest } = tempColumnConfig;
      return rest;
    }
  }, [showImage, tempColumnConfig]);

  const isLoading = useMemo(() => {
    return (
      productsResponse?.isUninitialized ||
      productsResponse?.isLoading ||
      getConfigAPIResponse?.isFetching ||
      getConfigAPIResponse?.isLoading
    );
  }, [
    productsResponse,
    productsResponse,
    getConfigAPIResponse,
    getConfigAPIResponse,
  ]);

  console.log(
    'isLoading: ',
    isLoading,
    productsResponse?.isLoading,
    productSearchResponse?.isLoading,
    // productDetailsAPIResponse?.isLoading,
    getConfigAPIResponse?.isFetching,
    getConfigAPIResponse?.isLoading
  );

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const postAddToCartItems = () => {
    postCart({
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      body: {
        source: 'manual',
        customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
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
      categoryCodes: string[];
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
            workspaceId: selectedPrincipal?.sellerId || workspaceId,
            params: {
              pageNo: pageNo,
              pageSize: pageSize,
            },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCfas: true,
              includeCategoryCodesList: true,
              skuCode: filtersSkuCode,
              sortDirection: sortDirection,
              sortBy: sortBy,
              ...filter,
            },
            dispatchFilter:
              _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
          })
        : fetchProducts({
            workspaceId: selectedPrincipal?.sellerId || workspaceId,
            params: {
              pageNo: pageNo,
              pageSize: pageSize,
              customerId: selectedPrincipal?.inviteId,
            },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCategoryCodesList: true,
              includeCfas: true,
              skuCode: filtersSkuCode,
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
      setFilterSkuCode(skuCode);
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
      const findCFA = selectedFilters.find((x) => x[0] === "CFA's");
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
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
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
          categoryCodes: [],
          statusFilter: '',
          collectionIds: [],
        },
        composition
      );
    }
  };

  useEffect(() => {
    console.log(selectedPrincipal?.sellerId, 'selectedPrincipal?.sellerId');

    if (selectedTab === 0 && _.isEmpty(searchKey)) {
      getProducts();
    }
  }, [
    selectedPrincipal.sellerId,
    pageNo,
    Object.keys(appliedFilters)?.length && appliedFilters,
    pageSize,
    filtersSkuCode,
    sortBy,
    sortDirection,
    selectedTab,
    searchKey,
  ]);

  useEffect(() => {
    setSelectedRows([]);
  }, [pageNo]);

  const getProductSearch = (eventType: string) => {
    const params = {
      workspaceId: selectedPrincipal?.sellerId || workspaceId,
      params: {
        customerId: selectedPrincipal?.inviteId,
        pageSize: pageSize,
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        includeDivisions: true,
        includeCollections: true,
        includeCategoryCodesList: true,
        includeCFAs: true,
      },
    };
    if (eventType === 'searchTerm') {
      productSearch(params);
    } else {
      fetchProducts(params);
    }
  };

  const goToUploadProduct = () => {
    return navigateFunctions.navigateToUploadProducts();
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
              workspaceId: selectedPrincipal?.sellerId || workspaceId,
              params: { pageSize: pageSize },
              body: {
                searchKey: searchKey,
                includeFacets: true,
                includeDivisions: true,
                includeCategoryCodesList: true,
                includeCollections: true,
                includeCfas: true,
              },
            })
        : productSearch({
            workspaceId: selectedPrincipal?.sellerId || workspaceId,
            params: {
              customerId: selectedPrincipal?.inviteId,
              pageSize: pageSize,
            },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCollections: true,
              includeCategoryCodesList: true,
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

  useEffect(() => {
    if (disableEnableProductResponse.isSuccess) {
      setEnableProducts(false);
      setDisableProducts(false);
      setTimeout(() => {
        getProducts();
      }, 500);
    }
  }, [disableEnableProductResponse]);

  const selectedFilters =
    (appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem)) ||
    [];
  const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
  const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];

  const downloadProductList = () => {
    downloadCatalogListAPI({
      workspaceId: workspaceId,
      body: {
        searchKey: '',
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryCodesList: true,
        skuCode: filtersSkuCode,
        sortDirection: 'ASC',
        sortBy: '',
        inventoryFilter: '',
        stockFilter: '',
        divisionIds: [],
        schemeType: getSelectedIds(ListInputItemOptions.schemeType),
        cfaIds: [],
        categoryCodes: [],
        statusFilter: '',
        collectionIds: [],
      },
    });
    setPopup(false);
  };

  const onDownloadClick = () => {
    downloadCatalogListAPI({
      workspaceId: workspaceId,
      body: {
        searchKey: '',
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryCodesList: true,
        skuCode: filtersSkuCode,
        sortDirection: '',
        sortBy: '',
        inventoryFilter: '',
        stockFilter: '',
        schemeType: getSelectedIds(ListInputItemOptions.schemeType),
        divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        cfaIds: getSelectedIds(ListInputItemOptions.cfa),
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
        statusFilter: selectedStatus
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        collectionIds: [],
      },
    });
  };

  const onClickEdit = (selectedProductId: number) => {
    setIsOpenDrawer({
      open: true,
      type: 'edit',
    });
    setSelectedId(selectedProductId);
    setEditOpenedFromList(true);
    productDetailsAPI({
      workspaceId: selectedPrincipal.sellerId || workspaceId,
      body: {
        includeFacets: true,
        includeDivisions: true,
        includeCategoryCodesList: true,
        includeCfas: true,
        productVariantId: selectedProductId,
      },
      params: {
        pageNo: 1,
        pageSize: 10,
        customerId: selectedPrincipal?.inviteId,
      },
    });
  };

  const onClickDisableEnable = (selectedProductVariantId: number) => {
    const selectedProduct = productsResponse?.data?.products?.find(
      (product) => {
        return (
          product?.productVariants[0]?.productVariantId ===
          selectedProductVariantId
        );
      }
    );
    disableEnableProduct({
      workspaceId,
      body: {
        parentSku: selectedProduct?.productVariants?.[0]?.sku,
        name: selectedProduct?.productVariants?.[0]?.name,
        productVariants: [
          {
            ...selectedProduct?.productVariants?.[0],
            assets: undefined,
            quantity: Number(
              selectedProduct?.productVariants?.[0]?.quantity ?? 0
            ),
            enabled: !selectedProduct?.productVariants?.[0]?.enabled,
          },
        ],
        customFields: {},
        productAttributes: [],
      },
    });
  };

  const disableOrEnableMultipleProducts = () => {
    const selectedProducts = productsResponse?.data?.products?.filter(
      (product) => selectedIds.includes(product.id)
    );
    const selectedProductVariants = selectedProducts.map((product) => {
      const productVariant = product.productVariants[0];
      return {
        ...productVariant,
        assets: undefined,
        quantity: Number(productVariant?.quantity ?? 0),
        enabled: !productVariant.enabled,
      };
    });
    disableEnableProduct({
      workspaceId,
      body: {
        parentSku: selectedProducts[0]?.productVariants[0]?.sku,
        name: selectedProducts[0]?.productVariants[0]?.name,
        productVariants: selectedProductVariants,
        customFields: {},
        productAttributes: [],
      },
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

  const headerRight: HeaderFeatures[] =
    selectedTab === 1
      ? ['search']
      : cfaView
      ? ['search', 'filter', , 'other', 'break', 'pagination']
      : ['search', 'filter', 'download', 'other', 'break', 'pagination'];

  // on component unmount
  useEffect(() => {
    return () => {
      dispatch(updateSearchKeyList([]));
      dispatch(updateSearchKey(''));
      dispatch(updateSearchActive(false));
      dispatch(updateSearchActiveScreen(''));
    };
  }, [selectedTab]);

  useEffect(() => {
    if (downloadCatalogListAPIResponse?.isSuccess) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: downloadCatalogListAPIResponse?.data?.message,
        title: 'Product download has been initiated!',
      });
      setTimeout(() => {
        setToastMsg({
          toast: false,
          toastType: ToastType.WARNING,
          title: '',
          msg: '',
        });
      }, 3000);
    } else if (
      downloadCatalogListAPIResponse?.isError &&
      downloadCatalogListAPIResponse?.error
    ) {
      dispatch(
        showToast({
          canDisplay: true,
          message: (downloadCatalogListAPIResponse?.error as any)?.error,
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [downloadCatalogListAPIResponse]);

  useEffect(() => {
    console.log('useEffect running');
    let ctrl = new AbortController();
    const fetchData = async () => {
      try {
        await fetchEventSource(
          getConfigValue('API_ENDPOINT') +
            'communication-v2/api/sse/listen?sellerWorkspaceId=' +
            workspaceId +
            '&userId=' +
            userId,
          {
            headers: {
              Accept: 'text/event-stream',
              Authorization: 'Bearer ' + accessToken,
            },
            signal: ctrl.signal,
            onopen: async (res) => {
              console.log('connection established');
              console.log('res: ', res);
              const contentType = res.headers.get('content-type');
              console.log('contentType: ', contentType);
              if (!contentType && !contentType?.includes('text/event-stream')) {
                console.log('Content type is not event stream');
                console.log('aborting connection');
                ctrl.abort();
              }
            },
            onmessage(event) {
              console.log('received event');
              console.log('event: ', event);
              if (event?.data !== '') {
                const eventResponse: GeneratedProductListEventResponse =
                  JSON.parse(event?.data);
                const eventData = eventResponse?.data;
                console.log('eventData: ', eventData?.signedUrl?.signedURL);
                setToastMsg({
                  toast: true,
                  toastType: ToastType.SUCCESS,
                  msg: '',
                  title: 'Product list file is ready to download!',
                  extraComponents: (
                    <div
                      style={{
                        display: 'flex',
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          cursor: 'pointer',
                          color: '#33a7e8',
                          fontSize: 13,
                          ...theme.fontConfig.regular,
                        }}
                        onClick={() => setIsOpenDownloads(true)}
                      >
                        View Downloads
                      </span>
                      {/* <span
                        style={{
                          cursor: 'pointer',
                          color: '#33a7e8',
                          fontSize: 13,
                          ...theme.fontConfig.regular,
                        }}
                        onClick={() => {
                          downloadProductsListFile({
                            workspaceId,
                            key: eventData?.signedUrl?.signedURL,
                          });
                        }}
                      >
                        {downloadProductsListFileResponse?.isFetching
                          ? 'Downloading...'
                          : 'Download File'}
                      </span> */}
                    </div>
                  ),
                });
              }
            },
            onclose() {
              console.log('Connection closed by the server');
              console.log('aborting connection');
              ctrl.abort();
              // New instance of ctrl will discard the earlier connection completely
              ctrl = new AbortController();
            },
            onerror(err) {
              console.log('onerror triggered');
              console.log('err', err);
              throw new Error(err);
            },
          }
        );
      } catch (error) {
        console.log('error: ', error);
        console.log('aborting connection');
        ctrl.abort();
        // New instance of ctrl will discard the earlier connection completely
        ctrl = new AbortController();
        // fetchData();
      }
    };

    if (
      (loggedInUserType === 'cfa' || loggedInUserType === 'principal') &&
      downloadCatalogListAPIResponse?.isSuccess &&
      downloadCatalogListAPIResponse?.data?.message
    ) {
      fetchData();
    }

    return () => {
      console.log('aborting connection');
      ctrl.abort();
    };
  }, [downloadCatalogListAPIResponse]);

  useEffect(() => {
    console.log('config API is being called');
    getConfigAPI({
      workspaceId: workspaceId,
      module: ConfigModule.CATALOGUE,
      rollback: false,
    });
  }, []);

  useEffect(() => {
    setSelectedIds([]);
  }, [enableProducts, disableProducts]);
  return {
    selectedTab,
    setSelectedTab,
    tabs,
    userType,
    loggedInUserType,
    headerRight,
    activeResponse,
    setPageNo,
    pageNo,
    pageSize,
    onSelectPage,
    salesView,
    cfaView,
    productSearchResponse,
    handleKeyEnter,
    showSearchCard,
    isZonoDigital,
    isUserPermittedToCreateProducts,
    productsResponse,
    isLoading,
    productsData,
    onOpenDrawer,
    categoryEdit,
    selectedIds,
    setSelectedIds,
    selectedRows,
    setSelectedRows,
    setSortBy,
    sortDirection,
    setSortDirection,
    categoryActionType,
    columnConfig,
    onClickEdit,
    onClickDisableEnable,
    filterEmpty,
    getProducts,
    setCategoryEdit,
    setToastMsg,
    toastMsg,
    postAddToCartItems,
    cartResponse,
    isOpenDeatilsDrawer,
    onCloseDrawer,
    selectedId,
    isOpenDrawer,
    setIsOpenDrawer,
    productDetailsAPIResponse,
    editOpenedFromList,
    isOpenDownloads,
    setIsOpenDownloads,
    toast,
    setEditOpenedFromList,
    setIsOpenDeatilsDrawer,
    popup,
    setPopup,
    goToUploadProduct,
    setCategoryActionType,
    downloadProductList,
    onDownloadClick,
    setSelectedId,
    setEnableProducts,
    setDisableProducts,
    enableProducts,
    disableProducts,
    disableOrEnableMultipleProducts,
    disableEnableProductResponse,
  };
};

const styles = EStyleSheet.create({
  listItem: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    cursor: 'pointer',
    alignItems: 'center',
    flexDirection: 'row',
  },
  listText: {
    paddingLeft: 8,
    fontSize: 16,
  },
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
  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: 38,
    width: 135,
    borderWidth: 1,
    borderRadius: 4,
    borderStyle: 'solid',
  },
});
