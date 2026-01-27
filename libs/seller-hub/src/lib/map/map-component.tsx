import { CircleF, GoogleMap, MarkerF } from '@react-google-maps/api';
import React from 'react';
import { SVGS } from '../assets';
import './map-component.scss';

interface MapComponentProps {
  isAvailable: boolean;
  className?: string;
  center: {
    lat: number;
    lng: number;
  };
  radius: number;
}

export const MapComponent: React.FC<MapComponentProps> = ({
  isAvailable,
  center,
  radius,
  className = '',
}) => {
  return (
    <div className={`check-in__map-view ${className}`}>
      {isAvailable && (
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
