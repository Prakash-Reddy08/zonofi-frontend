import { ColumnConfig, PrincipalSchemesColumnKey } from '@zonofi/shared';

export const principalSchemeConfig: Record<
  PrincipalSchemesColumnKey,
  ColumnConfig
> = {
  schemeCode: { name: 'Scheme Code', field: 'schemeCode', isHyperlink: true ,isVisible:true},
  status: { name: 'Status', field: 'toolTip',isVisible:true },
  skuCode: { name: 'SKU Code', field: 'skuCode' ,isVisible:true},
  schemeTitle: { name: 'Title', field: 'schemeTitle' ,isVisible:true},
  schemeType: { name: 'Scheme Type', field: 'textWithImage' ,isVisible:true},
  pts: {
    name: 'PTS',
    field: 'pts',
    sortField: 'ProductPrice',
    alignment: 'flex-end',
    isVisible:true
  },
  minQty: {
    name: 'Min Qty',
    field: 'minQty',
    sortField: 'minimumQty',
    alignment: 'flex-end',
    isVisible:true
  },
  freeQty: {
    name: 'Free Qty',
    field: 'freeQty',
    sortField: 'freeQty',
    alignment: 'flex-end',
    isVisible:true
  },
  discount: {
    name: 'Discount',
    field: 'discount',
    sortField: 'discount',
    alignment: 'flex-end',
    isVisible:true
  },
  addToCart: { name: '', field: 'addToCart' ,isVisible:true},
};
