import { ColumnConfig, PrincipalSchemesColumnKey } from '../model';

export const principalSchemeConfig: Record<
  PrincipalSchemesColumnKey,
  ColumnConfig
> = {
  schemeCode: { name: 'Scheme Code', field: 'schemeCode' },
  status: { name: 'Status', field: 'status' },
  skuCode: { name: 'SKU Code', field: 'skuCode' },
  schemeTitle: { name: 'Title', field: 'schemeTitle' },
  schemeType: { name: 'Scheme Type', field: 'schemeType' },
  pts: { name: 'PTS', field: 'pts', sortField: 'ProductPrice' },
  minQty: { name: 'Min Qty', field: 'minQty', sortField: 'minimumQty' },
  freeQty: { name: 'Free Qty', field: 'freeQty', sortField: 'freeQty' },
  discount: { name: 'Discount', field: 'discount', sortField: 'discount' },
  addToCart: { name: '', field: 'addToCart' },
};
