import { AccordionItem, CustomAccordianList } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import OrderCartTable from '../order-cart-table/order-cart-table';
import { CartOrder } from '../extended-orders-cart/extended-orders-cart';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';

/* eslint-disable-next-line */
export interface CartAccordianProps {
  orderData: CartOrder[];
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
}

export const CartAccordian: React.FC<CartAccordianProps> = ({
  orderData,
  sort,
  setSort,
}) => {
  const [expandedId, setExpandedId] = useState<number[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    setSelectedIds([]);
  }, [expandedId]);

  useEffect(() => {
    setExpandedId([]);
    setSelectedIds([]);
  }, [orderData]);

  const displayData: AccordionItem[] = orderData.map((item, index) => {
    return {
      disabled: _.isUndefined(item.orderlines) || _.isEmpty(item.orderlines),
      title: <CartOrderTitle expandedId={expandedId} id={index} item={item} />,
      content: (
        <OrderCartTable
          sort={sort}
          setSort={setSort}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          data={item.orderlines ?? []}
        />
      ),
    };
  });

  return !_.isEmpty(orderData) ? (
    orderData[0].orderType === 'manual' ? (
      <View style={{ marginTop: -16 }}>
        {displayData[0].title}
        {displayData[0].content}
      </View>
    ) : (
      <CustomAccordianList
        activeItem={expandedId}
        setActiveItem={setExpandedId}
        data={displayData}
        verticalSpacing={6}
        horizontalSpacing={16}
      />
    )
  ) : (
    <View style={{ height: 400 }}>
      <EmptyView
        image={SVGS.EmptyCart}
        header="Your cart is empty"
        subHeader="Search products from the above search bar and add items to the cart"
        action={{ text: 'Search Products', function: () => {} }}
      />
    </View>
  );
};

export default CartAccordian;
