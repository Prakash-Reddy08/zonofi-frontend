import { useEffect, useState } from 'react';
import {
  DiscountType,
  POLine,
  useLazyGetCartSummaryQuery,
  useEditOrderMutation,
  useLazyGetCartQuery,
  useAddItemToActiveOrderMutation,
  POLineData,
  OrderDataLine,
  useCheckoutOrdersMutation,
  ProductVariant,
  useNotifyToBuyerMutation,
  getOrderPricelist,
  useAppSelector,
  dispatch,
  updateOrderPricelist,
} from '@zonofi/zono-money-store';
import { mapPOLineDataToPOLine } from '../../helper';
import { OrderDiscountLevel, OrderProductUpdateType } from '../../constants';
import { toMinorCurrency } from '@zonofi/common';

interface SellerHubCartProps {
  sellerWorkspaceId: string;
  customerId: string;
}

export const useSellerHubCart = ({
  sellerWorkspaceId,
  customerId,
}: SellerHubCartProps) => {
  const [getCartAPI, cartAPIResponse] = useLazyGetCartQuery();
  const [getCartSummaryAPI, cartSummaryAPIResponse] =
    useLazyGetCartSummaryQuery();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [checkoutApi, checkoutApiResponse] = useCheckoutOrdersMutation();
  const [notifyBuyerApi, notifyBuyerApiResponse] = useNotifyToBuyerMutation();

  const [productsInCart, setProductsInCart] = useState<POLine[]>([]);
  const [poFileId, setPoFileId] = useState('');
  const selectedPricelist = useAppSelector(getOrderPricelist);
  const onSelectPricelist = (pricelistId: string, pricelistName: string) => {
    dispatch(updateOrderPricelist({ pricelistId, pricelistName }));
  };

  const callCartAPI = () => {
    if (customerId && sellerWorkspaceId) {
      getCartAPI({
        workspaceId: sellerWorkspaceId,
        params: {
          sellerWorkspaceId,
          customerId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });

      getCartSummaryAPI({
        customerId,
        sellerWorkspaceId,
      });
    }
  };

  const handleUpdate = (item: POLine, type: OrderProductUpdateType) => {
    editOrder({
      workspaceId: sellerWorkspaceId!,
      body: {
        customerId: customerId ?? '',
        lines: [
          type === OrderProductUpdateType.QUANTITY
            ? {
                quantity: Number(item?.newQnty),
                productVariantId: item?.productVariantId,
                discount: Number(item?.lineDiscount?.discount),
                discountType: item?.lineDiscount?.discountType,
              }
            : {
                quantity: Number(item?.quantity ?? 0),
                productVariantId: item?.productVariantId,
                unitPrice: toMinorCurrency(Number(item?.newPrice ?? 0)),
              },
        ],
        orderId: item.orderId?.toString(),
        poFileId: item.poFileId,
      },
    });
  };

  const onApplyDiscount = (
    line: OrderDataLine,
    discountType: DiscountType,
    discount: number,
    orderDiscountType: OrderDiscountLevel
  ) => {
    const { quantity, productVariantId } = line;
    const linePayload = { quantity, productVariantId };

    const body =
      orderDiscountType === 'item'
        ? {
            customerId,
            orderId: String(line.orderId),
            lines: [
              {
                ...linePayload,
                discount,
                discountType,
              },
            ],
          }
        : {
            customerId,
            orderId: String(line.orderId),
            discount,
            discountType,
            lines: [linePayload],
          };

    editOrder({
      workspaceId: sellerWorkspaceId,
      body,
    });
  };

  const onLineDiscountRemove = (item: POLine) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId,
        lines: [
          {
            discount: 0,
            discountType: item?.lineDiscount?.discountType,
            quantity: item.quantity ?? 0,
            productVariantId: item.productVariantId,
          },
        ],
        orderId: item.orderId?.toString(),
      },
    });
  };

  const onRemovePress = (selectedLine: POLine) => {
    editOrder({
      workspaceId: sellerWorkspaceId,
      body: {
        customerId,
        lines: [
          {
            quantity: 0,
            productVariantId: selectedLine.productVariantId,
          },
        ],
        orderId: selectedLine.orderId.toString(),
      },
    });
  };

  useEffect(() => {
    if (cartAPIResponse?.isSuccess && cartAPIResponse?.data) {
      setProductsInCart(() => {
        const lines: POLineData[] = [];
        cartAPIResponse?.data?.files?.forEach((file) => {
          if (file?.lines) {
            lines.push(
              ...(file.lines.map((line: POLineData) => ({
                ...line,
                poFileId: file.id,
              })) || [])
            );
          }
        });

        const cartLines = lines.map(mapPOLineDataToPOLine);
        return cartLines.sort((a, b) => a.sequence - b.sequence);
      });
    }
  }, [cartAPIResponse]);

  useEffect(() => {
    if (
      editOrderResponse.isSuccess ||
      addToCartAPIResponse.isSuccess ||
      checkoutApiResponse.isSuccess
    ) {
      callCartAPI();
    }
  }, [editOrderResponse, addToCartAPIResponse, checkoutApiResponse]);

  const onCartCheckout = () => {
    const poFileIds = cartAPIResponse.data?.files.map((file) => file.id);
    if (poFileIds && poFileIds.length > 0) {
      setPoFileId(poFileIds[0]);
    }

    checkoutApi({
      sellerWorkspaceId,
      customerId,
      poFileIds,
    });
  };

  const onReplaceProduct = (pv: ProductVariant, line: POLine): void => {
    const isMapped = !!line.productVariant?.productVariantId;

    if (isMapped) {
      // 🔁 Replace mapped product → editOrder
      editOrder({
        workspaceId: sellerWorkspaceId,
        body: {
          customerId,
          lines: [
            {
              productVariantId: pv.productVariantId,
              quantity: pv.minOrderQty,
              poFileLineId: line.poFileLineId,
              orderLineId: line.orderLineId,
            },
          ],
          orderId: line.orderId.toString(),
          poFileId: line.poFileId,
          ...(selectedPricelist?.pricelistId
            ? { priceListId: selectedPricelist?.pricelistId }
            : {}),
        },
      });
      return;
    }

    // ➕ Replace unmapped product → add to cart
    addToCartAPI({
      customerId,
      sellerWorkspaceId,
      source: 'whatsapp',
      poFileId: line.poFileId,
      lines: [
        {
          productVariantId: pv.productVariantId,
          quantity: pv.minOrderQty,
          operator: 'add',
          poFileLineId: line.poFileLineId,
        },
      ],
    });
  };

  const onAskConfirmation = () => {
    const poFileId = cartAPIResponse.data?.files?.[0]?.id;

    notifyBuyerApi({
      sellerWorkspaceId,
      poFileId: String(poFileId),
      customerId: String(customerId),
    });
  };

  return {
    callCartAPI,
    productsInCart,
    setProductsInCart,
    cartAPIResponse,
    cartSummaryAPIResponse,
    editOrderResponse,
    handleUpdate,
    onApplyDiscount,
    onRemovePress,
    onLineDiscountRemove,
    addToCartAPI,
    addToCartAPIResponse,
    orderDiscount: cartAPIResponse.data?.files[0]?.discount,
    onCartCheckout,
    checkoutApiResponse,
    onReplaceProduct,
    poFileId,
    onAskConfirmation,
    confirmationLoading: notifyBuyerApiResponse?.isLoading,
    selectedPricelist,
    onSelectPricelist,
  };
};
