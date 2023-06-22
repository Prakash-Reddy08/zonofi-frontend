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
  | 'DynamicColumn';

export type OrdersColumnKey =
  | 'poNo'
  | 'date'
  | 'skuCount'
  | 'orderedValue'
  | 'orderSaving'
  | 'invoiceQty'
  | 'invoiceAmt'
  | 'download'
  | 'DynamicColumn';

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

export type OrderDetailsColumnKey =
  | 'skuCode'
  | 'productTitle'
  | 'pts'
  | 'orderedQty'
  | 'orderedAmt'
  | 'offerFree'
  | 'invoicedItems'
  | 'invoicedAmt';

export type TableKey =
  | 'trackPO'
  | 'principalOrders'
  | 'products'
  | 'orderDetails';

export interface ColumnConfig {
  name: string;
  field: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
}
