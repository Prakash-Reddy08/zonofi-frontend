import React, {
  KeyboardEvent,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import './list.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  InputText,
  SHARED_SVGS,
  Switch,
  TableSkeleton,
  ThemeContext,
  ThemeContextInterface,
  Tooltip,
  globalStyles,
  SegmentTag,
  SegmentTagsPopup,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  StringInputItemOptions,
  ListInputItemOptions,
  useProductPriceListMutation,
  dispatch,
  getSelectedFilterIds,
  getAppliedFilters,
  getSearchKey,
  getPaginationKey,
  updatePaginationKey,
  ModifiedList,
  getWorkspaceId,
  getSelectedFilterValues,
  PriceListState,
  useGetProductsListMutation,
  Products,
  InputItem,
  FilterInputs,
  Facet,
  ProductSegment,
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { TexitWithBgColor } from './text-with-bg-color';
import { ProductDetailsDrawer } from '@zonofi/commerce-products-stack';
import { getFormattedAmount } from '@zonofi/common';
import { useLocation } from 'react-router-dom';
import _ from 'lodash';

interface ColumnData {
  sNo: number;
  skuCode: string;
  productTitle: string;
  status: string;
  categories: string;
  id: number;
  sellingPrice: string;
  marginPrice: string;
  price?: string;
  ptr?: string;
  isModified?: boolean;
  facets?: Facet[];
  segments?: ProductSegment[];
}
interface InputSet {
  id: string;
  price: string;
  ptr: string;
  isModified: boolean;
}

interface PriceProductListProps {
  priceListData: PriceListState;
  onChange: (key: string, val: any) => any;
  priceListId?: string;
  setAllProductNumber?: (val: number) => void;
  page?: number;
  pageNo: number;
  setPageNo: (val: number) => void;
  pagination?: number;
  pageSize: number;
  setPageSize: (val: number) => void;
  sortDirection?: string;
  setSortDirection?: (val: string) => void;
  sortBy?: string;
  setSortBy?: (val: string) => void;
  modifiedProductsData: any[];
  setModifiedProductsData: React.Dispatch<React.SetStateAction<any[]>>;
  searchKey: string;
  location?: Location;
  modified: boolean;
  modifiedRows: number[];
  isOpenDetailsDrawer: boolean;
  setModified: React.Dispatch<React.SetStateAction<boolean>>;
  selectedStatus?: InputItem[];
  appliedFilters?: FilterInputs;
  getSelectedIds: (key: string) => string[];
  getSelevtedVal?: (key: string) => string[];
  onSelectPage?: (key: number) => void;
  onOpenDrawer: (key: number) => void;
  onCloseDrawer: () => void;
  selectedId: number;
  columnData: ColumnData[];
  columns: any;
  startRecord: number;
  endRecord: number;
  totalRecords: number;
  getColor: any;
  getModifiedData: (key: ModifiedList[]) => ModifiedList[];
  selectedFilters?: [string, InputItem[]][];
  findStatus?: [string, InputItem[]];
  productsResponse?: ReturnType<typeof useGetProductsListMutation>[1];
  productSearchResponse?: ReturnType<typeof useGetProductsListMutation>[1];
  productPriceListRes?: ReturnType<typeof useProductPriceListMutation>[1];
  modifiedColumns: ModifiedList[];
  filteredData: ModifiedList[];
  getUpdatePriceListValue: () => string;
  setFilteredData: React.Dispatch<React.SetStateAction<ModifiedList[]>>;
  temp: ColumnData[];
  setTemp: React.Dispatch<React.SetStateAction<ColumnData[]>>;
  setAllInputData: React.Dispatch<React.SetStateAction<InputSet[]>>;
  setModifiedData: React.Dispatch<any[]>;
  activeRow: number;
  setActiveRow: React.Dispatch<React.SetStateAction<number>>;
  activeInputType: 'price' | 'margin';
  setActiveInputType: React.Dispatch<React.SetStateAction<'price' | 'margin'>>;
  keyboardHandler: (
    itemIndex: number,
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: 'ptr' | 'price',
    value: string,
    item: ColumnData
  ) => void;
  handleInputChange: (
    id: string,
    field: 'price' | 'ptr',
    value: string,
    productItem: ColumnData
  ) => void;
  setIsSearchFocused?: (val: boolean) => void;
  isSearchFocused?: boolean;
}

export const PriceProductList: React.FC<PriceProductListProps> = ({
  priceListData,
  onChange,
  page,
  priceListId,
  setAllProductNumber,
  sortBy,
  setSortBy,
  sortDirection,
  setSortDirection,
  searchKey,
  getSelectedIds,
  pageNo,
  setPageNo,
  selectedId,
  pageSize,
  setPageSize,
  modifiedProductsData,
  setModifiedProductsData,
  getUpdatePriceListValue,
  productsResponse,
  productSearchResponse,
  productPriceListRes,
  modifiedColumns,
  filteredData,
  setFilteredData,
  onSelectPage,
  getModifiedData,
  temp,
  startRecord,
  endRecord,
  totalRecords,
  getColor,
  setTemp,
  setAllInputData,
  setModifiedData,
  modified,
  setModified,
  activeRow,
  setActiveRow,
  activeInputType,
  setActiveInputType,
  keyboardHandler,
  handleInputChange,
  onOpenDrawer,
  onCloseDrawer,
  columnData,
  columns,
  modifiedRows,
  isOpenDetailsDrawer,
  setIsSearchFocused,
  isSearchFocused,
}) => {
  const [visibleTagsCount, setVisibleTagsCount] = useState(2);
  const updateVisibleTags = () => {
    if (window.innerWidth < 1460) {
      setVisibleTagsCount(1);
    } else {
      setVisibleTagsCount(2);
    }
  };

  useEffect(() => {
    updateVisibleTags();
    window.addEventListener('resize', updateVisibleTags);
    return () => {
      window.removeEventListener('resize', updateVisibleTags);
    };
  }, []);

  // const [temp, setTemp] = useState<ColumnData[]>([]);
  // const [columnData, setColumnData] = useState<ColumnData[]>([]);
  // const [modifiedRows, setModifiedRow] = useState<number[]>([]);
  // const [allInputData, setAllInputData] = useState<InputSet[]>([
  //   {
  //     id: '',
  //     price: '',
  //     ptr: '',
  //     isModified: false,
  //   },
  // ]);
  // const [isOpenDeatilsDrawer, setIsOpenDeatilsDrawer] = useState(false);
  // const [selectedId, setSelectedId] = useState(0);
  // // const [modifiedData, setModifiedData] = useState<any>([]);

  // const [modified, setModified] = useState(false);
  // const [pageNo, setPageNo] = useState(1);
  // const [sortDirection, setSortDirection] = useState<string>('DESC');
  // const location = useLocation();
  // const [sortBy, setSortBy] = useState(
  //   location?.state?.importSource === 'manual' ? 'price' : ''
  // );
  // const [fetchProducts, productsResponse] = useGetProductsListMutation();
  // const [productSearch, productSearchResponse] = useGetProductsListMutation();
  // const appliedFilters = useAppSelector(getAppliedFilters);
  // const getSelectedIds = (key: string) =>
  // getSelectedFilterIds(appliedFilters, key);
  // const getSelevtedVal = (key: string) =>
  //   getSelectedFilterValues(appliedFilters, key);

  // const columnConfig = useAppSelector(
  //   getConfigByTableKey('priceProductListConfig')
  // );
  // const [productPriceListReq, productPriceListRes] =
  // useProductPriceListMutation();

  // const { cfaIds, customerIds, pincode, segmentIds } = priceListData;
  // const selectedPrincipal = useAppSelector(getWorkspaceId);
  // const columns = useReactTableCell(
  //   columnConfig,
  //   setSortBy,
  //   sortDirection,
  //   setSortDirection,
  //   SHARED_SVGS.SortIcon,
  //   () => {}
  // );
  // const modifiedColumns = priceListData?.modifiedList;
  // const [activeRow, setActiveRow] = useState<number>(0);
  // const [activeInputType, setActiveInputType] = useState<
  //   'price' | 'margin' | undefined
  // >('price');
  // const [filteredData, setFilteredData] = useState(modifiedColumns);

  // const searchKey = useAppSelector(getSearchKey) || '';
  // const selectedFilters =
  //   (appliedFilters?.listInputItem &&
  //     Object.entries(appliedFilters?.listInputItem)) ||
  //   [];
  // const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
  // const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
  // const pagination = useAppSelector(getPaginationKey) || 0;
  // const [pageSize, setPageSize] = useState(pagination);

  // const keyboardHandler = (
  //   itemIndex: number,
  //   event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
  //   field: 'ptr' | 'price',
  //   value: string,
  //   item: ColumnData
  // ) => {
  //   const tableData = page === 3 ? filteredData : temp;

  //   if (event.shiftKey && event.code === 'Tab') {
  //     event.preventDefault();
  //     if (activeInputType === 'price' && itemIndex !== 0) {
  //       const nextIndex = itemIndex - 1;
  //       setActiveRow(nextIndex);
  //       setActiveInputType('margin');
  //     } else {
  //       setActiveInputType('price');
  //     }
  //     handleInputChange(item?.id.toString(), field, value, item);
  //   } else if (event.key === 'Tab') {
  //     event.preventDefault();
  //     if (activeInputType === 'margin' && itemIndex !== tableData?.length - 1) {
  //       const nextIndex = itemIndex + 1;
  //       setActiveRow(nextIndex);
  //       setActiveInputType('price');
  //     } else {
  //       setActiveInputType('margin');
  //     }
  //     handleInputChange(item?.id.toString(), field, value, item);
  //   } else if (event.key === 'ArrowUp') {
  //     event.preventDefault();
  //     if (itemIndex === 0) {
  //       return;
  //     }
  //     const nextIndex = itemIndex - 1;
  //     setActiveRow(nextIndex);
  //   } else if (event.key === 'ArrowDown') {
  //     event.preventDefault();
  //     if (itemIndex === tableData?.length - 1) {
  //       return;
  //     }
  //     const nextIndex = itemIndex + 1;
  //     setActiveRow(nextIndex);
  //   } else if (event.key === 'Enter') {
  //     event.preventDefault();
  //     handleInputChange(item?.id.toString(), field, value, item);
  //   }
  // };

  // useEffect(() => {
  //   if (page === 3) {
  //     let tempData = [...modifiedColumns];
  //     if (sortBy === 'newBuyingPrice') {
  //       if (sortDirection === 'ASC') {
  //         tempData = tempData?.sort(
  //           (a, b) =>
  //             Number(a?.price || a?.sellingPrice) -
  //             Number(b?.price || b?.sellingPrice)
  //         );
  //       } else {
  //         tempData = tempData?.sort(
  //           (a, b) =>
  //             Number(b?.price || b?.sellingPrice) -
  //             Number(a?.price || a?.sellingPrice)
  //         );
  //       }
  //     }

  //     if (sortBy === 'newSellingPrice') {
  //       if (sortDirection === 'ASC') {
  //         tempData = tempData?.sort(
  //           (a, b) =>
  //             Number(a?.ptr || a?.marginPrice) -
  //             Number(b?.ptr || b?.marginPrice)
  //         );
  //       } else {
  //         tempData = tempData?.sort(
  //           (a, b) =>
  //             Number(b?.ptr || b?.marginPrice) -
  //             Number(a?.ptr || a?.marginPrice)
  //         );
  //       }
  //     }
  //     tempData = tempData.map((item, index) => ({ ...item, sNo: index + 1 }));
  //     setFilteredData(tempData);
  //   }
  // }, [modifiedColumns, page, sortBy, sortDirection]);

  // useEffect(() => {
  //   if (page === 3) {
  //     if (searchKey.length > 2) {
  //       const tempData = modifiedColumns.filter(
  //         (item: ModifiedList) =>
  //           item?.productTitle.toLowerCase().includes(searchKey.toLowerCase()) ||
  //           item?.skuCode.toLowerCase().includes(searchKey.toLowerCase())
  //       );
  //       setFilteredData(tempData);
  //     } else {
  //       setFilteredData(modifiedColumns);
  //     }
  //   }
  // }, [searchKey, modifiedColumns, page]);

  // function getUpdatePriceListValue() {
  //   const urlParams = new URLSearchParams(window.location.search);
  //   return urlParams.get('updatePriceList');
  // }

  /*

  // useEffect(() => {
  //   if (page === 2) {
  //     if (searchKey.length >= 3) {
  //       if (!_.isNull(priceListId)) {
  //         productPriceListReq({
  //           productPriceList: {
  //             sellerWorkspaceId: selectedPrincipal,
  //             searchKey: searchKey,
  //           },
  //           priceListId: priceListId,
  //           dispatchFilters: isFilterEmpty(),
  //         });
  //       } else {
  //         productSearch({
  //           workspaceId: selectedPrincipal,
  //           params: { pageSize: pageSize },
  //           body: {
  //             searchKey: searchKey,
  //             includeFacets: true,
  //             includeDivisions: true,
  //             includeCategoryCodesList: true,
  //             includeCollections: true,
  //             includeCfas: true,
  //           },
  //         });
  //       }
  //     }
  //   }
  // }, [searchKey]);

  // useEffect(() => {
  //   if (page === 2) {
  //     if (searchKey?.length === 0) {
  //       if (!_.isNull(priceListId)) {
  //         productPriceListReq({
  //           productPriceList: {
  //             priceListId: priceListId,
  //             sellerWorkspaceId: selectedPrincipal,
  //             categoryCodes: getSelevtedVal(ListInputItemOptions.categories),
  //             skuCode:
  //               appliedFilters?.stringInputItem?.[
  //                 StringInputItemOptions.skuCode
  //               ] || '',
  //             cfaIds:
  //               getSelectedIds(ListInputItemOptions.cfa).length === 0
  //                 ? cfaIds
  //                 : getSelectedIds(ListInputItemOptions.cfa),
  //             customerIds: customerIds,
  //             divisionIds: getSelectedIds(ListInputItemOptions.divisions),
  //             channelIds: segmentIds,
  //             pincode: pincode,
  //             includeDivisions: true,
  //             includeCfas: true,
  //             pageNo: pageNo,
  //             pageSize: pageSize,
  //             includeCategoryCodesList: true,
  //             statusFilter: selectedStatus
  //               ?.filter((x) => x.selected)
  //               .map((x) => x.id)
  //               .toString(),
  //           },
  //           dispatchFilters: isFilterEmpty(),
  //           includeAllProducts: Boolean(getUpdatePriceListValue()),
  //         });
  //       } else {
  //         fetchProducts({
  //           workspaceId: selectedPrincipal,
  //           params: {
  //             pageNo: pageNo,
  //             pageSize: pageSize,
  //           },
  //           body: {
  //             searchKey: searchKey,
  //             includeFacets: true,
  //             includeDivisions: true,
  //             includeCfas: true,
  //             includeCategoryCodesList: true,
  //             skuCode:
  //               appliedFilters?.stringInputItem?.[
  //                 StringInputItemOptions.skuCode
  //               ] || '',
  //             sortDirection: sortDirection,
  //             sortBy: sortBy,
  //             cfaIds:
  //               getSelectedIds(ListInputItemOptions.cfa).length === 0
  //                 ? cfaIds
  //                 : getSelectedIds(ListInputItemOptions.cfa),
  //             customerIds: customerIds,
  //             divisionIds: getSelectedIds(ListInputItemOptions.divisions),
  //           },
  //           dispatchFilter: isFilterEmpty(),
  //         });
  //       }
  //     }
  //   }
  // }, [
  //   cfaIds,
  //   customerIds,
  //   selectedPrincipal,
  //   page,
  //   appliedFilters,
  //   searchKey,
  //   pageNo,
  //   pageSize,
  // ]);

  */

  // useEffect(() => {
  //   if (productPriceListRes?.isSuccess) {
  //     const inputData: InputSet[] = [];
  //     const data = productPriceListRes?.data?.products
  //       ?.flatMap((x: { productVariants: any; }) => x.productVariants)
  //       .map((pvItems: { productVariantId: { toString: () => any; }; sku: any; name: any; enabled: any; categories: any[]; price: any; PTR: any; }, index: number) => {
  //         inputData.push({
  //           id: pvItems?.productVariantId?.toString() ?? '',
  //           price: '',
  //           ptr: '',
  //           isModified: false,
  //         });

  //         return {
  //           sNo: (pageNo - 1) * pageSize + index + 1,
  //           skuCode: pvItems.sku,
  //           productTitle: pvItems.name || '-',
  //           status: pvItems.enabled ? 'ACTIVE' : 'EXPIRED',
  //           categories:
  //             pvItems.categories?.map((category: { categoryName: any; }) => category.categoryName)[0] ||
  //             '-',
  //           id: pvItems.productVariantId,
  //           sellingPrice: ((pvItems.price || 0) / 100).toString() || '',
  //           marginPrice: ((pvItems.PTR || 0) / 100)?.toString() || '',
  //         };
  //       });
  //     setColumnData(data);
  //     setTemp(data);
  //     setAllInputData(inputData);

  //     if (getUpdatePriceListValue()) {
  //       const previousModifiedData = productPriceListRes?.data?.products
  //         .flatMap((product: { productVariants: any; }) => product.productVariants)
  //         .map((items: { sku: any; name: any; enabled: any; categories: any[]; productVariantId: any; price: any; PTR: any; }, index: number) => ({
  //           sNo: index + 1,
  //           skuCode: items.sku,
  //           productTitle: items.name || '-',
  //           status: items.enabled ? 'ACTIVE' : 'EXPIRED',
  //           categories:
  //             items.categories?.map((category: { categoryName: any; }) => category.categoryName)[0] ||
  //             '-',
  //           id: items.productVariantId,
  //           sellingPrice: ((items.price || 0) / 100).toString() || '',
  //           marginPrice: ((items.PTR || 0) / 100)?.toString() || '',
  //           isPreviouslyModified: true,
  //         }));

  //       setModifiedData(previousModifiedData);
  //     }

  //     const modifiedIndices = productPriceListRes?.data.products.flatMap(
  //       (item: { isModified: any; }, index: any) => (item?.isModified ? [index] : [])
  //     );
  //     setModifiedRow(modifiedIndices);
  //     setAllProductNumber &&
  //       setAllProductNumber(productPriceListRes?.data?.total || 0);
  //   }
  // }, [productPriceListRes]);

  // const setProductResponse = (productData: Products) => {
  //   const inputData: InputSet[] = [];
  //   const data = productData?.products
  //     ?.flatMap((x) => x.productVariants)
  //     .map((pvItems, index) => {
  //       inputData.push({
  //         id: pvItems?.productVariantId?.toString() ?? '',
  //         price: '',
  //         ptr: '',
  //         isModified: false,
  //       });
  //       return {
  //         sNo: (pageNo - 1) * pageSize + index + 1,
  //         skuCode: pvItems.sku,
  //         productTitle: pvItems.name || '-',
  //         status: pvItems.enabled ? 'ACTIVE' : 'EXPIRED',
  //         categories:
  //           pvItems.categories?.map((category) => category.categoryName)[0] ||
  //           '-',
  //         id: pvItems.productVariantId,
  //         sellingPrice: ((pvItems.price || 0) / 100).toString() || '',
  //         marginPrice: ((pvItems.PTR || 0) / 100)?.toString() || '',
  //       };
  //     });
  //   setColumnData(data);
  //   setTemp(data);
  //   setAllInputData(inputData);

  //   if (getUpdatePriceListValue()) {
  //     const previousModifiedData = productData?.products
  //       .flatMap((product) => product.productVariants)
  //       .map((items, index) => ({
  //         sNo: index + 1,
  //         skuCode: items.sku,
  //         productTitle: items.name || '-',
  //         status: items.enabled ? 'ACTIVE' : 'EXPIRED',
  //         categories:
  //           items.categories?.map((category) => category.categoryName)[0] ||
  //           '-',
  //         id: items.productVariantId,
  //         sellingPrice: ((items.price || 0) / 100).toString() || '',
  //         marginPrice: ((items.PTR || 0) / 100)?.toString() || '',
  //         isPreviouslyModified: true,
  //       }));

  //     setModifiedData(previousModifiedData);
  //   }

  //   const modifiedIndices = productData?.products?.flatMap((item, index) =>
  //     item?.isModified ? [index] : []
  //   );
  //   setModifiedRow(modifiedIndices);
  //   setAllProductNumber && setAllProductNumber(productData?.total || 0);
  // };

  // useEffect(() => {
  //   if (productSearchResponse?.isSuccess) {
  //     setProductResponse(productSearchResponse?.data);
  //   }
  // }, [productSearchResponse]);

  // useEffect(() => {
  //   if (productsResponse?.isSuccess) {
  //     setProductResponse(productsResponse?.data);
  //   }
  // }, [productsResponse]);

  // const getModifiedData = (data: ModifiedList[]): ModifiedList[] => {
  //   return data?.filter((item) => item?.isModified === true);
  // };

  // const getColor = (status: string) => {
  //   if (status === 'EXPIRED' || status === 'DEACTIVATE') {
  //     return {
  //       bgColor: '#C935321A',
  //       fontColor: '#C93532',
  //     };
  //   } else if (status === 'SCHEDULED') {
  //     return {
  //       bgColor: '#DBE9FF',
  //       fontColor: '#0067FF',
  //     };
  //   } else if (status === 'DRAFT') {
  //     return {
  //       bgColor: '#F1F2F4',
  //       fontColor: '#626F86',
  //     };
  //   }

  //   return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  // };

  // const handleInputChange = useCallback(
  //   (
  //     id: string,
  //     field: 'price' | 'ptr',
  //     value: string,
  //     productItem: ColumnData
  //   ) => {
  //     const newData = allInputData.map((item) =>
  //       item?.id === id ? { ...item, [field]: value } : item
  //     );

  //     const updatedItem = newData.find((item) => item?.id === id);

  //     if (updatedItem) {
  //       updatedItem.isModified = !(
  //         updatedItem.price === '' && updatedItem.ptr === ''
  //       );
  //     }

  //     setAllInputData(newData);

  //     const tempArr =
  //       newData
  //         .filter(
  //           (item) => item?.isModified && item?.id === productItem.id.toString()
  //         )
  //         .map((item) => ({
  //           ...item,
  //           ...productItem,
  //           price: item?.price,
  //           ptr: item?.ptr,
  //         }))[0] || null;

  //     let modifiedArr = [...modifiedData];
  //     const exists = modifiedArr.findIndex(
  //       (data) => data?.id === productItem.id
  //     );

  //     console.log('modifiedArr: ', modifiedArr);

  //     if (exists !== -1) {
  //       if (tempArr) {
  //         modifiedArr[exists] = { ...modifiedArr[exists], ...tempArr };
  //       } else if (modifiedArr[exists]?.isPreviouslyModified) {
  //         modifiedArr[exists][field] = '';
  //       } else {
  //         modifiedArr.splice(exists, 1);
  //       }
  //     } else if (tempArr) {
  //       modifiedArr.push(tempArr);
  //     }
  //     modifiedArr = modifiedArr.map((item, index) => ({
  //       ...item,
  //       sNo: index + 1,
  //     }));
  //     setModifiedData(modifiedArr);

  //     if (page === 2) {
  //       const modifiedProducts = [...modifiedProductsData];
  //       const existingIndex = modifiedProducts.findIndex(
  //         (item) => item.id === productItem.id
  //       );

  //       if (existingIndex !== -1) {
  //         if (modifiedProducts[existingIndex].price !== value) {
  //           modifiedProducts[existingIndex] = { ...modifiedProducts[existingIndex], ...tempArr };
  //         }
  //       } else if (tempArr) {
  //         modifiedProducts.push(tempArr);
  //       }

  //       setModifiedProductsData(modifiedProducts);
  //     }
  //   },
  //   [allInputData, modifiedData, setAllInputData, setModifiedData]
  // );

  // const onSelectPage = (pageSize: number) => {
  //   dispatch(updatePaginationKey(pageSize));
  //   setPageSize(pageSize);
  //   setPageNo(1);
  // };

  // const onOpenDrawer = (id: number) => {
  //   setIsOpenDeatilsDrawer(true);
  //   setSelectedId(id);
  // };

  // const onCloseDrawer = () => {
  //   setIsOpenDeatilsDrawer(false);
  //   setSelectedId(0);
  // };

  // useEffect(() => {
  //   if (page === 2) {
  //     onChange('modifiedList', modifiedProductsData);
  //   }
  // }, [modifiedProductsData, page]);

  // const startRecord = !_.isNull(priceListId)
  //   ? productPriceListRes?.data?.startRecord
  //   : productsResponse?.data?.startRecord;
  // const endRecord = !_.isNull(priceListId)
  //   ? productPriceListRes?.data?.endRecord
  //   : productsResponse?.data?.endRecord;
  // const totalRecords = !_.isNull(priceListId)
  //   ? productPriceListRes?.data?.totalRecords || productPriceListRes?.data?.total
  //   : productsResponse?.data?.totalRecords || productsResponse?.data?.total;

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const RupeeSymbol = () => (
    <div
      style={{
        backgroundColor: '#F1F2F4',
        padding: '9px 8px',
      }}
    >
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#414854',
        }}
      >
        ₹
      </span>
    </div>
  );

  const SwitchButton = () => (
    <div style={{ display: 'flex', gap: '8px', marginRight: '12px' }}>
      <Switch
        isEnable={modified}
        onChange={() => {
          setModified(!modified);
          setTemp(
            modified ? columnData : getModifiedData(modifiedProductsData)
          );
        }}
      />
      <span
        style={{
          fontSize: '14px',
          ...theme.fontConfig.regular,
          color: '#091E42',
        }}
      >
        Show Modified
      </span>
    </div>
  );

  const getRowData = useCallback(() => {
    let tableData = page === 3 ? filteredData : temp;
    if (modifiedProductsData.length > 0 && page !== 3) {
      const modifiedIds = modifiedProductsData.map((item) => item.id);
      tableData = tableData.map((item) => {
        const modifiedItem = modifiedProductsData.find(
          (modItem) => modItem.id === item.id
        );
        return modifiedItem ? { ...item, ...modifiedItem } : item;
      });
    }
    return tableData?.map((item: ColumnData, index) => {
      const modifiedItem: any =
        modifiedColumns.find((col) => col.id === item?.id) || {};
      const priceInputKey = `price-input-${index}`;
      const marginInputKey = `margin-input-${index}`;
      const segments = item?.segments || [];
      const visibleSegments = segments.slice(0, visibleTagsCount);
      const moreSegments = segments.slice(visibleTagsCount);

      return {
        sNo: item?.sNo,
        productTitle: (
          <>
            <div className="primary-font-semibold">{item?.productTitle}</div>{' '}
            <Tooltip
              title={(item?.facets || [])
                ?.map(
                  (item) => `${item?.name}: ${item?.values?.[0]?.facetValue}`
                )
                .join(' • ')}
            >
              <span className="primary-font-regular product-title-with-image-facets">
                {(item?.facets || [])?.map((item, i, arr) => {
                  return `${item?.name}: ${item?.values?.[0]?.facetValue}${
                    i < arr.length - 1 ? ' • ' : ''
                  }`;
                })}
              </span>
            </Tooltip>
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
                gap: 8,
              }}
            >
              {visibleSegments.map((item, index) =>
                item ? (
                  <SegmentTag key={index} mainText={item.segmentName} />
                ) : null
              )}
              {moreSegments.length > 0 && (
                <SegmentTagsPopup tags={moreSegments} />
              )}
            </div>
          </>
        ),
        newBuyingPrice: getFormattedAmount(
          Number(item?.price || item?.sellingPrice)
        ),
        newSellingPrice: getFormattedAmount(
          page === 3
            ? Number(item?.sellingPrice)
            : Number(item?.price || item?.marginPrice)
        ),
        skuCode: {
          title: item?.skuCode,
          isHyperLink: true,
          navigate: () => {
            onOpenDrawer(item?.id);
          },
        },
        status: (
          <TexitWithBgColor
            text={item?.status.toUpperCase()}
            bgColor={getColor(item?.status).bgColor}
            fontColor={getColor(item?.status).fontColor}
          />
        ),
        categories: (
          <TexitWithBgColor
            text={item?.categories}
            bgColor={'#FFF3DC'}
            fontColor={'#B27800'}
          />
        ),
        sellingPrice: getFormattedAmount(Number(item?.sellingPrice)),
        sellingPriceInput: (
          <InputText
            key={priceInputKey}
            name={'price'}
            placeholder={'Enter'}
            type="number"
            error={
              !getUpdatePriceListValue() && item.ptr !== '' && item.price === ''
            }
            onBlur={(value) => {
              //   setActiveRow(-1);
              //   setActiveInputType(undefined);
              if (value && item?.price !== value) {
                handleInputChange(item?.id.toString(), 'price', value, item);
              }
            }}
            value={(item?.isModified && item?.price && item?.price) || ''}
            startAdornment={<RupeeSymbol />}
            onKeyDown={(e, value) =>
              keyboardHandler(index, e, 'price', value, item)
            }
            focusInput={
              !isSearchFocused &&
              activeRow === index &&
              activeInputType === 'price'
            }
            onFocus={() => {
              setActiveRow(index);
              setIsSearchFocused?.(false);
              setActiveInputType('price');
            }}
            inputFieldProps={{
              autoComplete: 'off',
            }}
          />
        ),
        marginPriceInput: (
          <InputText
            key={marginInputKey}
            name={'ptr'}
            placeholder={'Enter'}
            type="number"
            // error={
            //   !getUpdatePriceListValue() &&
            //   modifiedItem.ptr !== '' &&
            //   modifiedItem.price === ''
            // }
            onBlur={(value) => {
              //   setActiveRow(-1);
              //   setActiveInputType(undefined);
              if (value && item?.ptr !== value) {
                handleInputChange(item?.id.toString(), 'ptr', value, item);
              }
            }}
            value={
              item?.isModified &&
              item?.ptr &&
              item?.ptr !== item?.marginPrice &&
              item?.ptr
            }
            startAdornment={<RupeeSymbol />}
            onKeyDown={(e, value) =>
              keyboardHandler(index, e, 'ptr', value, item)
            }
            focusInput={
              !isSearchFocused &&
              activeRow === index &&
              activeInputType === 'margin'
            }
            onFocus={() => {
              setActiveRow(index);
              setIsSearchFocused?.(false);
              setActiveInputType('margin');
            }}
            inputFieldProps={{
              autoComplete: 'off',
            }}
          />
        ),
        marginPrice: getFormattedAmount(Number(item?.marginPrice)),
      };
    });
  }, [
    page,
    filteredData,
    temp,
    modifiedProductsData,
    modifiedColumns,
    getColor,
    getUpdatePriceListValue,
    RupeeSymbol,
    activeRow,
    activeInputType,
    onOpenDrawer,
    setActiveRow,
    setActiveInputType,
    handleInputChange,
    keyboardHandler,
  ]);

  return (
    <div
      className={`price-product-list ${
        page === 3 && 'price-product-list-page-3'
      }`}
    >
      <CustomHeader
        left={['heading']}
        right={
          page === 2
            ? modified
              ? ['other']
              : ['search', 'filter', 'other', 'pagination']
            : ['search']
        }
        heading={{ text: 'Product List' }}
        filter={{
          stringInputItemOptions: [StringInputItemOptions.skuCode],
          listInputItemOptions: [
            ListInputItemOptions.activeStatus,
            ListInputItemOptions.cfa,
            ListInputItemOptions.divisions,
            ListInputItemOptions.categories,
          ],
        }}
        search={{
          placeholderText: 'Search by SKU Code and Product Title ',
          setIsSearchFocused,
        }}
        pagination={{
          startRecord: startRecord ?? 0,
          endRecord: endRecord ?? 0,
          totalRecords: totalRecords ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil((totalRecords || 0) / pageSize),
          setPageSize: onSelectPage,
          pageSize: pageSize,
        }}
        extraJSXElements={page === 2 ? [<SwitchButton />] : []}
      />
      {page === 2 && (
        <div style={{ zIndex: 1, position: 'relative' }}>
          <AppliedSmartFilterView />
        </div>
      )}
      {productPriceListRes?.isLoading ? (
        <div style={{ height: '100vh', display: 'flex' }}>
          <TableSkeleton columnCount={5} />
        </div>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowData()}
          modifiedRowIndices={!modified ? modifiedRows : []}
          wrapperClassName={'fixActionColumn'}
          // currentActiveIndex={page === 2 ? activeRow : null}
        />
      )}
      <ProductDetailsDrawer
        open={isOpenDetailsDrawer}
        closeDrawer={onCloseDrawer}
        selectedId={selectedId}
      />
    </div>
  );
};

export default PriceProductList;
