import {
  ALL_ROUTES,
  ColumnConfig,
  CustomerProductColumnKey,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const customerProductConfig: Record<
  CustomerProductColumnKey,
  ColumnConfig
> = {
  skuCodeSelection: {
    name: 'SKU Code',
    field: 'checkboxNavigate',
    isCheckboxField: true,
  },
  productTitle: { name: 'Product Title', field: 'multiLine' },
  pts: { name: 'PTS', sortField: 'price', alignment: 'flex-end' },
  ptr: { name: 'PTR', alignment: 'flex-end', isVisible: true },
  currentStock: { name: 'Current Stock', alignment: 'flex-end' },
  cfaInventory: {
    name: 'CFA Inventory',
    alignment: 'flex-end',
    isVisible: false,
  },
  margin: { name: 'Margin', alignment: 'flex-end' },
  packSize: { name: 'Pack Size', alignment: 'flex-end' },
  scheme: { name: 'Scheme', isVisible: false },
  addToCart: {
    name: 'Action',
    field: 'addToCart',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions,
  },
};
