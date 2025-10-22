import {
  KeyboardEvent,
  useEffect,
  useState,
  useContext,
  useCallback,
} from 'react';
import {
  Products,
  CriteriaEnum,
  getSearchKey,
  getAppliedFilters,
  getPaginationKey,
  getSelectedFilterValues,
  getSelectedFilterIds,
  getWorkspaceId,
  PriceListState,
  useAppSelector,
  updateSearchActive,
  updateSearchKey,
  updatePaginationKey,
  updateMultipleColumnsState,
  useGetProductsListMutation,
  useProductPriceListMutation,
  useCreatePriceListMutation,
  ListInputItemOptions,
  StringInputItemOptions,
  getConfigByTableKey,
  ModifiedList,
  Facet,
  ProductSegment,
  useLazyGetPriceListCriteriaListQuery,
  PriceConditions,
  FolderItem,
  CustomerGroupType,
} from '@zonofi/seller-rtk-store';
import {
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
  SHARED_SVGS,
} from '@zonofi/shared';
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import _ from 'lodash';
import moment from 'moment';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { toMajorCurrency, toMinorCurrency } from '@zonofi/common';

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
  segments?: ProductSegment[];
  facets?: Facet[];
}
interface InputSet {
  id: string;
  price: string;
  ptr: string;
  isModified: boolean;
}

const initialState = {
  id: '',
  name: '',
  code: '',
  type: '',
  startDate: '',
  endDate: '',
  priceListId: '',
  criteria: CriteriaEnum.CFA,
  codeErr: false,
  dateSelected: 'activateToday',
  selectedCriteria: 'customer',
  draftCustomerData: [],
  draftCfaData: [],
  draftSegmentData: [],
  customersData: [],
  segmentsData: [],
  cfaData: [],
  segmentIds: [],
  segmentValue: [],
  priceListItems: [],
  priceConditions: [],
  cfaIds: [],
  pincode: [],
  customerIds: [],
  cfaName: [],
  customerName: [],
  modifiedList: [],
  draftCustomerIds: [],
  draftCfaIds: [],
  draftSegmentIds: [],
  totalCount: 0,
};

