export interface RecievedTeamInvitesModel {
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
