import { useEffect, useMemo, useState } from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import Skeleton from '@mui/material/Skeleton';
import {
  dispatch,
  ErrorVariants,
  getClockInInfo,
  getUserData,
  getWorkspaceId,
  showToast,
  TripLocation,
  updateClockInInfo,
  useAppSelector,
  useTripClockinMutation,
  useTripClockoutMutation,
} from '@zonofi/zono-money-store';
import { GoogleMap, MarkerF, useJsApiLoader } from '@react-google-maps/api';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { SVGS } from '../../assets';
import moment from 'moment';
import { CommonButton } from '../../components';
import { TouchableOpacity } from '../../common';
import { useNetworkContext } from '../../network';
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
  const { networkStatus: isOnline } = useNetworkContext();
  const clockInInfo = useAppSelector(getClockInInfo);
  const [currentLocation, setCurrentLocation] = useState<TripLocation>();
  const [tripClockIn, tripClockInResponse] = useTripClockinMutation();
  const [tripClockOut, tripClockOutResponse] = useTripClockoutMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);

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

  const onClockInOutPress = () => {
    const params = { sellerWorkspaceId: workspaceId };
    if (clockInInfo?.tripId) {
      // Clock-Out
      tripClockOut({
        params,
        body: {
          tripId: clockInInfo.tripId,
          clockOutLocation: currentLocation as TripLocation,
        },
      });
      return;
    }
    // Clock-In
    tripClockIn({
      params,
      body: {
        teamMemberId: userData?.inviteId ?? '',
        clockInLocation: currentLocation as TripLocation,
      },
    });
  };

  const handleSuccess = (
    message: string,
    updateData?: {
      tripId: string;
      clockIn: string;
      clockInLocation: TripLocation;
    }
  ) => {
    if (updateData) {
      dispatch(updateClockInInfo(updateData));
    } else {
      dispatch(updateClockInInfo(undefined));
    }

    setTimeout(() => {
      onClose?.();
      dispatch(
        showToast({
          message,
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'Success',
        })
      );
    }, 100);
  };

  useEffect(() => {
    if (tripClockInResponse.isSuccess && tripClockInResponse.data) {
      const data = tripClockInResponse.data;
      handleSuccess('Clocked-In Successfully', {
        tripId: data.id,
        clockIn: data.clockInTime,
        clockInLocation: data.clockInLocation,
      });
      return;
    }
    if (tripClockOutResponse.isSuccess && tripClockOutResponse.data) {
      handleSuccess('Clocked-Out Successfully');
      return;
    }
  }, [tripClockInResponse, tripClockOutResponse]);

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
        {isOnline ? (
          <>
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
                      <img
                        src={item.icon}
                        className="clockin-modal__info-icon"
                      />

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
              loading={
                clockInInfo?.tripId
                  ? tripClockOutResponse?.isLoading
                  : tripClockInResponse?.isLoading
              }
              disabled={!isLoaded || !currentLocation}
              spinnerColor={'white'}
              spinnerStyle="clockin-modal__btn-spinner"
            />

            <TouchableOpacity
              onPress={onClose}
              className="clockin-modal__cancel-btn"
            >
              <div className="clockin-modal__cancel-text font-semibold">
                {'Cancel'}
              </div>
            </TouchableOpacity>
          </>
        ) : (
          <div className="clockIn-no-internet">
            <img src={SVGS.NoInternet} className="clockIn-no-internet__image" />
            <div className="clockIn-no-internet__content">
              <span className="clockIn-no-internet__content-title font-semibold">
                {'No Internet'}
              </span>
              <span className="clockIn-no-internet__content-sub-title font-regular">
                {`In order to ${clockInInfo?.tripId ? 'Clock out' : 'Clock in'} you need to be connected`}
                <br />
                {`to an active internet connection.`}
              </span>
            </div>
          </div>
        )}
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
