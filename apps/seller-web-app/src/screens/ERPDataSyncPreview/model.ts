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
  mappingStatus: MappingStatusTagType;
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
  mappingStatus: MappingStatusTagType;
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
  mappingStatus: MappingStatusTagType;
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

export type MappingStatusTagType =
  | 'MAPPED'
  | 'PARTIALLY_MAPPED'
  | 'UNMAPPED'
  | 'MANUALLY_MAPPED';
