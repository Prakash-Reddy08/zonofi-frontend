import {
  ComOrderData,
  ComOrderDataLine,
  DiscountType,
  dispatch,
  ErrorVariants,
  extractDataFromOrder,
  OrderStatusEnum,
  ProductVariants,
  showToast,
  UpdatedLine,
  useCheckoutOrdersMutation,
  useUpdateActiveOrderItemMutation,
  useUpdateDiscountAndPriceOrderMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
  useUpdateQtyOrRemapOrderMutation,
} from '@zonofi/seller-rtk-store';
import { isNull, isUndefined } from 'lodash';
import { OrderDiscountLevel, OrderEditActionType } from '../../types';
import { Strings } from '../../locales';
import { i18nService } from '@zonofi/i18n';

interface OrderDetailsActionsParams {
  sellerWorkspaceId: string;
  customerId: string;
  currentOrderId: string;
  selectedLine: ComOrderDataLine | undefined;
  setEditLines: React.Dispatch<React.SetStateAction<ComOrderDataLine[]>>;
  setOrderDetailsSummary: React.Dispatch<React.SetStateAction<ComOrderData>>;
  orderDetailsSummary: ComOrderData;
  setSelectedLine: React.Dispatch<
    React.SetStateAction<ComOrderDataLine | undefined>
  >;
  editLines: ComOrderDataLine[];
  isPOFile: boolean;
  data: ComOrderData;
  orderId: string;
}

