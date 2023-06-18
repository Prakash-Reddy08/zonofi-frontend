import React, { useEffect, useState } from 'react';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import GroupedDataAccordion from '../grouped-data-accordion/grouped-data-accordion';
import { AccordionItem, CustomAccordianList } from '@zonofi/shared';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { PoFile } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface MiniCartAccordionProps {
  orderData: PoFile[];
  selectedTab: number;
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
}

export const MiniCartAccordion: React.FC<MiniCartAccordionProps> = ({
  orderData,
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
          cartType={'mini'}
        />
      ),
      content: (
        <View style={{ padding: 12 }}>
          <GroupedDataAccordion data={item.poLines ?? []} />
        </View>
      ),
      selected: selectedIds.includes(item.id),
    };
  });

  return !_.isEmpty(orderData) ? (
    selectedTab === 0 ? (
      <View style={{ padding: 12 }}>
        <GroupedDataAccordion
          data={orderData.flatMap((x) => x.orderLines ?? [])}
        />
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

export default MiniCartAccordion;
