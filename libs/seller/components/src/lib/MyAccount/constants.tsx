import { DocumentMimeTypes } from '@zonofi/seller-rtk-store';

export enum FirmDetailsConstants {
  FIRMDETAILS = 'FIRMDETAILS',
  USERPROFILE = 'USERPROFILE',
  GSTPROFILE = 'GSTPROFILE',
  FIRM_DETAILS = 'Company Details',
  ADDRESS_DETAILS = 'Firm Address',
  CURRENCY_TIME = 'Currency & Time Zone',
  HIERARCHY = 'Hierarchy',
  NOTIFICATION_SETTINGS = 'SETTINGS',
  COMMUNICATION = 'COMMUNICATION',
  PAYMENTS = 'PAYMENTS',
  FIRM_LICENSE_DETAILS = 'Firm License Details',
  OTHER_DETAILS = 'Other Details',
  GST_NAME = 'GST Name',
  CUSTOMSETTINGS = 'Custom Settings',
}

export const allowedDocumentTypes = [
  DocumentMimeTypes.PDF,
  DocumentMimeTypes.PNG,
  DocumentMimeTypes.JPEG,
];

export const stateOptions = [
  'Andaman & Nicobar Islands',
  'Andhra Pradesh (New)',
  'Andhra Pradesh (Old)',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra & Nagar Haveli',
  'Daman & Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu & Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Orissa',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telengana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
];
export const currencyOptions = ['INR', 'USD', 'USN', 'PEN', 'RSD', 'Yen'];
export const timeZoneOptions = [
  'Asia/Kolkata',
  'Asia/Kathmandu',
  'Asia/Almaty',
  'Asia/Dhaka',
  'Asia/Singapore',
  'Asia/Shanghai',
  'Asia/Dubai',
  'Europe/Moscow',
  'Europe/Berlin',
  'Europe/London',
  'America/New_York',
];

export const languageOptionsNew = [
  {
    value: 'English',
    label: 'English (En)',
  },
  {
    value: 'Hindi',
    label: 'Hindi (Hi)',
  },
];

export const currencyOptionsNew = [
  {
    value: 'INR',
    label: 'Indian Rupees (INR)',
  },
  {
    value: 'USD',
    label: 'US Dollar (USD)',
  },
  {
    value: 'USN',
    label: 'US Dollar (USN)',
  },
  {
    value: 'PEN',
    label: 'Peruvian Sol (PEN)',
  },
  {
    value: 'RSD',
    label: 'Serbian Dinar (RSD)',
  },
  {
    value: 'Yen',
    label: 'Japanese Yen (Yen)',
  },
];
