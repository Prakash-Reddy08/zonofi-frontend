import {
  OrderData,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyDownloadOrderDetailsQuery,
} from '@zonofi/seller-rtk-store';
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
import _, { isArray } from 'lodash';
import { v4 as uuid } from 'uuid';
import DownloadButton from '../download-button/download-button';

/* eslint-disable-next-line */
export interface OrdersListProps {
  data: OrderData[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (id: number) => void;
  isLoading?: boolean;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
  isLoading,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);

  const [downloadOrderDetails] = useLazyDownloadOrderDetailsQuery();

  const DownloadView = ({
    orderId,
    invoiceIds,
  }: {
    orderId: string;
    invoiceIds: string[];
  }) => (
    <DownloadButton
      invoices={invoiceIds.map((x) => ({ id: x, invoiceNumber: '' }))}
      isOrderDetails={true}
      iconColor={'#4481B4'}
      onSubmit={async () => {
        await downloadOrder(orderId);
      }}
      id={0}
    />
  );

  const downloadOrder = async (orderId: string) => {
    const downloadOrderDetailsResponse = await downloadOrderDetails({
      workspaceId: selectedPrincipal?.sellerId,
      orderId,
    }).unwrap();

    const blob = new Blob([downloadOrderDetailsResponse], {
      type: 'text/csv',
    });
    const filename = `${orderId}.csv`;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getRowCellDataMap = (orders: OrderData[]) => {
    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<Not Available>',
          image: item.isSpecial ? (
            <img alt="special" src={SVGS.Special} />
          ) : null,
          isHyperLink: true,
          navigate: () => handleNavigate(item.id),
        },
        poNo: !_.isEmpty(item?.poFile) ? item?.poFile.poNumber : '-',
        orderDate: moment(item.createdAt).format('DD/MM/YYYY'),
        status: (
          <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
        ),
        coNo: '-',
        skuCount: item.skucount,
        orderedValue: getFormattedAmount(Number(item.totalWithTax)),
        orderSaving: getFormattedAmount(Number(item.discount)),
        invoicedQty: item.invoice.totalQty,
        invoicedAmt: getFormattedAmount(Number(item.invoice.totalAmount)),
        download: (
          <DownloadView
            orderId={item?.id?.toString()}
            invoiceIds={item?.invoice?.invoices?.map(({ id }) => id) ?? []}
          />
        ),
        subTotal: getFormattedAmount(Number(item.subTotal)),
        orderedBy: item.createdBy || '-',
        totalItems: item.totalQuantity,
        totalOrderValue: getFormattedAmount(Number(item.totalWithTax)),
        orderSavings: getFormattedAmount(Number(item.discount)),
        cfa: item.orderMetaData?.cfa,
        invoicedItems: item?.invoice?.invoicedItem,
        invoicedValue: getFormattedAmount(Number(item.invoice?.totalAmount)),
        orderValue: getFormattedAmount(Number(item.totalWithTax)),
        divisions: item?.orderMetaData?.divisionName || '-',
        bouncedQty: '-',
        bouncedAmt: '-',
        invoiceNo: item?.invoice?.invoiceLines?.[0]?.num ?? '-',
      };
    });
  };

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      default:
        return status;
    }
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
    <AllInclusiveTable
      wrapperClassName="fixActionColumn"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      isLoading={isLoading}
    />
  );
};

export default OrdersList;
