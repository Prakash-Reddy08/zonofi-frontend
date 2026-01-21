export interface DivisionRequest {
  workspaceId: string;
  pageNo?: number;
  pageSize?: number;
  searchKey?: string;
  sortDirection?: string;
  eitherOr?: boolean;
  sortBy?: string;
  isActive?: boolean;
  isNoCache?: boolean;
  includeHeadDivision?: boolean;
}

export interface DivisionResponse {
  totalCount?: number;
  startRecord?: number;
  endRecord?: number;
  totalRecords?: number;
  divisions: Division[];
  status?: string;
  statusCode?: number;
}

export interface Division {
  isActive?: boolean;
  id: string;
  name: string;
  code: string;
  workspaceId?: string;
  isDefault?: boolean;
  createdDate?: string | null;
  updatedDate?: string | null;
  headDivisionId?: any;
  stateId?: any;
  numberOfCustomer?: number;
}
