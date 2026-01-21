import {
  CustomerContactDetailsProps,
  CustomerSearchCFA,
  TimeFormatEnum,
} from '@zonofi/seller-rtk-store';

interface CFA {
  id: string;
  supplierName: string;
  minOrderQty: number;
  cfaCode: string;
}

export interface CompleteCustomerFormData {
  inviteId?: string;
  // Basic details
  firmName: string;
  name: string;
  mobile: string;
  mobile2: string;
  email: string;
  code: string;
  invited?: string;
  // Segments/Routes
  segments: any;
  routes: any;
  shippingStateName: string;
  shippingStateCode: string;
  // Team Member
  teamMember: string;

  // Address
  address1: string;
  address2: string;
  pin: string;
  city: string;
  state: string;
  country: 'IN';

  // Shipping Address
  shippingAddress1: string;
  shippingAddress2: string;
  shippingPin: string;
  shippingCity: string;
  shippingState: string;
  shippingCountry: 'IN';

  // Credit Settings
  creditLimit: string;
  creditLimitPeriod: string;

  // License Details
  gst: string;
  cst: string;
  language: string;

  // // OLD CODE

  // title: string;
  // description: string;
  // price: string;
  // sku: string;
  // categories: string[];

  // // Organize customer
  // hsn: string;
  // upc: string;
  // headDivision: { value: string; label: string };
  division: string;

  // // Pricing and tax
  // mrp: string;
  // tax: { value: string; label: string };
  // taxCategory: string;

  // // Base unit and pack size
  // uom: { value: string; label: string };
  // packSize: string;
  // boxQty: string;

  // // Customer attributes
  // sortOrder: string;
  // shelfLife: string;
  // maxOrderQty: string;
  // qtyMultiplier: string;
  // expiryDate: string;
  // expiryBeforeAfter: { value: string; label: string };
  // period: { value: string; label: string };
  // conditions: string;

  // // Shipping and size
  // grossWeight: string;
  // netWeight: string;
  // volume: string;

  // // Base unit
  // baseUom?: string;

  // CFA multiselect dropdown
  cfas?: CustomerSearchCFA[];
  allCfa?: any;
  cfaMap?: Record<string, string>;

  stateName: string;
  stateCode: string;
  priceList?: {
    name: string;
    code: string;
    criteria: string;
  };
  priceListDisable?: boolean;
  customAttributes?: Record<string, string | number | string[]>;
}

export interface CustomerAttribute {
  id?: string;
  displayName?: string;
  description?: string;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  minDate?: string;
  maxDate?: string;
  pattern?: string;
  fieldType?: string;
  attributeOptions?: AttributeOption[];
  isRequired?: boolean;
  value: string | number | AttributeOptionValue[] | string[];
  timeFormat?: TimeFormatEnum;
}

export interface AttributeOptionValue extends AttributeOption {
  isSelected: boolean;
}

export interface AttributeOption {
  optionId?: string;
  textOptionValue: string;
}

export interface selectedDivisionList {
  code: string;
  name: string;
  id?: string;
  isActive?: boolean;
}

export type SelectedDivisions = {
  [key: string]: selectedDivisionList[];
};

export interface Supplier {
  cfaCode: any;
  id: string;
  name: string;
  mobile: string;
  backgroundColor: string;
  isLocked: boolean;
  divisions: selectedDivisionList[];
}
