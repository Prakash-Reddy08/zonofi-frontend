import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const AllCfaConfig: Record<any, ColumnConfig> = {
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
    alignment: 'center',
  },
  orderFree: {
    name: 'Offer/Free',
    sortField: 'orderFree',
    alignment: 'center',
  },
  ordAmt: {
    name: 'Ord Amt',
    sortField: 'ordAmt',
    alignment: 'center',
  },
};
