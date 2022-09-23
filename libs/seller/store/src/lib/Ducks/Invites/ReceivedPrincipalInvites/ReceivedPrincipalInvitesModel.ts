export interface ReceivedPrincipalInvitesModal {
  id: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteDetails: inviteDetails;
  inviteeUSer: user;
  senderWokspace: senderWokspace;
}

interface inviteDetails {
  id: string;
  inviteId: string;
  name: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  physicalAddress: string;
  cityId: string;
  districtId: string;
  stateId: string;
  countryId: string;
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
