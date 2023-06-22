export type ColumnKey = TrackPOColumnKey | OrdersColumnKey | ProductsColumnKey | CustomersColumnKey;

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

  export type CustomersColumnKey =
  | 'customerName'
  | 'status'
  | 'customerCode'
  | 'mobileNumber'
  | 'numberOfDivisions'
  | 'dlNumber'
  | 'gstNumber'
  | 'groups'
  | 'action';

export type TableKey = 'trackPO' | 'principalOrders' | 'products' | 'customers';

export interface ColumnConfig {
  name: string;
  field: string;
  sortField?: string;
  isAdditional?: boolean;
  isActionable?: boolean;
}
