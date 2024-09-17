import { ColumnConfig, SalesLeaderboardReportColumnKey } from '../model';

export const salesLeaderboardReportConfig: Record<
  SalesLeaderboardReportColumnKey,
  ColumnConfig
> = {
  salespersonName: {
    name: 'Salesperson Name',
  },
  customers: {
    name: 'Customers',
    sortField: 'customers',
    alignment: 'flex-end',
  },
  checkIns: {
    name: 'CheckIns',
    sortField: 'checkins',
  },
  numberOfOrders: {
    name: 'Number of Orders',
    sortField: 'noOfOrders',
    alignment: 'flex-end',
  },
  totalSKU: {
    name: 'Total SKU',
  },
  orderValue: {
    name: 'Order Value',
    sortField: 'totalValue',
    alignment: 'flex-end',
  },
  invoices: {
    name: 'Invoices',
  },
  totalPaymentsCollected: {
    name: 'Total Payments Collected',
    sortField: 'paymentCollected',
    alignment: 'flex-end',
  },
  paymentsCollectedByUPI: {
    name: 'Payments Collected by UPI',
  },
  paymentsCollectedByCash: {
    name: 'Payments collected by Cash',
  },
  paymentsCollectedByCheque: {
    name: 'Payments Collected by Cheque',
  },
};
