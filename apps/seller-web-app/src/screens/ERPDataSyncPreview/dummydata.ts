import { MappingStatusTagType } from './model';

export const dummyCustomers: {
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
}[] = [
  {
    firmName: '',
    uploadedFirmName: 'Waghmare Masale',
    customerId: 'OK13QLB3',
    uploadedCustomerId: 'Y4TG79QHRSAJJRSZ',
    phone: '+91-6279387095',
    uploadedPhone: '+91-6279387095',
    name: '',
    uploadedName: 'Ojaswini Kurabar',
    gst: '',
    uploadedGst: '5657815371837653',
    mappingStatus: 'MANUALLY_MAPPED',
  },
  {
    firmName: 'Shridhar Ent Pvt Ltd',
    uploadedFirmName: 'Shridhar Enterprises',
    customerId: '',
    uploadedCustomerId: 'K29HY0Z5UJH814YR',
    phone: '',
    uploadedPhone: '+91-6279387095',
    name: 'Mohan',
    uploadedName: 'Mohan Salimath',
    gst: '',
    uploadedGst: '2528815011457403',
    mappingStatus: 'PARTIALLY_MAPPED',
  },
  {
    firmName: '',
    uploadedFirmName: 'Dabur India',
    customerId: 'N.A',
    uploadedCustomerId: '7OOYDWKR0FR3T506',
    phone: 'N.A',
    uploadedPhone: '+91-6279387095',
    name: 'N.A',
    uploadedName: 'Evani Hatti',
    gst: 'N.A',
    uploadedGst: '4236715255686833',
    mappingStatus: 'UNMAPPED',
  },
  {
    firmName: 'Godrej Consumer',
    uploadedFirmName: 'Godrej Consumer',
    customerId: '',
    uploadedCustomerId: 'K29HY0Z5UJH814YR',
    phone: '',
    uploadedPhone: '+91-6279387095',
    name: '',
    uploadedName: 'Mohan Salimath',
    gst: '',
    uploadedGst: '2528815011457403',
    mappingStatus: 'MAPPED',
  },
];

export const dummyInvoices = [
  {
    sNo: 1,
    invoiceNumber: 'INV1001',
    invoiceDate: '2024-01-01',
    coNumber: 'CO1234',
    customerName: 'John Doe',
    dueDate: '2024-01-15',
    invoiceAmt: 500.0,
    amountPaid: 250.0,
    paymentID: 'PAY001',
    mappingStatus: 'Exists',
    mappingMsg: '',
  },
  {
    sNo: 2,
    invoiceNumber: 'INV1002',
    invoiceDate: '2024-02-01',
    coNumber: 'CO1235',
    customerName: 'Jane Smith',
    dueDate: '2024-02-15',
    invoiceAmt: 750.0,
    amountPaid: 750.0,
    paymentID: 'PAY002',
    mappingStatus: 'PARTIALLY MAPPED',
    mappingMsg: 'Mapping found based on Firm Name',
  },
  {
    sNo: 3,
    invoiceNumber: 'INV1003',
    invoiceDate: '2024-03-01',
    coNumber: 'CO1236',
    customerName: 'Alice Johnson',
    dueDate: '2024-03-15',
    invoiceAmt: 300.0,
    amountPaid: 0.0,
    paymentID: 'PAY003',
    mappingStatus: 'UNPROCESSED',
    mappingMsg: '',
  },
  {
    sNo: 4,
    invoiceNumber: 'INV1004',
    invoiceDate: '2024-04-01',
    coNumber: 'CO1237',
    customerName: 'Bob Brown',
    dueDate: '2024-04-15',
    invoiceAmt: 450.0,
    amountPaid: 450.0,
    paymentID: 'PAY004',
    mappingStatus: 'MAPPING FOUND',
    mappingMsg: 'Mapped based on phone number',
  },
  {
    sNo: 5,
    invoiceNumber: 'INV1005',
    invoiceDate: '2024-05-01',
    coNumber: 'CO1238',
    customerName: 'Charlie Davis',
    dueDate: '2024-05-15',
    invoiceAmt: 600.0,
    amountPaid: 300.0,
    paymentID: 'PAY005',
    mappingStatus: 'PROCESSED',
    mappingMsg: '',
  },
  {
    sNo: 6,
    invoiceNumber: 'INV1005',
    invoiceDate: '2024-05-01',
    coNumber: 'CO1238',
    customerName: 'Charlie Davis',
    dueDate: '2024-05-15',
    invoiceAmt: 600.0,
    amountPaid: 300.0,
    paymentID: 'PAY005',
    mappingStatus: 'MAPPING ERROR',
    mappingMsg: 'Mapping not found, please find customer',
  },
];
