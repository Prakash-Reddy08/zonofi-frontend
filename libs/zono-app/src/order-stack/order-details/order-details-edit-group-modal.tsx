import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ComOrderData,
  ComOrderDataLine,
  dispatch,
  getSuccessOrderModal,
  OrderDiscount,
  ProductVariants,
  SuccessOrderModalType,
  updateSuccesOrderModal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React, { Ref, forwardRef } from 'react';
import { useCancelOrder, useSuccessOrder } from '../../hooks';
import { SuccessModal, OrderWarningModal } from '../../modals';
import { ReorderModal, StatusHistoryModal } from '../../order-stack';
import {
  AddProductToOrderModalType,
  DiscountType,
  OrderDetailsEditModalGroupRefObject,
  OrderDiscountLevel,
} from '../../types';
import { AddOrderDiscountModal } from './add-order-discount-modal';
import { AddProductToOrderModal } from './add-product-to-order-modal';
import { OrderDownloadModal } from './order-download-modal';
import { OrderLineDetailModal } from './order-line-detail-modal';
import { OrderSummaryModal } from './order-summary-modal';
import { OrderTagModal } from './order-tag-modal';
import { Image, ImageSourcePropType } from 'react-native';
import { PNGS } from '../../assets';
import { Strings } from '../../constants';
import { FullScreenModalWrapperHandle } from '../../common';

interface OrderDetailsEditModalGroupProps {
  status?: string;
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
    orderDiscountType: OrderDiscountLevel,
  ) => void;
  getOrder: () => void;
  orderId: string;
  orderLevelDiscount?: OrderDiscount;
}

export const OrderDetailsEditModalGroup = forwardRef(
  (
    props: OrderDetailsEditModalGroupProps,
    ref: Ref<OrderDetailsEditModalGroupRefObject>,
  ) => {
    const {
      status,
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
      getOrder,
      orderId,
      orderLevelDiscount,
    } = props;

    // reduxt
    const successOrderModal = useAppSelector(getSuccessOrderModal);
    // ref
    const downloadRef = React.useRef<BottomSheetModal>(null);
    const statusHistoryRef = React.useRef<BottomSheetModal>(null);
    const reorderRef = React.useRef<BottomSheetModal>(null);
    const addProductToOrderModalRef = React.useRef<BottomSheetModal>(null);
    const orderDiscountModalRef = React.useRef<BottomSheetModal>(null);
    const orderLineDetailModalRef = React.useRef<BottomSheetModal>(null);
    const orderSummaryModalRef = React.useRef<BottomSheetModal>(null);
    const orderTagModalRef = React.useRef<BottomSheetModal>(null);
    const cancelOrderRef = React.useRef<BottomSheetModal>(null);
    const successOrderRef = React.useRef<FullScreenModalWrapperHandle>(null);

    const showDownloadModal = () => downloadRef?.current?.present();
    const showStatusHistory = () => statusHistoryRef?.current?.present();
    const showReorderModal = () => reorderRef?.current?.present();
    const showAddProductModal = () =>
      addProductToOrderModalRef?.current?.present();
    //discount ref
    const showDiscountModal = () => orderDiscountModalRef?.current?.present();

    const showOrderLineDetailModal = () =>
      orderLineDetailModalRef?.current?.present();

    const showOrderSummaryModal = () =>
      orderSummaryModalRef?.current?.present();
    const showOrderTagModal = () => orderTagModalRef?.current?.present();
    const showSuccessOrderModal = () => successOrderRef?.current?.present();
    const hideSuccessOrderModal = () => successOrderRef?.current?.close();
    const showCancelOrderModal = () => cancelOrderRef?.current?.present();
    const hideCancelOrderModal = React.useCallback(
      () => cancelOrderRef?.current?.dismiss(),
      [],
    );

    const {
      headerText: cancelOrderHeaderTxt,
      bodyText: cancelOrderBodyTxt,
      primaryBtn: cancelOrderPrimaryBtn,
      secondaryBtn: cancelOrderSecondaryBtn,
      isLoading: cancelOrderIsLoading,
      isError: cancelOrderIsError,
    } = useCancelOrder({
      customerId: orderSummary?.customerId,
      orderId: Number(orderId),
      customerName: orderSummary?.customerName,
      onSuccess: () => {
        dispatch(
          updateSuccesOrderModal({
            isOpen: true,
            type: SuccessOrderModalType.CANCELLED,
            data: {
              customerName: orderSummary?.customerName,
            },
          }),
        );
      },
      onClose: hideCancelOrderModal,
    });

    const {
      primaryText: successOdrPrimryTxt,
      secondaryText: successOdrScondryTxt,
      primaryBtn: successOdrPrimryBtn,
    } = useSuccessOrder({
      onClose: () =>
        dispatch(
          updateSuccesOrderModal({
            isOpen: false,
            type: null,
          }),
        ),
    });

    React.useImperativeHandle(ref, () => ({
      showDownloadModal,
      showStatusHistory,
      showReorderModal,
      showAddProductModal,
      showDiscountModal,
      showOrderLineDetailModal,
      showOrderSummaryModal,
      showOrderTagModal,
      showCancelOrderModal,
    }));

    React.useEffect(() => {
      if (successOrderModal.isOpen) {
        showSuccessOrderModal();
      } else {
        hideSuccessOrderModal();
      }
    }, [successOrderModal.isOpen]);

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
          orderLevelDiscount={orderLevelDiscount}
        />
        <OrderDownloadModal
          ref={downloadRef}
          orderId={orderId}
          refOrderNumber={
            orderSummary?.orderNumber || `<${Strings.NOT_AVAILABLE}>`
          }
          customerId={orderSummary?.customerId}
          poFileId={orderSummary?.poFileId}
        />
        <ReorderModal bottomSheetModalRef={reorderRef} />
        <StatusHistoryModal
          bottomSheetModalRef={statusHistoryRef}
          status={status as string}
        />
        <OrderLineDetailModal
          ref={orderLineDetailModalRef}
          orderLine={selectedLine}
        />
        <OrderSummaryModal ref={orderSummaryModalRef} data={orderSummary} />
        <OrderTagModal
          ref={orderTagModalRef}
          tags={orderSummary?.tags}
          getOrder={getOrder}
          orderIds={[Number(orderId)]}
        />
        <OrderWarningModal
          ref={cancelOrderRef}
          headerText={cancelOrderHeaderTxt}
          bodyText={cancelOrderBodyTxt}
          primaryBtn={cancelOrderPrimaryBtn}
          isLoading={cancelOrderIsLoading}
          isError={cancelOrderIsError}
          secondaryBtn={cancelOrderSecondaryBtn}
          icon={<Image source={PNGS.CancelBox as ImageSourcePropType} />}
        />
        <SuccessModal
          ref={successOrderRef}
          primaryText={successOdrPrimryTxt}
          secondaryText={successOdrScondryTxt}
          primaryBtn={successOdrPrimryBtn}
        />
      </React.Fragment>
    );
  },
);
