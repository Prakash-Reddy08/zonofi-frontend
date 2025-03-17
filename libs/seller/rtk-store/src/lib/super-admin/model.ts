export interface CreateSupportUserRequest {
  firstName: string;
  mobile: string;
  role: string;
  email: string;
  startDate: string;
  endDate: string;
  cfaId: string;
  userType: string;
  workspaceRoles: WorkspaceRole[];
}

export interface RenameRoleRequest {
  title: string;
  slug: string;
}

export interface WorkspaceRole {
  workspaceId: string;
  roles: string[];
}

export interface Version {
  version: string;
  isCurrent: boolean;
  branchName: string;
  listUpdateVersions: string[];
}
