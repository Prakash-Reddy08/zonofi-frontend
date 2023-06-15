import React, { useEffect } from 'react';
import MiniCart from '../mini-cart/mini-cart';
import ExtendedOrdersCart from '../extended-orders-cart/extended-orders-cart';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyListPoOrdersQuery,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface OrdersCartProps {}

export const OrdersCart: React.FC<OrdersCartProps> = () => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetch, response] = useLazyListPoOrdersQuery();

  useEffect(() => {
    if (selectedPrincipal.sellerId) {
      fetch({
        workspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          includeActiveOrders: true,
          includeSummary: true,
        },
      });
    }
  }, [selectedPrincipal]);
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
