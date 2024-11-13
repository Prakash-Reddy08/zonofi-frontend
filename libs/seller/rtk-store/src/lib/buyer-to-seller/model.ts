export interface AllContactsData {
  id: string;
  phone: string;
  customerDetails: {
    name: string;
    companyName: string;
    telephone: string;
    email: string;
  };
}
export interface OrganizedContactsData {
  title: string;
  data: AllContactsData[];
}

export interface ValidateGstInRequest {
  gstNumber: string;
  sellerWorkspaceId: string;
}

export interface ValidateGstInResponse {
  firm_name: string;
  address: UserAddress;
  valid_till: string;
  gstin_number: string;
}

export interface UserAddress {
  bnm: string;
  st: string;
  loc: string;
  bno: string;
  dst: string;
  lt: string;
  locality: string;
  pncd: string;
  landMark: string;
  stcd: string;
  geocodelvl: string;
  flno: string;
  lg: string;
}

export interface BuyerToSellerApiRequest {
  sellerWorkspaceId: string;
}

export interface BuyerToSellerApiResponse {}

export interface BulkCustomersUploadRequest {
  sellerWorkspaceId: string;
  customers: BulkCustomer[];
}

export interface BulkCustomer {
  phone: string;
  phone2?: string;
  somekey?: string;
  senderWorkspaceId?: string;
  customerDetails: CustomerDetails;
}

export interface CustomerDetails {
  name: string;
  companyName: string;
  telephone: string;
  email: string;
  distributorCode?: string;
}

export interface BulkCustomersUploadResponse {
  customersCreated: number;
  customersUpdated: number;
  statusCode: number;
  message: string;
  errorCount: number;
  errors: any[];
}

export interface GetProductsByBuyerRequest {
  sellerWorkspaceId: string;
  customerId: string;
  pageSize: number;
  pageNo: number;
}

export interface GetProductsByBuyerResponse {}
