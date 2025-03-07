import React, { useMemo } from 'react';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import GroupedDataAccordion from '../grouped-data-accordion/grouped-data-accordion';
import { AccordionItem, CustomAccordianList, colors } from '@zonofi/shared';
import { View } from 'react-native';
import { CART_SVGS } from '../assets';
import { EmptyView } from '@zonofi/shared';
import _ from 'lodash';
import {
  OrderImportSourceEnum,
  CartPOFileDisplayData,
  POLineData,
  PoFile,
  getSelectedCartTab,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface MiniCartAccordionProps {
  orderData: PoFile[];
  selectedIds: string[];
  setSelectedIds: (val: string[]) => void;
  expandedId: number[];
  setExpandedId: (id: number[]) => void;
  filterRef: any;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string,
    poFile: PoFile
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
  isLoadingDetails: boolean;
}

export const MiniCartAccordion: React.FC<MiniCartAccordionProps> = ({
  orderData,
  selectedIds,
  setSelectedIds,
  expandedId,
  setExpandedId,
  filterRef,
  getGroupedLineData,
  isLoadingDetails,
}) => {
  const selectedTab = useAppSelector(getSelectedCartTab);
  const displayData: AccordionItem[] = orderData.map((item, index) => {
    return {
      disabled:
        item.skuCount === 0 ||
        ['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED'].includes(item.status),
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
            id={index}
            expandedId={expandedId}
            poFileId={item.id}
            poFile={item}
            data={item.lines ?? []}
            getGroupedLineData={getGroupedLineData}
            isLoadingDetails={isLoadingDetails}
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

  const manaulOrderLines = useMemo(
    () =>
      orderData.flatMap(
        (x) =>
          x.lines
            ?.map((line) => ({ ...line, poFileId: x.id }))
            ?.sort((lineA, lineB) => lineA.orderLineId - lineB.orderLineId) ??
          []
      ),
    [orderData]
  );

  return !_.isEmpty(orderData) &&
    (orderDataLinesLength ||
      orderData.some((x) =>
        ['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED'].includes(x.status)
      )) ? (
    selectedTab === OrderImportSourceEnum.MANUAL ? (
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
            data={manaulOrderLines}
            getGroupedLineData={getGroupedLineData}
            poFile={orderData[0]}
            isLoadingDetails={false}
          />
        </View>
      </View>
    ) : (
      <View
        style={{
          marginVertical: 14,
        }}
      >
        <CustomAccordianList
          activeItem={expandedId}
          setActiveItem={setExpandedId}
          data={displayData}
          verticalSpacing={6}
          horizontalSpacing={20}
        />
      </View>
    )
  ) : selectedTab === OrderImportSourceEnum.MANUAL ? (
    <EmptyView
      image={CART_SVGS.EmptyCart}
      minHeight="20vh"
      header="Your cart is empty"
      subHeader="Search products from the above search bar and add items to the cart"
      action={{
        text: 'Search Products',
        function: () => filterRef?.current?.focus(),
      }}
    />
  ) : (
    <EmptyView
      image={CART_SVGS.EmptyCart}
      header="Your cart is empty"
      subHeader={`You don't have any ${
        selectedTab === OrderImportSourceEnum.UPLOAD
          ? 'Upload Orders'
          : selectedTab === OrderImportSourceEnum.EMAIL
          ? 'Email Orders'
          : 'DT-ERP'
      }`}
    />
  );
};

export default MiniCartAccordion;
