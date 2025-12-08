import React from 'react';
import {
  CheckInInfoModal,
  NetworkStatus,
  SVGS,
  useCurrentLocation,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import './customer-check-in-screen.scss';
import {
  getFieldAutomationConfig,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { GoogleMap, MarkerF, CircleF } from '@react-google-maps/api';

export const CustomerCheckInScreen: React.FC = () => {
  const { currentLocation, isLoaded } = useCurrentLocation(true);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);

  const radius = fieldAutomationConfig?.geoFencingRadius || 100;
  const center = currentLocation
    ? {
        lat: Number(currentLocation.lat),
        lng: Number(currentLocation.lng),
      }
    : undefined;

  return (
    <ScreenWrapper
      headerProps={{
        title: 'Check-In',
        rightIcons: [
          {
            icon: <NetworkStatus />,
            allowCustomStyle: true,
          },
        ],
      }}
    >
      <div className="check-in__container">
        <div className="check-in__map-view">
          {isLoaded && center && (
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
                  fillColor: 'rgba(42, 187, 127, 0.5)',
                  strokeColor: 'rgba(42, 187, 127, 1)',
                }}
              />
            </GoogleMap>
          )}
        </div>
      </div>

      <CheckInInfoModal />
    </ScreenWrapper>
  );
};
