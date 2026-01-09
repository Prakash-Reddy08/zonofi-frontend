import { useCallback, useEffect } from 'react';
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
import { isUndefined } from 'lodash';
import { useCurrentLocation } from './use-current-location';

interface ClockInModalProps {
  open: boolean;
  onClose: () => void;
}

export const useClockInLogic = (props: ClockInModalProps) => {
  const { open, onClose } = props;
  const clockInInfo = useAppSelector(getClockInInfo);
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);

  const [tripClockIn, tripClockInResponse] = useTripClockinMutation();
  const [tripClockOut, tripClockOutResponse] = useTripClockoutMutation();

  const { currentLocation, isLoaded, isOnline } = useCurrentLocation(open);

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
          clockOutLocation: {
            lat: currentLocation?.lat || '',
            lng: currentLocation?.lng || '',
            address: currentLocation?.formatted_address,
          },
        },
      });
      return;
    } else if (isUndefined(clockInInfo)) {
      // Clock-In
      tripClockIn({
        params,
        body: {
          teamMemberId: userData?.inviteId ?? '',
          clockInLocation: {
            lat: currentLocation?.lat || '',
            lng: currentLocation?.lng || '',
            address: currentLocation?.formatted_address,
          },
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
          message: 'Sorry, Not able to Clock-in',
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
          message: 'Sorry, Not able to Clock-out',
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
  };
};
