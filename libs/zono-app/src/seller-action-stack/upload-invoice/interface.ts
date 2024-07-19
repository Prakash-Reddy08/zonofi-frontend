export interface UploadInvoiceInputs {
  orderNumber: string;
  invoiceNumber: string;
  invoiceAmount: string;
  invoiceDate: Date;
  dueDate: Date;
  note: string;
}
