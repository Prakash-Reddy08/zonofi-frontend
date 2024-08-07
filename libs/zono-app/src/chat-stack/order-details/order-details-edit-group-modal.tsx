import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { Ref, forwardRef } from 'react';

import {
  ComOrderData,
  ComOrderDataLine,
  OrderInvoice,
  ProductVariants,
} from '@zonofi/seller-rtk-store';
import {
  OrderDetailsSearchModal,
  ReorderModal,
  StatusHistoryModal,
} from '../../order-stack';
import {
  AddProductToOrderModalType,
  DiscountType,
  OrderDetailsEditModalGroupRefObject,
  OrderDiscountLevel,
} from '../../types';
import { AddOrderDiscountModal } from './add-order-discount-modal';
import { AddProductToOrderModal } from './add-product-to-order-modal';
import { OrderLineDetailModal } from './order-line-detail-modal';
import { InvoiceDownloadModal } from '../../quick-links-stack';

interface OrderDetailsEditModalGroupProps {
  //order download related props
  variant: 'order' | 'po';
  status?: string;
  downloadId: string;
  invoices: OrderInvoice[];
  orderNumber: string;
  orderFileName: string;

  modalType: AddProductToOrderModalType;
  orderLines: ComOrderDataLine[];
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
      variant,
      status,
      downloadId,
      invoices,
      orderNumber,
      orderFileName,
      modalType,
      orderLines,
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
    const orderLineDetailModalRef = React.useRef<BottomSheetModal>(null);

    const showSearchModal = () => searchRef?.current?.present();
    const showFilterModal = () => filterRef?.current?.present();
    const showDownloadModal = () => downloadRef?.current?.present();
    const showStatusHistory = () => statusHistoryRef?.current?.present();
    const showReorderModal = () => reorderRef?.current?.present();
    const showAddProductModal = () =>
      addProductToOrderModalRef?.current?.present();
    const showDiscountModal = () => orderDiscountModalRef?.current?.present();
    const showOrderLineDetailModal = () =>
      orderLineDetailModalRef?.current?.present();

    React.useImperativeHandle(ref, () => ({
      showDownloadModal,
      showFilterModal,
      showSearchModal,
      showStatusHistory,
      showReorderModal,
      showAddProductModal,
      showDiscountModal,
      showOrderLineDetailModal,
    }));

    return (
      <React.Fragment>
        <AddProductToOrderModal
          type={modalType}
          ref={addProductToOrderModalRef}
          orderLines={orderLines}
          onAddNewProduct={onAddNewProduct}
          onDelete={onDelete}
          onSave={onSave}
          onRemapProduct={onRemapProduct}
          customerId={orderSummary?.customerId}
          cfaId={orderSummary?.cfaId}
        />
        <AddOrderDiscountModal
          ref={orderDiscountModalRef}
          onApply={onApplyDiscount}
          orderDiscountType={orderDiscountType}
          data={selectedLine}
          orderSummary={orderSummary}
        />
        <InvoiceDownloadModal
          ref={downloadRef}
          invoices={invoices.map(({ invoiceId, invoiceNumber }) => ({
            invoiceId,
            docNumber: invoiceNumber,
          }))}
          // orderNo={orderNumber}
          // summaryFileName={orderFileName}
          // variant={variant}
          // selectedId={downloadId}
        />
        <ReorderModal bottomSheetModalRef={reorderRef} />
        <StatusHistoryModal
          bottomSheetModalRef={statusHistoryRef}
          status={status}
        />
        <OrderDetailsSearchModal ref={searchRef} data={orderLines} />
        <OrderLineDetailModal
          ref={orderLineDetailModalRef}
          orderLine={selectedLine}
        />
      </React.Fragment>
    );
  }
);
