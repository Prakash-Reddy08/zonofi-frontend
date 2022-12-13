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
