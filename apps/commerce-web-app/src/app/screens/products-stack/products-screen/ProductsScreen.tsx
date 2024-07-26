import {
  Button,
  colors,
  highlight,
  LinearGradientCard,
  ThemeContext,
  KeyboardItemMetaData,
  TableSkeleton,
  Environment,
  CustomSvg,
  CustomPopUp,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import _, { isNumber } from 'lodash';
import { CategoryScreen } from '../../sales-settings-stack';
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
  getFilters,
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
  getUserData,
  getConfigByTableKey,
} from '@zonofi/seller-rtk-store';
import { CustomFooter, EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { View, Text, Pressable } from 'react-native';
import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
  Toast,
  ToastType,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  ProductsList,
  ProductDetailsDrawer,
  ProductSearchCard,
  ProductAddDrawer,
  ProductCategoryMap,
  DownloadProductsDrawer,
} from '@zonofi/commerce-products-stack';
import Icon from 'react-native-easy-icon';
import {
  UseTableConfigSelector,
  useGetIsUserPermitted,
} from '@zonofi/seller-utilities';
import { useLocation } from 'react-router-dom';
import { Hoverable } from 'react-native-web-hover';
import EStyleSheet from 'react-native-extended-stylesheet';
import { getConfigValue } from '@zonofi/common';
import { fetchEventSource } from '@microsoft/fetch-event-source';

interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

