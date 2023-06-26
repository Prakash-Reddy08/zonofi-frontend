import { OrderData } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  ColumnConfig,
  ColumnKey,
  getFormattedAmount,
} from '@zonofi/shared';
import React from 'react';
import './styles.css';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import OrderStatusTags from '../order-status-tags/order-status-tags';
import moment from 'moment';

/* eslint-disable-next-line */
export interface OrdersListProps {
  data: OrderData[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const getRowCellDataMap = (orders: OrderData[]) => {
    return orders.map((item) => {
      return {
        textWithImage: {
          title: item.id,
          image: item.isSpecial ? (
            <img alt="special" src={SVGS.Special} />
          ) : null,
          isHyperLink: true,
          navigate: () => handleNavigate(item.id),
        },
        poNo:
          Array.isArray(item.poFile) && item.poFile.length > 0
            ? item.poFile[0].poNumber
            : '-',
        orderDate: moment(item.createdAt).format('DD/MM/YYYY'),
        status: <OrderStatusTags orderStatus={item.status} inList={true} />,
        coNo: '-',
        skuCount: item.skucount,
        totalWithTax: getFormattedAmount(Number(item.totalWithTax)),
        discount: getFormattedAmount(Number(item.discount)),
        invoiceQty: item.invoice.totalQty,
        invoiceAmt: getFormattedAmount(Number(item.invoice.totalAmount)),
        download: <img alt="download" src={SVGS.Download} />,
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

export default OrdersList;
