import React, { useContext, useState } from 'react';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  dispatch,
  PoFile,
  getPrincipalWorkspaceDetails,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  checkRouteType,
  colors,
  ThemeContext,
  AllInclusiveTable,
  ColumnKey,
  ColumnConfig,
  getFormattedAmount,
} from '@zonofi/shared';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import _ from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface PoOrdersListProps {
  data: PoFile[];
  navigate: (path?: string) => void;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (value: string) => void;
}

interface Row {
  original: PoFile;
}

export const PoOrdersList: React.FC<PoOrdersListProps> = ({
  navigate,
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const getRowCellDataMap = (orders: PoFile[]) => {
    const sortedOrderByOrderId =
      [...orders].sort(
        (order1, order2) => Number(order2?.id) - Number(order1?.id)
      ) ?? []; // in DESC
    return sortedOrderByOrderId.map((item) => {
      let itemNumber = item.number;
      if (!itemNumber) {
        if (item.importSource === 'upload') {
          itemNumber = '<not available>';
        } else {
          itemNumber = '<manual order>';
        }
      }
      return {
        textWithImage: {
          title: itemNumber,
          isHyperLink: true,
          navigate: () => handleNavigate(item.id),
        },
        orderDate: moment(item.uploadedDate).format('DD/MM/YYYY'),
        skuCount: item.skuCount,
        orderedValue: getFormattedAmount(Number(item.totalWithTax)),
        discount: getFormattedAmount(Number(item.discount)),
        invoicedAmount: getFormattedAmount(Number(item.invoice?.totalAmount)),
        invoicedQty: item.invoice.totalQty,
        invoicedValue: getFormattedAmount(Number(item.invoice?.totalAmount)),
        invoicedItems: item?.invoice?.totalQty,
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon,
    handleNavigate
  );

  return (
    <AllInclusiveTable columns={columns} data={getRowCellDataMap(data ?? [])} />
  );
};

export default PoOrdersList;