export const ProductsScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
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
  const userId = useAppSelector(getUserData).id;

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
  const [skuCode, setSkuCode] = useState('');
  const [compositionKey, setCompositionKey] = useState('');
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const [filterEmpty, setFilterEmpty] = useState(false);
  const [categoryEdit, setCategoryEdit] = useState(false);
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
  
  const principalProductsWithEdit = useAppSelector(getConfigByTableKey('principalProducts'))

   const columnConfig = useMemo(() => {
     if (userType === 'principal' && categoryEdit) {
       const modifiedConfig: Record<any, ColumnConfig> = {
         ...productsConfig,
         skuCode: {
           ...productsConfig.skuCode,
           isCheckboxField: true,
           field: 'checkboxNavigate',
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
   }, [categoryEdit]);

   const onSelectPage = (pageSize: number) => {
     dispatch(updatePaginationKey(pageSize));
     setPageSize(pageSize);
     setPageNo(1);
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
               includeCategoryCodesList: true,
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
               includeCategoryCodesList: true,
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
         ? appliedFilters?.stringInputItem[
             StringInputItemOptions.composition
           ] || ''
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

   const createProductDropdown = () => {
     return (
       <Hoverable>
         {({ hovered }) => (
           <CustomPopUp
             open={popup}
             onOpen={() => setPopup(true)}
             onClose={() => setPopup(false)}
             icon={
               <View
                 style={[
                   styles.buttonStyle,
                   {
                     width: 140,
                     backgroundColor:
                       hovered || popup ? '#e8f4fb' : 'transparent',
                     borderColor: hovered || popup ? '#78c4ef' : 'transparent',
                   },
                 ]}
               >
                 <View
                   style={{
                     backgroundColor: '#33A7E8',
                     borderRadius: 15,
                     flexDirection: 'row',
                     justifyContent: 'center',
                     alignItems: 'flex-end',
                     marginRight: 4,
                     paddingBottom: 0.3,
                     height: 18,
                     width: 18,
                   }}
                 >
                   <span style={{ color: '#fff' }}>+</span>
                 </View>
                 <Text
                   style={{
                     color: '#33A7E8',
                     fontFamily: theme.fontConfig.medium.fontFamily,
                     fontSize: 16,
                     marginBottom: 3,
                   }}
                 >
                   Add Products
                 </Text>
               </View>
             }
             iconStyles={{
               padding: 10,
               marginHorizontal: 2,
               marginVertical: 4,
               fontFamily: theme.fontConfig.bold.fontFamily,
               color: colors.steelBlue.color,
               cursor: 'pointer',
               flexDirection: 'row',
               alignItems: 'baseline',
               justifyContent: 'space-between',
               borderRadius: 4,
               backgroundColor: 'inherit',
             }}
             event="click"
             arrow={false}
             position={['bottom left', 'bottom right']}
             content={
               <View
                 style={{
                   backgroundColor: theme.dropDown.background,
                   borderWidth: 1,
                   borderColor: colors.chineseWhite.primary,
                   borderRadius: 6,
                   borderStyle: 'solid',
                 }}
               >
                 <Hoverable>
                   {({ hovered }) => (
                     <Pressable
                       onPress={() => {
                         setIsOpenDrawer({
                           open: true,
                           type: 'new',
                         });
                         setPopup(false);
                       }}
                       style={{
                         flexDirection: 'row',
                         paddingHorizontal: 15,
                         paddingVertical: 10,
                         backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                         borderColor: hovered ? '#78c4ef' : 'transparent',
                         alignItems: 'center',
                       }}
                     >
                       <Icon
                         type={'feather'}
                         name={'plus-circle'}
                         size={18}
                         color={hovered ? '#33A7E8' : theme.text.primary}
                         style={{
                           marginTop: 2,
                           fontWeight: 'bold',
                         }}
                       />
                       <Text
                         style={{
                           fontSize: 16,
                           marginLeft: 5,
                           color: hovered ? '#33A7E8' : theme.text.primary,
                           fontFamily: theme.fontConfig.regular.fontFamily,
                         }}
                       >
                         Add Product
                       </Text>
                     </Pressable>
                   )}
                 </Hoverable>
                 <Hoverable>
                   {({ hovered }) => (
                     <Pressable
                       onPress={goToUploadProduct}
                       style={{
                         backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                         borderColor: hovered ? '#78c4ef' : 'transparent',
                       }}
                     >
                       <View style={[styles.listItem]}>
                         <CustomSvg
                           svg={SVGS.UploadIcon}
                           colors={{
                             fill: hovered ? '#33A7E8' : theme.text.primary,
                           }}
                         />
                         <Text
                           style={[
                             styles.listText,
                             {
                               color: hovered ? '#33A7E8' : theme.text.primary,
                               fontFamily: theme.fontConfig.regular.fontFamily,
                             },
                           ]}
                         >
                           Bulk Upload
                         </Text>
                       </View>
                     </Pressable>
                   )}
                 </Hoverable>
                 <Hoverable>
                   {({ hovered }) => (
                     <Pressable
                       style={{
                         backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                         borderColor: hovered ? '#78c4ef' : 'transparent',
                       }}
                       onPress={() => {
                         setCategoryEdit(true);
                         setCategoryActionType('assign');
                         setPopup(false);
                       }}
                     >
                       <View style={[styles.listItem]}>
                         <View style={{ marginLeft: -3 }}>
                           <CustomSvg
                             svg={Z_SVGS.PencilLarge}
                             colors={{
                               fill: hovered ? '#33A7E8' : theme.text.primary,
                             }}
                             height={25}
                             width={25}
                           />
                         </View>

                         <Text
                           style={[
                             styles.listText,
                             {
                               paddingLeft: 3,
                               color: hovered ? '#33A7E8' : theme.text.primary,
                               fontFamily: theme.fontConfig.regular.fontFamily,
                             },
                           ]}
                         >
                           Assign Category
                         </Text>
                       </View>
                     </Pressable>
                   )}
                 </Hoverable>
                 <Hoverable>
                   {({ hovered }) => (
                     <Pressable
                       style={{
                         backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                         borderColor: hovered ? '#78c4ef' : 'transparent',
                       }}
                       onPress={() => {
                         setCategoryEdit(true);
                         setCategoryActionType('remove');
                         setPopup(false);
                       }}
                     >
                       <View style={[styles.listItem]}>
                         <View style={{ marginLeft: -3 }}>
                           <CustomSvg
                             //@ts-ignore
                             svg={SVGS.DeleteIcon}
                             colors={{
                               fill: hovered ? '#33A7E8' : theme.text.primary,
                             }}
                             height={25}
                             width={25}
                           />
                         </View>

                         <Text
                           style={[
                             styles.listText,
                             {
                               paddingLeft: 3,
                               color: hovered ? '#33A7E8' : theme.text.primary,
                               fontFamily: theme.fontConfig.regular.fontFamily,
                             },
                           ]}
                         >
                           Remove Category
                         </Text>
                       </View>
                     </Pressable>
                   )}
                 </Hoverable>
                 <Hoverable>
                   {({ hovered }) => (
                     <Pressable
                       onPress={downloadProductList}
                       style={{
                         backgroundColor: hovered ? '#e8f4fb' : 'transparent',
                         borderColor: hovered ? '#78c4ef' : 'transparent',
                       }}
                     >
                       <View style={[styles.listItem]}>
                         <CustomSvg
                           svg={SVGS.Download}
                           height={18.5}
                           width={18.5}
                           colors={{
                             fill: hovered ? '#33A7E8' : '#3E3C3C',
                           }}
                         />
                         <Text
                           style={[
                             styles.listText,
                             {
                               color: hovered ? '#33A7E8' : theme.text.primary,
                               fontFamily: theme.fontConfig.regular.fontFamily,
                             },
                           ]}
                         >
                           Download Products
                         </Text>
                       </View>
                     </Pressable>
                   )}
                 </Hoverable>
               </View>
             }
           />
         )}
       </Hoverable>
     );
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
                 includeCategoryCodesList: true,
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
       setTimeout(() => {
         getProducts();
       }, 500);
     }
   }, [disableEnableProductResponse]);

  const downloadProductList = () => {
    downloadCatalogListAPI({
      workspaceId: workspaceId,
      body: {
        searchKey: '',
        includeFacets: true,
        includeDivisions: true,
        includeCfas: true,
        includeCategoryCodesList: true,
        skuCode: skuCode,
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
        skuCode: skuCode,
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
        isActiveForOrder={item?.isActiveForOrder}
      />
    );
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
         skuCode: '',
         sortDirection: '',
         sortBy: '',
         inventoryFilter: '',
         stockFilter: '',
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
         isActiveForOrder={item?.isActiveForOrder}
       />
     );
   };

   const onClickEdit = (selectedProductId: number) => {
     setIsOpenDrawer({
       open: true,
       type: 'edit',
     });
     productDetailsAPI({
       workspaceId: selectedPrincipal.sellerId,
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
               if (
                 !contentType &&
                 !contentType?.includes('text/event-stream')
               ) {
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

   const filterDownloadProduct = () => {
     return (
       <span
         onClick={() => onDownloadClick()}
         style={{
           fontSize: 12,
           color: '#33A7E8',
           cursor: 'pointer',
           ...theme.fontConfig.semiBold,
         }}
       >
         Download Products
       </span>
     );
   };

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
        {selectedTab === 0 && (
          <View
            style={{
              paddingVertical: 8,
              paddingRight: 12,
              paddingLeft: userType === 'distributor' ? 12 : 0,
            }}
          >
            <CustomHeader
              left={
                userType === 'distributor'
                  ? ['heading']
                  : ['heading', 'newTabs']
              }
              right={
                loggedInUserType !== 'principal'
                  ? headerRight?.filter((item) => item !== 'download')
                  : headerRight
              }
              heading={{ text: userType === 'distributor' ? 'Products' : '' }}
              pagination={{
                startRecord: activeResponse?.startRecord ?? 0,
                endRecord: activeResponse?.endRecord ?? 0,
                totalRecords: activeResponse?.total ?? 0,
                setPageNo: setPageNo,
                pageNo: pageNo,
                lastPage: Math.ceil(activeResponse?.total / pageSize),
                setPageSize: onSelectPage,
                pageSize: pageSize,
              }}
              tabs={{
                setSelectedTab: (e) => {
                  setSelectedIds([]);
                  setCategoryEdit(false);
                  setSelectedTab(e);
                },
                selectedTab: selectedTab,
                tabContent: tabs,
              }}
              filter={{
                stringInputItemOptions: [
                  StringInputItemOptions.skuCode,
                  // StringInputItemOptions.composition,
                ],
                listInputItemOptions: [
                 ListInputItemOptions.mappingStatus
                ],
                sales: salesView || cfaView,
              }}
              // toggleEdit={() => {
              //   setCategoryEdit(!categoryEdit);
              // }}
              // editEnable={categoryEdit}
              search={{
                searchData:
                  selectedTab === 0
                    ? productSearchResponse?.data?.products
                    : [],
                handleKeyEnter: selectedTab === 0 ? handleKeyEnter : () => {},
                renderSearchCard: renderSearchCard,
                showSearchCard: selectedTab === 0 ? showSearchCard : false,
                isLoading: productSearchResponse?.isLoading,
                placeholderText: 'Search by Product Name, SKU Code',
                searchKeyboardHandler: true,
              }}
              iconViewColor={theme.table.linearGradient.primary}
              download={{
                onClick: () => setIsOpenDownloads(true),
              }}
              extraJSXElements={
                isZonoDigital &&
                userType !== 'distributor' &&
                isUserPermittedToCreateProducts
                  ? [createProductDropdown()]
                  : []
              }
            />
            <AppliedSmartFilterView
              extraJSXElements={{
                left:
                  productsResponse?.data?.products?.length === 0
                    ? null
                    : [filterDownloadProduct()],
              }}
            />
          </View>
        )}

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
         {selectedTab === 0 && (
           <View
             style={{
               paddingVertical: 8,
               paddingRight: 12,
               paddingLeft: userType === 'distributor' ? 12 : 0,
             }}
           >
             <CustomHeader
               left={
                 userType === 'distributor'
                   ? ['heading']
                   : ['heading', 'newTabs']
               }
               right={
                 loggedInUserType !== 'principal'
                   ? headerRight?.filter((item) => item !== 'download')
                   : headerRight
               }
               heading={{
                 text: userType === 'distributor' ? 'Products' : '',
               }}
               pagination={{
                 startRecord: activeResponse?.startRecord ?? 0,
                 endRecord: activeResponse?.endRecord ?? 0,
                 totalRecords: activeResponse?.total ?? 0,
                 setPageNo: setPageNo,
                 pageNo: pageNo,
                 lastPage: Math.ceil(activeResponse?.total / pageSize),
                 setPageSize: onSelectPage,
                 pageSize: pageSize,
               }}
               tabs={{
                 setSelectedTab: (e) => {
                   setSelectedIds([]);
                   setCategoryEdit(false);
                   setSelectedTab(e);
                 },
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
                   ListInputItemOptions.categories,
                   // ListInputItemOptions.collections,
                   // ListInputItemOptions.cfaInventory,
                   // ListInputItemOptions.stockLevel,
                   ListInputItemOptions.cfa,
                   ListInputItemOptions.schemeType,
                 ],
                 sales: salesView || cfaView,
               }}
               // toggleEdit={() => {
               //   setCategoryEdit(!categoryEdit);
               // }}
               // editEnable={categoryEdit}
               search={{
                 searchData:
                   selectedTab === 0
                     ? productSearchResponse?.data?.products
                     : [],
                 handleKeyEnter: selectedTab === 0 ? handleKeyEnter : () => {},
                 renderSearchCard: renderSearchCard,
                 showSearchCard: selectedTab === 0 ? showSearchCard : false,
                 isLoading: productSearchResponse?.isLoading,
                 placeholderText: 'Search by Product Name, SKU Code',
                 searchKeyboardHandler: true,
               }}
               iconViewColor={theme.table.linearGradient.primary}
               download={{
                 onClick: () => setIsOpenDownloads(true),
               }}
               extraJSXElements={
                 isZonoDigital &&
                 userType !== 'distributor' &&
                 isUserPermittedToCreateProducts
                   ? [createProductDropdown()]
                   : []
               }
             />
             <AppliedSmartFilterView
               extraJSXElements={{
                 left:
                   productsResponse?.data?.products?.length === 0
                     ? null
                     : [filterDownloadProduct()],
               }}
             />
           </View>
         )}

         <LinearGradientCard
           cardStyle={{
             borderRadius: 4,
             zIndex: -1,
             flex: 1,
           }}
           maxHeight={selectedIds?.length > 0 ? '81%' : '100%'}
         >
           {selectedTab === 0 ? (
             productsResponse?.isUninitialized ||
             productsResponse?.isLoading ? (
               <View
                 // @ts-ignore
                 style={{ height: '83vh' }}
               >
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
                 categoryEdit={categoryEdit}
                 selectedIds={selectedIds}
                 setSelectedIds={setSelectedIds}
                 selectedRows={selectedRows}
                 setSelectedRows={setSelectedRows}
                 setSortBy={setSortBy}
                 sortDirection={sortDirection}
                 setSortDirection={setSortDirection}
                 categoryActionType={categoryActionType}
                 columnConfig={columnConfig}
                 onClickEdit={onClickEdit}
                 onClickDisableEnable={onClickDisableEnable}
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
           ) : selectedTab === 1 ? (
             <CategoryScreen
               setSelectedTab={setSelectedTab}
               selectedTab={selectedTab}
               categoryFilters={productsResponse?.data?.categoryCodes}
             />
           ) : null}
         </LinearGradientCard>
         {selectedTab === 0 &&
         userType === 'principal' &&
         selectedIds.length > 0 ? (
           <ProductCategoryMap
             selectedIds={selectedIds}
             setSelectedIds={setSelectedIds}
             fetchProducts={getProducts}
             setCategoryEdit={setCategoryEdit}
             setToastMsg={setToastMsg}
             categoryActionType={categoryActionType}
             selectedCategories={productsData
               ?.filter((x) => selectedIds?.includes(x?.productVariantId))
               ?.map((y) => y?.categories)
               ?.flat()}
           />
         ) : (
           selectedTab === 0 &&
           toast && (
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
                     {
                       fontFamily: theme.fontConfig.semiBold.fontFamily,
                     },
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
           )
         )}
       </LinearGradientCard>
       <ProductDetailsDrawer
         open={isOpenDeatilsDrawer}
         closeDrawer={onCloseDrawer}
         selectedId={selectedId}
         showAddToCart={selectedTab !== 1}
         fetchProducts={getProducts}
       />
       <ProductAddDrawer
         getProducts={getProducts}
         isOpenDrawer={isOpenDrawer}
         setIsOpenDrawer={setIsOpenDrawer}
         productDetailsResponse={productDetailsAPIResponse?.data?.products}
         productDetailsDivisionSummary={
           productDetailsAPIResponse?.data?.divisionSummary[0]
         }
         productDetailsResponseIsLoading={productDetailsAPIResponse?.isLoading}
       />
       <DownloadProductsDrawer
         isOpen={isOpenDownloads}
         onClose={() => setIsOpenDownloads(false)}
       />
       <Toast
         open={toastMsg.toast}
         setToast={() =>
           setToastMsg({
             ...toastMsg,
             title: '',
             msg: '',
             toast: false,
           })
         }
         title={toastMsg.title}
         description={toastMsg.msg}
         toastType={toastMsg.toastType}
         extraComponents={toastMsg.extraComponents}
       />
     </>
   );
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
