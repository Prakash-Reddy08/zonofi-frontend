import { ColumnConfig, CustomerManualReturnColumnKey } from '@zonofi/shared';

export const customerManualReturnConfig: Record<
  CustomerManualReturnColumnKey,
  ColumnConfig
> = {
  batchNumber: { name: 'Batch Number', field: 'component' },
  title: { name: 'Product Title & SKU Code', field: 'multiLine' },
  expiryDate: { name: 'Expiry Date' },
  pts: {
    name: 'P. PTS',
    headerExtra: {
      type: 'info',
      details: 'Potential value of return good, subject to change based on CFA reconciliation and actual selling price.',
      title: 'Potential PTS'
    }
  },
  invoiceNumber: { name: 'Invoice Number', field: 'dropdownOrInput' },
  category: { name: 'Category' },
  quantity: { name: 'Return Qty', field: 'textinput', alignment: 'flex-end' },
  delete: { name: '' },
};
