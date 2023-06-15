import React, { useEffect, useState } from 'react';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import CartCfaHeader from '../cart-cfa-header/cart-cfa-header';
import { Orderline } from '../orders-cart/orders-cart';
import { FlatList, View } from 'react-native';
import CartCard from '../cart-card/cart-card';

/* eslint-disable-next-line */
export interface GroupedDataAccordionProps {
  data: Orderline[];
}

export const GroupedDataAccordion: React.FC<GroupedDataAccordionProps> = ({
  data,
}) => {
  const [groupedOrderData, setGroupedOrderData] = useState<
    [string, Orderline[]][]
  >([]);
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  useEffect(() => {
    let temp: { [cfa: string]: Orderline[] } = {};
    data.map((x) => {
      const cfa = x.cfa;
      if (!temp[cfa]) {
        temp[cfa] = [];
      }
      temp[cfa].push(x);
    });
    const groupedData = Object.entries(temp);
    setGroupedOrderData(groupedData);
    setExpandedIds(groupedData.map((_x, i) => i));
  }, [data]);

  const displayData: AccordionItem[] = groupedOrderData.map(
    ([key, value], index) => {
      return {
        title: (
          <CartCfaHeader
            cfaName={key}
            skuCount={value.length}
            expanded={expandedIds.includes(index)}
          />
        ),
        content: (
          <View
            style={{
              paddingVertical: 8,
              borderColor: colors.grey.color,
              borderTopRightRadius: 4,
              borderBottomLeftRadius: 4,
              borderBottomRightRadius: 4,
              borderWidth: 1,
            }}
          >
            <FlatList
              data={value}
              renderItem={({ item, index }) => (
                <CartCard index={index} data={item} />
              )}
            />
          </View>
        ),
      };
    }
  );

  return (
    <CustomAccordianList
      activeItem={expandedIds}
      setActiveItem={setExpandedIds}
      data={displayData}
      multi={true}
      borderless={true}
      verticalSpacing={6}
    />
  );
};

export default GroupedDataAccordion;
