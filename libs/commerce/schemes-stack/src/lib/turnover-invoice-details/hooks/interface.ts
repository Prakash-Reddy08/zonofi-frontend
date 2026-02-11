export interface InvoiceItem {
  id?: string;
  rowId: string;
  sNo: number | null;
  skuCode: string;
  productName: string;
  /** Original invoice product text (when MAPPED, productName is catalog name) */
  invoiceProductName?: string | null;
  hsn: string;
  appliedScheme: string;
  price: number;
  qty: number;
  discount: number;
  totalAmount: number | string;
  contribution?: number | null;
  remarks?: string;
  parsingStatus: 'MAPPED' | 'UNMAPPED';
  cgst?: number | null;
  sgst?: number | null;
  igst?: number | null;
  cgst_percentage?: number | null;
  sgst_percentage?: number | null;
  igst_percentage?: number | null;
  uom?: string | null;
  unit_price_with_tax?: number | null;
  secondary_discount?: number | null;
  cumulative_discount?: number | null;
  discount_amount?: number | null;
  gst_percentage?: number | null;
  gst_amount?: number | null;
  total_amount_with_tax?: number | null;
  taxable_value?: number | null;
  header_discount_percentage?: number | null;
  header_discount_amount?: number | null;
}
