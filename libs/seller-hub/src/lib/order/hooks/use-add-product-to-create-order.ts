import { useEffect, useMemo, useState } from 'react';
import {
  getExtraDetails,
  getOrderPricelist,
  getWorkspaceId,
  POLine,
  ProductVariant,
  UOM,
  useAddItemToActiveOrderMutation,
  useAppSelector,
  useLazyGetCartQuery,
} from '@zonofi/zono-money-store';

export const useAddProductToCreateOrder = (customerId: string) => {
  const customerDetails = useAppSelector(getExtraDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPricelist = useAppSelector(getOrderPricelist);

  const [addingProductId, setAddingProductId] = useState<number | null>(null);
  const [cartLineByVariantId, setCartLineByVariantId] = useState<
    Map<number, any>
  >(new Map());
  const [uomModalState, setUomModalState] = useState<{
    open: boolean;
    line?: POLine;
  }>({
    open: false,
    line: undefined,
  });

  const [addItemToActiveOrderAPI, addItemToActiveOrderAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [fetchCart, fetchCartRes] = useLazyGetCartQuery();

  const fetchCartApi = () => {
    fetchCart({
      workspaceId,
      params: {
        customerId: customerId || '',
        sellerWorkspaceId: workspaceId,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  };

  useEffect(() => {
    if (!workspaceId || !customerId) return;
    fetchCartApi();
  }, [workspaceId, customerId]);

  useEffect(() => {
    if (
      addItemToActiveOrderAPIResponse.isSuccess &&
      addItemToActiveOrderAPIResponse?.data?.orders
    ) {
      setAddingProductId(null);
      fetchCartApi();
      onCloseUomModal();
    }
    if (addItemToActiveOrderAPIResponse.isError) {
      setAddingProductId(null);
    }
  }, [addItemToActiveOrderAPIResponse]);

  useEffect(() => {
    if (fetchCartRes.isSuccess && fetchCartRes.data) {
      const cartLines = fetchCartRes?.data?.files?.[0]?.lines ?? [];
      const cartLineByVariantId = new Map<number, any>();
      cartLines.forEach((line) => {
        if (line?.productVariantId) {
          cartLineByVariantId.set(line.productVariantId, line);
        }
      });

      setCartLineByVariantId(cartLineByVariantId);
    }
  }, [fetchCartRes]);

  const onAddProduct = (item: ProductVariant) => {
    if (!item?.productVariantId) return;
    setAddingProductId(item.productVariantId);

    addItemToActiveOrderAPI({
      customerId: customerId || '',
      sellerWorkspaceId: workspaceId,
      source: 'whatsapp',
      lines: [
        {
          operator: 'add',
          productVariantId: item?.productVariantId,
          quantity: item?.quantity || 1,
        },
      ],
      ...(selectedPricelist?.pricelistId
        ? { priceListId: selectedPricelist?.pricelistId }
        : {}),
    });
  };

  const handleUpdate = (item: ProductVariant) => {
    addItemToActiveOrderAPI({
      customerId: customerId || '',
      sellerWorkspaceId: workspaceId,
      source: 'whatsapp',
      lines: [
        {
          operator: 'add',
          productVariantId: item?.productVariantId,
          quantity: item?.newQty || 1,
        },
      ],
    });
  };

  const onUomChange = (uom: UOM) => {
    const lineItem = uomModalState.line;
    if (lineItem) {
      addItemToActiveOrderAPI({
        customerId: customerId || '',
        sellerWorkspaceId: workspaceId,
        source: 'whatsapp',
        lines: [
          {
            operator: 'add',
            productVariantId: lineItem?.productVariantId,
            quantity: Number(lineItem.quantity) * uom.packSize,
          },
        ],
      });
    }
  };

  const onOpenUomModal = (cartLine: any) => {
    setUomModalState({ open: true, line: cartLine });
  };

  const onCloseUomModal = () => {
    setUomModalState({ open: false, line: undefined });
  };

  const totalCartQuantity = useMemo(() => {
    return Array.from(cartLineByVariantId.values()).reduce(
      (sum, line) => sum + (line?.quantity || 0),
      0
    );
  }, [cartLineByVariantId]);

  return {
    customerName: customerDetails?.customerName,
    addingProductId,
    cartLineByVariantId,
    uomModalState,
    totalCartQuantity,
    onUomChange,
    handleUpdate,
    onAddProduct,
    onCloseUomModal,
    onOpenUomModal,
  };
};
