import { CustomerGroupType } from '../groups';
import { ThreadListChannel } from '../thread';

export enum BeatPlanFrequency {
  Weekly = 'Weekly',
  Bi_Weekly = 'Bi Weekly',
  Monthly = 'Monthly',
}

export enum BeatPlanScheduleStatus {
  PLANNED = 'PLANNED',
  LEAVE = 'LEAVE',
  WEEK_OFF = 'WEEK OFF',
  HOLIDAY = 'HOLIDAY',
}

export enum BeatPlanType {
  Routes = 'Routes',
  Customers = 'Customers',
}

export enum BeatPlanTypeEnum {
  Routes = 'Routes',
  TeamMembers = 'TeamMembers',
  Customers = 'Customers',
}

export enum BeatPlanDayName {
  Monday = 'Monday',
  TuesDay = 'TuesDay',
  Wednesday = 'Wednesday',
  Thursday = 'Thursday',
  Friday = 'Friday',
  Saturday = 'Saturday',
  Sunday = 'Sunday',
}

export enum BeatPlanStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Archived = 'Archived',
}

export enum BeatPlanViewType {
  CALENDAR_VIEW = 'Calendar View',
  LIST_VIEW = 'List View',
}

export enum BeatPlanType {
  Scheduled = 'Scheduled',
  Leave = 'Leave',
  Holiday = 'Holiday',
  Week_Off = 'Week Off',
}

interface BeatPlanListItem {
  id: string;
  name: string;
}

interface EachBeatPlan {
  id?: string;
  customers?: BeatPlanListItem;
  routes?: BeatPlanListItem;
}

export interface BeatCustomerDetails {
  id?: string;
  date?: string;
  day?: string;
  type?: BeatPlanScheduleStatus;
  routeNames?: string[];
  customerCount?: string;
  eachBeatPlanList: EachBeatPlan[];
}

export interface BeatPlanList {
  beatDetailsList: BeatCustomerDetails[];
  miscellaneousList: BeatCustomerDetails[];
  NonPeriodicList: BeatCustomerDetails[];
}

export interface BeatPlanRoute {
  customerCount: number;
  id: string;
  name: string;
  description: string;
  workspaceId: string;
  customerGroupType: CustomerGroupType;
  parentId: string;
  emojiId: string;
}

export interface BeatPlanTeamMember {
  id: string;
  phone: string;
  userType: string;
  employeeCode: string;
  employeeName: string;
  email: string;
}

export interface BeatPlanDateSchedule {
  scheduleDate: string;
  teamMembers: BeatPlanTeamMember[];
  customerCount: number;
}
export interface GetBeatPlanByRouteResponse {
  route: BeatPlanRoute;
  dates: BeatPlanDateSchedule[];
}

export interface GetBeatPlanByRouteRequest {
  routeId: string;
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
}

export interface BeatPlanCustomer {
  id: string;
  name: string;
  companyName: string;
  customerCode: string;
  email: string;
  gstin: string;
  cityName: string;
  languageCode: string;
  status: string;
  isActive: boolean;
}

export interface BeatPlanByTeamMember {
  date: string;
  teamMember: BeatPlanTeamMember;
  customers: BeatPlanCustomer[];
  routes: BeatPlanRoute[];
  customerCount: number;
  routeCount: number;
}

export type GetBeatPlanByTeamMemberResponse = BeatPlanByTeamMember[];

export interface GetBeatPlanByTeamMemberRequest {
  teamMemberId: string;
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
}

export interface BeatPlanFilter {
  id: string;
  startDate: string;
  endDate: string;
  workspaceId: string;
  frequency: BeatPlanFrequency;
  beatType: BeatPlanType;
  teamMemberId: string;
  employeeName: string;
  customerCount: number;
  routeCount: number;
  userType: string;
}

export interface GetBeatPlanByFilterResponse {
  beatPlans: BeatPlanFilter[];
  totalCount: number;
  startRecord: number;
  endRecord: number;
  totalPages: number;
}
export interface GetBeatPlanByFilterRequest {
  searchKey?: string;
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
  pageNo: number;
  pageSize: number;
  isPeriodic?: boolean;
}

