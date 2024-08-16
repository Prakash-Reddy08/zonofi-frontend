import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const AllCfaConfig: Record<any, ColumnConfig> = {
  cfa: {
    name: 'CFAs',
  },
  tags: {
    name: 'Tags',
  },
  skuCode: {
    name: 'SKU Code',
  },
  productTitle: {
    name: 'Product Title',
    field: 'component',
  },
  ordQty: {
    name: ' Ord. Qty',
    sortField: 'ordQty',
    alignment: 'flex-end',
  },
  orderFree: {
    name: 'Offer/Free',
    sortField: 'orderFree',
    alignment: 'flex-end',
  },
  ordAmt: {
    name: 'Ord Amt',
    sortField: 'ordAmt',
    alignment: 'flex-end',
  },
};
