import { ClockInRecord, VisitResponse } from '@zonofi/seller-rtk-store';

interface LatLngData {
  id: string;
  pinIcon: string;
  name: string;
  latAndLng: { lat: number; lng: number };
}

export interface UseActivityTabState {
  latLngData: LatLngData[];
  modifyLocation: boolean;
  isSameDate: boolean;
  popup: boolean;
  startDate: Date;
  endDate: Date;
  userClockInData: ClockInRecord[];
  isCustomerDetailsDrawerOpen: boolean;
  selectedId: string;
  updateCustomer: boolean;
  setUpdateCustomer: React.Dispatch<React.SetStateAction<boolean>>;
  setSelectedId: React.Dispatch<React.SetStateAction<string>>;
  setIsCustomerDetailsDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  getVisitData: (userDate: string) => VisitResponse[] | null;
  setModifyLocation: React.Dispatch<React.SetStateAction<boolean>>;
  setPopup: React.Dispatch<React.SetStateAction<boolean>>;
  incrementDate: () => void;
  decrementDate: () => void;
  setDateSelectionRange: (val: { startDate: Date; endDate: Date }) => void;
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
  ZotokLoacation: {
    lat: number;
    lng: number;
  };
  mapOptions: google.maps.MapOptions;
  geoAddressOption: GeoAddressOption[];
  markerPosition: {
    lat: number;
    lng: number;
  };
  handleMarkerDragEnd: () => void;
  getGeoLocation: (lat: number, lng: number) => void;
  onLoad: (map: google.maps.Map) => void;
  onUnmount: (map: google.maps.Map) => void;
  onDragEnd: () => void;
}
