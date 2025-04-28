export interface SendInvoice {
  id: string;
  inviteId: string;
  invoiceAmount: number;
  receivedAmount: number;
  balanceAmount: number;
  invoiceRaisedBy: string;
  lrNumber: string;
  docNumber: string;
  dueDate: string;
  docs: string;
  invoiceDate: string;
  invoiceStatus: string;
  customerName: string;
  raisedBy: string;
}

export interface LineItems {
  sNo: number;
  skuCode: string;
  productTitle: string;
  orderedQty: number;
  invoiceAmount: number;
}
