import {
  AccordionItem,
  ColumnConfig,
  ColumnKey,
  CustomAccordianList,
  OrderImportSourceEnum,
  colors,
} from '@zonofi/shared';
import React, { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import CartOrderTitle from '../cart-order-title/cart-order-title';
import OrderCartTable from '../order-cart-table/order-cart-table';
import _, { isNumber } from 'lodash';
import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import {
  POLineData,
  PoFile,
  useAppSelector,
  getConfigByTableKey,
  CartPOFileDisplayData,
  getSelectedCartTab,
  getPrincipalWorkspaceDetails,
  useGetTrackPODetailsMutation,
  updatePOFile,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { getPOFileDetailsToPOLineData } from '@zonofi/seller-utilities';
import { ActivityIndicator } from 'react-native-paper';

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
    poFileId: string,
    poFile: PoFile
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

  const displayData: AccordionItem[] = useMemo(() => {
    return orderData.map((item, index) => {
      return {
        disabled:
          item.skuCount <= 0 &&
          !['TEMPLATE_NOT_AVAILABLE', 'PARSING_FAILED'].includes(item.status),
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
            <ContentWrapperView
              id={index}
              expandedId={expandedId}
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
  }, [orderData, expandedId]);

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
        orderData={manaulOrderLines}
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
              : selectedTab === OrderImportSourceEnum.EMAIL
              ? 'Email Orders'
              : 'DT-ERP Orders'
          }`}
        />
      )}
    </View>
  );
};

export interface ContentWrapperProps {
  id: number;
  expandedId: number[];
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  orderData: POLineData[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  poFileId: string;
  item: PoFile;
  skuCount: number;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string,
    cartType: 'unified' | 'mini',
    poFileId: string,
    poFile: PoFile
  ) => { id: string; name: string; subRows: CartPOFileDisplayData[] }[];
}

const ContentWrapperView: React.FC<ContentWrapperProps> = ({
  sort,
  setSort,
  orderData,
  columnConfig,
  getGroupedLineData,
  poFileId,
  skuCount,
  item,
  id,
  expandedId,
}) => {
  const [poDetailsLines, setPODetailsLines] = useState<POLineData[]>([]);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchPOFileDetails, responePOFileDetails] =
    useGetTrackPODetailsMutation();

  useEffect(() => {
    if (orderData.length <= 0 && isNumber(id) && expandedId?.includes(id)) {
      fetchPOFileDetails({
        workspaceId: selectedPrincipal.sellerId,
        body: {
          pofileId: poFileId,
          includeInCartItemsOnly: true,
        },
      });
    }
  }, [id, poFileId, expandedId]);

  useEffect(() => {
    if (responePOFileDetails.isSuccess) {
      setPODetailsLines(
        // @ts-ignore
        getPOFileDetailsToPOLineData(responePOFileDetails.data, item)
      );
      dispatch(updatePOFile({ response: responePOFileDetails.data }));
    }
  }, [responePOFileDetails]);

  return orderData.length <= 0 && responePOFileDetails.isLoading ? (
    <ActivityIndicator color={colors.lightGrey.color} size={'large'} />
  ) : (
    <OrderCartTable
      key={item?.id}
      sort={sort}
      setSort={setSort}
      poFileId={poFileId}
      item={item}
      columnConfig={columnConfig}
      skuCount={skuCount}
      orderData={orderData.length <= 0 ? poDetailsLines : orderData}
      getGroupedLineData={getGroupedLineData}
    />
  );
};

export default CartAccordian;
