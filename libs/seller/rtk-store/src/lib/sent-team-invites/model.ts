import { SenderWorkspace } from '../events';

export interface SentTeamInvitesModel {
  id: string;
  phone: string;
  status: string;
  createdDate: string;
  updatedDate: string;
  inviteeUser: user;
  invitedUser: user;
  senderWorkspace: SenderWorkspace;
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

export interface sentTeamInvite {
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

export interface TeamInvitesRequest {
  senderWorkspaceId: string;
  invites: TeamInvites[];
}

export interface TeamInvites {
  name: string;
  phone: string;
}

export interface ReinviteRequest {
  phone: string;
  senderWorkspaceId: string;
}

export interface RevokeRequest {
  workspaceId: string;
  userId: string;
  id?: string;
}

export interface UpdateRoleRequest {
  workspaceId: string;
  userId: string;
  userRole: string;
  id?: string;
}
