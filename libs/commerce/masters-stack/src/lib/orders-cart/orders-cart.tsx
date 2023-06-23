import React, { useEffect } from 'react';
import MiniCart from '../mini-cart/mini-cart';
import ExtendedOrdersCart from '../extended-orders-cart/extended-orders-cart';
import {
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  useLazyListCartQuery,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface OrdersCartProps {}

export const OrdersCart: React.FC<OrdersCartProps> = () => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyListCartQuery();
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const createFetchBody = (customerId: string) => ({
    customerId,
    includeActiveOrders: true,
    includeSummary: true,
  });

  useEffect(() => {
    let customerId = null;
    if (selectedPrincipal.isCfa && selectedCustomer?.id) {
      customerId = selectedCustomer.id;
    } else if (!selectedPrincipal.isCfa) {
      customerId = selectedPrincipal.inviteId;
    }

    if (customerId !== null) {
      fetch({
        workspaceId: selectedPrincipal.sellerId,
        body: createFetchBody(customerId),
      });
    }
  }, [selectedPrincipal, selectedCustomer]);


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
