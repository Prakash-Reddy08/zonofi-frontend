import { ColumnConfig, TurnoverInvoiceDetailsColumnKey } from '../../model';

export const turnoverInvoiceDetailsConfig: Record<
  TurnoverInvoiceDetailsColumnKey,
  ColumnConfig
> = {
  skuCode: {
    name: 'SKU Code',
    isComponent: true,
  },
  productName: {
    name: 'Product Name',
    isComponent: true,
  },
  hsn: {
    name: 'HSN',
    isComponent: true,
  },
  appliedScheme: {
    name: 'Applied Scheme',
    isComponent: true,
  },
  price: {
    name: 'Price',
    isComponent: true,
  },
  qty: {
    name: 'QTY',
    isComponent: true,
  },
  discountPercentage: {
    name: 'Discount Percentage',
    isComponent: true,
  },
  totalAmount: {
    name: 'Total Amount (Incl. Tax)',
    isComponent: true,
  },
  parsingStatus: {
    name: 'Parsing Status',
    isComponent: true,
  },
  remarks: {
    name: 'Remarks',
  },
};
