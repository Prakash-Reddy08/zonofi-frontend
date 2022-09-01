export interface LinkedWorkspacePayload {
  id: string;
  userId: string;
  spaceName: string;
  createdDate: number;
  updatedDate: number;
  updatedBy: string;
  channels: string[];
  clientWorkspaceId: string;
  principalWorkspaceId: string;
}

