import {
  dispatch,
  ErrorVariants,
  getTodayClockInData,
  getUserData,
  getWorkspaceId,
  showToast,
  TripLocation,
  updateCurrentTrip,
  useAppSelector,
  useLazyTripClockInHistoryQuery,
  useTripClockinMutation,
  useTripClockoutMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { Strings } from '../constants';
interface Params {
  onSuccess?: () => void;
  onError?: () => void;
}

export const useGetSalesClockIn = ({ onSuccess, onError }: Params) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const todayClockinHistory = useAppSelector(getTodayClockInData);
  const [tripClockIn, tripClockInResponse] = useTripClockinMutation();
  const [tripClockOut, tripClockOutResponse] = useTripClockoutMutation();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const isClockin = React.useMemo(
    () => !!todayClockinHistory?.clockIn,
    [todayClockinHistory?.clockIn]
  );

  const isClockOut = React.useMemo(() => {
    if (todayClockinHistory.clockIn) {
      return !!todayClockinHistory?.clockOut;
    }
    return true;
  }, [todayClockinHistory]);

  const onSalesClockIn = React.useCallback(
    (location: TripLocation) => {
      tripClockIn({
        params: {
          sellerWorkspaceId,
        },
        body: {
          teamMemberId: userData?.inviteId || '',
          clockInLocation: location,
        },
      });
    },
    [sellerWorkspaceId, userData?.inviteId, tripClockIn]
  );

  const onSalesClockOut = React.useCallback(
    (location: TripLocation) => {
      tripClockOut({
        params: {
          sellerWorkspaceId: sellerWorkspaceId,
        },
        body: {
          clockOutTime: moment().format(),
          teamMemberId: userData?.inviteId || '',
          clockOutLocation: location,
        },
      });
    },
    [tripClockOut, sellerWorkspaceId, userData?.inviteId]
  );

  const refreshClockInHistory = React.useCallback(() => {
    fetchTodayClockInHistory({
      teamMemberId: userData?.inviteId || '',
      sellerWorkspaceId,
      startDate: moment().format('YYYY-MM-DD'),
      endDate: moment().format('YYYY-MM-DD'),
    });
  }, [fetchTodayClockInHistory, sellerWorkspaceId, userData?.inviteId]);

  const showNotification = React.useCallback(
    (status: 'Success' | 'Error', message: string, type: ErrorVariants) => {
      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: status,
          message,
          type,
        })
      );
    },
    []
  );

  const handleResponse = React.useCallback(
    (response: any, successMessage: string, errorMessage: string) => {
      if (response.isSuccess) {
        refreshClockInHistory();
        showNotification(
          'Success',
          response.data?.message || successMessage,
          ErrorVariants.SUCCESS
        );
        onSuccess?.();
      }
      if (response.isError) {
        showNotification(
          'Error',
          response.error?.data?.message || errorMessage,
          ErrorVariants.DANGER
        );
        onError?.();
      }
    },
    [refreshClockInHistory, showNotification, onSuccess, onError]
  );

  React.useEffect(() => {
    handleResponse(
      tripClockInResponse,
      Strings.CLOCKED_IN_SUCCESS,
      Strings.CLOCKED_IN_FAILED
    );
  }, [tripClockInResponse, handleResponse]);

  React.useEffect(() => {
    handleResponse(
      tripClockOutResponse,
      Strings.CLOCKED_OUT_SUCCESS,
      Strings.CLOCKED_OUT_FAILED
    );
  }, [tripClockOutResponse, handleResponse]);

  React.useEffect(() => {
    if (tripClockInResponse.isSuccess)
      dispatch(
        updateCurrentTrip({
          tripId: tripClockInResponse.data?.id,
        })
      );
  }, [tripClockInResponse]);

  return {
    isClockin,
    isClockOut,
    lastClockin: todayClockinHistory?.lastClockIn,
    clockinTime: todayClockinHistory?.clockIn,
    clockoutTime: todayClockinHistory?.clockOut,
    totalWorkingHours: todayClockinHistory?.totalWorkingHours,
    onSalesClockIn,
    onSalesClockOut,
    isLoading: tripClockInResponse.isLoading || tripClockOutResponse.isLoading,
  };
};
