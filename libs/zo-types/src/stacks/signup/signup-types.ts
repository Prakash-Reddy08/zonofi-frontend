export type SignUpStepEnum =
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
