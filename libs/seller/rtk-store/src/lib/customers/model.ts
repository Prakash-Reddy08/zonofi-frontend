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
  gstin: null;
  businessPAN: null;
  distributorCode: string;
  postalCode: null;
  physicalAddress: null;
  companyName: string;
  stateId: null;
  countryId: string;
  mobile: string;
  cityName: null;
  name: null;
  email: null;
  spaceName: string;
  address: null;
  profilePic: null;
  wgstin: null;
}
