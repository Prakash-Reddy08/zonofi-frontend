import {
  ActionIntention,
  DiscountType,
  SelectedLine,
  useCartSummaryMutation,
  useEditOrderMutation,
  useLazyGetCartQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';

interface callCartAPIProps {
  workspaceId: string;
  customerId: string;
  sellerWorkspaceId: string;
  includeActiveOrders?: boolean;
  includeSummary?: boolean;
  importSource?: 'manual' | 'upload' | 'whatsapp';
}

export const useCart = () => {
  const [getCartAPI, cartAPIResponse] = useLazyGetCartQuery();
  const [getCartSummaryAPI, cartSummaryAPIResponse] = useCartSummaryMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();

  const callCartAPI = ({
    workspaceId,
    customerId,
    sellerWorkspaceId,
    includeActiveOrders = true,
    includeSummary = false,
    importSource,
  }: callCartAPIProps) => {
    if (workspaceId && customerId && sellerWorkspaceId) {
      return Promise.all([
        getCartAPI({
          workspaceId,
          params: {
            sellerWorkspaceId: sellerWorkspaceId,
            customerId,
            includeActiveOrders: includeActiveOrders,
            includeSummary: includeSummary,
            ...(importSource ? { importSource: importSource } : {}),
          },
        }).unwrap(),
        getCartSummaryAPI({
          customerId,
          sellerWorkspaceId,
        }).unwrap(),
      ]);
    }
    Promise.reject(
      'Provide required parameters: workspaceId, customerId, sellerWorkspaceId, Any of them is missing currently'
    );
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
    }).unwrap();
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

  const onAddToCart = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string
  ) => {
    addToCartAPI({
      body: {
        customerId: customerId || '',
        sellerWorkspaceId: sellerWorkspaceId,
        source: 'whatsapp',
        poFileId: selectedLine?.poFileId,
        lines: [
          {
            productVariantId: selectedLine?.productVariantId,
            quantity: selectedLine.moq,
            operator: 'add',
            poFileLineId: selectedLine?.poFileLineId,
          },
        ],
      },
      sellerWorkspaceId: sellerWorkspaceId,
    });
  };

  const onChangeQuantity = (
    selectedLine: SelectedLine,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string,
    actionIntention?: ActionIntention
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
  return {
    callCartAPI,
    cartAPIResponse,
    cartSummaryAPIResponse,
    onIncrement,
    onDecrement,
    onDelete,
    onAddToCart,
    onChangeQuantity,
    editOrderResponse,
    onReplace,
    onApplyDiscount,
    onDeleteUnmapped,
    onReplaceUnMappedProduct,
    addToCartAPI,
    addToCartAPIResponse,
  };
};
