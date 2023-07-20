import { ColumnConfig, RecommendedProductsColumnKey } from '@zonofi/shared';

export const recommendedProductsConfig: Record<
  RecommendedProductsColumnKey,
  ColumnConfig
> = {
  checkbox: { name: '', isCheckboxField: true },
  skuCodeAndProductTitle: {
    name: 'SKU Code & Product Title',
    isComponent: true,
  },
  savings: { name: 'S.Savings', sortField: 'savings', alignment: 'flex-end' },
  stock: { name: 'C.Stock', sortField: 'stock', alignment: 'flex-end' },
  sales: { name: 'T.Sales', sortField: 'sales', alignment: 'flex-end' },
  ptr: { name: 'PTR', sortField: 'ptr', alignment: 'flex-end' },
  pts: { name: 'PTS', sortField: 'pts', alignment: 'flex-end' },
  margin: { name: 'Margin', sortField: 'margin', alignment: 'flex-end' },
  tax: { name: 'Tax', alignment: 'flex-end' },
  total: { name: 'Total', sortField: 'total', alignment: 'flex-end' },
  packSize: { name: 'Pck Size', alignment: 'flex-end' },
  recommendedQty: { name: 'R.Qty', alignment: 'flex-end', isComponent: true },
};
