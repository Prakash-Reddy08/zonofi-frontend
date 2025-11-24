import React, { useRef } from 'react';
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
import { CreateOrderWorkbookProps } from './model';
import { WorkbookHeader } from './components/workbook-header';
import { themeBalham, themeMaterial, themeQuartz } from 'ag-grid-community';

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
}) => {
  const gridRef = useRef<AgGridReact<any> | null>(null);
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
    dropDownMaxHeight,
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
  });

  const context = {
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
    // dropdownPosition,
    dropDownMaxHeight,
    isUserAllowedToEditPrice,
    discountRef,
    customerId,
    openDropdownForCell,
    closeDropdown,
    handleSearchChange,
    setActiveProductItem,
    dropdownState,
  };

  console.log('activeProductItem: ', activeProductItem);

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
          ref={tableRef as any}
        >
          <AgGridReact
            ref={gridRef}
            theme={themeQuartz}
            rowData={dataRows}
            columnDefs={columnDefs}
            context={context}
            components={{
              productTitleEditor: ProductTitleEditor,
              qtyEditor: QtyEditor,
              priceEditor: PriceEditor,
              discountRenderer: DiscountRenderer,
              deleteRenderer: DeleteRenderer,
            }}
            singleClickEdit
            stopEditingWhenCellsLoseFocus={false}
            onCellValueChanged={handleCellValueChanged}
            onCellFocused={handleCellFocused}
            onCellKeyDown={handleCellKeyDown}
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
              } as UpdatedLine)
          )}
          otherAdditionalState={otherDetails}
          updateAdditionalSetting={updateDetails}
          shippingAddress={shippingAddress}
        />
      )}
      {dropdownState.open && (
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
            dropdownRef={dropdownRef}
            onSelectProduct={(item) => {
              const isReplace =
                dataRows[dropdownState.rowIndex!]?.productVariantId ||
                dataRows[dropdownState.rowIndex!]?.poFileLineId;
              if (isReplace) {
                onReplaceProduct(item);
              } else {
                onSelectProduct(item);
              }
              closeDropdown();
            }}
            onReplaceProduct={onReplaceProduct}
            isLoading={listProductsAPIResponse?.isLoading}
            searchKey={searchKey}
            total={listProductsAPIResponse?.data?.total || 0}
            productsList={listProductsAPIResponse?.data?.products}
            addingToCart={
              addToCartAPIResponse?.isLoading ||
              editOrderResponse?.isLoading ||
              replaceUnmappedProductAPIResponse?.isLoading
            }
            pvidAddingToCart={
              addToCartAPIResponse?.originalArgs?.body?.lines?.[0]
                ?.productVariantId ||
              editOrderResponse?.originalArgs?.body?.lines?.[0]
                ?.productVariantId ||
              replaceUnmappedProductAPIResponse?.originalArgs?.body?.lines?.[0]
                ?.productVariantId
            }
            dataRows={dataRows}
            activeProductItem={activeProductItem}
            dropdownListItemsRef={dropdownListItemsRef}
            activeRow={dropdownState.rowIndex ?? 0}
            className="dropdown-bottom"
            dropDownMaxHeight={260}
          />
        </div>
      )}
    </div>
  );
};
