import { useEffect, useState } from 'react';
import {
  DiscountType,
  POLineData,
  SelectedLine,
  useCartSummaryMutation,
  useEditOrderMutation,
  useLazyGetCartQuery,
  useManualProductMappingMutation,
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

  const [productsInCart, setProductsInCart] = useState<POLineData[]>([]);
  const [manualMapping, manualMappingResponse] =
    useManualProductMappingMutation();
  const callCartAPI = ({
    workspaceId,
    customerId,
    sellerWorkspaceId,
    includeActiveOrders = true,
    includeSummary = false,
    importSource,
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
    onChangeQuantity(selectedLine, 0, sellerWorkspaceId, customerId);
  };

  const onChangeQuantity = (
    selectedLine: SelectedLine,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string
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
      productName: string;
      companyProductCode: string;
    }
  ) => {
    manualMapping({
      inviteId: customerId,
      body: {
        workspaceId: sellerWorkspaceId,
        POLines: [
          {
            POFileId: selectedLine?.poFileId,
            POLineId: selectedLine?.poFileLineId,
            productVariantId: newSelectedProduct?.productVariantId,
            principleProductName: newSelectedProduct?.productName,
            principalErpSku: newSelectedProduct?.companyProductCode,
            isOrderSubmitted: false,
          },
        ],
      },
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
    });
  };

  useEffect(() => {
    if (cartAPIResponse?.isSuccess) {
      setProductsInCart(() => {
        let lines: POLineData[] = [];
        cartAPIResponse?.data?.files?.forEach((file) => {
          if (file?.lines) {
            lines.push(
              ...file?.lines?.map((line) => {
                return {
                  ...line,
                  poFileId: file?.id,
                };
              })
            );
          }
        });
        return lines;
      });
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
    manualMappingResponse,
  };
};
