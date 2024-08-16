import { ChatActionViewProductsColumnKey, ColumnConfig } from '../../model';

export const chatActionViewProductsConfig: Record<
  ChatActionViewProductsColumnKey,
  ColumnConfig
> = {
  skuCode: {
    name: 'SKU Code',
    isCheckboxField: true,
    field: 'checkboxNavigate',
  },
  productTitle: { name: 'Product Title', field: 'multiLine' },
  moq: {
    name: 'MOQ',
    alignment: 'flex-end'
  },
  margin: { name: 'Margin', alignment: 'flex-end' },
  tax: { name: 'tax',alignment: 'flex-end' },
  price: { name: 'price', alignment: 'flex-end', sortField: 'price' },
};
