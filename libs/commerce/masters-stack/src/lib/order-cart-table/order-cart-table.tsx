import { SVGS } from '@zonofi/commerce-design-system';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  RowData,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { POLineData } from '@zonofi/seller-rtk-store';
import CartGroupHeader from '../cart-group-header/cart-group-header';
import Icon from 'react-native-easy-icon';
import ProductDetailsDrawer from '../product-details-drawer/product-details-drawer';

type Row = Omit<RowData, 'original'> & {
  original: { id: string; name: string; subRows: any[] };
};

/* eslint-disable-next-line */
export interface OrderCartTableProps {
  sort: { by: string; direction: string };
  setSort: (state: { by: string; direction: string }) => void;
  orderData: POLineData[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  getGroupedLineData: (
    lines: POLineData[],
    segment: string
  ) => { id: string; name: string; subRows: any[] }[];
}

export const OrderCartTable: React.FC<OrderCartTableProps> = ({
  sort,
  setSort,
  orderData,
  columnConfig,
  getGroupedLineData,
}) => {
  let segment = 'CFA';
  const [productDetailsModalOpen, setProductDetailsModalOpen] = useState(false);
  const [activeProductDetailsId, setActiveProductDetailsId] = useState(0);

  const CfaView = ({ row }: { row: Row }) => {
    return (
      <CartGroupHeader
        title={row.original.name}
        skuCount={row.original.subRows.length ?? 0}
        expanded={row.getIsExpanded()}
        onPress={() => row.toggleExpanded()}
        segment={segment}
      />
    );
  };

  const columns = useReactTableCell(
    columnConfig,
    (val: string) => setSort({ ...sort, by: val }),
    sort.direction,
    (val: string) => setSort({ ...sort, direction: val }),
    SVGS.SortIcon,
    () => {},
    SVGS.Info
  );

  if (!_.isEmpty(orderData[0]?.CFAId)) {
    segment = 'CFA';
  } else {
    segment = 'DIV';
  }

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getGroupedLineData(orderData ?? [], segment)}
        ExpandableComponent={CfaView}
        isExpandable={true}
      />
      <ProductDetailsDrawer
        open={productDetailsModalOpen}
        closeDrawer={() => {
          setProductDetailsModalOpen(false);
          setActiveProductDetailsId(0);
        }}
        selectedId={activeProductDetailsId}
      />
    </>
  );
};

export default OrderCartTable;
