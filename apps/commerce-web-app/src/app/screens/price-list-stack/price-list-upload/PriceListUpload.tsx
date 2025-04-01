import React, {
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  PriceListForm,
  PriceListUploadHeader,
  BottomView,
  PriceProductList,
  PriceListDetails,
  TexitWithBgColor,
} from '@zonofi/commerce-price-list-stack';
import '../price-list.scss';
import {
  CriteriaEnum,
  PriceListState,
  dispatch,
  getSearchKey,
  getWorkspaceId,
  getSelectedFilterValues,
  updateMultipleColumnsState,
  updateSearchActive,
  useAppSelector,
  useCreatePriceListMutation,
  useGetProductsListMutation,
  useProductPriceListMutation,
  getAppliedFilters,
  ListInputItemOptions,
  StringInputItemOptions,
  getSelectedFilterIds,
  getPaginationKey,
  updateSearchKey,
} from '@zonofi/seller-rtk-store';
import { ConfirmationModal, SuccessModal } from '@zonofi/commerce-common';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  CFA_COMMERCE_APP_ROUTES,
  ThemeContext,
  WarningModal,
  InputText,
} from '@zonofi/shared';
import moment from 'moment';
import _ from 'lodash';
import { useDispatch } from 'react-redux';
import { usePriceListHook } from '../hooks/price-list-hook';
import { getFormattedAmount } from '@zonofi/common';

const initialState = {
  id: '',
  name: '',
  code: '',
  type: '',
  startDate: '',
  endDate: '',
  criteria: CriteriaEnum.CFA,
  codeErr: false,
  dateSelected: 'activateToday',
  cfaValue: [],
  customerValue: [],
  pincodeValue: [],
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
};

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
}

