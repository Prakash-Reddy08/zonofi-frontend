export interface UploadInvoiceInputs {
  orderNumbers: OrderNumbers;
  invoiceNumber: string;
  invoiceAmount: string | undefined;
  invoiceDate: Date;
  dueDate: Date;
  note: string;
}

export interface OrderNumbers {
  refOrderNumber: string;
  orderId: number;
  orderValue: string;
  orderDate: string;
}

export interface InvoiceNumbers {
  docNumber: string;
  id: string;
  amount: number;
  invoiceDate: string;
}
