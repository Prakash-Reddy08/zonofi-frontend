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
    createPriceList,
    handleScroll,
    isCriteriaListLoading,
  } = usePriceListHook();

  const getPage = () => {
    switch (page) {
      case 1:
        return (
          <PriceListForm
            priceListData={priceListData}
            onChange={onChange}
            createPriceList={createPriceList}
            handleScroll={handleScroll}
            isCriteriaListLoading={isCriteriaListLoading}
          />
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
            isUpdated={isUpdated}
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
        onContinue={() => onClickContinue()}
      />
      {getPage()}
      {/* <BottomView
        priceListData={priceListData}
        page={page}
        onContinue={() => onClickContinue()}
        bottomData={totalProduct}
        modifiedProductsData={modifiedProductsData}
      /> */}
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
