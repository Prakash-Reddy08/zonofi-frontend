export interface AddCustomerRequest {
  phone: string;
  senderWorkspaceId: string;
  inviteDetails: InviteDetailsRequest;
  inviteStatus: string;
}

export interface InviteDetailsRequest {
  email?: string;
  name?: string;
  gstin?: string;
  businessPAN?: string;
  distributorCode?: string;
  companyName: string;
  physicalAddress?: CustomerPhysicalAddress;
  postalCode?: string;
  stateId?: string;
  countryId?: string;
  cityName?: string;
}

export interface CustomerPhysicalAddress {
  address1?: string;
  address2?: string;
}

export interface AddCustomerResponse {
  id: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  inviteDetails: InviteDetailsResponse;
  status: string;
  createdDate: string;
  updatedDate: string;
  success: boolean;
  customerGroups: CustomerGroups;
}

export interface InviteDetailsResponse {
  id: string;
  inviteId: string;
  name: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  physicalAddress: CustomerPhysicalAddress;
  cityName: string;
  createdDate: string;
  updatedDate: string;
  countryId: string;
  stateId: string;
}

export interface CustomerGroups {}

export type CountriesList = Country[];

export interface Country {
  id: string;
  countryCode: string;
  name: string;
  timeZone: any;
  createdDate: string;
  updatedDate: string;
}

export type StatesList = State[];

export interface State {
  id: string;
  name: string;
  stateCode?: string;
  isoCode?: string;
  gstStatecode: string;
  createdDate?: string;
  updatedDate: string;
}
