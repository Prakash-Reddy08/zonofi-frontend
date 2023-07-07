import React from 'react';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import GroupedDataAccordion from '../grouped-data-accordion/grouped-data-accordion';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import { View } from 'react-native';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import {
  CartPOFileDisplayData,
  POLineData,
  PoFile,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface MiniCartAccordionProps {
  orderData: PoFile[];
  selectedTab: number;
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
  expandedId: number[];
  setExpandedId: (id: number[]) => void;
  filterRef: any;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
}

export const MiniCartAccordion: React.FC<MiniCartAccordionProps> = ({
  orderData,
  selectedTab,
  selectedIds,
  setSelectedIds,
  expandedId,
  setExpandedId,
  filterRef,
  getGroupedLineData,
}) => {
  const displayData: AccordionItem[] = orderData.map((item, index) => {
    return {
      disabled: _.isUndefined(item.lines) || _.isEmpty(item.lines),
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
          <GroupedDataAccordion
            poFileId={item.id}
            data={item.lines ?? []}
            selectedTab={selectedTab}
            getGroupedLineData={getGroupedLineData}
          />
        </View>
      ),
      selected: selectedIds.includes(item.id),
    };
  });

  // if all the lines are empty should show empty cart also
  const orderDataLinesLength = orderData?.reduce(
    (count, order) => count + order.skuCount,
    0
  );

  return !_.isEmpty(orderData) && orderDataLinesLength ? (
    selectedTab === 0 ? (
      <View style={{ padding: 12 }}>
        <View
          style={{
            padding: 12,
            borderColor: colors.grey.color,
            borderTopRightRadius: 4,
            borderBottomLeftRadius: 4,
            borderBottomRightRadius: 4,
            borderWidth: 1,
          }}
        >
          <GroupedDataAccordion
            poFileId={orderData[0].id}
            data={orderData.flatMap((x) => x.lines ?? [])}
            getGroupedLineData={getGroupedLineData}
            selectedTab={selectedTab}
          />
        </View>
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
      {selectedTab === 0 ? (
        <EmptyView
          image={SVGS.EmptyCart}
          header="Your cart is empty"
          subHeader="Search products from the above search bar and add items to the cart"
          action={{
            text: 'Search Products',
            function: () => filterRef?.current?.focus(),
          }}
        />
      ) : (
        <EmptyView
          image={SVGS.EmptyCart}
          header="Your cart is empty"
          subHeader={`You don't have any ${
            selectedTab === 1 ? 'Upload Orders' : 'Email Orders'
          }`}
        />
      )}
    </View>
  );
};

export default MiniCartAccordion;
