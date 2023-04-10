export interface CreateUserRequest {
  firstName: string;
  id: string;
  email?: string;
}

export interface CreateUserResponse {
  firstName: string;
  id: string;
  email?: string;
  updatedAt: string;
  isProfileUpdate: boolean;
}

export interface InviteViaEmailRequest {
  inviteId: string;
  senderWorkspaceId: string;
  reInviteType?: string;
}

export interface InviteViaEmailResponse {
  success: boolean;
}