export const usePriceListHook = (priceListIdFromProps?: string) => {
  const [priceListData, setPriceListData] =
    useState<PriceListState>(initialState);
  const [priceListDetailsRes, setPriceListDetailsRes] = useState({
    startDate: '',
    endDate: '',
  });
  const [modifiedProductsData, setModifiedProductsData] = useState<
    ModifiedList[]
  >([]);
  const [modifiedRows, setModifiedRow] = useState<number[]>([]);
  const modifiedColumns = priceListData?.modifiedList;
  const [modified, setModified] = useState(false);
  const [temp, setTemp] = useState<ColumnData[]>([]);
  const [columnData, setColumnData] = useState<ColumnData[]>([]);
  const [filteredData, setFilteredData] = useState(modifiedColumns);
  const [activeRow, setActiveRow] = useState<number>(0);
  const [activeInputType, setActiveInputType] = useState<
    'price' | 'margin' | undefined
  >('price');
  const [modifiedData, setModifiedData] = useState<any>([]);
  const [allInputData, setAllInputData] = useState<InputSet[]>([
    {
      id: '',
      price: '',
      ptr: '',
      isModified: false,
    },
  ]);

  const [page, setPage] = useState(1);
  const pagination = useAppSelector(getPaginationKey) || 0;
  const [pageSize, setPageSize] = useState(pagination);
  const searchKey = useAppSelector(getSearchKey) || '';
  const [params] = useSearchParams();
  const [isOpenDetailsDrawer, setIsOpenDetailsDrawer] = useState(false);
  const [selectedId, setSelectedId] = useState(0);
  const priceListId = priceListIdFromProps || params?.get('id');
  const dispatch = useDispatch();
  const location = useLocation();
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const [totalProduct, setTotalProduct] = useState(0);
  const [pageNo, setPageNo] = useState(1);
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const [sortBy, setSortBy] = useState(
    location?.state?.importSource === 'manual' ? 'price' : ''
  );

  const navigate = useNavigate();
  const updatePriceList = params?.get('updatePriceList');
  const isUpdated = updatePriceList ? 'Updated' : 'Created';

  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const columnConfig = useAppSelector(
    getConfigByTableKey('priceProductListConfig')
  );
  const getSelevtedVal = (key: string) =>
    getSelectedFilterValues(appliedFilters, key);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const selectedFilters =
    (appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem)) ||
    [];
  const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
  const selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];

  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');

  //api for product price list
  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [priceListDetails, priceListDetailsResponse] =
    useProductPriceListMutation();
  const [getPriceListAllDataAPI, getPriceListAllDataAPIResponse] =
    useLazyGetPriceListCriteriaListQuery();
  const [productPriceListReq, productPriceListRes] =
    useProductPriceListMutation();
  const [createPriceListReq, createPriceListres] = useCreatePriceListMutation();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const { cfaIds, customerIds, pincode, segmentIds } = priceListData;
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon
  );
  const totalProducts = location?.state?.totalProducts || 20;

  const handleInputChange = useCallback(
    (
      id: string,
      field: 'price' | 'ptr',
      value: string,
      productItem: ColumnData
    ) => {
      if (!value || productItem?.[field] === value) return;
      const newData = allInputData.map((item) =>
        item?.id === id ? { ...item, [field]: value } : item
      );

      const updatedItem = newData.find((item) => item?.id === id);

      if (updatedItem) {
        updatedItem.isModified = !(
          updatedItem.price === '' && updatedItem.ptr === ''
        );
      }

      setAllInputData(newData);

      const tempArr =
        newData
          .filter(
            (item) => item?.isModified && item?.id === productItem.id.toString()
          )
          .map((item) => ({
            ...item,
            ...productItem,
            [field]: item?.[field],
          }))[0] || null;

      let modifiedArr = [...modifiedData];
      const exists = modifiedArr.findIndex(
        (data) => data?.id === productItem.id
      );

      console.log('modifiedArr: ', modifiedArr);

      if (exists !== -1) {
        if (tempArr) {
          modifiedArr[exists] = { ...modifiedArr[exists], ...tempArr };
        } else if (modifiedArr[exists]?.isPreviouslyModified) {
          modifiedArr[exists][field] = '';
        } else {
          modifiedArr.splice(exists, 1);
        }
      } else if (tempArr) {
        modifiedArr.push(tempArr);
      }
      modifiedArr = modifiedArr.map((item, index) => ({
        ...item,
        sNo: index + 1,
      }));
      setModifiedData(modifiedArr);

      if (page === 2) {
        const modifiedProducts = [...modifiedProductsData];
        const existingIndex = modifiedProducts.findIndex(
          (item) => item.id === productItem.id
        );

        if (existingIndex !== -1) {
          if (modifiedProducts[existingIndex].price !== value) {
            modifiedProducts[existingIndex] = {
              ...modifiedProducts[existingIndex],
              ...tempArr,
            };
          }
        } else if (tempArr) {
          modifiedProducts.push(tempArr);
        }

        setModifiedProductsData(modifiedProducts);
      }
      if (page === 3) {
        const newData = [];
        filteredData.forEach((data) => {
          const modItem = modifiedArr.find((item) => item.id === data.id);
          if (modItem) {
            newData.push({ ...modItem });
          } else {
            newData.push({ ...data });
          }
        });
        setFilteredData(newData);
      }
    },
    [allInputData, filteredData, modifiedData, modifiedProductsData, page]
  );

  const keyboardHandler = (
    itemIndex: number,
    event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: 'ptr' | 'price',
    value: string,
    item: ColumnData
  ) => {
    const tableData = page === 3 ? filteredData : temp;

    if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (activeInputType === 'price' && itemIndex !== 0) {
        const nextIndex = itemIndex - 1;
        setActiveRow(nextIndex);
        setActiveInputType('margin');
      } else {
        setActiveInputType('price');
      }
      handleInputChange(item?.id.toString(), field, value, item);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (activeInputType === 'margin' && itemIndex !== tableData?.length - 1) {
        const nextIndex = itemIndex + 1;
        setActiveRow(nextIndex);
        setActiveInputType('price');
      } else {
        setActiveInputType('margin');
      }
      handleInputChange(item?.id.toString(), field, value, item);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRow(nextIndex);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (itemIndex === tableData?.length - 1) {
        return;
      }
      const nextIndex = itemIndex + 1;
      setActiveRow(nextIndex);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      handleInputChange(item?.id.toString(), field, value, item);
    }
  };

  const onChange = (key: string, value: any) => {
    setPriceListData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const getCriteria = () => {
    if (priceListData.selectedCriteria === 'customer') {
      return CriteriaEnum.CUSTOMER;
    } else if (priceListData.selectedCriteria === 'cfa') {
      return CriteriaEnum.CFA;
    } else if (priceListData.selectedCriteria === 'segment') {
      return CriteriaEnum.SEGMENT;
    }
  };

  // Create price list
  const createPriceList = () => {
    let removedCFAIds: string[] = [];
    let removedCustomerIds: string[] = [];
    let removedSegmentIds: string[] = [];
    let addedCFAIds: string[] = [];
    let addedCustomerIds: string[] = [];
    let addedSegmentIds: string[] = [];
    const criteria =
      priceListDetailsResponse?.data?.priceList?.[0]?.criteria || getCriteria();
    if (criteria === CriteriaEnum.CFA) {
      removedCFAIds =
        getPriceListAllDataAPIResponse?.data?.data
          ?.filter((data) => !priceListData?.cfaIds?.includes(data?.cfaId))
          ?.map((data) => data?.cfaId) || [];
      addedCFAIds = priceListData?.cfaIds?.filter(
        (id) =>
          !getPriceListAllDataAPIResponse?.data?.data?.find(
            (data) => data?.cfaId === id
          )
      );
    }
    if (criteria === CriteriaEnum.CUSTOMER) {
      removedCustomerIds =
        getPriceListAllDataAPIResponse?.data?.data
          ?.filter(
            (data) => !priceListData?.customerIds?.includes(data?.inviteId)
          )
          .map((data) => data?.inviteId) || [];
      addedCustomerIds = priceListData?.customerIds?.filter(
        (id) =>
          !getPriceListAllDataAPIResponse?.data?.data?.find(
            (data) => data?.inviteId === id
          )
      );
    }
    if (criteria === CriteriaEnum.SEGMENT) {
      removedSegmentIds =
        getPriceListAllDataAPIResponse?.data?.data
          ?.filter((id) => !priceListData?.segmentIds?.includes(id?.channelId))
          .map((data) => data?.channelId) || [];
      addedSegmentIds = priceListData?.segmentIds?.filter(
        (id) =>
          !getPriceListAllDataAPIResponse?.data?.data?.find(
            (data) => data?.channelId === id
          )
      );
    }

    let updatedCfaData: PriceConditions[] = removedCFAIds?.map((data) => ({
      criteria: CriteriaEnum.CFA,
      id: data,
      tobedeleted: true,
    }));
    updatedCfaData = updatedCfaData.concat(
      addedCFAIds?.map((data) => ({
        criteria: CriteriaEnum.CFA,
        id: data,
      }))
    );
    let updatedCustomerData: PriceConditions[] = removedCustomerIds?.map(
      (data) => ({
        criteria: CriteriaEnum.CUSTOMER,
        id: data,
        tobedeleted: true,
      })
    );
    updatedCustomerData = updatedCustomerData.concat(
      addedCustomerIds?.map((data) => ({
        criteria: CriteriaEnum.CUSTOMER,
        id: data,
      }))
    );
    let updatedSegmentData: PriceConditions[] = removedSegmentIds?.map(
      (data) => ({
        criteria: CriteriaEnum.SEGMENT,
        id: data,
        tobedeleted: true,
      })
    );
    updatedSegmentData = updatedSegmentData.concat(
      addedSegmentIds?.map((data) => ({
        criteria: CriteriaEnum.SEGMENT,
        id: data,
      }))
    );
    createPriceListReq({
      createPriceListBody: {
        name: priceListData?.name,
        code: priceListData?.code,
        type: priceListData?.type,
        ...(priceListDetailsRes?.startDate !== priceListData?.startDate && {
          startDate: priceListData.startDate,
        }),
        ...(priceListDetailsRes?.endDate !== priceListData?.endDate && {
          endDate: priceListData.endDate,
        }),
        criteria: getCriteria(),
        sellerWorkspaceId: selectedPrincipal,
        priceListItems: priceListData?.modifiedList?.map((item) => {
          const modData = filteredData.find((data) => data.id === item.id);
          return {
            productVariantId: Number(item.id),
            pts: toMinorCurrency(
              Number(modData?.price ? modData?.price : item.price)
            ),
            ptr: toMinorCurrency(
              Number(modData?.ptr ? modData?.ptr : item.ptr)
            ),
          };
        }),
        priceConditions: [
          ...(!_.isEmpty(updatedCfaData) ? updatedCfaData : []),
          ...(!_.isEmpty(updatedCustomerData) ? updatedCustomerData : []),
          ...(!_.isEmpty(updatedSegmentData) ? updatedSegmentData : []),
        ],
        doMerge: priceListId ? true : false,
      },
    });
  };

  useEffect(() => {
    console.log('isSearchFocused', isSearchFocused);
    if (isSearchFocused) {
      setActiveInputType(undefined);
    }
  }, [isSearchFocused]);
  useEffect(() => {
    if (createPriceListres.isSuccess) {
      setOpenSuccessModal(true);
    } else if (createPriceListres.isError) {
      setOpenWarningModal(true);
      setWarningMessage(
        'A price list with the specified conditions already exists'
      );
    }
  }, [createPriceListres]);

  const filterExistingChannels = (folders: FolderItem[]): FolderItem[] => {
    return folders
      .map((folder) => {
        const filteredGroups = folder.customerGroups.filter(
          (group) => group.isExistingChannel === true
        );
        const filteredSubFolders = filterExistingChannels(folder.subFolders);
        if (filteredGroups.length > 0 || filteredSubFolders.length > 0) {
          return {
            ...folder,
            customerGroups: filteredGroups,
            subFolders: filteredSubFolders,
          };
        }

        return null;
      })
      .filter((folder): folder is FolderItem => folder !== null);
  };

  const getAllExistingChannelIds = (folders: FolderItem[]): string[] => {
    const ids: string[] = [];

    const traverse = (items: FolderItem[]) => {
      for (const folder of items) {
        folder.customerGroups.forEach((group) => {
          if (group.isExistingChannel) ids.push(group.id);
        });

        if (folder.subFolders?.length) {
          traverse(folder.subFolders);
        }
      }
    };

    traverse(folders);
    return ids;
  };

  useEffect(() => {
    if (
      !priceListDetailsResponse.isLoading &&
      priceListDetailsResponse.isSuccess &&
      getPriceListAllDataAPIResponse.isSuccess
    ) {
      let customers = [];
      let cfas = [];
      let segments = [];
      let lifecycles = [];
      const criteria = priceListDetailsResponse?.data?.priceList[0]?.criteria;
      if (criteria === CriteriaEnum.CFA) {
        cfas = getPriceListAllDataAPIResponse.data.data.map((item) => ({
          cfaId: item?.cfaId,
          cfaName: item?.cfaName,
          cfaCode: item?.cfaCode,
          city: item?.city,
          country: item?.country,
          mobile: item?.mobile,
          pinCode: item?.pinCode,
        }));

        getPriceListAllDataAPIResponse.data.data;
      }
      if (criteria === CriteriaEnum.CUSTOMER) {
        customers = getPriceListAllDataAPIResponse.data.data.map((item) => ({
          customerName: item?.firstName,
          customerCode: item?.customerCode,
          firmName: item?.firmName,
          phoneNumber: item?.phoneNumber,
          id: item?.inviteId,
        }));
      }
      if (criteria === CriteriaEnum.SEGMENT) {
        segments = filterExistingChannels(
          getPriceListAllDataAPIResponse?.data?.updatedChannelData?.find(
            (x) => x?.groupType === 'SEGMENT'
          )?.folders
        );

        lifecycles = filterExistingChannels(
          getPriceListAllDataAPIResponse?.data?.updatedChannelData?.find(
            (x) => x?.groupType === 'CUSTOMER_LIFE_CYCLE'
          )?.folders
        );
      }
      setPriceListData((prev) => {
        return {
          ...prev,
          cfaIds: [...prev.cfaIds, ...(cfas?.map((x) => x?.cfaId) ?? [])],
          customerIds: [
            ...prev.customerIds,
            ...(customers?.map((x) => x?.id) ?? []),
          ],
          cfaData: [...prev.cfaData, ...cfas],
          customersData: [...prev.customersData, ...customers],
          segmentsData: [...prev.segmentsData, ...lifecycles, ...segments],
          selectedCriteria:
            criteria === CriteriaEnum.CUSTOMER
              ? 'customer'
              : criteria === CriteriaEnum.CFA
                ? 'cfa'
                : 'segment',
          segmentIds: getAllExistingChannelIds([
            ...prev.segmentsData,
            ...lifecycles,
            ...segments,
          ]),
          //  cfaIds:
          // cfaName: [],
          // customerName: [],
          // draftCfaData: [],
          // draftCustomerData: [],
        };
      });
    }
  }, [priceListDetailsResponse, getPriceListAllDataAPIResponse]);

  useEffect(() => {
    if (page === 2) {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: true },
            { toggleColumn: 'newBuyingPrice', isVisible: false },
            { toggleColumn: 'newSellingPrice', isVisible: false },
            { toggleColumn: 'marginPrice', isVisible: true },
          ],
        })
      );
    }

    if (page === 3) {
      setOpenConfirmationModal(false);
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: false },
            { toggleColumn: 'newSellingPrice', isVisible: true },
          ],
        })
      );
    }
  }, [page]);

  useEffect(() => {
    if (page === 3) {
      let tempData = [...modifiedColumns];
      if (sortBy === 'newBuyingPrice') {
        if (sortDirection === 'ASC') {
          tempData = tempData?.sort(
            (a, b) =>
              Number(a?.price || a?.sellingPrice) -
              Number(b?.price || b?.sellingPrice)
          );
        } else {
          tempData = tempData?.sort(
            (a, b) =>
              Number(b?.price || b?.sellingPrice) -
              Number(a?.price || a?.sellingPrice)
          );
        }
      }

      if (sortBy === 'newSellingPrice') {
        if (sortDirection === 'ASC') {
          tempData = tempData?.sort(
            (a, b) =>
              Number(a?.ptr || a?.marginPrice) -
              Number(b?.ptr || b?.marginPrice)
          );
        } else {
          tempData = tempData?.sort(
            (a, b) =>
              Number(b?.ptr || b?.marginPrice) -
              Number(a?.ptr || a?.marginPrice)
          );
        }
      }
      tempData = tempData.map((item, index) => ({ ...item, sNo: index + 1 }));
      setFilteredData(tempData);
    }
  }, [modifiedColumns, page, sortBy, sortDirection]);

  useEffect(() => {
    if (page === 3) {
      if (searchKey.length > 2) {
        const tempData = modifiedColumns.filter(
          (item: ModifiedList) =>
            item?.productTitle
              .toLowerCase()
              .includes(searchKey.toLowerCase()) ||
            item?.skuCode.toLowerCase().includes(searchKey.toLowerCase())
        );
        setFilteredData([...(tempData || [])]);
      } else {
        setFilteredData([...(modifiedColumns || [])]);
      }
    }
  }, [searchKey, modifiedColumns, page]);

  useEffect(() => {
    if (priceListDetailsResponse?.isSuccess) {
      const responseData = priceListDetailsResponse?.data?.priceList?.[0];
      const criteria = priceListDetailsResponse?.data?.priceList[0]?.criteria;
      setPriceListDetailsRes({
        startDate: responseData?.startDate
          ? moment(new Date(responseData?.startDate)).format('YYYY-MM-DD')
          : '-',
        endDate: responseData?.endDate
          ? moment(new Date(responseData?.endDate)).format('YYYY-MM-DD')
          : '-',
      });

      const newState = {
        id: responseData?.priceListId,
        name: responseData?.name,
        code: responseData?.code,
        startDate: responseData?.startDate
          ? moment(new Date(responseData?.startDate)).format('YYYY-MM-DD')
          : '-',
        endDate: responseData?.endDate
          ? moment(new Date(responseData?.endDate)).format('YYYY-MM-DD')
          : '-',
        type: 'manual',
        criteria: responseData?.criteria,
        codeErr: false,
        dateSelected: 'activateEndStart',
        selectedCriteria:
          criteria === CriteriaEnum.CUSTOMER
            ? 'customer'
            : criteria === CriteriaEnum.CFA
              ? 'cfa'
              : 'segment',
        modifiedList: priceListDetailsResponse?.data?.products
          ?.flatMap((x) => x?.productVariants)
          ?.map((pvItems, index) => {
            return {
              sNo: index + 1,
              skuCode: pvItems?.sku,
              productTitle: pvItems?.name || '-',
              status: pvItems?.enabled ? 'ACTIVE' : 'EXPIRED',
              categories:
                pvItems?.categories?.map(
                  (category) => category?.categoryName
                )[0] || '-',
              id: pvItems?.productVariantId,
              sellingPrice:
                toMajorCurrency(pvItems?.price || 0).toString() || '',
              marginPrice: toMajorCurrency(pvItems?.PTR || 0)?.toString() || '',
              price: toMajorCurrency(pvItems?.mPrice || 0)?.toString() || '',
              ptr: toMajorCurrency(pvItems?.mPTR || 0)?.toString() || '',
              isModified: false,
              segments: pvItems?.segments || [],
            };
          }),
        // segmentValue: segmentValue,
        // segmentIds: segmentValue?.map((item) => item.id),
        // cfaValue: cfaValue,
        // customerValue: customerValue,
        // cfaIds: cfaValue?.map((item) => item.id),
        // customerIds: customerValue?.map((item) => item.id),
        // cfaName: cfaValue?.map((item) => item.name),
        // customerName: customerValue?.map((item) => item.name),
        totalCount: responseData?.totalCount,
      };

      setPriceListData((prevState) => ({ ...prevState, ...newState }));
    }
  }, [priceListDetailsResponse]);

  console.log('priceListData', priceListData);

  useEffect(() => {
    if (page === 1) {
      const updatedModifiedList = priceListData.modifiedList.map((item) => ({
        ...item,

        isModified: true,
      }));
      setModifiedProductsData(updatedModifiedList);
    }
  }, [priceListData]);

  const onClickContinue = () => {
    dispatch(updateSearchKey(''));
    dispatch(updateSearchActive(false)); // Set searchActive to false

    if (page === 2) {
      setOpenConfirmationModal(true);
      return;
    }
    if (page === 3) {
      createPriceList();
    }
    if (page < 3) {
      setPage((prev) => prev + 1);
    }
  };

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

  useEffect(() => {
    if (productPriceListRes?.isSuccess) {
      const inputData: InputSet[] = [];
      const data = productPriceListRes?.data?.products
        ?.flatMap((x: { productVariants }) => x.productVariants)
        .map((pvItems, index: number) => {
          inputData.push({
            id: pvItems?.productVariantId?.toString() ?? '',
            price: '',
            ptr: '',
            isModified: false,
          });

          return {
            sNo: (pageNo - 1) * pageSize + index + 1,
            skuCode: pvItems.sku,
            productTitle: pvItems.name || '-',
            status: pvItems.enabled ? 'ACTIVE' : 'EXPIRED',
            categories:
              pvItems.categories?.map(
                (category: { categoryName: any }) => category.categoryName
              )[0] || '-',
            id: pvItems.productVariantId,
            sellingPrice: toMajorCurrency(pvItems.price || 0).toString() || '',
            marginPrice: toMajorCurrency(pvItems.PTR || 0)?.toString() || '',
            price: toMajorCurrency(pvItems.mPrice || 0)?.toString() || '',
            ptr: toMajorCurrency(pvItems.mPTR || 0)?.toString() || '',
            facets: pvItems.facets || [],
            segments: pvItems?.segments,
          };
        });
      setColumnData(data);
      setTemp(data);
      setAllInputData(inputData);

      if (getUpdatePriceListValue()) {
        const previousModifiedData = productPriceListRes?.data?.products
          .flatMap((item) => item.productVariants ?? [])
          .map((items, index: number) => ({
            sNo: index + 1,
            skuCode: items.sku,
            productTitle: items.name || '-',
            status: items.enabled ? 'ACTIVE' : 'EXPIRED',
            categories:
              items.categories?.map((category) => category.categoryName)[0] ||
              '-',
            id: items.productVariantId,
            sellingPrice: toMajorCurrency(items.price || 0).toString() || '',
            marginPrice: toMajorCurrency(items.PTR || 0)?.toString() || '',
            price: toMajorCurrency(items.mPrice || 0)?.toString() || '',
            ptr: toMajorCurrency(items.mPTR || 0)?.toString() || '',
            isPreviouslyModified: true,
            facets: items.facets || [],
          }));

        setModifiedData(previousModifiedData);
      }

      const modifiedIndices = productPriceListRes?.data.products.flatMap(
        (item, index) => (item?.isModified ? [index] : [])
      );
      setModifiedRow(modifiedIndices);
      setAllProductNumber &&
        setAllProductNumber(productPriceListRes?.data?.total || 0);
    }
  }, [productPriceListRes]);

  //doubt
  const setAllProductNumber = (val) => {
    setTotalProduct(val);
  };

  const setProductResponse = (productData: Products) => {
    const inputData: InputSet[] = [];
    const data = productData?.products
      ?.flatMap((x) => x.productVariants)
      .map((pvItems, index) => {
        inputData.push({
          id: pvItems?.productVariantId?.toString() ?? '',
          price: '',
          ptr: '',
          isModified: false,
        });
        return {
          sNo: (pageNo - 1) * pageSize + index + 1,
          skuCode: pvItems.sku,
          productTitle: pvItems.name || '-',
          status: pvItems.enabled ? 'ACTIVE' : 'EXPIRED',
          categories:
            pvItems.categories?.map((category) => category.categoryName)[0] ||
            '-',
          id: pvItems.productVariantId,
          sellingPrice: (pvItems.price || 0).toString() || '',
          marginPrice: (pvItems.PTR || 0)?.toString() || '',
          price: (pvItems.mPrice || 0)?.toString() || '',
          ptr: (pvItems.mPTR || 0)?.toString() || '',
          facets: pvItems.facets || [],
        };
      });
    setColumnData(data);
    setTemp(data);
    setAllInputData(inputData);

    if (getUpdatePriceListValue()) {
      const previousModifiedData = productData?.products
        .flatMap((product) => product.productVariants)
        .map((items, index) => ({
          sNo: index + 1,
          skuCode: items.sku,
          productTitle: items.name || '-',
          status: items.enabled ? 'ACTIVE' : 'EXPIRED',
          categories:
            items.categories?.map((category) => category.categoryName)[0] ||
            '-',
          id: items.productVariantId,
          sellingPrice: (items.price || 0).toString() || '',
          marginPrice: (items.PTR || 0)?.toString() || '',
          price: (items.mPrice || 0)?.toString() || '',
          ptr: (items.mPTR || 0)?.toString() || '',
          isPreviouslyModified: true,
          facets: items.facets || [],
        }));

      setModifiedData(previousModifiedData);
    }

    const modifiedIndices = productData?.products?.flatMap((item, index) =>
      item?.isModified ? [index] : []
    );
    setModifiedRow(modifiedIndices);
    setAllProductNumber && setAllProductNumber(productData?.total || 0);
  };

  useEffect(() => {
    if (productSearchResponse?.isSuccess) {
      setProductResponse(productSearchResponse?.data);
    }
  }, [productSearchResponse]);

  useEffect(() => {
    if (productsResponse?.isSuccess) {
      setProductResponse(productsResponse?.data);
    }
  }, [productsResponse]);

  const getModifiedData = (data: ModifiedList[]): ModifiedList[] => {
    return data?.filter((item) => item?.isModified === true);
  };

  const isFilterEmpty = () => {
    if (
      getSelectedIds(ListInputItemOptions.cfa).length === 0 &&
      getSelectedIds(ListInputItemOptions.divisions).length === 0
    ) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (page === 2) {
      if (searchKey.length >= 3) {
        if (!_.isNull(priceListId)) {
          productPriceListReq({
            productPriceList: {
              sellerWorkspaceId: selectedPrincipal,
              searchKey: searchKey,
            },
            priceListId: priceListId,
            dispatchFilters: isFilterEmpty(),
            includeAllProducts: Boolean(getUpdatePriceListValue()),
          });
        } else {
          productSearch({
            workspaceId: selectedPrincipal,
            params: { pageSize: pageSize },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCategoryCodesList: true,
              includeCollections: true,
              includeCfas: true,
              includeAllProducts: true,
            },
          });
        }
      }
    }
  }, [searchKey]);

  useEffect(() => {
    if (priceListId && updatePriceList) {
      priceListDetails({
        productPriceList: {
          sellerWorkspaceId: selectedPrincipal,
          pageNo: 1,
          pageSize: totalProducts,
        },
        dispatchFilters: false,
        priceListId: priceListId,
        includeAllProducts: false,
      });
    }
  }, [priceListId, updatePriceList]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    if (
      scrollTop + clientHeight >= scrollHeight - 20 &&
      !getPriceListAllDataAPIResponse?.isLoading &&
      !getPriceListAllDataAPIResponse?.isFetching &&
      getPriceListAllDataAPIResponse?.data?.hasMore &&
      getPriceListAllDataAPIResponse?.data?.data.length > 0
    ) {
      // reached bottom → load next page
      // onLoadMore?.(id);
      const criteria = priceListDetailsResponse?.data?.priceList?.[0]?.criteria;
      getPriceListAllDataAPI({
        params: {
          limit: 20,
          page:
            (getPriceListAllDataAPIResponse.originalArgs?.params?.page || 0) +
            1,
          type:
            criteria === CriteriaEnum.CUSTOMER
              ? 'customers'
              : criteria === CriteriaEnum.CFA
                ? 'cfas'
                : 'channels',
          sellerWorkspaceId: selectedPrincipal,
        },
        priceListId,
        workspaceId: selectedPrincipal,
      });
    }
  };
  useEffect(() => {
    if (priceListId && priceListDetailsResponse?.isSuccess) {
      const criteria = priceListDetailsResponse?.data?.priceList?.[0]?.criteria;
      getPriceListAllDataAPI({
        params: {
          limit: 20,
          page: 1,
          type:
            criteria === CriteriaEnum.CUSTOMER
              ? 'customers'
              : criteria === CriteriaEnum.CFA
                ? 'cfas'
                : 'channels',
          sellerWorkspaceId: selectedPrincipal,
        },
        priceListId,
        workspaceId: selectedPrincipal,
      });
    }
  }, [priceListId, priceListDetailsResponse]);

  const fetchProductPriceList = () => {
    if (!_.isNull(priceListId) && !_.isEmpty(priceListId)) {
      productPriceListReq({
        productPriceList: {
          priceListId: priceListId,
          sellerWorkspaceId: selectedPrincipal,
          categoryCodes: getSelevtedVal(ListInputItemOptions.categories),
          skuCode:
            appliedFilters?.stringInputItem?.[StringInputItemOptions.skuCode] ||
            '',
          cfaIds:
            getSelectedIds(ListInputItemOptions.cfa).length === 0
              ? cfaIds
              : getSelectedIds(ListInputItemOptions.cfa),
          customerIds: customerIds,
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
          channelIds: segmentIds,
          pincode: pincode,
          includeDivisions: true,
          includeCfas: true,
          pageNo: pageNo,
          pageSize: pageSize,
          includeCategoryCodesList: true,
          statusFilter: selectedStatus
            ?.filter((x) => x.selected)
            .map((x) => x.id)
            .toString(),
        },
        dispatchFilters: isFilterEmpty(),
        includeAllProducts: Boolean(getUpdatePriceListValue()),
      });
    } else {
      fetchProducts({
        workspaceId: selectedPrincipal,
        params: {
          pageNo: pageNo,
          pageSize: pageSize,
        },
        body: {
          searchKey: searchKey,
          includeAllProducts: true,
          includeFacets: true,
          includeDivisions: true,
          includeCfas: true,
          includeCategoryCodesList: true,
          skuCode:
            appliedFilters?.stringInputItem?.[StringInputItemOptions.skuCode] ||
            '',
          sortDirection: sortDirection,
          sortBy: sortBy,
          cfaIds:
            getSelectedIds(ListInputItemOptions.cfa).length === 0
              ? cfaIds
              : getSelectedIds(ListInputItemOptions.cfa),
          customerIds: customerIds,
          divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        },
        dispatchFilter: isFilterEmpty(),
      });
    }
  };

  useEffect(() => {
    if (page === 2) {
      if (searchKey?.length === 0) {
        fetchProductPriceList();
      }
    }
  }, [
    cfaIds,
    customerIds,
    selectedPrincipal,
    page,
    appliedFilters,
    searchKey,
    pageNo,
    pageSize,
  ]);

  const closeWarningModal = () => {
    setOpenWarningModal(false);
    navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
  };

  const getColor = (status: string) => {
    if (status === 'EXPIRED' || status === 'DEACTIVATE') {
      return {
        bgColor: '#C935321A',
        fontColor: '#C93532',
      };
    } else if (status === 'SCHEDULED') {
      return {
        bgColor: '#DBE9FF',
        fontColor: '#0067FF',
      };
    } else if (status === 'DRAFT') {
      return {
        bgColor: '#F1F2F4',
        fontColor: '#626F86',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onOpenDrawer = (id: number) => {
    setIsOpenDetailsDrawer(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setIsOpenDetailsDrawer(false);
    setSelectedId(0);
  };

  useEffect(() => {
    if (page === 2) {
      onChange('modifiedList', modifiedProductsData);
    }
  }, [modifiedProductsData, page]);

  const startRecord = !_.isNull(priceListId)
    ? productPriceListRes?.data?.startRecord
    : productsResponse?.data?.startRecord;
  const endRecord = !_.isNull(priceListId)
    ? productPriceListRes?.data?.endRecord
    : productsResponse?.data?.endRecord;
  const totalRecords = !_.isNull(priceListId)
    ? productPriceListRes?.data?.totalRecords ||
      productPriceListRes?.data?.total
    : productsResponse?.data?.totalRecords || productsResponse?.data?.total;

  return {
    page,
    setPage,
    onClickContinue,
    totalProduct,
    openConfirmationModal,
    setOpenConfirmationModal,
    theme,
    openSuccessModal,
    isCriteriaListLoading: getPriceListAllDataAPIResponse?.isLoading,
    setOpenSuccessModal,
    isUpdated,
    navigate,
    openWarningModal,
    closeWarningModal,
    warningMessage,
    setWarningMessage,
    onChange,
    priceListId,
    setTotalProduct,
    sortBy,
    setSortBy,
    sortDirection,
    setSortDirection,
    searchKey,
    getSelectedIds,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    setModifiedProductsData,
    productsResponse,
    productSearchResponse,
    productPriceListRes,
    priceListData,
    setPriceListData,
    modifiedProductsData,
    modifiedColumns,
    filteredData,
    setFilteredData,
    temp,
    setTemp,
    setAllInputData,
    setModifiedData,
    activeRow,
    setActiveRow,
    activeInputType,
    setActiveInputType,
    keyboardHandler,
    handleInputChange,
    onOpenDrawer,
    onCloseDrawer,
    getColor,
    getUpdatePriceListValue,
    onSelectPage,
    getModifiedData,
    startRecord,
    endRecord,
    totalRecords,
    modified,
    setModified,
    columnData,
    columns,
    modifiedRows,
    selectedId,
    isOpenDetailsDrawer,
    setIsSearchFocused,
    isSearchFocused,
    createPriceList,
    handleScroll,
  };
};
