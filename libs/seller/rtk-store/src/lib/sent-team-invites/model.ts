import { SenderWorkspace } from '../events';
import { TeamMemberRole } from '../filter';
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

interface Invite {
  id: string;
  phone: string;
  phone2: any;
  inviteType: string;
  userType: string;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: any;
  senderWorkspaceId: string;
  invitedWorkspaceId: any;
  status: string;
  createdDate: string;
  updatedDate: string;
}

interface TeamMember {
  workspaceRoles?: any;
  id: string;
  inviteId: string;
  workspaceId: string;
  employeeCode: string;
  employeeName: string;
  HQCode: string;
  divisionId: null;
  plantId: string;
  MISCode: string;
  MISDescription: string;
  Designation: string;
  reportingManagerId: null;
  createdDate: string;
  updatedDate: string;
  email: string;
  invite?: Invite;
}

interface TeamMemberDetails {
  reportingManagerCode?: string;
  employeeCode?: string;
  employeeName?: string;
  HQCode?: string;
  plantId?: string;
  MISCode?: string;
  MISDescription?: string;
  Designation?: string;
  divisionCodes?: string[];
}

export interface UpdateTeamInvitesRequest {
  email?: string;
  phone?: string;
  workspaceId: string;
  userType?: string;
  roleIds?: string[];
  isArchive?: boolean;
  isActive?: boolean;
  inviteId?: string;
  divisionIds?: string[];
  CFAIds?: string[];
  teamMemberDetails: TeamMemberDetails;
}

export interface UpdateTeamInviteResponse {
  teamMember: TeamMember;
  status: string;
  statusCode: number;
  message: string;
}

export interface RolesAndPermissionsRequest {
  includePermissions?: boolean;
  isSeller?: boolean;
  isBuyer?: boolean;
}

export interface RoleByIDsRequest {
  roleIds: string[];
  isSeller?: boolean;
  isBuyer?: boolean;
}
export interface Slug {
  id: string;
  title: string;
  slug: string;
}

export interface RoleByIDsResponse {
  permissions: Permission[];
}
export interface Permission {
  code: string;
  slugs: Slug[];
}
export interface Roles {
  id: string;
  title: string;
  slug: string;
  description: string;
  permissions: Permission[];
}
export interface RolesAndPermissionsResponse {
  roles: Roles[];
}

export interface UpdateTeamEmailRequest {
  newEmail: string;
  inviteId: string;
  workspaceId: string;
}

export interface UpdateTeamEmailResponse {
  statusCode: number;
  id: string;
  phone: string;
  phone2: any;
  inviteType: string;
  userType: string;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: any;
  status: string;
  createdDate: string;
  updatedDate: string;
}

export interface UpdateTeamMobileNumberRequest {
  newMobile: string;
  inviteId: string;
  workspaceId: string;
}

export interface UpdateTeamMobileNumberResponse {
  id: string;
  phone: string;
  phone2: any;
  inviteType: string;
  userType: string;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: any;
  status: string;
  createdDate: string;
  updatedDate: string;
}

export interface GetCustomersResponse {
  workspaces: CustomerWorkspace[];
  total: number;
  startRecord: number;
  endRecord: number;
  statusCode: number;
  responseStatus: string;
}
export interface GetCustomersRequest {
  pageNo?: number;
  pageSize?: number;
  sortBy?: string;
  sortDirection?: string;
  isSeller?: boolean;
  isBuyer?: boolean;
  searchKey?: string;
}

export interface CustomerWorkspace {
  id: string;
  spaceName: string;
  user: Customer;
  principalCount?: number;
  teamMemberCount: number;
  gstIn: string;
  isSeller: boolean;
  isBuyer: boolean;
  customerCount?: number;
}

interface Customer {
  id: string;
  firstName?: string;
  mobile?: string;
  email?: string;
}
