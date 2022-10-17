export interface ISentInvites {
  id: string;
  phone: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteeUser: user;
  senderWokspace: senderWokspace;
}

// interface InvitedUser {
//   mobile: string;
//   firstName: string;
//   lastName: string;
//   city: string;
//   email: string;
//   id: string;
//   userType: string;
//   profilePic: string;
//   subtitle: string;
//   address: string;
// }

export interface IRecievedInvites {
  id: string;
  phone: string;
  inviteStatus: string;
  createdDate: string;
  updatedDate: string;
  inviteeUSer: user;
  invitedUser: user;
  senderWokspace: senderWokspace;
  name: string;
  email: string;
}

export interface IReceivedPrincipalInvites {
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

export interface ISentPrincipalInvites {
  id: string;
  phone: string;
  senderUserId: string;
  senderWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteDetails: inviteDetails;
  groups: groups;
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

interface groups {
  id: string;
  inviteId: string;
  createdDate: string;
  updatedDate: string;
  linkedWorkspacesId: string;
  workspaceId: string;
  invite: invite;
  groups: groupList[];
  customerGroup: customerGroup[];
}

interface invite {
  id: string;
  phone: string;
  inviteType: string;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  status: string;
  createdDate: string;
  updatedDate: string;
}

interface groupList {
  id: string;
  name: string;
  groupRefCode: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  updatedBy: string;
  parentGroupId: string;
  lineage: null;
  heritage: null;
  groupsHierarchyDimensionsId: string;
  customerGroupAssignmentsId: string;
  teamGroupsAssignmentId: string;
}

interface customerGroup {
  id: string;
  name: string;
  parentGroupId: string;
  groupRefCode: string;
  lineage: null;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
}
