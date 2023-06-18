import { AccordionItem, CustomAccordianList } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import { View } from 'react-native';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import OrderCartTable from '../order-cart-table/order-cart-table';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { PoFile } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface CartAccordianProps {
  orderData: PoFile[];
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  selectedTab: number;
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
}

export const CartAccordian: React.FC<CartAccordianProps> = ({
  orderData,
  sort,
  setSort,
  selectedTab,
  selectedIds,
  setSelectedIds,
}) => {
  const [expandedId, setExpandedId] = useState<number[]>([]);

  useEffect(() => {
    setExpandedId([]);
    setSelectedIds([]);
  }, [orderData]);

  const displayData: AccordionItem[] = orderData.map((item, index) => {
    return {
      disabled: _.isUndefined(item.poLines) || _.isEmpty(item.poLines),
      title: (
        <CartOrderTitle
          expandedId={expandedId}
          id={index}
          item={item}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          cartType={'unified'}
        />
      ),
      content: (
        <OrderCartTable
          sort={sort}
          setSort={setSort}
          orderData={item.poLines ?? []}
        />
      ),
      selected: selectedIds.includes(item.id),
    };
  });

  return !_.isEmpty(orderData) ? (
    selectedTab === 0 ? (
      <OrderCartTable
        sort={sort}
        setSort={setSort}
        orderData={orderData.flatMap((x) => x.orderLines ?? [])}
      />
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
