export interface linkedWorkspacesModel {
  id: string;
  spaceName: string;
  profilePic?: string;
  createdDate?: string;
  updatedDate?: string;
  address?: address;
  channels?: string[];
  inviteId: string;
  clientWorkspaceId?: string;
  principalWorkspaceId: string;
}

interface address {
  neighborhood: string;
  suburb: string;
  apartment: string;
  postcode: string;
  city: string;
  state_district: string;
  state: string;
  country: string;
}
