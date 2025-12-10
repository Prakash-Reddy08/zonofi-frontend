import React, { useCallback, useRef } from 'react';
import './create-order-workbook-v2.scss';
import { TableSkeleton } from '@zonofi/shared';
import { useCreateOrderWorkbook } from './hooks/useCreateOrderWorkbook';
import { CreateOrderWorkbookDropdown } from './components/dropdown/create-order-workbook-dropdown';
import { PriceEditor } from './components/price-editor';
import {
  UpdatedLine,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { OrderNoteDisplay } from '@zonofi/seller-design-system';

import { AgGridReact } from 'ag-grid-react';
import { ProductTitleEditor } from './components/title-editor';
import { QtyEditor } from './components/qty-editor';
import { DiscountRenderer } from './components/discount-rendered';
import { DeleteRenderer } from './components/delete-rendered';
import { CreateOrderContext, CreateOrderWorkbookProps } from './model';
import { WorkbookHeader } from './components/workbook-header';
import { GridReadyEvent, themeQuartz } from 'ag-grid-community';
import { QtyDisplay } from './components/qty-display';
import { PriceRenderer } from './components/price-renderer';
import { ProductTitleEditorAutoComplete } from './components/title-editor-autocomplete';

export const CreateOrderWorkbookV2: React.FC<CreateOrderWorkbookProps> = ({
  callCartAPI,
  productsInCart,
  cartAPIResponse,
  onDelete,
  onReplace,
  onChangeQuantity,
  editOrderResponse,
  footerRef,
  onDeleteUnmapped,
  onApplyLineLevelDiscount,
  onCloseDrawer,
  onReplaceUnMappedProduct,
  triggerFooterKeyboardEvent,
  footerFocusedAction,
  setTriggerFooterKeyboardEvents,
  setFooterFocusedAction,
  onChangePrice,
  replaceUnmappedProductAPIResponse,
  orderNotes,
  shippingAddress,
  otherDetails,
  updateDetails,
  triggerToastMessage,
}) => {
  const discountRef = useRef<any>(null);
  const workspaceId = useAppSelector(getWorkspaceId);

  const {
    dataRows,
    showKeys,
    setShowKeys,
    onDeleteProduct,
    onSelectProduct,
    onReplaceProduct,
    searchKey,
    setSearchKey,
    addToCartAPIResponse,
    listProductsAPIResponse,
    dropdownRef,
    activeProductItem,
    dropdownListItemsRef,
    onApplyDiscount,
    openDiscountForRowIndex,
    setOpenDiscountForRowIndex,
    isUserAllowedToEditPrice,
    tableRef,
    publishToBotAPIResponse,
    selected,
    setSelected,
    customerId,
    handleCellFocused,
    handleCellKeyDown,
    handleCellValueChanged,
    columnDefs,
    listProductsAPI,
    setActiveProductItem,
    openDropdownForCell,
    closeDropdown,
    handleSearchChange,
    dropdownState,
    setDropdownState,
    onClickProduct,
    onPriceBlur,
    onQuantityBlur,
    gridRef,
    isAddingToCart,
    pvidAddingToCart,
    handleGridWrapperFocus,
    fetchProductsFromAPI,
  } = useCreateOrderWorkbook({
    callCartAPI,
    productsInCart,
    cartAPIResponse,
    onDelete,
    onChangeQuantity,
    editOrderResponse,
    footerRef,
    onReplace,
    onDeleteUnmapped,
    onApplyLineLevelDiscount,
    onCloseDrawer,
    onReplaceUnMappedProduct,
    triggerFooterKeyboardEvent,
    footerFocusedAction,
    setTriggerFooterKeyboardEvents,
    setFooterFocusedAction,
    onChangePrice,
    replaceUnmappedProductAPIResponse,
    triggerToastMessage,
  });

  const context: CreateOrderContext = {
    onClickProduct,
    onSelectProduct,
    onReplaceProduct,
    onDeleteProduct,
    onApplyDiscount,
    onChangeQuantity,
    onChangePrice,
    openDiscountForRowIndex,
    setOpenDiscountForRowIndex,
    listProductsAPIResponse,
    addToCartAPIResponse,
    replaceUnmappedProductAPIResponse,
    searchKey,
    setSearchKey,
    activeProductItem,
    dropdownRef,
    dropdownListItemsRef,
    isUserAllowedToEditPrice,
    discountRef,
    customerId,
    openDropdownForCell,
    closeDropdown,
    handleSearchChange,
    setActiveProductItem,
    dropdownState,
    onPriceBlur,
    onQuantityBlur,
    dropdownLoading: listProductsAPIResponse?.isLoading,
    total: listProductsAPIResponse?.data?.total || 0,
    productsList: listProductsAPIResponse?.data?.products || [],
    addingToCart: isAddingToCart,
    pvidAddingToCart,
    dataRows,
    fetchProductsFromAPI,
  };

  const handleGridReady = useCallback((params: GridReadyEvent) => {
    setTimeout(() => {
      const rowIndex = 0; // First empty row
      params.api.setFocusedCell(rowIndex, 'productTitle');
    }, 150);
  }, []);
  if (
    (cartAPIResponse?.isLoading &&
      cartAPIResponse?.originalArgs?.isFirstCall) ||
    publishToBotAPIResponse?.isLoading
  ) {
    return <TableSkeleton columnCount={3} />;
  }

  return (
    <div className="create-order-workbook">
      <WorkbookHeader
        selected={selected}
        setSelected={setSelected}
        showKeys={showKeys}
        setShowKeys={setShowKeys}
      />
      {selected === 0 ? (
        <div
          className="create-order-workbook-table-root primary-font-regular ag-theme-quartz"
          id="notebook-table-wrapper"
          ref={tableRef as any}
          tabIndex={-1}
          onFocus={handleGridWrapperFocus}
        >
          <AgGridReact
            rowHeight={40}
            headerHeight={40}
            ref={gridRef}
            theme={themeQuartz.withParams({
              borderWidth: 2,
            })}
            rowData={dataRows}
            columnDefs={columnDefs}
            getRowId={(params) => params.data.rowId}
            onGridReady={handleGridReady}
            context={context}
            suppressHeaderFocus={true}
            components={{
              productTitleEditor: ProductTitleEditorAutoComplete,
              qtyEditor: QtyEditor,
              priceEditor: PriceEditor,
              discountRenderer: DiscountRenderer,
              deleteRenderer: DeleteRenderer,
              qtyDisplay: QtyDisplay,
              priceRenderer: PriceRenderer,
            }}
            singleClickEdit
            stopEditingWhenCellsLoseFocus={false}
            onCellValueChanged={handleCellValueChanged}
            onCellFocused={handleCellFocused}
            onCellKeyDown={handleCellKeyDown}
            enterNavigatesVertically={false}
            defaultColDef={{
              sortable: false,
              filter: false,
              resizable: false,
              suppressMovable: true,
            }}
          />
        </div>
      ) : (
        <OrderNoteDisplay
          orderNoteData={orderNotes}
          customerId={customerId}
          lines={productsInCart?.map(
            (line) =>
              ({
                quantity: line?.quantity,
                productVariantId: line?.productVariantId,
                unitPrice: line?.unitPrice,
                orderId: line?.orderId,
                customerId: customerId,
              }) as UpdatedLine
          )}
          otherAdditionalState={otherDetails}
          updateAdditionalSetting={updateDetails}
          shippingAddress={shippingAddress}
        />
      )}
      {/* {dropdownState.open && (
        <div
          className="create-order-workbook-table-dropdown primary-font-regular"
          style={{
            position: 'fixed',
            top: dropdownState.top,
            left: dropdownState.left,
            zIndex: 9999,
          }}
          tabIndex={-1}
          ref={dropdownRef}
        >
          <CreateOrderWorkbookDropdown
            onSelectProduct={onClickProduct}
            onReplaceProduct={onReplaceProduct}
            isLoading={listProductsAPIResponse?.isLoading}
            searchKey={searchKey}
            total={listProductsAPIResponse?.data?.total || 0}
            productsList={listProductsAPIResponse?.data?.products || []}
            addingToCart={isAddingToCart}
            pvidAddingToCart={pvidAddingToCart}
            dataRows={dataRows}
            activeProductItem={activeProductItem}
            setActiveProductItem={setActiveProductItem}
            dropdownListItemsRef={dropdownListItemsRef}
            activeRow={dropdownState.rowIndex ?? 0}
            className="dropdown-bottom"
            dropDownMaxHeight={260}
            dropdownRef={dropdownRef}
            closeDropdown={closeDropdown}
          />
        </div>
      )} */}
    </div>
  );
};
