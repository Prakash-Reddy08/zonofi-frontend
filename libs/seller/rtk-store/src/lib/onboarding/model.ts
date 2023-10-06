export interface CreateUserRequest {
  firstName: string;
  id: string;
  email?: string;
}

export interface CreateUserResponse {
  firstName: string;
  id: string;
  email?: string;
  updatedAt?: string;
  isProfileUpdate?: boolean;
  mobile?: string;
  workspaceRoles: any;
  role?: string;
}

export interface InviteViaEmailRequest {
  inviteId: string;
  senderWorkspaceId: string;
  reInviteType?: string;
}

export interface InviteViaEmailResponse {
  success: boolean;
}

export interface ERPRequest {
  workspaceId: string;
  erpName: string;
  erpVersion: string;
}

export interface ERPResponse {
  erpDetails: ERPDetails;
  status: string;
  statusCode: number;
}

export interface ERPDetails {
  erpName: string;
  erpVersion: string;
  workspaceId: string;
  id: string;
  createdDate: Date;
  updatedDate: Date;
}
