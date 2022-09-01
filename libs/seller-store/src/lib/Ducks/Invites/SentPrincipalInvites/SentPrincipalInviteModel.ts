export interface sentPrincipalInviteModel {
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
  token: string;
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
