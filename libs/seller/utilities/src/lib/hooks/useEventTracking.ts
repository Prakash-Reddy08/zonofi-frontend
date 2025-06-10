import { useAppSelector , getToken, TrackEventType } from "@zonofi/seller-rtk-store";
import { getConfigValue } from "@zonofi/common";

export const useEventTracking = () => {
  const token = useAppSelector(getToken)
  const baseUrl = getConfigValue('API_ENDPOINT')
  
    const trackEvent = (event: TrackEventType, data: any) => {
        fetch(`${baseUrl}/track`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ eventType: event, event: data }),

        })
    }


    return {
        trackEvent
    }




}