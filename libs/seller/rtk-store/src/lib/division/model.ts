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
