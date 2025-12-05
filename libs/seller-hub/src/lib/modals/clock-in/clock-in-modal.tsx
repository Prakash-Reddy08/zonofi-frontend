import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Skeleton from '@mui/material/Skeleton';
import {
  getClockInInfo,
  TripLocation,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { SVGS } from '../../assets';
import moment from 'moment';
import { CommonButton } from '../../components';
import { TouchableOpacity } from '../../common';
import './clock-in-modal.scss';

interface ClockInModalProps {
  open: boolean;
  onClose: () => void;
}

const GOOGLE_MAP_API_KEY = getConfigValue('GOOGLE_MAP_API_KEY');

export const ClockInModal: React.FC<ClockInModalProps> = ({
  open,
  onClose,
}) => {
  const clockInInfo = useAppSelector(getClockInInfo);
  const [currentLocation, setCurrentLocation] = useState<TripLocation>();

  // Load Google Maps script
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
  });

  useEffect(() => {
    if (open) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          getGeoLocation(pos.coords.latitude, pos.coords.longitude);
        },
        (err) => console.log('Location error: ', err),
        { enableHighAccuracy: true }
      );
    }
  }, [open]);

  const getGeoLocation = (lat: number, lng: number) => {
    const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&location_type=ROOFTOP&result_type=route|premise|street_address&key=${GOOGLE_MAP_API_KEY}`;

    fetch(url)
      .then((res) => res.json())
      .then((res) => {
        if (
          res?.status === 'OK' &&
          Array.isArray(res.results) &&
          res.results.length > 1
        ) {
          const item = res.results[1];
          const locationLat = item.geometry.location.lat;
          const locationLng = item.geometry.location.lng;

          setCurrentLocation({
            lat: String(locationLat),
            lng: String(locationLng),
            address: item.formatted_address || '',
          });
        }
      })
      .catch((error) => console.log('Geocode error: ', error));
  };

  const infoItems = useMemo(
    () => [
      {
        key: 'location',
        title: 'Location',
        icon: SVGS.ZotokLoc,
        isBold: false,
        lines: [
          currentLocation?.address || '',
          `Lat&Lon: ${currentLocation?.lat}, ${currentLocation?.lng}`,
        ],
      },
      {
        key: 'datetime',
        title: 'Date & Time',
        icon: SVGS.CalendarSchedule,
        isBold: true,
        lines: [moment().format('dddd, DD MMM YYYY - hh : mm : ss A')],
      },
    ],
    [currentLocation]
  );

  const onClockInOutPress = () => {};

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen
      PaperProps={{ className: 'clockin-modal__drawer' }}
    >
      <Box className="clockin-modal__container">
        <div className="clockin-modal__header font-semibold">
          {`Confirm ${clockInInfo?.tripId ? 'Clock Out' : 'Clock In'}`}
        </div>

        {!isLoaded || !currentLocation ? (
          <ClockInSkeleton />
        ) : (
          <>
            {/* MAP SECTION */}
            <div className="clockin-modal__map">
              <GoogleMap
                mapContainerStyle={{ width: '100%', height: '100%' }}
                zoom={16}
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
                  icon={{
                    url: SVGS.ZotokLoc,
                    scaledSize: new window.google.maps.Size(40, 40),
                  }}
                />
              </GoogleMap>
            </div>

            {/* INFO SECTIONS */}
            {infoItems.map((item) => (
              <div key={item.key} className="clockin-modal__info">
                <div className="clockin-modal__info-title font-semibold">
                  {item.title}
                </div>

                <div className="clockin-modal__info-row">
                  <img src={item.icon} className="clockin-modal__info-icon" />

                  <div className="clockin-modal__info-lines">
                    {item.lines.map((line, index) => (
                      <span
                        key={index}
                        className={`clockin-modal__info-text ${
                          item.isBold ? 'font-semibold' : 'font-regular'
                        }`}
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </>
        )}

        {/* ACTIONS */}
        <CommonButton
          text={`Yes, ${clockInInfo?.tripId ? 'Clock Out' : 'Clock In'}`}
          onPress={onClockInOutPress}
          buttonStyle={'clockin-modal__confirm-btn'}
          disabled={!isLoaded || !currentLocation}
        />

        <TouchableOpacity
          onPress={onClose}
          className="clockin-modal__cancel-btn"
        >
          <div className="clockin-modal__cancel-text font-semibold">Cancel</div>
        </TouchableOpacity>
      </Box>
    </SwipeableDrawer>
  );
};

const ClockInSkeleton = () => {
  return (
    <div className="clockin-skeleton">
      <Skeleton
        variant="rectangular"
        width="100%"
        height={300}
        sx={{ borderRadius: 3 }}
      />

      {/* INFO SKELETON - Location */}
      <div className="clockin-skeleton__info">
        <Skeleton width="30%" height={18} />
        <Skeleton width="80%" height={18} />
      </div>

      <div className="clockin-skeleton__info">
        <Skeleton width="30%" height={18} />
        <Skeleton width="60%" height={18} />
      </div>
    </div>
  );
};
