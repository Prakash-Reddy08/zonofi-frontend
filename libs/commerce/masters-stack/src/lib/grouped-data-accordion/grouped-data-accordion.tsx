import React, { useState } from 'react';
import { Orderline } from '../extended-orders-cart/extended-orders-cart';
import { AccordionItem, CustomAccordianList } from '@zonofi/shared';
import CartCfaHeader from '../cart-cfa-header/cart-cfa-header';

/* eslint-disable-next-line */
export interface GroupedDataAccordionProps {
  data: Orderline[];
}

export const GroupedDataAccordion: React.FC<GroupedDataAccordionProps> = ({
  data,
}) => {
  const [expandedIds, setExpandedIds] = useState<number[]>([]);

  let groupedOrderData: { [cfa: string]: Orderline[] } = {};
  data.map((x) => {
    const cfa = x.cfa;
    if (!groupedOrderData[cfa]) {
      groupedOrderData[cfa] = [];
    }
    groupedOrderData[cfa].push(x);
  });

  const groupedData = Object.entries(groupedOrderData);

  const displayData: AccordionItem[] = groupedData.map(
    ([key, value], index) => {
      return {
        title: (
          <CartCfaHeader
            cfaName={key}
            skuCount={value.length}
            expanded={expandedIds.includes(index)}
          />
        ),
        content: <></>,
      };
    }
  );

  return (
    <CustomAccordianList
      activeItem={expandedIds}
      setActiveItem={setExpandedIds}
      data={displayData}
    />
  );
};

export default GroupedDataAccordion;
