import { PhysicalAddress } from '../workspace';

export interface TripCheckinRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    teamMemberId: string;
    customer_Id: string;
    checkInLocation: {
      lat: string;
      lng: string;
      address: string;
      pincode: string;
    };
    tripId: string;
  };
}

export interface TripVisitResponse {
  id: string;
  tripId?: string;
  teamMemberId?: string;
  customerId: string;
  checkInTime: string;
  checkOutTime?: string;
  visitStatus: VisitLocationStatus;
  checkInLocation: {
    lat: string;
    lng: string;
    address?: string;
    pincode?: string;
  };
}

export interface TripCheckoutRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    teamMemberId: string;
    customer_Id: string;
    visitId: string;
  };
}

export enum CustomerVisitStatus {
  CHECKED_IN = 'checked-in',
  CHECKED_OUT = 'checked-out',
}

export interface VisitLocationStatus {}

export interface TripClockinRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    teamMemberId: string;
    clockInLocation: TripLocation;
  };
}

export interface TripClockinResponse {
  id: string;
  teamMemberId: string;
  workspaceId: string;
  clockInTime: string;
  clockInLocation: TripLocation;
}

export interface TripClockoutRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    clockOutTime: string;
    teamMemberId: string;
    clockOutLocation: TripLocation;
  };
}
export interface TripClockoutResponse {
  id: string;
  teamMemberId: string;
  workspaceId: string;
  clockInTime: string;
  clockOutTime: string;
  clockInLocation: TripLocation;
  clockOutLocation: TripLocation;
  status: string;
}
export interface TripStockListRequest {
  tripId: string;
  sellerWorkspaceId: string;
}

export interface TripStockCreateResponse {}

export interface TripStockCreateRequest {
  sellerWorkspaceId: string;
  tripId: string;
  productList: StockProductItem[];
}

export interface StockProductItem {
  // create
  variantProductId: number;
  productName: string;
  quantity: number;

  // fetch
  id?: string;
  tripId?: string;
}

export interface Trip {
  tripId?: string;
  visitId?: string;
}

export interface CheckinCustomer {
  id: string;
  name: string;
  physicalAddress?: PhysicalAddress;
}

export interface TripClockInHistoryResponse {
  totalRecords: number;
  records: ClockInRecord[];
}

export interface ClockInRecord {
  date: string;
  totalWorkingHours: TotalWorkingHours;
  dayActivity: DayActivity[];
}

export interface TotalWorkingHours {
  hours: number;
  minutes: number;
}

export interface DayActivity {
  tripId: string;
  clockIn: string;
  clockOut: string;
}
export interface TripClockInHistoryRequest {
  sellerWorkspaceId: string;
  teamMemberId: string;
  startDate: string; // format (YYYY-MM-DD)
  endDate: string;
}

export interface ClockInData {
  lastClockIn?: string;
  clockIn?: string;
  clockOut?: string;
  totalWorkingHours: TotalWorkingHours;
}

export interface TripLocation {
  lat: string;
  lng: string;
  address: string;
}
