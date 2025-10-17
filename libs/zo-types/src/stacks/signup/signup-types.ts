export type SignUpStepType =
  | 'PHONE'
  | 'OTP'
  | 'GST_DETAILS'
  | 'WITHOUT_GSTIN'
  | 'COMPANY_DETAILS'
  | 'CONTACT_DETAILS'
  | 'BUSINESS_CATEGORY'
  | 'YOUR_INDUSTRY'
  | 'PLAN_BUSINESS'
  | 'LOADING'
  | 'LAUNCH'
  | 'ERROR'
  | 'CONTACT_US';

export interface SellerDetails {
  isEmail: boolean;
  phoneNumber: string;
  gstin: string;
  tradeName: string;
  companyName: string;
  address: string;
  city: string;
  state: string;
  pinCode: string;
  contactName: string;
  emailId: string;
  category: SellerDetailsBusinessCategory | undefined;
  industry: SellerDetailsIndustry | undefined;
  gstValidTill: string;
  planCode: string;
  selectedPlan: string;
  utmSource: string;
  utmCampaignId: string;
  x_ad_id: string;
  x_fclid: string;
  x_gclid: string;
  utmCampaign: string;
  utmMedium: string;
  utmContent: string;
  utmId: string;
  utmTerm: string;
  referenceLink: string;
  dial_code?: string;
  selectedCountry?: CountryObject;
}

export type SellerDetailsBusinessCategory =
  | 'BRAND_OR_MANUFACTURER'
  | 'DISTRIBUTOR_OR_WHOLESALER'
  | 'RETAILER';
export type SellerDetailsIndustry =
  | 'AGRICULTURE'
  | 'FMCG'
  | 'CONSTRUCTION'
  | 'PIPES'
  | 'OIL'
  | 'ELECTRONICS'
  | 'SCENTS_AND_FRAGRANCES'
  | 'OTHERS'
  | 'DAIRY';

export enum ConfigModule {
  CATALOGUE = 'Catalogue',
  PROMOTIONS = 'Promotions',
  ORDER = 'Order',
  INVOICE = 'Invoice',
  CUSTOMER = 'Customer',
  TAX = 'Tax',
  MFA = 'Mfa',
  CREDIT_LIMIT = 'Credit Limit',
  WBA = 'WBA',
  PRICING = 'Pricing',
  FIELD_AUTOMATION = 'Field Automation',
}

export enum Hierarchy {
  WORKSPACE = 'Workspace',
  DIVISION = 'Division',
  CUSTOMER_GROUPS = 'CustomerGroup',
  CUSTOMER = 'Customer',
}

export enum OrderSplitBy {
  cfaDivision = 'cfa-division',
  cfa = 'cfa',
  cfaHeaderDivision = 'cfa-header-division',
}

export interface CountryObject {
  name: string;
  code: string;
  flag: string;
  dial_code: string;
  currency_code: string;
  time_zones: string[];
}
