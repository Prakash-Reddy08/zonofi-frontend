import { ColumnConfig, OrderDetailsReportsColumnKey } from '../../model';

export const orderDetailsReportConfig: Record<
  OrderDetailsReportsColumnKey,
  ColumnConfig
> = {
  sNo: {
    name: 'S.No',
  },
  orderDate: {
    name: 'Ordered Date',
    sortField: 'orderdate',
  },
  orderNumber: {
    name: 'Order Number',
    // sortField: 'orderdate',
  },
  orderStatus: {
    name: 'Order Status',
    isComponent: true,
  },
  customerName: {
    name: 'Customer Firm Name',
    sortField: 'customername',
  },
  totalSku: {
    name: 'Total SKU',
    sortField: 'skucount',
    alignment: 'flex-end',
  },
  totalOrderValue: {
    name: 'Total Order Value',
    sortField: 'netordervalue',
    alignment: 'flex-end',
  },
  cfaName: {
    name: 'CFA Name',
    sortField: 'cfaname',
  },
  salesrepName: {
    name: 'Salesman Name',
  },
};
