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
    clockInLocation: {
      lat: string;
      lng: string;
      address: string;
    };
  };
}

export interface TripClockinResponse {}

export interface TripClockoutRequest {
  params: {
    sellerWorkspaceId: string;
  };
  body: {
    clockOutTime: string;
    teamMemberId: string;
    clockOutLocation: {
      lat: string;
      lng: string;
      address: string;
    };
  };
}
export interface TripClockoutResponse {}
