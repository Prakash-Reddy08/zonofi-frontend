import { ERPDataCustomers, ERPDataInvoices, ERPDataProducts } from './model';
import { Z_SVGS } from '@zonofi/seller-design-system';

export const dummyInvoices: ERPDataInvoices[] = [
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
    mappingStatus: 'MANUALLY_MAPPED',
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
    mappingStatus: 'MAPPED_PARTIALLY',
    mappingMsg: 'Similar data found based on Firm Name',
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
    mappingStatus: 'MAPPING_NOT_FOUND',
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
    mappingStatus: 'MAPPING_FOUND',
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
    mappingStatus: 'EXISTING',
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
    mappingStatus: 'MAPPING_NOT_FOUND',
    mappingMsg: 'Mapping not found, please find customer',
  },
];

export const optionsArray = [
  { name: 'John Doe', phone: '123-456-7890' },
  { name: 'Jane Smith', phone: '234-567-8901' },
  { name: 'Alice Johnson', phone: '345-678-9012' },
  { name: 'Bob Brown', phone: '456-789-0123' },
];

export const confirmModalDummyData = [
  {
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: '1 Existing Customer Found',
    text2: 'No changes will be made',
  },
  {
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: '1 New customer created',
    text2: 'New customer record will be created',
  },
  {
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: '1 Customer Partial Data found ',
    text2: 'Customer data will be updated as per the file data',
  },
  {
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: '1 Customer data not found',
    text2: 'These customer records will not be created.',
  },
];

export const confirmModalDummyDataProducts = [
  {
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: '1 Existing product Found',
    text2: 'No changes will be made',
  },
  {
    img: Z_SVGS.TickGreenRound,
    bgColor: '#DEF8ED',
    text1: '1 New product created',
    text2: 'New product record will be created',
  },
  {
    img: Z_SVGS.WarningRoundYellowSmall,
    bgColor: '#FFF3DC',
    text1: '1 product Partial Data found ',
    text2: 'Product data will be updated as per the file data',
  },
  {
    img: Z_SVGS.WarningRoundRedSmall,
    bgColor: '#FDE0D9',
    text1: '1 product data not found',
    text2: 'These product records will not be created.',
  },
];

export const recommendedCustomers = [
  {
    name: 'Waghmare Foods',
    phone: '+91 4545454545',
  },
  {
    name: 'Dabur',
    phone: '+91-7029910885',
  },
  {
    name: 'Agri Foods',
    phone: '+91-9814192182',
  },
];
