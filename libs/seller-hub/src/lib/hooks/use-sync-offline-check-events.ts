import {
  clearAllOfflineEvents,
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
      const eventsToProcess = [...offlineEvents].sort((a, b) => {
        if (a.timestamp !== b.timestamp) {
          return a.timestamp - b.timestamp;
        }
        return a.type === 'checkin' ? -1 : 1;
      });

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
        }

        // -------------------- CHECK-OUT --------------------
        if (event.type === 'checkout') {
          if (event.checkInId) visitId = event.checkInId;
          await checkoutApi({
            params: { sellerWorkspaceId: workspaceId },
            body: {
              teamMemberId: userData?.inviteId ?? '',
              customer_Id: event?.customer_Id,
              visitId: visitId ?? '',
            },
          }).unwrap();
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
      dispatch(clearAllOfflineEvents());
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
