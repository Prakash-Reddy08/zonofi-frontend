import { ClockInRecord, VisitResponse } from '@zonofi/seller-rtk-store';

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
  latLngData: LatLngData[];
  modifyLocation: string;
  isSameDate: boolean;
  popup: boolean;
  startDate: Date;
  endDate: Date;
  userClockInData: ClockInRecord[];
  isCustomerDetailsDrawerOpen: boolean;
  selectedId: string;
  updateCustomer: string;
  updatedLatLng: {
    id: string;
    name: string;
    latLng: { lat: number; lng: number };
  };
  scrollViewDate: string[];
  setUpdatedLatLng: React.Dispatch<
    React.SetStateAction<{
      id: string;
      name: string;
      latLng: { lat: number; lng: number };
    }>
  >;
  setUpdateCustomer: React.Dispatch<React.SetStateAction<string>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string>>;
  setIsCustomerDetailsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getVisitData: (userDate: string) => VisitResponse[] | null;
  setModifyLocation: React.Dispatch<React.SetStateAction<string>>;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  incrementDate: () => void;
  decrementDate: () => void;
  updateLoaction: (visitId: string) => void;
  setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
  setScrollViewDate: React.Dispatch<React.SetStateAction<string[]>>;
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
  mapOptions: google.maps.MapOptions;
  geoAddressOption: GeoAddressOption[];
  markerPosition: {
    lat: number;
    lng: number;
  };
  movePin:{
    lat: number;
    lng: number;
  },
  setMovePin: React.Dispatch<React.SetStateAction<{
    lat: number;
    lng: number;
  }>>;
  handleMarkerDragEnd: () => void;
  getGeoLocation: (lat: number, lng: number) => void;
  onLoad: (map: google.maps.Map) => void;
  onUnmount: (map: google.maps.Map) => void;
  onDragEnd: () => void;
}
