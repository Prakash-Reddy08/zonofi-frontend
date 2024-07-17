export interface ERPData {
  customers: any[];
  products: any[];
  invoices: any[];
}

export type ActiveStep =
  | 'Column Mapping'
  | 'Customers'
  | 'Products'
  | 'Invoices';