export interface BeatPlanSchedule {
  scheduleDate?: string;
  scheduleStatus?: BeatPlanScheduleStatus;
  dayName?: BeatPlanDayName;
  teamMemberId: string;
  customerId?: string | null;
  routeId?: string | null;
  visitOrder: number;
}

export interface CreateBeatPlanByRouteRequest {
  body: {
    planName?: string;
    startDate: string | null;
    endDate: string | null;
    isPeriodic: boolean;
    frequency: BeatPlanFrequency | null;
    beatType: BeatPlanTypeEnum;
    status: BeatPlanStatus;
    beatPlanSchedules: BeatPlanSchedule[];
  };
  sellerWorkspaceId: string;
}

export interface BeatPlanScheduleCustomer {
  beatPlanId: string;
  scheduleDate: string;
  dayName: BeatPlanDayName;
  teamMemberId: string;
  scheduleStatus: BeatPlanScheduleStatus;
  visitOrder: number;
  notes?: string;
  customerId?: string;
  routeId?: string;
  id: string;
  createdDate?: string;
  updatedDate?: string;
}

export interface CreateBeatPlanByRouteResponse {
  planName: string;
  workspaceId: string;
  startDate: string;
  endDate: string;
  frequency: BeatPlanFrequency;
  beatType: BeatPlanType;
  status: BeatPlanStatus;
  id: string;
  createdDate: string;
  updatedDate: string;
  beatPlanScheduleRoutes: BeatPlanScheduleCustomer[];
}

export interface CreateBeatPlanByCustomerResponse {
  planName: string;
  workspaceId: string;
  startDate: string;
  endDate: string;
  frequency: BeatPlanFrequency;
  beatType: BeatPlanType;
  status: BeatPlanStatus;
  id: string;
  createdDate: string;
  updatedDate: string;
  beatPlanScheduleCustomers: BeatPlanScheduleCustomer[];
}

export interface CreateBeatPlanByCustomerRequest {
  body: {
    planName: string;
    startDate: string | null;
    endDate: string | null;
    isPeriodic: boolean;
    frequency: BeatPlanFrequency | null;
    beatType: BeatPlanTypeEnum;
    status: BeatPlanStatus;
    beatPlanSchedules: BeatPlanSchedule[];
  };
  sellerWorkspaceId: string;
}

export interface DeleteBeatPlanResponse {
  planName: string;
  workspaceId: string;
  startDate: string;
  endDate: string;
  frequency: BeatPlanFrequency;
  beatType: BeatPlanType;
  status: BeatPlanStatus;
  id: string;
  createdDate: string;
  updatedDate: string;
  beatPlanScheduleRoutes?: BeatPlanScheduleCustomer[];
  beatPlanScheduleCustomers?: BeatPlanScheduleCustomer[];
}
export interface DeleteBeatPlanRequest {
  id: string;
  sellerWorkspaceId: string;
}

export interface UpdateBeatPlanSchedules {
  beatPlanId: string;
  scheduleDate: string | null;
  dayName: string | null;
  teamMemberId: string;
  scheduleStatus?: string | null;
  visitOrder: number;
  notes?: any;
  routeId?: string | null;
  customerId?: string | null;
  id?: string;
}

export interface UpdateBeatPlanResponse {
  planName: string;
  workspaceId: string;
  startDate: string;
  endDate: string;
  frequency: BeatPlanFrequency;
  beatType: BeatPlanType;
  status: BeatPlanStatus;
  id: string;
  createdDate: string;
  updatedDate: string;
  beatPlanScheduleRoutes?: BeatPlanScheduleCustomer[];
  beatPlanScheduleCustomers?: BeatPlanScheduleCustomer[];
}
export interface UpdateBeatPlanRequest {
  sellerWorkspaceId: string;
  beatPlanId: string;
  body: {
    beatPlanSchedules: UpdateBeatPlanSchedules[];
  };
}

