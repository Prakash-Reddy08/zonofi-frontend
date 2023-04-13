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

export interface DivisionResponse {
  divisions: Division[],
  statusCode: string;
  status: string;
}

export interface DivisionCustomer {
  id: string;
  inviteId: string;
  status: string;
  userId: null | string;
  seller: Seller;
  buyer: Buyer;
}

interface Buyer {
  workspaceId: null | string;
  name: string;
  address?: null;
  phone: string;
  email: null | string;
  customerCode: string;
  userId?: string;
}

interface Seller {
  workspaceId: string;
  name: string;
  shortName: string;
  address: null;
  phone: string;
  userId: string;
}

export interface DivisionTeamMember {
  teamMemberId: string;
  teamMemberName: string;
  userId: string;
  workspaceId: string;
  phone: string;
  userType: string;
}

export interface AssignDivisionRequest {
  inviteId?: string;
  teamMemberId?: string;
  divisionId: string;
}

export interface DivisionTeamMemberResponse {
  id: string;
  divisionId: string;
  teamMemberId: string;
}

export interface DivisionCustomerResponse {
  id: string;
  divisionId: string;
  inviteId: string;
}
