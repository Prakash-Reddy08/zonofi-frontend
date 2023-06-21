export type ColumnKey = TrackPOColumnKey | OrdersColumnKey | ProductsColumnKey;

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



export type ProductsColumnKey =
  | 'skuCode'
  | 'status'
  | 'productTitle'
  | 'pts'
  | 'currentStock'
  | 'taxCategory'
  | 'cfaInventory'
  | 'moq'
  | 'addToCart'; 

export type TableKey = 'trackPO' | 'principalOrders' | 'products';

export interface ColumnConfig {
  name: string;
  field: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
}
