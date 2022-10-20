export interface UnpaidInvoiceItem {
  id: string;
  amount: number;
  invoiceNumber: string;
  date: string;
  days: string;
}

export interface DueByRouteRecords {
  dueDate: string;
  workspaceId: string;
  routeId: string;
  routeName: string;
  routeLineage: any;
  dueAmount: number;
  noOfDueInvoices: number;
  noOfCustomers: number;
}
