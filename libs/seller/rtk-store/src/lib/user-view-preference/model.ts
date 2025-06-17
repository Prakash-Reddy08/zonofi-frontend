import { ColumnKey } from '../table-config';

export enum ScreenNameEnums {
  PRODUCT_LIST = 'PRODUCT_LIST',
  SCHEME_LIST = 'SCHEME_LIST',
  CUSTOMER_LIST = 'CUSTOMER_LIST',
  ORDER_LIST = 'ORDER_LIST',
  ORDER_DETAILS = 'ORDER_DETAILS',
  INVOICE_LIST = 'INVOICE_LIST',
  INVOICE_DETAILS = 'INVOICE_DETAILS',
  CAMPAIGN_LIST = 'CAMPAIGN_LIST',
  CAMPAIGN_DETAILS = 'CAMPAIGN_DETAILS',
  PRICE_LIST = 'PRICE_LIST',
  CUSTOMER_SCREEN = 'CUSTOMER_SCREEN',
  DYNAMIC_SEGMENTS_LIST = 'DYNAMIC_SEGMENTS_LIST',
  AGENT_AUDIENCE = 'AGENT_AUDIENCE',
  ORDERS_WAITING_FOR_APPROVAL_LIST = 'ORDERS_WAITING_FOR_APPROVAL',
  DRAFT_ORDERS_LIST = 'DRAFT_ORDERS_LIST',
  IMPORTED_ORDERS_LIST = 'IMPORTED_ORDERS_LIST',
  REPORTS_SCREEN = 'REPORTS_SCREEN',
  CUSTOMER_ANALYSIS_REPORTS_LIST = 'CUSTOMER_ANALYSIS_REPORTS_LIST',
  PRODUCTS_ANALYSIS_REPORTS_LIST = 'PRODUCTS_ANALYSIS_REPORTS_LIST',
  SALES_TEAM_ACTIVITY_REPORTS_LIST = 'SALES_TEAM_ACTIVITY_REPORTS_LIST',
  CHECKINS_REPORTS_LIST = 'CHECKINS_REPORTS_LIST',
  ORDER_REPORT_LIST = 'ORDER_REPORT_LIST',
  ORDER_ITEMS_REPORT_LIST = 'ORDER_ITEMS_REPORT_LIST',
  INVOICE_REPORT_LIST = 'INVOICE_REPORT_LIST',
  PAYMENT_REPORT_LIST = 'PAYMENT_REPORT_LIST',
  SUPPLY_TRACKER_REPORT_LIST = 'SUPPLY_TRACKER_REPORT_LIST',
  DYNAMIC_SEGMENTS_REPORT_LIST = 'DYNAMIC_SEGMENTS_REPORT_LIST',
}

export interface ISort {
  sortBy: string;
  sortDirection: string;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface FilterValueObject {
  id: string;
  value: string;
}

export type AppliedFilters = {
  [filterLabel: string]: string[] | FilterValueObject[] | string | boolean;
};

export interface UserPreferenceDetail {
  pageSize?: number;
  pageNo?: number;
  sort?: ISort;
  appliedFilters?: AppliedFilters;
  dateRange?: DateRange;
  selectedTab?: string;
  additionalColumns?: ColumnKey[];
  lastVisitedPath?: string;
}

type ScreenPreference = {
  screenName: ScreenNameEnums;
} & UserPreferenceDetail;

export interface UpdateUserViewPreferenceRequest {
  sellerWorkspaceId: string;
  preference: ScreenPreference[];
}

export interface GetUserViewPreferenceRequest {
  sellerWorkspaceId: string;
  screenName: ScreenNameEnums;
}

export interface GetUserViewPreferenceResponse {
  preference: ScreenPreference;
  screenName: ScreenNameEnums;
  inviteId: string;
}
