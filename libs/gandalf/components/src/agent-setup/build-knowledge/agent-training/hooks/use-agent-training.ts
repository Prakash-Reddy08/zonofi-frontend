import { BUILD_KNOWLEDGE_ROUTES } from '@zonofi/gandalf-utilities';
import {
  getWorkspaceId,
  TrackEventType,
  useAppSelector,
  useGetIndexingStatusMutation,
  useTrackEventMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export const useAgentTraining = ({ s3Keys }: { s3Keys: string[] }) => {
  const navigate = useNavigate();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [getIndexingStatusReq, getIndexingStatusRes] =
    useGetIndexingStatusMutation();
  const [trackEventAPI] = useTrackEventMutation();

  useEffect(() => {
    const pollApi = async () => {
      try {
        await getIndexingStatusReq({
          params: {
            sellerWorkspaceId: sellerWorkspaceId,
          },
          body: {
            s3Keys: s3Keys,
          },
        });
      } catch (error) {
        console.log('Polling error: ', error);
      }
    };
    pollApi();

    intervalRef.current = setInterval(pollApi, 3000);

    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      navigate(-1);
    }, 60000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [s3Keys]);

  useEffect(() => {
    if (getIndexingStatusRes?.isSuccess && getIndexingStatusRes?.data) {
      const allIndexed = getIndexingStatusRes.data.data.every((item) =>
        item.tags.some((tag) => tag.Key === 'indexed' && tag.Value === 'true')
      );

      console.log('test: allIndexed: ', allIndexed);

      if (allIndexed) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        trackEventAPI({ eventType: TrackEventType.SIGNUP_BUILD_KNOWLEDGE });
        navigate(BUILD_KNOWLEDGE_ROUTES.AGENT_READY.path, { replace: true });
      }
    }
  }, [getIndexingStatusRes]);

  return {};
};
