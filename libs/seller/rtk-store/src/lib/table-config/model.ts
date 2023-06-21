export type ColumnKey =
  | TrackPOColumnKey
  | OrdersColumnKey
  | PrincipalSchemesColumnKey;

export type TrackPOColumnKey =
  | 'poNo'
  | 'date'
  | 'skuCount'
  | 'orderedValue'
  | 'orderSaving'
  | 'invoiceQty'
  | 'invoiceAmt'
  | 'download'
  | 'invoiceAmt2';

export type OrdersColumnKey =
  | 'poNo'
  | 'date'
  | 'skuCount'
  | 'orderedValue'
  | 'orderSaving'
  | 'invoiceQty'
  | 'invoiceAmt'
  | 'download'
  | 'invoiceAmt2';

export type PrincipalSchemesColumnKey =
  | 'schemeCode'
  | 'status'
  | 'skuCode'
  | 'schemeTitle'
  | 'schemeType'
  | 'pts'
  | 'minQty'
  | 'freeQty'
  | 'discount'
  | 'addToCart';

export type TableKey = 'trackPO' | 'principalOrders' | 'principalSchemes';

export interface ColumnConfig {
  name: string;
  field: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
}
