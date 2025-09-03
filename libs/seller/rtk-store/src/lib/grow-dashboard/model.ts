export type CustomerFunnelResponse = {
  id: string;
  name: string;
  description: any;
  sequence: number;
  icon: any;
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
  customerGroups: {
    id: string;
    groupId: string;
    sequence: number;
    createdAt: string;
    updatedAt: string;
  }[];
}[];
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
