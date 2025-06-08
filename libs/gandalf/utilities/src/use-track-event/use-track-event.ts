import { useAppSelector , getToken, JTBDEventType, getUserData } from "@zonofi/seller-rtk-store";
import { getConfigValue } from "@zonofi/common";

export const useEventTracking = () => {
  const token = useAppSelector(getToken)
  const baseUrl = getConfigValue('API_ENDPOINT');
  const userData = useAppSelector(getUserData);
  const userDataForMixpanel = {
    user_id: userData?.id,
    email: userData?.email,
    name: userData?.firstName + ' ' + userData?.lastName,
    sellerWorkspaceId: userData?.workspaceId,
    phoneNumber: userData?.mobile
  }

  
    const trackEvent = (event:   JTBDEventType, data: any) => {
        fetch(`${baseUrl}/track`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ eventType: event, event: {...data, ...userDataForMixpanel} }),

        })
    }


    return {
        trackEvent
    }




}