export const PriceListUpload: React.FC = () => {
  /*
  const [params] = useSearchParams();
  const priceListId = params?.get('id');
  const updatePriceList = params?.get('updatePriceList');

  const isUpdated = updatePriceList ? 'Updated' : 'Created';

  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const [totalProduct, setTotalProduct] = useState(0);
  const [codeErr, setCodeErr] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [createPriceListReq, createPriceListres] = useCreatePriceListMutation();
  const [priceListDetails, priceListDetailsResponse] =
    useProductPriceListMutation();
  const selectedPrincipal = useAppSelector(getWorkspaceId);
  const currentTheme = useContext(ThemeContext); // theme context
  const { theme } = currentTheme;
  const dispatch = useDispatch();

  const priceListDataRef = useRef<PriceListState>(initialState);

  const [pageNo, setPageNo] = useState(1);
  const pagination = useAppSelector(getPaginationKey) || 0;
  const [pageSize, setPageSize] = useState(pagination);
  const searchKey = useAppSelector(getSearchKey) || '';
  const appliedFilters = useAppSelector(getAppliedFilters);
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
  const [sortDirection, setSortDirection] = useState<string>('DESC');
  const location = useLocation();
  const [sortBy, setSortBy] = useState(
    location?.state?.importSource === 'manual' ? 'price' : ''
  );




  const [fetchProducts, productsResponse] = useGetProductsListMutation();
  const [productSearch, productSearchResponse] = useGetProductsListMutation();
  const [productPriceListReq, productPriceListRes] = useProductPriceListMutation();

  const [priceListData, setPriceListData] = useState<PriceListState>(initialState);
  

  const { cfaIds, customerIds, pincode, segmentIds } = priceListData;

  const onChange = (key: string, value: any) => {
    setPriceListData((prevState) => {
      const newState = {
        ...prevState,
        [key]: value,
      };
      priceListDataRef.current = newState;
      return newState;
    });
  };

  const getCriteria = () => {
    const { segmentIds, cfaIds, customerIds } = priceListData;

    if (customerIds?.length) {
      return CriteriaEnum.CUSTOMER;
    } else if (cfaIds?.length) {
      return CriteriaEnum.CFA;
    } else if (segmentIds?.length) {
      return CriteriaEnum.SEGMENT;
    }
  };

  // Create price list
  const createPriceList = () => {
    createPriceListReq({
      createPriceListBody: {
        name: priceListData?.name,
        code: priceListData?.code,
        type: priceListData?.type,
        startDate: priceListData?.startDate,
        endDate: priceListData?.endDate,
        criteria: getCriteria(),
        sellerWorkspaceId: selectedPrincipal,
        priceListItems: priceListData?.modifiedList?.map((item) => ({
          productVariantId: Number(item.id),
          pts: Number(item.price),
          ptr: Number(item.ptr),
        })),
        priceConditions: {
          ...(!_.isEmpty(priceListData?.cfaIds)
            ? { cfaIds: priceListData?.cfaIds }
            : {}),
          ...(!_.isEmpty(priceListData?.customerIds)
            ? { customerIds: priceListData?.customerIds }
            : {}),
          ...(!_.isEmpty(priceListData?.segmentIds)
            ? { channelIds: priceListData?.segmentIds }
            : {}),
        },
      },
    });
  };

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

  useEffect(() => {
    if (page === 2) {
      dispatch(
        updateMultipleColumnsState({
          key: 'priceProductListConfig',
          toggleColumns: [
            { toggleColumn: 'sellingPrice', isVisible: true },
            { toggleColumn: 'newBuyingPrice', isVisible: false },
            { toggleColumn: 'newSellingPrice', isVisible: false },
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

  const ConfirmModal = () => {
    return (
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={() => setPage((prev) => prev + 1)}
        confirmMessage={
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '16px',
              color: '#414854',
            }}
          >
            We’ve mapped {totalProduct} products, with price modifications for{' '}
            {priceListData?.modifiedList?.length} of them . Are you sure you
            want to proceed to review these records?
          </span>
        }
      />
    );
  };

  const successModal = () => {
    return (
      <SuccessModal
        open={openSuccessModal}
        onClose={() => {
          setOpenSuccessModal(false);
          navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
        }}
        successMessage={
          <>
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '20px',
                color: '#414854',
                marginBottom: '18px',
              }}
            >
              Price List {isUpdated}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '16px',
                color: '#414854',
              }}
            >
              {`Price list with name “${priceListData?.name}” and code
              “${priceListData?.code}” has been ${isUpdated} successfully.`}
            </span>
          </>
        }
        buttonText={'Done'}
        onButtonPress={() => {
          setOpenSuccessModal(false);
          navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
        }}
      />
    );
  };

  const closeWarningModal = () => {
    setOpenWarningModal(false);
    navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
  };
  const warningModal = () => {
    return (
      <WarningModal
        open={openWarningModal}
        onClose={() => closeWarningModal()}
        heading={warningMessage}
        cancelButton={{
          text: 'View Price List',
          onPress: () => {
            closeWarningModal();
            setWarningMessage('');
          },
        }}
      />
    );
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

  function getUpdatePriceListValue() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('updatePriceList');
  }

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
            },
          });
        }
      }
    }
  }, [searchKey]);

  useEffect(() => {
    if (page === 2) {
      if (searchKey?.length === 0) {
        if (!_.isNull(priceListId)) {
          productPriceListReq({
            productPriceList: {
              priceListId: priceListId,
              sellerWorkspaceId: selectedPrincipal,
              categoryCodes: getSelevtedVal(ListInputItemOptions.categories),
              skuCode:
                appliedFilters?.stringInputItem?.[
                StringInputItemOptions.skuCode
                ] || '',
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
              includeFacets: true,
              includeDivisions: true,
              includeCfas: true,
              includeCategoryCodesList: true,
              skuCode:
                appliedFilters?.stringInputItem?.[
                StringInputItemOptions.skuCode
                ] || '',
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

  useEffect(() => {
    dispatch(updateSearchActive(false));
  }, [page]);

  */

  /*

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

  useEffect(() => {
    if (priceListId && updatePriceList) {
      priceListDetails({
        productPriceList: {
          sellerWorkspaceId: selectedPrincipal,
        },
        dispatchFilters: false,
        priceListId: priceListId,
        includeAllProducts: false,
      });
    }
  }, [priceListId, updatePriceList]);

  useEffect(() => {
    if (priceListDetailsResponse?.isSuccess) {
      const responseData = priceListDetailsResponse?.data?.priceList?.[0];
      const cfaValue = Array.isArray(responseData?.cfas)
        ? responseData?.cfas?.map((item) => ({
            id: item.cfaId,
            name: item.cfaName,
          }))
        : []; 
      const customerValue = Array.isArray(responseData?.customers)
        ? responseData?.customers?.map((item) => ({
            id: item.customerId,
            name: item.customerName,
          }))
        : [];
        const segmentValue = responseData?.segments?.map((segment, index) => {
          return {
            id: index?.toString(),
            name: segment.channelName,
          };
        }) ?? [];

      const newState = {
        id: responseData?.priceListId,
        name: responseData?.name,
        code: responseData?.code,
        startDate: responseData?.startDate
          ? moment(responseData?.startDate, 'DD-MM-YYYY HH:mm:ss').format(
              'YYYY-MM-DD'
            )
          : '-',
        endDate: responseData?.endDate
          ? moment(responseData?.endDate, 'DD-MM-YYYY HH:mm:ss').format(
              'YYYY-MM-DD'
            )
          : '-',
        type: 'manual',
        criteria: responseData?.criteria,
        codeErr: false,
        dateSelected: 'activateEndStart',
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
              sellingPrice: ((pvItems?.price || 0) / 100).toString() || '',
              initialPrice: ((pvItems?.price || 0) / 100).toString() || '',
              marginPrice: ((pvItems?.PTR || 0) / 100)?.toString() || '',
              isModified: false,
            };
          }),
        segmentValue: segmentValue,
        segmentIds: segmentValue?.map((item) => item.id),
        cfaValue: cfaValue,
        customerValue: customerValue,
        cfaIds: cfaValue?.map((item) => item.id),
        customerIds: customerValue?.map((item) => item.id),
        cfaName: cfaValue?.map((item) => item.name),
        customerName: customerValue?.map((item) => item.name),
      };

      setPriceListData(newState);
      priceListDataRef.current = newState;
    }
  }, [priceListDetailsResponse]);

  */

  const {
    priceListData,
    page,
    setPage,
    totalProduct,
    openConfirmationModal,
    setOpenConfirmationModal,
    theme,
    openSuccessModal,
    setOpenSuccessModal,
    isUpdated,
    navigate,
    openWarningModal,
    closeWarningModal,
    warningMessage,
    setWarningMessage,
    onClickContinue,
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
  } = usePriceListHook();

  // Switch condition for the which page is to be shown
  const getPage = () => {
    switch (page) {
      case 1:
        return (
          <PriceListForm priceListData={priceListData} onChange={onChange} />
        );
      case 2:
        return (
          <PriceProductList
            priceListData={priceListData}
            onChange={onChange}
            priceListId={priceListId}
            page={page}
            setAllProductNumber={(val) => setTotalProduct(val)}
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortDirection={sortDirection}
            setSortDirection={setSortDirection}
            searchKey={searchKey}
            onOpenDrawer={onOpenDrawer}
            onCloseDrawer={onCloseDrawer}
            onSelectPage={onSelectPage}
            getModifiedData={getModifiedData}
            getSelectedIds={getSelectedIds}
            getColor={getColor}
            modifiedRows={modifiedRows}
            columnData={columnData}
            columns={columns}
            modified={modified}
            setModified={setModified}
            selectedId={selectedId}
            pageNo={pageNo}
            setPageNo={setPageNo}
            pageSize={pageSize}
            setPageSize={setPageSize}
            modifiedProductsData={modifiedProductsData}
            setModifiedProductsData={setModifiedProductsData}
            getUpdatePriceListValue={getUpdatePriceListValue}
            isOpenDetailsDrawer={isOpenDetailsDrawer}
            productsResponse={productsResponse}
            productSearchResponse={productSearchResponse}
            productPriceListRes={productPriceListRes}
            modifiedColumns={modifiedColumns}
            filteredData={filteredData}
            setFilteredData={setFilteredData}
            startRecord={startRecord}
            endRecord={endRecord}
            totalRecords={totalRecords}
            temp={temp}
            setTemp={setTemp}
            setAllInputData={setAllInputData}
            setModifiedData={setModifiedData}
            activeRow={activeRow}
            setActiveRow={setActiveRow}
            activeInputType={activeInputType}
            setActiveInputType={setActiveInputType}
            keyboardHandler={keyboardHandler}
            handleInputChange={handleInputChange}
            setIsSearchFocused={setIsSearchFocused}
            isSearchFocused={isSearchFocused}
          />
        );
      case 3:
        return (
          <div className="price-list-upload-page-3">
            <PriceListDetails priceListData={priceListData} />

            <PriceProductList
              priceListData={{
                ...priceListData,
                modifiedList: priceListData.modifiedList.filter(
                  (item) => item.isModified
                ),
              }}
              onChange={onChange}
              page={page}
              priceListId={priceListId}
              setAllProductNumber={(val) => setTotalProduct(val)}
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortDirection={sortDirection}
              setSortDirection={setSortDirection}
              searchKey={searchKey}
              getSelectedIds={getSelectedIds}
              onSelectPage={onSelectPage}
              getModifiedData={getModifiedData}
              modifiedRows={modifiedRows}
              selectedId={selectedId}
              columnData={columnData}
              getColor={getColor}
              columns={columns}
              modified={modified}
              setModified={setModified}
              onOpenDrawer={onOpenDrawer}
              onCloseDrawer={onCloseDrawer}
              pageNo={pageNo}
              startRecord={startRecord}
              endRecord={endRecord}
              totalRecords={totalRecords}
              setPageNo={setPageNo}
              pageSize={pageSize}
              setPageSize={setPageSize}
              isOpenDetailsDrawer={isOpenDetailsDrawer}
              modifiedProductsData={modifiedProductsData}
              setModifiedProductsData={setModifiedProductsData}
              getUpdatePriceListValue={getUpdatePriceListValue}
              modifiedColumns={modifiedColumns}
              filteredData={filteredData}
              setFilteredData={setFilteredData}
              temp={temp}
              setTemp={setTemp}
              setAllInputData={setAllInputData}
              setModifiedData={setModifiedData}
              activeRow={activeRow}
              setActiveRow={setActiveRow}
              activeInputType={activeInputType}
              setActiveInputType={setActiveInputType}
              keyboardHandler={keyboardHandler}
              handleInputChange={handleInputChange}
              setIsSearchFocused={setIsSearchFocused}
              isSearchFocused={isSearchFocused}
            />
          </div>
        );
      default:
        return;
    }
  };

  return (
    <div className="price-list-upload">
      <PriceListUploadHeader
        priceListData={priceListData}
        page={page}
        onClickBack={() => setPage((prev) => prev - 1)}
      />
      {getPage()}
      <BottomView
        priceListData={priceListData}
        page={page}
        onContinue={() => onClickContinue()}
        bottomData={totalProduct}
        modifiedProductsData={modifiedProductsData}
      />
      {
        <ConfirmationModal
          open={openConfirmationModal}
          onClose={() => setOpenConfirmationModal(false)}
          onCheckout={() => setPage((prev) => prev + 1)}
          confirmMessage={
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '16px',
                color: '#414854',
              }}
            >
              We’ve mapped {totalProduct} products, with price modifications for{' '}
              {priceListData?.modifiedList?.length} of them . Are you sure you
              want to proceed to review these records?
            </span>
          }
        />
      }
      {
        <SuccessModal
          open={openSuccessModal}
          onClose={() => {
            setOpenSuccessModal(false);
            navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
          }}
          successMessage={
            <>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '20px',
                  color: '#414854',
                  marginBottom: '18px',
                }}
              >
                Price List {isUpdated}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '16px',
                  color: '#414854',
                }}
              >
                {`Price list with name “${priceListData?.name}” and code
                      “${priceListData?.code}” has been ${isUpdated} successfully.`}
              </span>
            </>
          }
          buttonText={'Done'}
          onButtonPress={() => {
            setOpenSuccessModal(false);
            navigate(CFA_COMMERCE_APP_ROUTES.PRICE_LIST);
          }}
        />
      }
      {
        <WarningModal
          open={openWarningModal}
          onClose={() => closeWarningModal()}
          heading={warningMessage}
          cancelButton={{
            text: 'View Price List',
            onPress: () => {
              closeWarningModal();
              setWarningMessage('');
            },
          }}
        />
      }
    </div>
  );
};
