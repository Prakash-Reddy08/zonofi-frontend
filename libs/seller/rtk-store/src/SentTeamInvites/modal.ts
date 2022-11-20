export interface SentTeamInvitesModel {
  id: string;
  phone: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteeUSer: user;
  invitedUser: user;
  senderWokspace: senderWokspace;
}

interface user {
  mobile: string;
  firstName: string;
  lastName: string;
  city: string;
  email: string;
  id: string;
  userType: string;
  profilePic: string;
  subtitle: string;
  address: address;
}

interface address {
  id: string;
  apartmentName: string;
  buildingTowerName: string;
  city: string;
  county: string;
  flatUnitNumber: string;
  formatted: string;
  neighbourhood: string;
  postcode: string;
  stateDistrict: string;
  suburb: string;
}

interface senderWokspace {
  id: string;
  spaceName: string;
  profilePic: string;
  gstin: string;
  address: workspaceAddress;
}

interface workspaceAddress {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state_district: string;
  state: string;
  country: string;
}

export interface sentTeamInviteModal {
  mobile: string;
  name: string;
  userId: string;
  userRole: string;
  id: string;
  inviteStatus: string;
  cityName?: any;
  profilePic?: any;
  address?: any;
  email?: any;
  inviteType: string;
  customerGroups?: CustomerGroup[];
  createdDate: Date;
  updatedDate: Date;
  senderWorkspace?: SenderWorkspace;
}

export interface CustomerGroup {
  customerGroupId: string;
  customerGroupName: string;
}

export interface SenderWorkspace {
  id: string;
  spaceName: string;
  userName: string;
  profilePic?: any;
  companyName: string;
}
