export interface FieldOpsCustomerListRequest {
  sellerWorkspaceId: string;
  teamMemberId: string;
  searchKey?: string;
  pageNo?: number;
  pageSize?: number;
}

interface PhysicalAddress {
  address1: string;
  address2?: string;
}

export interface FieldOpsCustomerListResponse {
  data: FieldOpsCustomerListData[];
  pagination: FieldOpsCustomerListPagination;
}

interface FieldOpsCustomerListPagination {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  startIndex: number;
  endIndex: number;
  startRecord: number;
  endRecord: number;
}

export interface FieldOpsCustomerListData {
  id: string;
  name: string;
  isActive: boolean;
  profile: null;
  phone: string;
  physicalAddress: PhysicalAddress;
  latestOrderDate: null;
  companyName: string;
  beatPlanId: string;
  beatPlanScheduleRouteId: string;
  beatPlanScheduleCustomerId: string;
  activity?: ThreadListChannel;
}

export interface ThreadListChannel {
  latestMessageTimeToken?: string;
  name: string;
  latestMessage?: string;
  id: string;
  customer?: ThreadListCustomer;
  visitedAt?: string;
  tags?: ThreadListTags[];
  optedOut?: boolean;
}

export type ThreadTagTypes =
  | 'campaign'
  | 'order'
  | 'invoice'
  | 'payment'
  | 'priceList'
  | 'dispatch';

export interface ThreadListTags {
  type: ThreadTagTypes;
  value: string;
}

interface ThreadListCustomer {
  name: string;
  distributorCode: string;
  id: string;
  isActive: number;
}
