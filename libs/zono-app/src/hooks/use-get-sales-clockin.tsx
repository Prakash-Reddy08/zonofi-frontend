import {
  dispatch,
  ErrorVariants,
  getTodayClockInHistory,
  getUserData,
  getWorkspaceId,
  showToast,
  useAppSelector,
  useLazyClockInHistoryQuery,
  useSalesClockInNOutMutation,
} from '@zonofi/seller-rtk-store';
import { isUndefined } from 'lodash';
import moment from 'moment';
import React from 'react';
interface Params {
  onSuccess?: () => void;
  onError?: () => void;
}

export const useGetSalesClockIn = ({ onSuccess, onError }: Params) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const todayClockinHistory = useAppSelector(getTodayClockInHistory);
  const [salesClockin, salesClockinRes] = useSalesClockInNOutMutation();
  const [fetchTodayClockInHistory] = useLazyClockInHistoryQuery();
  const isClockin = React.useMemo(
    () => !!todayClockinHistory?.clockIn,
    [todayClockinHistory?.clockIn]
  );
  const isClockOut = React.useMemo(
    () =>
      isUndefined(todayClockinHistory?.clockOut)
        ? true
        : !!todayClockinHistory?.clockOut,
    [todayClockinHistory?.clockOut]
  );

  const onSalesClockinNout = React.useCallback(
    (currentTime: Date) => {
      salesClockin({
        parms: {
          sellerWorkspaceId,
        },
        body: {
          teamMemberId: userData?.inviteId,
          date: moment(currentTime).format('YYYY-MM-DD'),
          ...(isClockOut
            ? { clockInTime: moment(currentTime).format('HH:mm:ss') }
            : { clockOutTime: moment(currentTime).format('HH:mm:ss') }),
        },
      });
    },
    [isClockOut, sellerWorkspaceId, userData?.inviteId, salesClockin]
  );

  React.useEffect(() => {
    const isClockedin = !!salesClockinRes?.originalArgs?.body?.clockInTime;
    if (salesClockinRes.isSuccess) {
      fetchTodayClockInHistory({
        teamMemberId: userData?.inviteId,
        sellerWorkspaceId,
        startDate: moment().format('YYYY-MM-DD'),
        endDate: moment().format('YYYY-MM-DD'),
      });

      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: 'Success',
          message: salesClockinRes.data?.message
            ? salesClockinRes.data?.message
            : `Clocked ${isClockedin ? 'In' : 'Out'} Successfully`,
          type: ErrorVariants.SUCCESS,
        })
      );
      onSuccess?.();
    }
    if (salesClockinRes.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          responseStatus: 'Error',
          message: `Failed to Clocked ${
            isClockedin ? 'In' : 'Out'
          }, Please try again!`,
          type: ErrorVariants.DANGER,
        })
      );
      onError?.();
    }
  }, [salesClockinRes]);

  return {
    isClockin,
    isClockOut,
    lastClockin: todayClockinHistory?.lastClockIn,
    clockinTime: todayClockinHistory?.clockIn,
    clockoutTime: todayClockinHistory?.clockOut,
    totalWorkingHours: todayClockinHistory?.totalWorkingHours,
    salesClockinRes,
    onSalesClockinNout,
    isLoading: salesClockinRes.isLoading,
  };
};