export const useOrderDetailsActions = ({
  sellerWorkspaceId,
  customerId,
  currentOrderId,
  selectedLine,
  setEditLines,
  setOrderDetailsSummary,
  orderDetailsSummary,
  setSelectedLine,
  editLines,
  isPOFile,
  data,
  orderId,
}: OrderDetailsActionsParams) => {
  const [editOrder, editOrderResponse] =
    useUpdateDiscountAndPriceOrderMutation();
  const [replaceOrderLine, replaceOrderLineResponse] =
    useUpdateQtyOrRemapOrderMutation();
  const [replaceOrderLine2] = useUpdateQtyOrRemapOrderMutation();
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();
  const [checkout, checkoutResponse] = useCheckoutOrdersMutation();
  // mapping of unmapped product
  const [remapOrder, remapOrderResponse] = useUpdateActiveOrderItemMutation();

  const onSaveChanges = (
    updatedLine: ComOrderDataLine,
    isPriceUpdated?: boolean,
    type?: OrderEditActionType
  ) => {
    const updateOrder = ['quantity', 'remap'].includes(type!)
      ? replaceOrderLine
      : editOrder;
    updateOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          isPriceUpdated
            ? {
                quantity: updatedLine?.newQty,
                productVariantId: updatedLine?.productVariantId,
                unitPrice: i18nService.convertToMinorCurrency(
                  updatedLine?.newPrice
                ),
              }
            : {
                quantity: updatedLine?.newQty,
                productVariantId: updatedLine?.productVariantId,
                discount: updatedLine?.discount,
                discountType: updatedLine?.discountType,
              },
        ],
        orderId: updatedLine?.orderId?.toString(),
      },
    });
  };

  const onAddNewProduct = (selectedProduct: ProductVariants) => {
    const body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: selectedProduct?.minOrderQty,
          productVariantId: selectedProduct?.productVariantId,
          unitPrice: selectedProduct?.price,
        },
      ],
      orderId: currentOrderId,
    };
    replaceOrderLine({
      workspaceId: sellerWorkspaceId,
      body: body,
    });
  };

  const onRemapProduct = (selectedProduct: ProductVariants) => {
    const unMappedPayload = {
      body: {
        customerId: customerId || '',
        sellerWorkspaceId: sellerWorkspaceId,
        source: 'whatsapp',
        poFileId: orderId,
        lines: [
          {
            productVariantId: selectedProduct?.productVariantId,
            quantity: selectedProduct?.minOrderQty,
            operator: 'add',
            poFileLineId: selectedLine?.poFileLineId,
          },
        ],
      },
      sellerWorkspaceId: sellerWorkspaceId,
    };

    const mappedPayload = {
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            productVariantId: selectedProduct?.id,
            poFileLineId: selectedLine?.poFileLineId,
            quantity: selectedProduct?.minOrderQty,
            orderLineId: selectedLine?.orderLineId,
          },
        ],
        orderId: currentOrderId,
      },
    };

    if (!currentOrderId) {
      remapOrder(unMappedPayload);
      return;
    }

    replaceOrderLine2(mappedPayload).then((editOrderResponse: any) => {
      // res: { data: UpdateOrderResponse } | { error: any }
      if (editOrderResponse?.error || editOrderResponse?.data?.errors?.length) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.ERROR_TRY_AGAIN,
            canDisplay: true,
            responseStatus: '',
          })
        );
      } else {
        //success

        const formattedEditResponse = extractDataFromOrder(
          editOrderResponse?.data?.order,
          editOrderResponse?.data?.orderLines
        );
        const replacedLine = formattedEditResponse?.lines?.[0];
        // update lines
        const foundIndex = editLines.findIndex(
          (line) => line.poFileLineId === replacedLine?.poFileLineId
        );

        const newLines = [...editLines];
        if (foundIndex !== -1) {
          newLines[foundIndex] = replacedLine;
          setEditLines(newLines);
        }
        // update summary
        setOrderDetailsSummary({
          ...orderDetailsSummary,
          total: Number(editOrderResponse?.data?.order?.total || '0'),
          totalWithTax: Number(
            editOrderResponse?.data?.order?.totalWithTax || '0'
          ),
          tax: editOrderResponse?.data?.order?.taxAmount,
          discount: editOrderResponse?.data?.order?.discount,
          skuCount: editOrderResponse?.data?.order?.skucount?.toString() || '0',
        });

        //show notification
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: Strings.PRODUCT_REMAPPED_SUCCESS,
            canDisplay: true,
            responseStatus: '',
          })
        );
      }

      setSelectedLine(undefined);
    });
  };

  const onApplyDiscount = (
    line: ComOrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => {
    let body: any = {
      customerId: customerId,
      lines: [
        {
          quantity: line?.newQty,
          productVariantId: line?.productVariantId,
        } as UpdatedLine,
      ],
      orderId: line?.orderId?.toString(),
    };

    if (orderDiscountType === OrderDiscountLevel.ITEM) {
      body.lines[0] = {
        ...body.lines[0],
        discount: discount,
        discountType: discountType,
      };
    }

    if (orderDiscountType === OrderDiscountLevel.ORDER) {
      body = {
        ...body,
        discount: discount,
        discountType: discountType,
      };
    }
    editOrder({
      workspaceId: sellerWorkspaceId,
      body,
    }).then((editOrderResponse: any) => {
      // res: { data: UpdateOrderResponse } | { error: any }
      if (editOrderResponse?.error || editOrderResponse?.data?.errors?.length) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.ERROR_TRY_AGAIN,
            canDisplay: true,
            responseStatus: '',
          })
        );
      } else {
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: `${orderDiscountType} level discount applied successfully!`,
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    });
  };

  const onDelete = (item: ComOrderDataLine) => {
    replaceOrderLine2({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: 0,
            productVariantId: item?.productVariantId,
            poFileLineId: item?.poFileLineId,
          },
        ],
        orderId: item?.orderId?.toString(),
        poFileId: data?.poFileId,
      },
    }).then((editOrderResponse: any) => {
      // res: { data: UpdateOrderResponse } | { error: any }
      if (editOrderResponse?.error || editOrderResponse?.data?.errors?.length) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.ERROR_TRY_AGAIN,
            canDisplay: true,
            responseStatus: '',
          })
        );
      } else {
        //success

        // update lines
        const filteredEditLines = editLines.filter((line) =>
          isUndefined(item?.productVariantId) || isNull(item?.productVariantId)
            ? line?.poFileLineId !== item?.poFileLineId
            : line?.productVariantId !== item?.productVariantId
        );
        setEditLines(filteredEditLines);

        // update summary
        setOrderDetailsSummary({
          ...orderDetailsSummary,
          total: Number(editOrderResponse?.data?.order?.total || '0'),
          totalWithTax: Number(
            editOrderResponse?.data?.order?.totalWithTax || '0'
          ),
          tax: editOrderResponse?.data?.order?.taxAmount,
          discount: editOrderResponse?.data?.order?.discount,
          skuCount: editOrderResponse?.data?.order?.skucount?.toString() || '0',
        });

        //show notification
        dispatch(
          showToast({
            type: ErrorVariants.SUCCESS,
            message: Strings.PRODUCT_DELETED_SUCCESS,
            canDisplay: true,
            responseStatus: '',
          })
        );
      }
    });
  };

  const onSubmitOrder = () => {
    checkout({
      sellerWorkspaceId,
      customerId,
      poFileIds: [data?.poFileId],
    });
  };

  const onAcceptOrder = () => {
    if (isPOFile) {
      approvePo({
        sellerWorkspaceId,
        customerId: customerId,
        poFileId: orderId,
        status: OrderStatusEnum.APPROVED,
      });
    } else {
      approveOrder({
        workspaceId: sellerWorkspaceId,
        body: [
          {
            orderId: Number(orderId),
            status: OrderStatusEnum.APPROVED,
          },
        ],
      });
    }
  };

  return {
    onSaveChanges,
    onAddNewProduct,
    onRemapProduct,
    onApplyDiscount,
    onDelete,
    onSubmitOrder,
    onAcceptOrder,
    editOrderResponse,
    replaceOrderLineResponse,
    approveOrderResponse,
    approvePoResponse,
    checkoutResponse,
    remapOrderResponse,
  };
};
