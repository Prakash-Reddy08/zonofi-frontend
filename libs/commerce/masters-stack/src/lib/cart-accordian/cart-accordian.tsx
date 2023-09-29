import {
  AccordionItem,
  CustomAccordianList,
  OrderImportSourceEnum,
} from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import OrderCartTable from '../order-cart-table/order-cart-table';
import _ from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  POLineData,
  PoFile,
  useAppSelector,
  getConfigByTableKey,
  CartPOFileDisplayData,
  getSelectedCartTab,
} from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface CartAccordianProps {
  orderData: PoFile[];
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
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

export const CartAccordian: React.FC<CartAccordianProps> = ({
  orderData,
  sort,
  setSort,
  selectedIds,
  setSelectedIds,
  expandedId,
  setExpandedId,
  filterRef,
  getGroupedLineData,
}) => {
  const columnConfig = useAppSelector(getConfigByTableKey('cart'));
  const selectedTab = useAppSelector(getSelectedCartTab);

  const displayData: AccordionItem[] = orderData.map((item, index) => {
    return {
      disabled:
        (_.isUndefined(item.lines) ||
          _.isEmpty(item.lines)) && !['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED'].includes(
            item.status
          ),
      title: (
        <CartOrderTitle
          key={item?.id}
          expandedId={expandedId}
          id={index}
          item={item}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          cartType={'unified'}
        />
      ),
      content: (
        <View style={{ marginVertical: 5 }}>
          <OrderCartTable
            key={item?.id}
            sort={sort}
            setSort={setSort}
            poFileId={item.id}
            item={item}
            columnConfig={columnConfig!}
            skuCount={item.lines?.length ?? 0}
            orderData={item.lines ?? []}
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

  return !_.isEmpty(orderData) &&
    (orderDataLinesLength ||
      orderData.some((x) =>
        ['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED'].includes(x.status)
      )) ? (
    selectedTab === OrderImportSourceEnum.MANUAL ? (
      <OrderCartTable
        sort={sort}
        setSort={setSort}
        columnConfig={columnConfig!}
        orderData={orderData.flatMap((x) => x.lines ?? [])}
        poFileId={orderData[0].id}
        getGroupedLineData={getGroupedLineData}
        skuCount={orderDataLinesLength}
        item={orderData[0]}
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
      {selectedTab === OrderImportSourceEnum.MANUAL ? (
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
            selectedTab === OrderImportSourceEnum.UPLOAD
              ? 'Upload Orders'
              : selectedTab === OrderImportSourceEnum.EMAIL ? 'Email Orders' : 'DT-ERP Orders'
          }`}
        />
      )}
    </View>
  );
};

export default CartAccordian;
