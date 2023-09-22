import {
  ALL_ROUTES,
  ColumnConfig,
  CustomerSchemesColumnKey,
  CUSTOMER_COMMERCE_APP_ROUTES,
} from '@zonofi/shared';

export const customerSchemeConfig: Record<
  CustomerSchemesColumnKey,
  ColumnConfig
> = {
  customerSchemeCode: {
    name: 'Scheme Code',
    field: 'checkboxNavigate',
    isCheckboxField: true,
  },
  status: { name: 'Status', field: 'toolTip' },
  skuCode: { name: 'SKU Code' },
  schemeTitle: { name: 'Title' },
  schemeType: { name: 'Scheme Type', field: 'textWithImage' },
  pts: {
    name: 'PTS',
    sortField: 'ProductPrice',
    alignment: 'flex-end',
  },
  minQty: {
    name: 'Min Qty',
    sortField: 'minimumQty',
    alignment: 'flex-end',
  },
  freeQty: {
    name: 'Free Qty',
    sortField: 'freeQty',
    alignment: 'flex-end',
  },
  discount: {
    name: 'Discount',
    sortField: 'discount',
    alignment: 'flex-end',
  },
  addToCart: {
    name: 'Action',
    field: 'addToCart',
    permissions: CUSTOMER_COMMERCE_APP_ROUTES.MANUAL_ORDER.permissions,
  },
};
