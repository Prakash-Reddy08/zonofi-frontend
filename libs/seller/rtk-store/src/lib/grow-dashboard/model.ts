export interface CustomerFunnelResponse {
  success: boolean;
  data: {
    funnels: {
      id: string;
      name: string;
      type: string;
      sequence: number;
      has_groups: boolean;
      group_count: number;
    }[];
  };
}
export interface CustomerFunnelRequest {
  sellerWorkspaceId: string;
}

export type CustomerFunnelGroupsResponse = {
  id: string;
  groupId: string;
  sequence: number;
  createdAt: string;
  updatedAt: string;
  name: string;
  description: string;
  isActive: boolean;
}[];
export interface CustomerFunnelGroupsRequest {
  funnelId: string;
  params: {
    sellerWorkspaceId: string;
  };
}
export interface UpdateCustomerFunnelGroupRequest {
  funnelId: string;
  body: {
    sequence: number;
    groupId: string;
  };
  params: {
    sellerWorkspaceId: string;
  };
}
