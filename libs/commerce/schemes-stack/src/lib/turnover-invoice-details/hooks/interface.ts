export interface InvoiceItem {
  id?: string;
  rowId: string;
  skuCode: string;
  productName: string;
  hsn: string;
  appliedScheme: string;
  price: number;
  qty: number;
  discount: number;
  totalAmount: number;
  parsingStatus: 'Existing Product' | 'Failed' | 'New Product';
}
