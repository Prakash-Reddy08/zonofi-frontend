import React, { useEffect, useState } from 'react';
import { CartOrder } from '../orders-cart/orders-cart';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import GroupedDataAccordion from '../grouped-data-accordion/grouped-data-accordion';
import { AccordionItem, CustomAccordianList } from '@zonofi/shared';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

/* eslint-disable-next-line */
export interface MiniCartAccordionProps {
  orderData: CartOrder[];
}

export const MiniCartAccordion: React.FC<MiniCartAccordionProps> = ({
  orderData,
}) => {
  const [expandedId, setExpandedId] = useState<number[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    setExpandedId([]);
    setSelectedIds([]);
  }, [orderData]);

  const displayData: AccordionItem[] = orderData.map((item, index) => {
    return {
      disabled: _.isUndefined(item.orderlines) || _.isEmpty(item.orderlines),
      title: (
        <CartOrderTitle
          expandedId={expandedId}
          id={index}
          item={item}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          cartType={'mini'}
        />
      ),
      content: (
        <View style={{ padding: 12 }}>
          <GroupedDataAccordion data={item.orderlines ?? []} />
        </View>
      ),
      selected: selectedIds.includes(index),
    };
  });

  return !_.isEmpty(orderData) ? (
    orderData[0].orderType === 'manual' ? (
      <View>{displayData[0].content}</View>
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

export default MiniCartAccordion;
