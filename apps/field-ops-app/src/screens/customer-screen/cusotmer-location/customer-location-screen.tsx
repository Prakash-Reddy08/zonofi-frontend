import React from 'react';
import './customer-location-screen.scss';
import { ScreenWrapper } from '../../layout';
import {
  CommonButton,
  MapComponent,
  NetworkStatus,
  SVGS,
  useCurrentLocation,
} from '@zonofi/seller-hub';
import {
  dispatch,
  FormattedLocation,
  getFieldAutomationConfig,
  updateCurrentCustomerLocation,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useNavigate } from 'react-router-dom';
import Skeleton from '@mui/material/Skeleton';
import { isEmpty } from 'lodash';

export const CustomerLocationScreen: React.FC = () => {
  const navigate = useNavigate();
  const { currentLocation } = useCurrentLocation(true);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);

  const radius = fieldAutomationConfig?.geoFencingRadius || 100;
  const center = currentLocation
    ? {
        lat: Number(currentLocation.lat),
        lng: Number(currentLocation.lng),
      }
    : undefined;

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Add Location',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
          ],
        }}
      >
        <div className="map_container">
          <MapComponent
            isAvailable={!!center?.lat && !!center?.lng}
            center={center as { lat: number; lng: number }}
            radius={radius}
          />
        </div>

        <div className="location-bottom-container">
          <div className="location-info">
            <img src={SVGS.GpsLocation} width={20} height={20} />
            <div className="location-info__heading font-semibold">
              Your Location
            </div>
          </div>
          {!currentLocation ? (
            <div className="location-info__description font-regular">
              <div>{currentLocation.formatted_address}</div>
              <div>{`Lat & Lng: ${currentLocation.lat} & ${currentLocation.lng}`}</div>
            </div>
          ) : (
            <Skeleton
              width="90%"
              height={80}
              sx={{
                marginLeft: '30px',
                marginBottom: '12px',
                marginTop: '-10px',
              }}
            />
          )}

          <CommonButton
            text="Use Current Location"
            onPress={() => {
              dispatch(
                updateCurrentCustomerLocation(
                  currentLocation as FormattedLocation
                )
              );
              navigate(-1);
            }}
            spinnerColor="white"
            buttonStyle="button-view"
            disabled={isEmpty(currentLocation)}
          />
        </div>
      </ScreenWrapper>
    </>
  );
};
