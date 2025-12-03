interface ActiveCheckinCustomer {
  id: string;
  name: string;
}

export enum VisitLocationStatus {
  CORRECT = 'correct',
  INCORRECT = 'incorrect',
  UNAVAILABLE = 'unavailable',
}

export interface TotalWorkingHours {
  hours: number;
  minutes: number;
}

export interface TripLocation {
  lat: string;
  lng: string;
  address: string;
}

export interface CurrentTrip {
  tripId: string | null;
  visitId: string | null;
  activeCustomer?: ActiveCheckinCustomer;
}

export interface ClockInData {
  lastClockIn?: string;
  clockIn?: string;
  clockOut?: string;
  totalWorkingHours: TotalWorkingHours;
}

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
    beatPlanScheduleRouteId?: string;
    beatPlanScheduleCustomerId?: string;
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

export interface TripClockinResponse {
  id: string;
  teamMemberId: string;
  workspaceId: string;
  clockInTime: string;
  clockInLocation: TripLocation;
}

export interface TripClockinRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    teamMemberId: string;
    clockInLocation: TripLocation;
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

export interface TripClockoutRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    clockOutLocation: TripLocation;
    tripId: string;
  };
}
