export type ColumnKey = TrackPOColumnKey | OrdersColumnKey;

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

export type TableKey = 'trackPO' | 'principalOrders';

export interface ColumnConfig {
  name: string;
  field: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
}