export interface GetScheduleRequest {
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

export interface CustomerScheduleResponse {
  data: CustomerScheduleData[];
  pagination: CustomerSchedulePagination;
}

interface CustomerSchedulePagination {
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

export interface CustomerScheduleData {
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

export interface RouteScheduleResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  beatPlanId: string;
  scheduleDate: string;
  dayName: string;
  routeId: string;
  teamMemberId: string;
  scheduleStatus: string;
  scheduleTime: null;
  visitOrder: number;
  notes: null;
  route: Route;
}

interface Route {
  id: string;
  createdDate: string;
  updatedDate: string;
  name: string;
  description: string;
  workspaceId: string;
  customerGroupType: string;
  parentId: string;
  emojiId: string;
}

interface InviteDetails {
  id: string;
  createdDate: string;
  updatedDate: string;
  inviteId: string;
  name: string;
  email: string;
  companyName: string;
  gstin: string;
  businessPAN: string;
  distributorCode: string;
  postalCode: string;
  physicalAddress: PhysicalAddress;
  shippingAddress: {
    shippingAddress1: string;
    shippingAddress2: string;
  };
  distributorChannel: string;
  CSTNumber: string;
  telephone: string;
  token: string;
  cityId: string;
  districtId: string;
  cityName: string;
  grossCreditLimit: number;
  creditLimitPeriod: string;
  tags: string;
  fulfillmentLocationCode: string;
  countryId: string;
  stateId: string;
  location: string;
  languageCode: string;
  importSource: string;
}

interface Customer {
  id: string;
  createdDate: string;
  updatedDate: string;
  phone: string;
  phone2: string;
  inviteType: string;
  userType: string;
  isActive: boolean;
  isArchive: boolean;
  senderUserId: string;
  invitedUserId: string;
  senderWorkspaceId: string;
  invitedWorkspaceId: string;
  email: string;
  customerCode: string;
  gstin: string;
  status: string;
  inviteDetails: InviteDetails;
}

export interface GetBeatPlanScheduleItem {
  id: string;
  createdDate: string;
  updatedDate: string;
  beatPlanId: string;
  scheduleDate: string;
  dayName: string;
  routeId: string;
  teamMemberId: string;
  scheduleStatus: string;
  scheduleTime: string;
  visitOrder: number;
  notes: any;
  customerCount: number;
  route?: {
    id: string;
    createdDate: string;
    updatedDate: string;
    name: string;
    description: string;
    workspaceId: string;
    customerGroupType: CustomerGroupType;
    parentId: string;
    emojiId: string;
  };
  routes?: {
    customerGroupType: CustomerGroupType;
    emojiId: string;
    id: string;
    name: string;
  }[];
  customer?: Customer;
  teamMember: {
    id: string;
    createdDate: string;
    updatedDate: string;
    phone: string;
    phone2: string;
    inviteType: string;
    userType: string;
    isActive: boolean;
    isArchive: boolean;
    senderUserId: string;
    invitedUserId: string;
    senderWorkspaceId: string;
    invitedWorkspaceId: string;
    email: string;
    customerCode: string;
    gstin: string;
    status: string;
    teamDetails: {
      employeeName: string;
      id: string;
      inviteId: string;
    };
  };
}

export interface GetBeatBlanByIdResponse {
  id: string;
  createdDate: string;
  updatedDate: string;
  planName: string;
  workspaceId: string;
  startDate: string;
  endDate: string;
  frequency: string;
  beatType: string;
  status: string;
  isPeriodic: boolean;
  beatPlanScheduleCustomers: GetBeatPlanScheduleItem[];
  beatPlanScheduleRoutes: GetBeatPlanScheduleItem[];
}

export interface GetBeatBlanByIdRequest {
  beatPlanId: string;
  sellerWorkspaceId: string;
}

export interface BeatPlanItem {
  id: string;
  beatPlanId: string;
  scheduleDate: string;
  dayName: string;
  scheduleStatus: string;
  visitOrder: number;
  notes: null;
  scheduleTime: null;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerCompanyName: string;
  customerPhysicalAddress: null;
  customerCode: null;
  customerGstin: null;
  customerIsActive: boolean;
  teamMemberId: string;
  teamMemberName: string;
  teamMemberPhone: string;
  teamMemberEmail: string;
  teamMemberEmployeeCode: string;
  teamMemberDesignation: null;
  teamMemberHQCode: null;
  dynamicSegments: {
    segmentId: string;
    segmentName: string;
  }[];
  visit: {
    id: string;
    status: string;
    customerId: string;
    checkInTime: string;
    checkOutTime: string;
    date: string;
  }[];
  order: {
    refOrderNumber: string;
    totalWithTax: number;
  }[];
  payment: {
    paymentRefCode: string;
    amountPaid: string;
  }[];
  customerGroupRoutes: {
    id: string;
    name: string;
    description: string;
    customerGroupType: CustomerGroupType;
    emojiId: string;
  }[];
  customerGroupSegments: {
    id: string;
    name: string;
    description: string;
    customerGroupType: CustomerGroupType;
    emojiId: string;
  }[];
}

export interface GetBeatPlansResponse {
  data: BeatPlanItem[];
  pagination: {
    currentPage: number;
    pageSize: number;
    totalItems: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startRecord: number;
    endRecord: number;
  };
}

export interface GetBeatPlansRequest {
  sellerWorkspaceId: string;
  body: {
    startDate: string;
    endDate: string;
    pageNo?: number;
    pageSize?: number;
    folderId?: string;
    customerGroupRouteIds?: string[];
    customerIds?: string[];
    teamMemberIds?: string[];
    customerGroupSegmentIds?: string[];
    isSendListView: boolean;
  };
}

const bjn = {
  startDate: '2025-08-01',
  endDate: '2025-08-31',
  isSendListView: false,
  date: '2025-08-01',
  teamMemberIds: [
    '4b2335aa-a0cc-4b22-9791-c468ab469654',
    'e6ade707-496b-4a1f-b760-220aa4ebd02c',
  ],
  folderId: '59ee5d23-a4a3-4898-ac45-bfa5203a81c2',
  customerGroupRouteIds: [],
};

export interface GetDayViewRequest {
  startDate: string;
  endDate: string;
  isSendListView: boolean;
  date: string;
  teamMemberIds: string[];
  folderId: string;
  customerGroupRouteIds: string[];
  sellerWorkspaceId: string;
}

export interface BeatPlanCalenderTeamMember {
  teamMemberId: string;
  teamMemberName: string;
  teamMemberPhone: string;
  Routes: {
    id: string;
    name: string;
    customerGroupType: string;
    emojiId: string;
  }[];
  customers: {
    customerId: string;
    customerName: string;
    customerPhone: string;
    customerCompanyName: string;
  }[];
  customerCount: number;
}

export interface BeatPlanCalenderItem {
  date: string;
  teamMemberData: BeatPlanCalenderTeamMember[];
}

export interface GetBeatPlanCalenderResponse {
  data: {
    date: string;
    teamMemberData: {
      teamMemberName: string;
      teamMemberPhone: string;
    }[];
  }[];
}

export interface GetBeatPlansFilterResponse {
  teamMembers: {
    employeeName: string;
    teamMemberId: string;
  }[];
  customers: {
    inviteId: string;
    companyName: string;
  }[];
  customerGroups: {
    customerGroupName: string;
    customerGroupId: string;
  }[];
}

export interface GetBeatPlansFilterRequest {
  sellerWorkspaceId: string;
  startDate: string;
  endDate: string;
}

export interface BeatPlanDayView {
  date: string;
  teamMemberData: BeatPlanCalenderTeamMember[];
}

export interface GetBeatPlanDayViewResponse {
  data: BeatPlanDayView[];
}

export interface GetBeatPlanDayViewRequest {
  startDate: string;
  endDate: string;
  isSendListView: boolean;
  date: string;
  teamMemberIds?: string[];
  folderId?: string;
  customerGroupRouteIds?: string[];
  sellerWorkspaceId: string;
}
