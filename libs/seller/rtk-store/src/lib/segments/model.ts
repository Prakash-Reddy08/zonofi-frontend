import { SiftScreenEnum } from '../filter/model';

export interface GetSegmentListRequest {
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  searchKey?: string;
  startDate?: string;
  endDate?: string;
}
type AlgorithmType = 'NEXT_ORDER_DATE' | 'NEXT_ORDER_DATE_FOR_PRODUCT';

export interface SegmentRules {
  id: string;
  createdDate?: string;
  updatedDate?: string;
  segmentId: string;
  metricPeriod?: string;
  operator: string;
  metricValue: string;
  sequence: number;
  groupOperator: string;
  metricId: string;
  query?: string;
}

export interface SegmentListItem {
  id: string;
  createdDate?: string;
  updatedDate?: string;
  name: string;
  description: string;
  isActive: boolean;
  workspaceId: string;
  customerCount: number;
  segmentLastRefreshedAt?: string;
  segmentRules: SegmentRules[];
}

export interface GetSegmentListResponse {
  endRecord: number;
  startRecord: number;
  status: string;
  statusCode: number;
  totalCount: number;
  segments: SegmentListItem[];
}

export interface GetSegmentByIdRequest {
  sellerWorkspaceId: string;
  segmentId: string;
}

export interface CreateSegmentRequest {
  sellerWorkspaceId: string;
  body: {
    name: string;
    description: string;
    workspaceId: string;
    segmentRules: {
      metricId: string;
      metricPeriod?: string;
      operator: string;
      metricValue: string;
      sequence: number;
      groupOperator: string;
    }[];
  };
}

export interface UpdateSegmentRequest {
  sellerWorkspaceId: string;
  segmentId: string;
  body: SegmentListItem;
}

export interface GetAllMetricsRequest {
  sellerWorkspaceId: string;
  active: boolean;
}

export interface MetricsData {
  id: string;
  name: string;
  description: string;
  requiresTimePeriod: boolean;
  dataType: string;
  sourceTable: string;
  sourceColumn: string;
  isActive: boolean;
  createdDate: string;
  updatedDate: string;
  validOperators: string[];
  availableTimePeriods: string[];
}

export interface DynamicSegmentRule {
  id?: string;
  metricId: string;
  metricName: string;
  metricPeriod?: string | null;
  valueFrom?: string;
  valueTo?: string;
  operator: string;
  metricValue: string;
  sequence: number;
  groupOperator: string;
}

export interface DynamicSegmentState {
  name: string;
  description: string;
  segmentRules: DynamicSegmentRule[];
}

export interface GetSegmentCustomersRequest {
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  segmentIds: string[];
  searchKey?: string;
  filters?: {
    routes?: string[];
    segments?: string[];
  };
}

export interface GetSegmentCustomersResponse {
  totalRecords: number;
  pageNo: number;
  pageSize: number;
  startRecord: number;
  endRecord: number;
  customers: {
    customerId: string;
    customerName: string;
    distributorCode: string;
    totalOrders: string;
    totalOrderValue: string;
    totalPayments: string;
    totalInvoiceValue: string;
    outstandingAmount: string;
    averageItemsPerOrder: string;
    averageOrderValue: string;
    averageInvoiceValue: string;
    routes: string;
    segments: string;
  }[];
}

export interface GetSegmentFilterdCustomersResponse {
  totalRecords: number;
  startRecord: number;
  endRecord: number;
  customers: {
    customerId: string;
    customerName: string;
    customerCode: string;
    customerFirmName: string;
    status: string;
    isActive: number;
    mobileNumber: string;
    routes: string;
    segments: string;
  }[];
}

export interface GetSegmentFilterdCustomersRequest {
  sellerWorkspaceId: string;
  pageNo: number;
  pageSize: number;
  rules?: {
    groupOperator?: string;
    sourceColumn: string;
    operator: string;
    value: number[] | number;
    period?: number;
  }[];
  algorithmType?: AlgorithmType;
  filters?: {
    routes?: string[];
    segments?: string[];
  };
  searchKey?: string;
}

export interface GetSegmentCustomersFiltersResponse {
  routes: {
    name: string;
  }[];
  segments: {
    name: string;
  }[];
}
export interface GetSegmentCustomersFiltersRequest {
  sellerWorkspaceId: string;
  filterScreen: SiftScreenEnum;
  rules?: {
    groupOperator?: string;
    sourceColumn: string;
    operator: string;
    value: number[] | number;
    period?: number;
  }[];
  algorithmType?: AlgorithmType;
}

export interface GetSegmentCustomerFiltersResponse {
  routes: {
    name: string;
  }[];
  segments: {
    name: string;
  }[];
}

export interface GetSegmentCustomerFiltersRequest {
  sellerWorkspaceId: string;
  segmentId: string;
  filterScreen: SiftScreenEnum;
}

export interface DeleteSegmentRequest {
  sellerWorkspaceId: string;
  segmentId: string;
}
