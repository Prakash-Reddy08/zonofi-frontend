export interface UploadInvoiceInputs {
  orderNumbers: OrderNumbers;
  invoiceNumber: string;
  invoiceAmount: string;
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
