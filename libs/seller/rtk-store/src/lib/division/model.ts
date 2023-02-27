export interface Division {
  id: string;
  name: string;
  code: string;
  workspaceId: string;
  isDefault: boolean;
  createdDate: string | null;
  updatedDate: string | null;
}

export interface CreateDivision {
  name: string;
  code: string;
  workspaceId: string;
  id?: string;
}
