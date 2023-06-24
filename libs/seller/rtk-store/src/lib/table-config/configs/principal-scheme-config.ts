import { ColumnConfig, PrincipalSchemesColumnKey } from '@zonofi/shared';

export const principalSchemeConfig: Record<
  PrincipalSchemesColumnKey,
  ColumnConfig
> = {
  schemeCode: { name: 'Scheme Code', field: 'schemeCode', isHyperlink: true },
  status: { name: 'Status', field: 'toolTip' },
  skuCode: { name: 'SKU Code', field: 'skuCode' },
  schemeTitle: { name: 'Title', field: 'schemeTitle' },
  schemeType: { name: 'Scheme Type', field: 'textWithImage' },
  pts: {
    name: 'PTS',
    field: 'pts',
    sortField: 'ProductPrice',
    alignment: 'flex-end',
  },
  minQty: {
    name: 'Min Qty',
    field: 'minQty',
    sortField: 'minimumQty',
    alignment: 'flex-end',
  },
  freeQty: {
    name: 'Free Qty',
    field: 'freeQty',
    sortField: 'freeQty',
    alignment: 'flex-end',
  },
  discount: {
    name: 'Discount',
    field: 'discount',
    sortField: 'discount',
    alignment: 'flex-end',
  },
  addToCart: { name: '', field: 'addToCart' },
};
