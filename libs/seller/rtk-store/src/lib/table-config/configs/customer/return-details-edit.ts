import {
  ColumnConfig,
  CustomerDraftReturnColumnKey as CustomerReturnColumnKey,
} from '@zonofi/shared';

export const customerReturnDetailsEditConfig: Record<
  CustomerReturnColumnKey,
  ColumnConfig
> = {
  batchNumber: { name: 'Batch Number', field: 'dropdown' },
  title: { name: 'Product Title & SKU Code', field: 'multiLine' },
  expiryDate: { name: 'Expiry Date',sortField:'expiryDate' },
  pts: { name: 'P. PTS', sortField: 'pts' },
  invoiceNumber: { name: 'Invoice Number', field: 'dropdownOrInput' },
  category: { name: 'Category' },
  quantity: { name: 'Return Qty', field: 'textinput', alignment: 'flex-end' ,sortField:'qty'},
};
