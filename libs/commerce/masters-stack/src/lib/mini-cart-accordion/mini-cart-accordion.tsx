import React, { useEffect } from 'react';
import {
  CartOrder,
  Orderline,
} from '../extended-orders-cart/extended-orders-cart';

/* eslint-disable-next-line */
export interface MiniCartAccordionProps {
  orderData: CartOrder[];
}

export const MiniCartAccordion: React.FC<MiniCartAccordionProps> = ({
  orderData,
}) => {
  useEffect(() => {
    let groupedOrderData: { [cfa: string]: Orderline[] } = {};
    orderData.map((order) => {
      groupedOrderData = {};
      order?.orderlines?.map((orderline) => {
        const cfa = orderline.cfa;
        if (!groupedOrderData[cfa]) {
          groupedOrderData[cfa] = [];
        }
        groupedOrderData[cfa].push(orderline);
      });
      return { ...order, orderlines: groupedOrderData };
    });
    console.log(groupedOrderData, 'groupedOrderData');
    console.log(orderData, 'groupedOrderData');
  }, [orderData]);

  return (
    <div>
      <h1>Welcome to MiniCartAccordion!</h1>
    </div>
  );
};

export default MiniCartAccordion;
