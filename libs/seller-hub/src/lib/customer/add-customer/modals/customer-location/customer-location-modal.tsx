import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Box from '@mui/system/Box';
import React from 'react';
import './customer-location-modal.scss';
import {
  FormattedLocation,
  getFieldAutomationConfig,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { useCurrentLocation } from '../../../../hooks/';
import { MapComponent } from '../../../../map';
import { TouchableOpacity } from '@zonofi/seller-hub/common';
import { ReactComponent as BackArrow } from '@zonofi/svg-icons/back-arrow.svg';
import { NetworkStatus } from '@zonofi/seller-hub/network';
import { SVGS } from '@zonofi/seller-hub/assets';
import { CommonButton } from '@zonofi/seller-hub/components';

interface CustomerLocationModalProps {
  open: boolean;
  onClose: () => void;
  onLocationSelect?: (location: FormattedLocation) => void;
}
export const CustomerLocationModal: React.FC<CustomerLocationModalProps> = ({
  open,
  onClose,
  onLocationSelect,
}) => {
  const { currentLocation, isLoaded } = useCurrentLocation(open);
  const fieldAutomationConfig = useAppSelector(getFieldAutomationConfig);

  const radius = fieldAutomationConfig?.geoFencingRadius || 100;
  const center = currentLocation
    ? {
        lat: Number(currentLocation.lat),
        lng: Number(currentLocation.lng),
      }
    : undefined;

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      PaperProps={{
        className: 'modal__drawer',
      }}
      disableSwipeToOpen
    >
      <Box className="modal__container">
        <div className="modal__container-header">
          <div className="modal__container-header__left">
            <TouchableOpacity onPress={onClose}>
              <BackArrow color="#ffffff" />
            </TouchableOpacity>
            <div className="modal__container-header__title font-medium">
              {'Add Location'}
            </div>
          </div>

          <NetworkStatus />
        </div>
        <div className="map_container">
          <MapComponent
            isAvailable={isLoaded && !!center?.lat && !!center?.lng}
            center={center as { lat: number; lng: number }}
            radius={radius}
          />
        </div>

        <div className="location-bottom-container">
          <div className="location-info">
            <img src={SVGS.GpsLocation} width={20} height={20} />
            <div className="location-info__heading font-semibold">
              {'Your Location'}
            </div>
          </div>
          <div className="location-info__description font-regular">
            <div>{currentLocation?.formatted_address}</div>
            <div>{`Lat & Lng: ${currentLocation?.lat} & ${currentLocation?.lng}`}</div>
          </div>

          <CommonButton
            text="Use Current Location"
            onPress={() => {
              onLocationSelect?.(currentLocation as FormattedLocation);
              onClose();
            }}
            spinnerColor={'white'}
            buttonStyle="button-view"
          />
        </div>
      </Box>
    </SwipeableDrawer>
  );
};
