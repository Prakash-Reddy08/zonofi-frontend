import { BulkRecordMappingStatus } from '@zonofi/seller-rtk-store';

export interface ERPDataCustomers {
  firmName: string;
  updateData: boolean;
  uploadedFirmName: string;
  customerId: string;
  uploadedCustomerId: string;
  phone: string;
  uploadedPhone: string;
  name: string;
  uploadedName: string;
  gst: string;
  uploadedGst: string;
  mappingStatus: BulkRecordMappingStatus;
}

export interface ERPDataProducts {
  sNo: number;
  updateData: boolean;
  productName: string;
  sku: { firstSku: string; secondSku: string };
  buyingPrice: { firstPrice: number; secondPrice: number };
  sellingPrice: { firstPrice: number; secondPrice: number };
  margin: number;
  packSize: number;
  mappingStatus: BulkRecordMappingStatus;
  mappingMsg: string;
}

export interface ERPDataInvoices {
  sNo: number;
  invoiceNumber: string;
  invoiceDate: string;
  coNumber: string;
  customerName: string;
  dueDate: string;
  invoiceAmt: number;
  amountPaid: number;
  paymentID: string;
  mappingStatus: BulkRecordMappingStatus;
  mappingMsg: string;
}

export interface ERPData {
  customers: ERPDataCustomers[];
  products: ERPDataProducts[];
  invoices: ERPDataInvoices[];
}

export type ActiveStep =
  | 'Column Mapping'
  | 'Customers'
  | 'Products'
  | 'Invoices';

export enum MasterEnum {
  'BATCH_MASTER' = 'BATCH_MASTER',
  'CFA_MASTER' = 'CFA_MASTER',
  'CUSTOMER_MASTER' = 'CUSTOMER_MASTER',
  'DIVISION_MASTER' = 'DIVISION_MASTER',
  'HEADER_DIVISION_MASTER' = 'Head HEADER_DIVISION_MASTER',
  'PRODUCT_MASTER' = 'PRODUCT_MASTER',
  'LEDGER_DETAILS' = 'LEDGER_DETAILS',
  'ORDER_INBOUND' = 'ORDER_INBOUND',
  'RETURN_ORDER_INBOUND' = 'RETURN_ORDER_INBOUND',
  'INVOICE_INBOUND' = 'INVOICE_INBOUND',
  'PRICE_LIST' = 'PRICE_LIST',
  'CART_INBOUND' = 'CART_INBOUND',
}
export enum MasterToStepperEnum {
  'BATCH_MASTER' = 'Batchs',
  'CFA_MASTER' = 'CFAs',
  'CUSTOMER_MASTER' = 'Customers',
  'DIVISION_MASTER' = 'Divisions',
  'HEADER_DIVISION_MASTER' = 'Head Divisions',
  'PRODUCT_MASTER' = 'Products',
  'LEDGER_DETAILS' = 'Ledgers',
  'ORDER_INBOUND' = 'Orders',
  'CART_INBOUND' = 'Orders',
  'RETURN_ORDER_INBOUND' = 'Returns',
  'INVOICE_INBOUND' = 'Invoices',
  'PRICE_LIST' = 'Price List',
}
