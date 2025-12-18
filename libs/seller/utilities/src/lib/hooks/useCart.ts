import { useEffect, useState } from 'react';
import {
  ActionIntention,
  DiscountType,
  OtherAdditionState,
  POLineData,
  SelectedLine,
  useCartSummaryMutation,
  useEditOrderMutation,
  useLazyGetCartQuery,
  useManualProductMappingMutation,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';

interface callCartAPIProps {
  workspaceId: string;
  customerId: string;
  sellerWorkspaceId: string;
  includeActiveOrders?: boolean;
  includeSummary?: boolean;
  importSource?: 'manual' | 'upload' | 'whatsapp';
  isFirstCall?: boolean;
}

export const useCart = () => {
  const [getCartAPI, cartAPIResponse] = useLazyGetCartQuery();
  const [getCartSummaryAPI, cartSummaryAPIResponse] = useCartSummaryMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();
  const [orderNotes, setOrderNotes] = useState<Record<string, any>>(
    {} as Record<string, any>
  );

  const [otherDetails, setOtherDetails] = useState<OtherAdditionState>({
    poNumber: '',
    permanentAddress: '',
    location: '',
    paymentEnable: false,
    termCondition: '',
    includePaymentLink: false,
  });

  const [productsInCart, setProductsInCart] = useState<POLineData[]>([]);

  const callCartAPI = ({
    workspaceId,
    customerId,
    sellerWorkspaceId,
    includeActiveOrders = true,
    includeSummary = false,
    importSource,
    isFirstCall,
  }: callCartAPIProps) => {
    if (workspaceId && customerId && sellerWorkspaceId) {
      getCartAPI({
        workspaceId,
        params: {
          sellerWorkspaceId: sellerWorkspaceId,
          customerId,
          includeActiveOrders: includeActiveOrders,
          includeSummary: includeSummary,
          ...(importSource ? { importSource: importSource } : {}),
        },
        isFirstCall,
      });
      getCartSummaryAPI({
        customerId,
        sellerWorkspaceId,
      });
    }
  };

  const onIncrement = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: selectedLine.quantity + 1,
            productVariantId: selectedLine?.productVariantId,
            operator: 'add',
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onDecrement = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: selectedLine.quantity - 1,
            productVariantId: selectedLine?.productVariantId,
            operator: 'minus',
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
    });
  };

  const onDelete = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => {
    onChangeQuantity(
      selectedLine,
      0,
      sellerWorkspaceId,
      customerId,
      ActionIntention.DELETE
    );
  };

  const onChangeQuantity = (
    selectedLine: SelectedLine,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: ActionIntention,
    priceListId?: string
  ) => {
    if (qty === selectedLine?.quantity) {
      return;
    }

    let operator: 'add' | 'minus' | undefined = 'add';

    if (qty < selectedLine?.quantity) {
      operator = 'minus';
    }

    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: qty,
            productVariantId: selectedLine?.productVariantId,
            ...(qty !== 0 && { operator: operator }),
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
        ...(priceListId ? { priceListId } : {}),
      },
      ...(actionIntention ? { actionIntention } : {}),
    });
  };

  const onChangePrice = (
    selectedLine: SelectedLine,
    qty: number,
    newPrice: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: ActionIntention
  ) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: qty,
            productVariantId: selectedLine?.productVariantId,
            unitPrice: newPrice,
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
      },
      ...(actionIntention ? { actionIntention } : {}),
    });
  };

  const onReplace = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      actionIntention: ActionIntention.REPLACE,
      body: {
        customerId: customerId,
        lines: [
          {
            productVariantId: newSelectedProduct?.productVariantId,
            quantity: newSelectedProduct?.moq,
            poFileLineId: selectedLine?.poFileLineId,
            orderLineId: selectedLine?.orderLineId,
          },
        ],
        orderId: selectedLine?.orderId?.toString(),
        poFileId: selectedLine?.poFileId?.toString(),
      },
    });
  };

  const onReplaceUnMappedProduct = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    }
  ) => {
    addToCartAPI({
      body: {
        customerId: customerId || '',
        sellerWorkspaceId: sellerWorkspaceId,
        source: 'whatsapp',
        poFileId: selectedLine?.poFileId,
        lines: [
          {
            productVariantId: newSelectedProduct?.productVariantId,
            quantity: newSelectedProduct?.moq,
            operator: 'add',
            poFileLineId: selectedLine?.poFileLineId,
          },
        ],
      },
      sellerWorkspaceId: sellerWorkspaceId,
    });
  };

  const onApplyDiscount = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    discount: number,
    discountType: DiscountType,
    isOrderLevel: boolean
  ) => {
    if (isOrderLevel) {
      editOrder({
        workspaceId: sellerWorkspaceId,
        body: {
          customerId: customerId,
          lines: [
            {
              quantity: selectedLine.quantity,
              productVariantId: selectedLine?.productVariantId,
            },
          ],
          discount: discount,
          discountType: discountType,
          orderId: selectedLine?.orderId?.toString(),
        },
      });
    } else {
      editOrder({
        workspaceId: sellerWorkspaceId,
        actionIntention: ActionIntention.LINE_LEVEL_DISCOUNT,
        body: {
          customerId: customerId,
          lines: [
            {
              quantity: selectedLine.quantity,
              productVariantId: selectedLine?.productVariantId,
              discount: discount,
              discountType: discountType,
            },
          ],
          orderId: selectedLine?.orderId?.toString(),
        },
      });
    }
  };

  const onDeleteUnmapped = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: 0,
            poFileLineId: selectedLine?.poFileLineId,
          },
        ],
        poFileId: selectedLine?.poFileId,
      },
      actionIntention: ActionIntention.DELETE,
    });
  };

  useEffect(() => {
    if (cartAPIResponse?.isSuccess) {
      setProductsInCart(() => {
        const lines: POLineData[] = [];
        cartAPIResponse?.data?.files?.forEach((file) => {
          if (file?.lines) {
            lines.push(
              ...(file?.lines?.map((line) => {
                return {
                  ...line,
                  poFileId: file?.id,
                };
              }) || [])
            );
          }
        });
        return lines?.sort((a, b) => a?.sequence - b?.sequence);
      });
      setOtherDetails({
        poNumber: cartAPIResponse?.data?.files[0]?.number,
        permanentAddress: cartAPIResponse?.data?.shippingAddress?.streetLine1,
        location: cartAPIResponse?.data?.shippingAddress?.latitude
          ? `${parseFloat(
              cartAPIResponse?.data?.shippingAddress?.latitude
            )}, ${parseFloat(
              cartAPIResponse?.data?.shippingAddress?.longitude
            )}`
          : '',
        paymentEnable: cartAPIResponse?.data?.includePaymentLink,

        termCondition: cartAPIResponse?.data?.deliveryTerms,
        includePaymentLink: cartAPIResponse?.data?.includePaymentLink,
      });

      setOrderNotes(cartAPIResponse?.data?.notes as Record<string, any>);
    }
  }, [cartAPIResponse]);

  return {
    callCartAPI,
    productsInCart,
    setProductsInCart,
    cartAPIResponse,
    cartSummaryAPIResponse,
    onIncrement,
    onDecrement,
    onDelete,
    onChangeQuantity,
    editOrderResponse,
    onReplace,
    onApplyDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    addToCartAPI,
    addToCartAPIResponse,
    onChangePrice,
    setOtherDetails,
    otherDetails,
    setOrderNotes,
    orderNotes,
  };
};
