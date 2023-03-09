export interface UpdateMobileRequest {
  senderWorkspaceId: string;
  phone: string;
  inviteId: string;
}

export interface CustomerRecords {
  records: CustomerRecord[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
}

export interface CustomerRecord {
  id: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  status: string;
  createdDate: Date;
  updatedDate: Date;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  physicalAddress: string;
  companyName: string;
  stateId: string;
  countryId: string;
  mobile: string;
  cityName: string;
  name: string;
  email: string;
  spaceName: string;
  address: string;
  profilePic: string;
  wgstin: string;
}

export interface CustomerSearchResponse {
  id: string;
  inviteId: string;
  name: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  physicalAddress: string;
  token: string;
  cityId: string;
  districtId: string;
  cityName: string;
  createdDate: Date;
  updatedDate: Date;
  fulfillmentLocationCode: string;
  countryId: string;
  stateId: string;
  invite: Invite;
}

export interface Invite {
  id: string;
  phone: string;
  inviteType: string;
  userType: string;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  createdDate: Date;
  updatedDate: Date;
}
