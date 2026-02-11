import {
  CircleF,
  GoogleMap,
  MarkerF,
  useJsApiLoader,
} from '@react-google-maps/api';
import React from 'react';
import { SVGS } from '../assets';
import './map-component.scss';
import { getConfigValue } from '@zonofi/common/functions/get-config-value';

interface MapComponentProps {
  isAvailable: boolean;
  className?: string;
  center: {
    lat: number;
    lng: number;
  };
  radius: number;
}

const GOOGLE_MAP_API_KEY = getConfigValue('GOOGLE_MAP_API_KEY');

export const MapComponent: React.FC<MapComponentProps> = ({
  isAvailable,
  center,
  radius,
  className = '',
}) => {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
  });

  return (
    <div className={`check-in__map-view ${className}`}>
      {isAvailable && isLoaded && (
        <GoogleMap
          mapContainerStyle={{ width: '100%', height: '100%' }}
          zoom={18}
          center={center}
          options={{
            streetViewControl: false,
            mapTypeControl: false,
            fullscreenControl: false,
            zoomControl: false,
          }}
        >
          <MarkerF
            position={center}
            icon={{
              url: SVGS.GpsLocation,
              scaledSize: new window.google.maps.Size(40, 40),
            }}
          />

          <CircleF
            center={center}
            radius={radius}
            options={{
              fillColor: '#2ABB7F80',
              strokeColor: '#2ABB7F',
              strokeWeight: 2,
            }}
          />
        </GoogleMap>
      )}
    </div>
  );
};
