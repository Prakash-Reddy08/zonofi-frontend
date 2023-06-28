import React, { useEffect } from 'react';
import MiniCart from '../mini-cart/mini-cart';
import ExtendedOrdersCart from '../extended-orders-cart/extended-orders-cart';
import {
  dispatch,
  getDeletePOFileId,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  updateDeletePOFileId,
  useAppSelector,
  useDeletePoOrderMutation,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';
import { ErrorVariants } from '@zonofi/shared';

/* eslint-disable-next-line */
export interface OrdersCartProps {}

export const OrdersCart: React.FC<OrdersCartProps> = () => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyListCartQuery();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [fetchDeletePO, responseDeletePO] = useDeletePoOrderMutation();
  const deletePOFileId = useAppSelector(getDeletePOFileId);

  const getCustomerId = () => {
    let customerId = null;
    if (selectedPrincipal.isCfa && selectedCustomer?.id) {
      customerId = selectedCustomer.id;
    } else if (!selectedPrincipal.isCfa) {
      customerId = selectedPrincipal.inviteId;
    }

    return customerId;
  };

  const createFetchBody = (customerId: string) => ({
    customerId,
    includeActiveOrders: true,
    includeSummary: true,
  });

  const getCartList = () => {
    const customerId = getCustomerId();
    if (customerId !== null) {
      fetch({
        workspaceId: selectedPrincipal.sellerId,
        body: createFetchBody(customerId),
      });
    }
  };

  useEffect(() => {
    getCartList();
  }, [selectedPrincipal, selectedCustomer]);

  useEffect(() => {
    if (deletePOFileId && getCustomerId()) {
      fetchDeletePO({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          poFileId: deletePOFileId,
          // @ts-ignore
          customerId: getCustomerId(),
        },
      });
    }
  }, [deletePOFileId]);

  useEffect(() => {
    if (responseDeletePO.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(responseDeletePO?.error as any)?.data?.message}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }

    if (responseDeletePO.isSuccess) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `PO# ${deletePOFileId} deleted successfully`,
          responseStatus: 'SUCCESS',
          type: ErrorVariants.SUCCESS,
        })
      );
      getCartList();
    }

    dispatch(updateDeletePOFileId(null));
  }, [responseDeletePO]);

  return (
    <>
      <MiniCart
        cartData={response.data?.files ?? []}
        cartsummary={response.data?.summary}
      />
      <ExtendedOrdersCart
        cartData={response.data?.files ?? []}
        cartsummary={response.data?.summary}
      />
    </>
  );
};

export default OrdersCart;
