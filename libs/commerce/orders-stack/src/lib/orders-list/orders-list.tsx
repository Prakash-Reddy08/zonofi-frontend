import {
  OrderData,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  useAppSelector,
  ColumnConfig,
  ColumnKey,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './styles.css';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import _ from 'lodash';
import { TouchableOpacity } from 'react-native';
import { downloadOrder } from './download-order';
import { OrderStatusTags, DownloadButton } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';

/* eslint-disable-next-line */
export interface OrdersListProps {
  data: OrderData[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  columnConfig: Record<ColumnKey, ColumnConfig>;
  handleNavigate: (
    id: number,
    customerId?: string,
    importSource?: string,
    poFileId?: string
  ) => void;
}

export const OrdersList: React.FC<OrdersListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  handleNavigate,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const DownloadView = ({
    orderId,
    refOrderNumber,
    invoices,
    customerId,
  }: {
    orderId: string;
    customerId: string;
    refOrderNumber: string;
    invoices: {
      id: string;
      invoiceNumber: string;
    }[];
  }) => (
    <TouchableOpacity>
      <DownloadButton
        invoices={invoices}
        fromTable={true}
        onSubmit={() => {
          downloadOrder({
            workspaceId: selectedPrincipal?.sellerId,
            orderId,
            fileName: refOrderNumber,
            customerId:
              customerId || selectedCustomer?.id || selectedPrincipal?.inviteId,
          });
        }}
        id={0}
      />
    </TouchableOpacity>
  );

  const getRowCellDataMap = (orders: OrderData[]) => {
    return orders.map((item) => {
      return {
        orderNo: {
          title: item?.orderMetaData?.refOrderNumber || '<Not Available>',
          image: item.isSpecial ? (
            <img alt="special" src={SVGS.Special} />
          ) : null,
          isHyperLink: true,
          navigate: () =>
            handleNavigate(
              item.id,
              item?.customerId,
              item?.poFile?.importSource,
              item?.poFile?.id
            ),
        },
        poNo: !_.isEmpty(item?.poFile) ? item?.poFile.poNumber : '-',
        orderDate: moment(item.documentDate).format('DD/MM/YYYY HH:mm:ss'),
        status: (
          <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
        ),
        coNo: item?.erpOrderNumber ?? '-',
        skuCount: item.skucount,
        orderedValue: getFormattedAmount(Number(item.totalWithTax)),
        orderSaving: getFormattedAmount(Number(item.discount)),
        invoicedQty: item.invoice.totalQty,
        invoicedAmt: getFormattedAmount(Number(item.invoice.totalAmount)),
        download: (
          <DownloadView
            orderId={item?.id?.toString()}
            customerId={item?.customerId ?? ''}
            refOrderNumber={
              item?.orderMetaData?.refOrderNumber || item?.id?.toString()
            }
            invoices={
              item?.invoiceSummary?.invoices?.map(
                ({ invoiceId, invoiceNumber }) => ({
                  id: invoiceId || '',
                  invoiceNumber,
                })
              ) ?? []
            }
          />
        ),
        subTotal: getFormattedAmount(Number(item.subTotal)),
        orderedBy: item.createdByName || '-',
        totalQty: Number(item?.totalQuantity ?? 0),
        totalOrderValue: getFormattedAmount(Number(item.totalWithTax)),
        cfa: item.orderMetaData?.cfa,
        invoicedItems: item?.invoice?.invoicedItem,
        invoicedValue: getFormattedAmount(Number(item.invoice?.totalAmount)),
        orderValue: getFormattedAmount(
          Number(item?.subTotal) + Number(item?.discount)
        ),
        divisions: item?.orderMetaData?.divisionName || '-',
        headerDivision: item?.orderMetaData?.headDivisionName || '-',
        bouncedQty: '-',
        bouncedAmt: '-',
        invoiceNo: item?.invoice?.invoiceLines?.[0]?.invoiceNumber ?? '-',
        customerName: {
          companyName: item?.customerFirmName||"-" ,
          profilePic: '',
          name:item?.customerName||"-",
          status: '',
          onClick: () => {},
          textOverflowLimit: 100,
        },
        customerId: item?.customerId,
      };
    });
  };

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status;
    }
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  return (
    <AllInclusiveTable
      wrapperClassName="fixActionColumn"
      columns={columns}
      data={getRowCellDataMap(data ?? [])}
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};

export default OrdersList;
