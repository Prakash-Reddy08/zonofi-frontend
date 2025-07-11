import {
  ClockInRecord,
  VisitResponse,
  VisitsRes,
  VisitsV2Res,
} from '@zonofi/seller-rtk-store';

interface LatLngData {
  id: string;
  pinIcon: string;
  name: string;
  date: string;
  time: string;
  address?: string;
  latAndLng: { lat: number; lng: number };
}

export interface UseActivityTabState {
  modifyLocation?: string;
  selectedDate?: any;
  userClockInData?: ClockInRecord[];
  updateCustomer: string;
  VisitsRes: VisitsV2Res[];
  updatedLatLng: {
    id: string;
    name: string;
    latLng: { lat: number; lng: number };
  };
  setUpdatedLatLng: React.Dispatch<
    React.SetStateAction<{
      id: string;
      name: string;
      latLng: { lat: number; lng: number };
    }>
  >;
  setUpdateCustomer: React.Dispatch<React.SetStateAction<string>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string>>;
  setModifyLocation: React.Dispatch<React.SetStateAction<string>>;
  updateLoaction: (visitId: string) => void;
}

interface GeoAddressOption {
  id: string;
  name: string;
  latLng: {
    lat: number;
    lng: number;
  };
}

export interface UseGoogleMapState {
  isLoaded: boolean;
  ZotokLocation: {
    lat: number;
    lng: number;
  };
  mapOptions: any;
  geoAddressOption: GeoAddressOption[];
  movePin: {
    lat: number;
    lng: number;
  };
  setMovePin: React.Dispatch<
    React.SetStateAction<{
      lat: number;
      lng: number;
    }>
  >;
  getGeoLocation: (lat: number, lng: number) => void;
  onLoad: (map: any) => void;
  onUnmount: (map: any) => void;
  onDragEnd: () => void;
}
