import { ColumnConfig, CustomerCfaReportColumnKey } from '../../model';

export const cfaCustomerOrderReportConfig: Record<
  CustomerCfaReportColumnKey,
  ColumnConfig
> = {

  sNo: {
    name: 'S.No',
  },
  refOrderNumber: {
    name: 'Ref Order Number',
    sortField: 'refOrderNumber',
  },
  sku: {
    name: 'SKU',
  },
  productName: {
    name: 'Product Name',
    sortField: 'ProductName',
  },
  orderQty: {
    name: 'Ordered Qty',
    alignment: 'flex-end',
  },
  orderValue: {
    name: 'Ordered Value',
    alignment: 'flex-end',
  },
  cfaName: {
    name: 'cfaName',
  },
  customerName: {
    name: 'Customer Name',
  },
  totalOrders: {
    name: 'Total Orders',
    alignment: 'flex-end',
  },
};
