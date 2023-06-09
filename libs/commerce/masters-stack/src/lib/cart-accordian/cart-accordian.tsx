import { CustomAccordianList, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState, useEffect } from 'react';
import { View } from 'react-native';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import OrderCartTable from '../order-cart-table/order-cart-table';
import { CartOrder } from '../extended-orders-cart/extended-orders-cart';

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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    setSelectedIds([]);
  }, [expandedId]);

  useEffect(() => {
    setExpandedId(null);
    setSelectedIds([]);
  }, [orderData]);

  const displayData = orderData.map((item, index) => {
    return {
      title: <CartOrderTitle expandedId={expandedId} id={index} item={item} />,
      content: (
        <OrderCartTable
          sort={sort}
          setSort={setSort}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          data={item.orderlines}
        />
      ),
    };
  });

  return orderData[0].orderType === 'manual' ? (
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
  );
};

export default CartAccordian;
