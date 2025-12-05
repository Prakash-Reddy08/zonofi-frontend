import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import './clock-in-modal.scss';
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
  const [currentLocation, setCurrentLocation] = useState<
    TripLocation | undefined
  >(undefined);

  // Load Google Maps script
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
  });

  useEffect(() => {
    if (open) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          getGeoLocation(pos.coords?.latitude, pos.coords?.longitude);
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
      .catch((error) => {
        console.log('Geocode error: ', error);
      });
  };

  const infoItems = useMemo(
    () => [
      {
        key: 'location',
        header: 'Location',
        icon: SVGS.ZotokLoc,
        lineClass: 'font-regular',
        lines: [
          currentLocation?.address || '',
          `Lat&Lon: ${currentLocation?.lat}, ${currentLocation?.lng}`,
        ],
      },
      {
        key: 'datetime',
        header: 'Date & Time',
        icon: SVGS.CalendarSchedule,
        lineClass: 'font-semibold',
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
      disableSwipeToOpen={true}
      PaperProps={{ className: 'clockIn-modal__drawer' }}
    >
      <Box className="clockIn-modal__container">
        <div className="clockIn-modal__container-header font-semibold">{`Confirm ${clockInInfo?.tripId ? 'Clock Out' : 'Clock In'}`}</div>
        {/* MAP */}
        <div className="clockIn-modal__map-container">
          {isLoaded && currentLocation && (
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
          )}
        </div>

        {infoItems.map((item) => (
          <div key={item.key}>
            <div className="current-location__header font-semibold">
              {item.header}
            </div>

            <div className="current-location-container">
              <img
                src={item.icon}
                className="current-location-container__image"
              />

              <div className="current-location">
                {item.lines.map((line, index) => (
                  <span
                    key={index}
                    className={`current-location__address ${item.lineClass}`}
                  >
                    {line}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        <CommonButton
          text={`Yes, ${clockInInfo?.tripId ? 'Clock Out' : 'Clock In'}`}
          onPress={onClockInOutPress}
          buttonStyle={'bottom-container'}
        />

        <TouchableOpacity onPress={onClose} className={'cancel-button'}>
          <div className="cancel-button__text font-semibold">{'Cancel'}</div>
        </TouchableOpacity>
      </Box>
    </SwipeableDrawer>
  );
};
