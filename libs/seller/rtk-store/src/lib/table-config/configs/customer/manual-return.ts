import { ColumnConfig, CustomerManualReturnColumnKey } from '@zonofi/shared';

export const customerManualReturnConfig: Record<
  CustomerManualReturnColumnKey,
  ColumnConfig
> = {
  batchNo: {
    name: 'Batch Number',
    field: 'dropdown',
  },
  product: { name: 'Product Title & SKU Code', field: 'multiLine' },
  expiryDate: { name: 'Expiry Date' },
  pts: { name: 'PTS' },
  invoiceNo: { name: 'Invoice Number', field: 'dropdownOrInput' },
  category: { name: 'Category' },
  returnQty: { name: 'Return Qty', field: 'textinput', alignment: 'flex-end' },
  delete: { name: '' },
};
