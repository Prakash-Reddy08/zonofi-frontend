import { useCallback, useEffect, useState } from 'react';
import {
  dispatch,
  ErrorVariants,
  getClockInInfo,
  getIsFromCheckIn,
  getUserData,
  getWorkspaceId,
  showToast,
  TripLocation,
  updateClockInInfo,
  useAppSelector,
  useTripClockinMutation,
  useTripClockoutMutation,
} from '@zonofi/zono-money-store';
import { useNetworkContext } from '../network';
import { useJsApiLoader } from '@react-google-maps/api';
import { getConfigValue } from '@zonofi/common/functions/get-config-value/get-config-value';
import { isUndefined } from 'lodash';

interface ClockInModalProps {
  open: boolean;
  onClose: () => void;
}

const GOOGLE_MAP_API_KEY = getConfigValue('GOOGLE_MAP_API_KEY');

export const useClockInLogic = (props: ClockInModalProps) => {
  const { open, onClose } = props;
  const { networkStatus: isOnline } = useNetworkContext();
  const clockInInfo = useAppSelector(getClockInInfo);
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const isFromCheckIn = useAppSelector(getIsFromCheckIn);

  const [currentLocation, setCurrentLocation] = useState<TripLocation>();

  const [tripClockIn, tripClockInResponse] = useTripClockinMutation();
  const [tripClockOut, tripClockOutResponse] = useTripClockoutMutation();

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: GOOGLE_MAP_API_KEY,
  });

  useEffect(() => {
    if (!open) return;

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        getGeoLocation(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => console.log('Location error: ', err),
      { enableHighAccuracy: true }
    );
  }, [open]);

  const getGeoLocation = useCallback((lat: number, lng: number) => {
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
  }, []);

  const handleSuccess = (
    message: string,
    updateData?: {
      tripId: string;
      clockIn: string;
      clockInLocation: TripLocation;
    }
  ) => {
    if (updateData && updateData?.tripId) {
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

  const onClockInOutPress = useCallback(() => {
    const params = { sellerWorkspaceId: workspaceId };

    if (clockInInfo && clockInInfo?.tripId) {
      // Clock-Out
      tripClockOut({
        params,
        body: {
          tripId: clockInInfo.tripId,
          clockOutLocation: currentLocation as TripLocation,
        },
      });
      return;
    } else if (isUndefined(clockInInfo)) {
      // Clock-In
      tripClockIn({
        params,
        body: {
          teamMemberId: userData?.inviteId ?? '',
          clockInLocation: currentLocation as TripLocation,
        },
      });
    }
  }, [clockInInfo, currentLocation]);

  useEffect(() => {
    if (tripClockInResponse.isSuccess && tripClockInResponse.data) {
      const data = tripClockInResponse.data;
      handleSuccess('Clocked-In Successfully', {
        tripId: data.id,
        clockIn: data.clockInTime,
        clockInLocation: data.clockInLocation,
      });
      return;
    } else if (tripClockInResponse.isError) {
      dispatch(
        showToast({
          message: 'Soory, Not able to Clock-in',
          type: ErrorVariants.WARNING,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [tripClockInResponse]);

  useEffect(() => {
    if (tripClockOutResponse.isSuccess && tripClockOutResponse.data) {
      handleSuccess('Clocked-Out Successfully');
      return;
    } else if (tripClockOutResponse.isError) {
      dispatch(
        showToast({
          message: 'Soory, Not able to Clock-out',
          type: ErrorVariants.WARNING,
          canDisplay: true,
          responseStatus: 'Error',
        })
      );
    }
  }, [tripClockOutResponse]);

  const buttonLoading = clockInInfo?.tripId
    ? tripClockOutResponse?.isLoading
    : tripClockInResponse?.isLoading;

  return {
    isOnline,
    clockInInfo,
    currentLocation,
    isMapLoaded: isLoaded,
    onClockInOutPress,
    buttonLoading,
    isFromCheckIn,
  };
};
