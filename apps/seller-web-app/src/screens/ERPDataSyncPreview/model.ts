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
    mappingStatus: string;
  }[];
  products: any[];
  invoices: any[];
}

export type ActiveStep =
  | 'Column Mapping'
  | 'Customers'
  | 'Products'
  | 'Invoices';
