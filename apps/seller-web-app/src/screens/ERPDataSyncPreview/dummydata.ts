import { SHARED_SVGS } from '@zonofi/shared';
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

export const ProductData = [
  {
    sNo: 1,
    updateData: true,
    productName: 'Widget A',
    sku: { firstSku: 'EPU3ZVBRT39G385T', secondSku: '2577465584023565' },
    buyingPrice: { firstPrice: 30.0, secondPrice: 60 },
    sellingPrice: { firstPrice: 50, secondPrice: 60 },
    margin: 25.0,
    packSize: 10,
    mappingStatus: 'Exists',
    mappingMsg: '',
  },
  {
    sNo: 2,
    updateData: false,
    productName: 'Gadget B',
    sku: { firstSku: 'EPU3ZVBRT39G385T', secondSku: '2577465584023565' },
    buyingPrice: { firstPrice: 30.0, secondPrice: 60 },
    sellingPrice: { firstPrice: 50, secondPrice: 60 },
    margin: 20.0,
    packSize: 5,
    mappingStatus: 'PARTIALLY MAPPED',
    mappingMsg: 'Mapping found based on Product Name',
  },
  {
    sNo: 3,
    updateData: true,
    productName: 'Device C',
    sku: { firstSku: 'EPU3ZVBRT39G385T', secondSku: '2577465584023565' },
    buyingPrice: { firstPrice: 30.0, secondPrice: 60 },
    sellingPrice: { firstPrice: 50, secondPrice: 60 },
    margin: 25.0,
    packSize: 8,
    mappingStatus: 'UNPROCESSED',
    mappingMsg: 'Mapping not found, please find customer',
  },
  {
    sNo: 4,
    updateData: false,
    productName: 'Tool D',
    sku: { firstSku: 'EPU3ZVBRT39G385T', secondSku: '2577465584023565' },
    buyingPrice: { firstPrice: 30.0, secondPrice: 60 },
    sellingPrice: { firstPrice: 50, secondPrice: 60 },
    margin: 15.0,
    packSize: 12,
    mappingStatus: 'MAPPING FOUND',
    mappingMsg: 'Mapping found based on Product Name',
  },
  {
    sNo: 5,
    updateData: true,
    productName: 'Instrument E',
    sku: { firstSku: 'EPU3ZVBRT39G385T', secondSku: '2577465584023565' },
    buyingPrice: { firstPrice: 30.0, secondPrice: 60 },
    sellingPrice: { firstPrice: 50, secondPrice: 60 },
    margin: 30.0,
    packSize: 6,
    mappingStatus: 'PROCESSED',
    mappingMsg: '',
  },
];

export const optionsArray = [
  { name: 'John Doe', phone: '123-456-7890' },
  { name: 'Jane Smith', phone: '234-567-8901' },
  { name: 'Alice Johnson', phone: '345-678-9012' },
  { name: 'Bob Brown', phone: '456-789-0123' },
  { name: 'Charlie Davis', phone: '567-890-1234' },
  { name: 'John Doe', phone: '123-456-7890' },
  { name: 'Jane Smith', phone: '234-567-8901' },
  { name: 'Alice Johnson', phone: '345-678-9012' },
  { name: 'Bob Brown', phone: '456-789-0123' },
  { name: 'Charlie Davis', phone: '567-890-1234' },
];

export const confirmModalDummyData = [
  {
    img: SHARED_SVGS.Warning,
    text1: '1 Customer Mapping Found',
    text2:
      'Customers from the file will be automatically updated to the master once you confirm.',
  },
  {
    img: SHARED_SVGS.Warning,
    text1: '1 Customer Partially Mapped',
    text2:
      'Customers from the file will be automatically updated to the master once you confirm.',
  },
  {
    img: SHARED_SVGS.Warning,
    text1: '1 Customer Mapping Error',
    text2: 'No record found to update the customers from master data.',
  },
];
