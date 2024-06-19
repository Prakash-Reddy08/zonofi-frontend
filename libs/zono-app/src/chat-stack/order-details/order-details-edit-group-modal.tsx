import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';

import {
  ComOrderData,
  ComOrderDataLine,
  ListInputItemOptions,
  ProductVariants
} from '@zonofi/seller-rtk-store';
import { StatusHistoryModal } from '../../order-stack';
import { ReorderModal } from '../../order-stack/reorder-modal';
import { RNSmartFilter } from '../../smart-filter';
import {
  AddProductToOrderModalType,
  DiscountType,
  OrderDetailsEditModalGroupRefObject,
  OrderDiscountLevel
} from '../../types';
import { AddOrderDiscountModal } from './add-order-discount-modal';
import { AddProductToOrderModal } from './add-product-to-order-modal';

interface OrderDetailsEditModalGroupProps {
  // variant: 'order' | 'po';
  // data: LineData[] | POLines[];
  // renderSearchItem: (item: LineData | POLines, index?: number) => JSX.Element;
  status?: string;
  // id: string;
  // invoices: OrderInvoice[];
  // orderNumber: string;
  // orderFileName: string;

  //
  modalType: AddProductToOrderModalType;
  editLines: ComOrderDataLine[];
  onSave: (updatedLine: ComOrderDataLine, isPriceUpdated?: boolean) => void;
  onDelete: (item: ComOrderDataLine) => void;
  onAddNewProduct: (product: ProductVariants) => void;
  onRemapProduct: (product: ProductVariants) => void;
  orderDiscountType: OrderDiscountLevel;
  selectedLine: ComOrderDataLine;
  orderSummary: ComOrderData;
  onApplyDiscount: (
    line: ComOrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => void;
}

export const OrderDetailsEditModalGroup = forwardRef(
  (
    props: OrderDetailsEditModalGroupProps,
    ref: Ref<OrderDetailsEditModalGroupRefObject>
  ) => {
    const {
      // variant,
       status,
      // id,
      // invoices,
      // orderNumber,
      // orderFileName,

      modalType,
      editLines,
      onSave,
      onDelete,
      onAddNewProduct,
      onRemapProduct,
      orderDiscountType,
      selectedLine,
      orderSummary,
      onApplyDiscount,
    } = props;

    const searchRef = React.useRef<BottomSheetModal>(null);
    const filterRef = React.useRef<BottomSheetModal>(null);
    const downloadRef = React.useRef<BottomSheetModal>(null);
    const statusHistoryRef = React.useRef<BottomSheetModal>(null);
    const reorderRef = React.useRef<BottomSheetModal>(null);
    const addProductToOrderModalRef = React.useRef<BottomSheetModal>(null);
    const orderDiscountModalRef = React.useRef<BottomSheetModal>(null);

    const showSearchModal = () => searchRef?.current?.present();
    const showFilterModal = () => filterRef?.current?.present();
    const showDownloadModal = () => downloadRef?.current?.present();
    const showStatusHistory = () => statusHistoryRef?.current?.present();
    const showReorderHistory = () => reorderRef?.current?.present();
    const showAddProductModal = () => addProductToOrderModalRef?.current?.present();
    const showDiscountModal = () => orderDiscountModalRef?.current?.present();

    React.useImperativeHandle(ref, () => ({
      showDownloadModal,
      showFilterModal,
      showSearchModal,
      showStatusHistory,
      showReorderHistory,
      showAddProductModal,
      showDiscountModal,
    }));

    return (
      <React.Fragment>
        {/* <InvoiceDownloadModal
          ref={downloadRef}
          invoices={invoices}
          orderNo={orderNumber}
          summaryFileName={orderFileName}
          variant={variant}
          selectedId={id}
        /> */}
        <StatusHistoryModal
          bottomSheetModalRef={statusHistoryRef}
          status={status}
        />
        <ReorderModal bottomSheetModalRef={reorderRef} />
        {/* <OrderDetailsSearchModal
          ref={searchRef}
          data={data}
          variant={variant}
          renderSearchItem={renderSearchItem}
        /> */}
        <AddProductToOrderModal
          type={modalType}
          ref={addProductToOrderModalRef}
          orderLines={editLines}
          onAddNewProduct={onAddNewProduct}
          onDelete={onDelete}
          onSave={onSave}
          onRemapProduct={onRemapProduct}
        />
        <AddOrderDiscountModal
          ref={orderDiscountModalRef}
          onApply={onApplyDiscount}
          orderDiscountType={orderDiscountType}
          data={selectedLine}
          orderSummary={orderSummary}
        />
        <RNSmartFilter
          ref={filterRef}
          listInputItemOptions={[
            ListInputItemOptions.divisions,
            ListInputItemOptions.invoice,
            ListInputItemOptions.scheme,
          ]}
        />
      </React.Fragment>
    );
  }
);
