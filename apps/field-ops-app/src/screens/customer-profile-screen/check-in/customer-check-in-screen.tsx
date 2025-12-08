import React from 'react';
import { NetworkStatus, SVGS, useCurrentLocation } from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import './customer-check-in-screen.scss';
import {
  getCustomerAddress,
  getFieldAutomationConfig,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { GoogleMap, MarkerF } from '@react-google-maps/api';

export const CustomerCheckInScreen: React.FC = () => {
  const { currentLocation, isLoaded } = useCurrentLocation(true);
  const customerAddress = useAppSelector(getCustomerAddress);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);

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
          {isLoaded && currentLocation && (
            <GoogleMap
              mapContainerStyle={{ width: '100%', height: '100%' }}
              zoom={15}
              center={{
                lat: Number(currentLocation.lat),
                lng: Number(currentLocation.lng),
              }}
              options={{
                streetViewControl: false,
                mapTypeControl: false,
                fullscreenControl: false,
                zoomControl: false,
              }}
            >
              <MarkerF
                position={{
                  lat: Number(currentLocation.lat),
                  lng: Number(currentLocation.lng),
                }}
              />
            </GoogleMap>
          )}
        </div>
      </div>
    </ScreenWrapper>
  );
};
