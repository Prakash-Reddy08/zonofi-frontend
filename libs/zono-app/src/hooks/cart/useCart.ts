import React, { useMemo } from 'react';
import {
  ActionIntention,
  DiscountType,
  dispatch,
  ErrorVariants,
  getSelectedPrincipalAccount,
  POLineData,
  SelectedLine,
  showToast,
  useAppSelector,
  useCartSummaryMutation,
  useEditOrderMutation,
  useLazyGetCartQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { Strings } from '../../locales';

interface callCartAPIProps {
  workspaceId: string;
  customerId: string;
  sellerWorkspaceId: string;
  includeActiveOrders?: boolean;
  includeSummary?: boolean;
  importSource?: 'manual' | 'upload' | 'whatsapp';
}

interface Params {
  onCloseRemapModal?: () => void;
}
export const useCart = ({ onCloseRemapModal }: Params) => {
  const [getCartAPI, cartAPIResponse] = useLazyGetCartQuery();
  const [getCartSummaryAPI, cartSummaryAPIResponse] = useCartSummaryMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [replaceOrder, replaceOrderResponse] = useEditOrderMutation();
  const [deleteOrder, deleteOrderResponse] = useEditOrderMutation();
  const [remapOrder, remapOrderResponse] = useUpdateActiveOrderItemMutation();
  const [addToCartAPI, addToCartAPIResponse] =
    useUpdateActiveOrderItemMutation();

  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const isLoading = useMemo(
    () =>
      editOrderResponse.isLoading ||
      addToCartAPIResponse?.isLoading ||
      replaceOrderResponse?.isLoading ||
      remapOrderResponse?.isLoading ||
      deleteOrderResponse?.isLoading,
    [
      editOrderResponse?.isLoading,
      addToCartAPIResponse?.isLoading,
      replaceOrderResponse?.isLoading,
      remapOrderResponse?.isLoading,
      deleteOrderResponse?.isLoading,
    ],
  );

  const displayToast = (message: string, variant: ErrorVariants) => {
    dispatch(
      showToast({
        canDisplay: true,
        message,
        responseStatus: '',
        type: variant,
      }),
    );
  };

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
    selectedLine: POLineData,
    sellerWorkspaceId: string,
    customerId: string,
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
    selectedLine: POLineData,
    sellerWorkspaceId: string,
    customerId: string,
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

  const onAddToCart = (
    selectedLine: POLineData,
    sellerWorkspaceId: string,
    customerId: string,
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
            quantity: selectedLine?.moq,
            operator: 'add',
          },
        ],
      },
      sellerWorkspaceId: sellerWorkspaceId,
    });
  };
  const onChangeQuantity = (
    selectedLine: POLineData,
    qty: number,
    sellerWorkspaceId: string,
    customerId: string,
  ) => {
    if (qty === selectedLine?.quantity) {
      return;
    }

    let operator: 'add' | 'minus' | undefined = 'add';

    if (qty < selectedLine?.quantity) {
      operator = 'minus';
    }

    const isDelete = qty === 0;
    const func = isDelete ? deleteOrder : editOrder;
    func({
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
      ...(isDelete ? { actionIntention: ActionIntention.DELETE } : {}),
    });
  };

  const onReplace = (
    selectedLine: SelectedLine,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    },
  ) => {
    replaceOrder({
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
    selectedLine: POLineData,
    sellerWorkspaceId: string,
    customerId: string,
    newSelectedProduct: {
      productVariantId: number;
      moq: number;
    },
  ) => {
    remapOrder({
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
            poFileLineId: selectedLine?.id,
          },
        ],
      },
      sellerWorkspaceId: sellerWorkspaceId,
    });
  };

  const onApplyDiscount = (
    selectedLine: POLineData,
    sellerWorkspaceId: string,
    customerId: string,
    discount: number,
    discountType: DiscountType,
    isOrderLevel: boolean,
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

  const onDelete = (
    selectedLine: POLineData,
    sellerWorkspaceId: string,
    customerId: string,
    isUnMapped?: boolean,
  ) => {
    console.log('inUnMapped', isUnMapped, customerId, sellerWorkspaceId);
    console.log('selectedLine', selectedLine);
    const payload = {
      workspaceId: sellerWorkspaceId,
      body: {
        customerId: customerId,
        lines: [
          {
            quantity: 0,
            ...(isUnMapped
              ? { poFileLineId: selectedLine?.id }
              : { productVariantId: selectedLine?.productVariantId }),
          },
        ],
        ...(isUnMapped
          ? { poFileId: selectedLine?.poFileId }
          : { orderId: selectedLine?.orderId?.toString() }),
      },
      actionIntention: ActionIntention.DELETE,
    };

    deleteOrder(payload);
  };

  // side effects

  // fetch cart and its summary after product.
  React.useEffect(() => {
    const isFetchCart =
      (editOrderResponse?.isSuccess && !editOrderResponse?.isLoading) ||
      (addToCartAPIResponse?.isSuccess && !addToCartAPIResponse?.isLoading) ||
      (replaceOrderResponse?.isSuccess && !replaceOrderResponse?.isLoading) ||
      (remapOrderResponse?.isSuccess && !remapOrderResponse?.isLoading) ||
      (deleteOrderResponse?.isSuccess && !deleteOrderResponse?.isLoading);

    if (isFetchCart) {
      callCartAPI({
        workspaceId: String(selectedPrincipal?.principalWorkspaceId),
        customerId: String(selectedPrincipal?.inviteId),
        sellerWorkspaceId: String(selectedPrincipal?.principalWorkspaceId),
        includeActiveOrders: true,
        includeSummary: false,
        // importSource: ImportSourceEnum.WHATSAPP,
      });
    }
  }, [
    editOrderResponse,
    addToCartAPIResponse,
    replaceOrderResponse,
    remapOrderResponse,
    replaceOrderResponse,
    deleteOrderResponse,
  ]);

  React.useEffect(() => {
    if (addToCartAPIResponse?.isSuccess && !addToCartAPIResponse?.isLoading) {
      callCartAPI({
        workspaceId: String(selectedPrincipal?.principalWorkspaceId),
        customerId: String(selectedPrincipal?.inviteId),
        sellerWorkspaceId: String(selectedPrincipal?.principalWorkspaceId),
        includeActiveOrders: true,
        includeSummary: false,
        // importSource: ImportSourceEnum.WHATSAPP,
      });
    }
  }, [addToCartAPIResponse?.isSuccess]);

  React.useEffect(() => {
    if (
      remapOrderResponse?.isSuccess &&
      remapOrderResponse?.data?.orders?.length > 0 &&
      !replaceOrderResponse?.isLoading
    ) {
      displayToast(
        Strings.PRODUCT_X_SUCCESSFULLY.replace('X', Strings.REMAPPED),
        ErrorVariants.SUCCESS,
      );
      onCloseRemapModal?.();
    }
    if (
      remapOrderResponse?.isError ||
      (remapOrderResponse?.isSuccess &&
        remapOrderResponse?.data?.errors &&
        remapOrderResponse?.data?.errors?.length > 0)
    ) {
      displayToast(
        Strings.PRODUCT_X_FAILED.replace('X', Strings.REMAPPED),
        ErrorVariants.DANGER,
      );
      onCloseRemapModal?.();
    }
  }, [remapOrderResponse]);

  React.useEffect(() => {
    if (replaceOrderResponse?.isSuccess && !replaceOrderResponse?.isLoading) {
      displayToast(
        Strings.PRODUCT_X_SUCCESSFULLY.replace('X', Strings.REPLACED),
        ErrorVariants.SUCCESS,
      );
      onCloseRemapModal?.();
    }
    if (replaceOrderResponse?.isError) {
      displayToast(
        Strings.PRODUCT_X_FAILED.replace('X', Strings.REPLACED),
        ErrorVariants.DANGER,
      );
      onCloseRemapModal?.();
    }
  }, [replaceOrderResponse]);

  React.useEffect(() => {
    if (deleteOrderResponse?.isSuccess && !deleteOrderResponse?.isLoading) {
      displayToast(
        Strings.PRODUCT_X_SUCCESSFULLY.replace('X', Strings.DELETED),
        ErrorVariants.SUCCESS,
      );
    }
    if (deleteOrderResponse?.isError) {
      displayToast(
        Strings.PRODUCT_X_FAILED.replace('X', Strings.DELETED),
        ErrorVariants.DANGER,
      );
    }
  }, [deleteOrderResponse]);

  React.useEffect(() => {
    if (addToCartAPIResponse.isSuccess && addToCartAPIResponse.data) {
      if (
        addToCartAPIResponse.data.errors &&
        !isEmpty(addToCartAPIResponse.data.errors)
      ) {
        displayToast(
          addToCartAPIResponse.data?.errors?.[0]?.msg,
          ErrorVariants.DANGER,
        );
      } else {
        displayToast(Strings.PRODUCT_ADDED, ErrorVariants.SUCCESS);
      }
    } else if (addToCartAPIResponse.isError) {
      displayToast(Strings.FAILED_TO_UPDATE_PRODUCT, ErrorVariants.DANGER);
    }
  }, [addToCartAPIResponse]);

  return {
    callCartAPI,
    onIncrement,
    onDecrement,
    onDelete,
    onAddToCart,
    onChangeQuantity,
    onReplace,
    onApplyDiscount,
    onReplaceUnMappedProduct,
    addToCartAPI,
    cartAPIResponse,
    cartSummaryAPIResponse,
    editOrderResponse,
    addToCartAPIResponse,
    replaceOrderResponse,
    remapOrderResponse,
    deleteOrderResponse,
    isLoading,
  };
};
