import {
  dispatch,
  ErrorVariants,
  getFieldAutomationConfig,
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
import { ZONOAPPROUTES } from '../constants';
import { useNavigation } from '@react-navigation/native';
import { Strings } from '../locales';
interface Params {
  onSuccess?: () => void;
  onError?: () => void;
}

export const useGetSalesClockIn = ({ onSuccess, onError }: Params) => {
  // redux
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const { enableTripStockEntry = false } =
    useAppSelector(getFieldAutomationConfig) || {};
  const todayClockinHistory = useAppSelector(getTodayClockInData);
  // api
  const [tripClockIn, tripClockInResponse] = useTripClockinMutation();
  const [tripClockOut, tripClockOutResponse] = useTripClockoutMutation();
  const [fetchTodayClockInHistory] = useLazyTripClockInHistoryQuery();
  const navigation = useNavigation();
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
        showNotification('Success', successMessage, ErrorVariants.SUCCESS);
        onSuccess?.();
      }
      if (response.isError) {
        let resErrorMessage = '';
        if (typeof response.error?.data?.message === 'string') {
          resErrorMessage = response.error?.data?.message;
        } else if (typeof response.error?.data?.message?.message === 'string') {
          resErrorMessage = response.error?.data?.message.message;
        } else if (Array.isArray(response.error?.data?.message)) {
          resErrorMessage = response.error?.data?.message.join('\n');
        }

        showNotification(
          'Error',
          resErrorMessage || errorMessage,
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
    if (tripClockInResponse.isSuccess) {
      if (enableTripStockEntry) {
        // @ts-ignore
        navigation.navigate(ZONOAPPROUTES.SALES_STACK, {
          screen: ZONOAPPROUTES.PRODUCT_STOCK_SCREEN,
        });
      }
      dispatch(
        updateCurrentTrip({
          tripId: tripClockInResponse.data?.id,
        })
      );
    }
  }, [tripClockInResponse, enableTripStockEntry]);

  React.useEffect(() => {
    if (tripClockOutResponse.isSuccess)
      dispatch(
        updateCurrentTrip({
          tripId: '',
        })
      );
  }, [tripClockOutResponse]);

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
