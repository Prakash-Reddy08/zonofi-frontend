import {
  clearFirstOfflineEvents,
  dispatch,
  ErrorVariants,
  getBeatPlanScheduleIds,
  getClockInInfo,
  getUserData,
  getWorkspaceId,
  OfflineEvent,
  showToast,
  updateCheckInInfo,
  useAppSelector,
  useTripCheckinMutation,
  useTripCheckoutMutation,
} from '@zonofi/zono-money-store';

export const useSyncOfflineCheckEvents = () => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const clockInInfo = useAppSelector(getClockInInfo);
  const beatPlanScheduleIds = useAppSelector(getBeatPlanScheduleIds);

  const [checkinApi] = useTripCheckinMutation();
  const [checkoutApi] = useTripCheckoutMutation();

  const sync = async (offlineEvents: OfflineEvent[]) => {
    try {
      const eventsToProcess = [...offlineEvents];
      let visitId: string | undefined = undefined;

      for (const event of eventsToProcess) {
        // -------------------- CHECK-IN --------------------
        if (event.type === 'checkin') {
          const data = await checkinApi({
            params: { sellerWorkspaceId: workspaceId },
            body: {
              teamMemberId: userData?.inviteId || '',
              customer_Id: event?.customer_Id,
              checkInLocation: {
                lat: event?.checkInLocation?.lat,
                lng: event?.checkInLocation?.lng,
                address: event?.checkInLocation?.address || '',
              },
              tripId: clockInInfo?.tripId || '',
              beatPlanScheduleCustomerId:
                beatPlanScheduleIds?.beatPlanScheduleCustomerId || '',
              beatPlanScheduleRouteId:
                beatPlanScheduleIds?.beatPlanScheduleRouteId || '',
            },
          }).unwrap();

          visitId = data?.id;
          dispatch(clearFirstOfflineEvents());
          dispatch(
            updateCheckInInfo({
              checkInId: data?.id,
              customerId: data?.customerId,
              checkInTime: data?.checkInTime,
              checkInLocation: data?.checkInLocation,
            })
          );
        }

        // -------------------- CHECK-OUT --------------------
        if (event.type === 'checkout' && visitId) {
          await checkoutApi({
            params: { sellerWorkspaceId: workspaceId },
            body: {
              teamMemberId: userData?.inviteId || '',
              customer_Id: event?.customer_Id,
              visitId: visitId,
            },
          }).unwrap();
          dispatch(clearFirstOfflineEvents());
          dispatch(updateCheckInInfo(undefined));
        }
      }
      dispatch(
        showToast({
          message: 'All Offline Trips Synced Successfully',
          type: ErrorVariants.SUCCESS,
          canDisplay: true,
          responseStatus: 'success',
        })
      );
    } catch (error) {
      console.log('Error Syncing Offline Trips', error);
      dispatch(
        showToast({
          message: 'Failed To Sync Offline Trips',
          type: ErrorVariants.DANGER,
          canDisplay: true,
          responseStatus: 'error',
        })
      );
    }
  };

  return { sync };
};
