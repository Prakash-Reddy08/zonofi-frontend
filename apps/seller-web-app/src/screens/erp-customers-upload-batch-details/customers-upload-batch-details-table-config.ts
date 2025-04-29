import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const ERPDataSyncCustomerConfig: Record<any, ColumnConfig> = {
  update: {
    name: 'Update',
    isVisible: false,
    isCheckboxField: true,
  },
  sNo: {
    name: 'S.No.',
  },
  firmName: {
    name: 'Firm Name',
  },
  customerName: {
    name: 'Customer Name',
  },
  customerId: {
    name: 'Customer ID',
  },
  phone: {
    name: 'Phone Number',
  },
  name: {
    name: 'Contact Name',
  },
  gst: {
    name: 'GST Number',
  },
  priceList: {
    name: 'Price List',
  },
  reason: {
    name: 'Reason',
    field: 'component',
  },
  email: {
    name: 'Email ID',
  },
  priceListCode: {
    name: 'Price List',
  },
  gstNumber: {
    name: 'GST Number',
    isVisible: true,
  },
  cstNumber: {
    name: 'CST Number',
  },
  licenseNumber: {
    name: 'License Number',
  },
  licenseExpiryDate: {
    name: 'License Expiry Date',
  },
  grossCreditLimit: {
    name: 'Gross Credit Limit',
  },
  creditLimitPeriod: {
    name: 'Credit Days',
  },
  cfa: {
    name: 'CFA',
  },
  division: {
    name: 'Divisions',
  },
  addressLine1: {
    name: 'Physical Address 1',
  },
  addressLine2: {
    name: 'Physical Address 2',
  },
  pinCode: {
    name: 'Pin Code',
  },
  city: {
    name: 'City',
  },
  state: {
    name: 'State',
  },
  shippingAddressIsSameAsPhysicalAddress: {
    name: 'Shipping Address Same as Physical',
  },
  shippingAddressLine1: {
    name: 'Shipping Address 1',
  },
  shippingAddressLine2: {
    name: 'Shipping Address 2',
  },
  shippingPinCode: {
    name: 'Shipping Pin Code',
  },
  shippingCity: {
    name: 'Shipping City',
  },
  shippingState: {
    name: 'Shipping State',
  },
  mappingStatus: {
    name: 'Mapping Status',
  },
  taskStatus: {
    name: 'Task Status',
  },
};
