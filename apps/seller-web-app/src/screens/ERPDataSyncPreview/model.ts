export interface ERPData {
  customers: {
    firmName: string;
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
  }[];
  products: any[];
  invoices: any[];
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
